import { centerOfGlassU, condensationOnsetRh, NFRC_WINTER, type CogResult } from "./glazingThermal";
import { en673Ug } from "./en673";
import { GLAZING_PRESETS, glazingSystem, glazingThicknessMm, type GasFillId, type GlazingPreset } from "./naData";
import { NA_FRAMES, NA_SPACERS, edgeOfGlassU, frameSightlines, frameUFactor, type NaFrame, type SpacerId } from "./naFrames";
import { PRODUCT_TYPES, productGeometry, wholeProduct, type ProductGeometry, type ProductType, type ProductTypeId } from "./naWindow";

/**
 * One North American whole-product screen: glazing → center-of-glass U
 * (ISO 15099 at the NFRC 100 winter condition, as LBNL WINDOW computes it) →
 * edge-of-glass U (ASHRAE spacer correlation) → frame U → NFRC 100 area
 * weighting at the model size → NFRC 200 SHGC and VT → CSA A440.2 Energy
 * Rating → interior glass temperatures at −18 °C outdoors.
 */

export type NaInputs = {
  productType: ProductTypeId;
  /** Rate at the NFRC 100 model size of the product type */
  modelSize: boolean;
  width: number;
  height: number;
  frameId: string;
  /** Optional THERM / custom frame U-factor override on a selected series, W/(m²·K) */
  uFrameOverride?: number | null;
  /** Used when frameId === "custom" */
  customFrame?: { uFrame: number; frame: number; sash: number; mullion: number };
  glazingId: string;
  gas?: GasFillId;
  /** Gap width override applied to every gap, mm */
  gapMm?: number | null;
  /** Center-of-glass U-factor override from supplier NFRC data, W/(m²·K) */
  uCenterOverride?: number | null;
  /** Center-of-glass SHGC / VT from the IGU supplier's NFRC data */
  shgcOverride?: number | null;
  vtOverride?: number | null;
  spacerId: SpacerId;
  /** Air leakage at 75 Pa, L/(s·m²), mean of infiltration and exfiltration, for the Energy Rating */
  airLeakage: number;
};

export type PocketFit = "standard-bead" | "custom-bead" | "exceeds-pocket" | null;

export type NaResult = {
  type: ProductType;
  preset: GlazingPreset;
  frame: NaFrame;
  geometry: ProductGeometry;
  sightlines: { frame: number; sash: number; mullion: number };
  iguThicknessMm: number;
  pocketFit: PocketFit;
  cog: CogResult;
  uCenter: number;
  uEdge: number;
  uFrame: number;
  /** F1 frames: the share of the ISO edge loss added to the ISO frame value, W/(m²·K) */
  frameSpacerShare: number;
  U: number;
  SHGC: number;
  VT: number;
  shgcCenter: number;
  vtCenter: number;
  shgcFrame: number;
  energyRating: number | null;
  heat: { frame: number; edge: number; center: number; total: number };
  condensation: { centerTemp: number; edgeTemp: number; centerRh: number; edgeRh: number };
  /** The same product by EN ISO 10077-1 with the EN 673 Ug, when the frame has an ISO value */
  iso: { ug: number; psi: number; uw: number } | null;
};

/**
 * CSA A440.2 Energy Rating in the simplified form NRCan publishes for ENERGY
 * STAR Canada: ER = 57.76·SHGC − 21.90·U − 1.97·L75 + 40, with U in W/(m²·K)
 * and L75 the air leakage at 75 Pa in L/(s·m²). Valid at the reference sizes;
 * U and SHGC enter at two decimals and L75 at one, and the result is an integer.
 */
export function energyRating(shgc: number, uSI: number, l75: number): number {
  return 57.76 * shgc - 21.9 * uSI - 1.97 * l75 + 40;
}

/** NFRC 200 frame SHGC = α·U_f / (h_out·A_surf/A_f), with the default absorptance and A_surf = A_f. */
export const FRAME_ABSORPTANCE = 0.3;
export const SUMMER_H_OUT = 20.6;

const CUSTOM_DEFAULT = { uFrame: 2, frame: 60, sash: 55, mullion: 80 };
const round = (value: number, digits: number) => Math.round(value * 10 ** digits) / 10 ** digits;

export function computeNa(input: NaInputs): NaResult | null {
  const preset = GLAZING_PRESETS.find((p) => p.id === input.glazingId);
  const type = PRODUCT_TYPES.find((t) => t.id === input.productType);
  if (!preset || !type) return null;
  const custom = input.frameId === "custom";
  const libraryFrame = NA_FRAMES.find((f) => f.id === input.frameId);
  if (!custom && !libraryFrame) return null;
  const width = input.modelSize ? type.model.width : input.width;
  const height = input.modelSize ? type.model.height : input.height;
  if (![width, height].every((v) => Number.isFinite(v) && v >= 300 && v <= 4000)) return null;

  const c = { ...CUSTOM_DEFAULT, ...input.customFrame };
  if (custom && ![c.uFrame, c.frame, c.sash, c.mullion].every((v) => Number.isFinite(v) && v >= 0)) return null;
  const frame: NaFrame = custom
    ? { id: "custom", label: "Custom frame (THERM result)", group: "Custom", sight: { frame: c.frame, sash: c.sash, mullion: c.mullion }, uFrame: c.uFrame, basis: "Frame U-factor entered by the user" }
    : (libraryFrame as NaFrame);

  const gaps = input.gapMm ? preset.gaps.map(() => input.gapMm as number) : preset.gaps;
  const system = glazingSystem(preset, input.gas ?? preset.gas, gaps);
  const cog = centerOfGlassU(system.layers, system.gaps, NFRC_WINTER);
  const hasCogOverride = input.uCenterOverride != null && Number.isFinite(input.uCenterOverride) && input.uCenterOverride > 0;
  const uCenter = hasCogOverride ? (input.uCenterOverride as number) : cog.U;
  const uEdge = edgeOfGlassU(input.spacerId, uCenter);

  const sightlines = frameSightlines(frame, type.id, type.operable);
  const geometry = productGeometry(type.id, width, height, sightlines);
  if (!geometry || geometry.frameArea <= 0) return null;
  const hasUfOverride = !custom && input.uFrameOverride != null && Number.isFinite(input.uFrameOverride) && input.uFrameOverride > 0;
  const { value: uFrame, spacerShare } = hasUfOverride
    ? { value: input.uFrameOverride as number, spacerShare: 0 }
    : frameUFactor({ frame, operable: type.operable, panes: preset.lites.length, spacer: input.spacerId, geometry, uCenter, uEdge });

  const iguThicknessMm = glazingThicknessMm(preset, input.gapMm);
  const pocketFit: PocketFit = frame.pocket
    ? iguThicknessMm <= frame.pocket.stdMm
      ? "standard-bead"
      : iguThicknessMm <= frame.pocket.maxMm
        ? "custom-bead"
        : "exceeds-pocket"
    : null;

  const shgcCenter = input.shgcOverride ?? preset.shgc;
  const vtCenter = input.vtOverride ?? preset.vt;
  const shgcFrame = (FRAME_ABSORPTANCE * uFrame) / SUMMER_H_OUT;
  const whole = wholeProduct({ geometry, uFrame, uEdge, uCenter, shgcCenter, vtCenter, shgcFrame });

  const dT = NFRC_WINTER.tIn - NFRC_WINTER.tOut;
  const edgeTemp = NFRC_WINTER.tIn - (uEdge * dT) / cog.hIn;

  let iso: NaResult["iso"] = null;
  if (frame.isoUf) {
    const ug = en673Ug(system.layers, system.gaps);
    if (ug != null) {
      const psi = NA_SPACERS[input.spacerId].isoPsi;
      const uw = (frame.isoUf * geometry.frameArea + ug * geometry.glassArea + psi * geometry.perimeter) / geometry.area;
      iso = { ug, psi, uw };
    }
  }

  return {
    type,
    preset,
    frame,
    geometry,
    sightlines,
    iguThicknessMm,
    pocketFit,
    cog,
    uCenter,
    uEdge,
    uFrame,
    frameSpacerShare: spacerShare,
    U: whole.U,
    SHGC: whole.SHGC,
    VT: whole.VT,
    shgcCenter,
    vtCenter,
    shgcFrame,
    energyRating: type.energyRating ? energyRating(round(whole.SHGC, 2), round(whole.U, 2), round(input.airLeakage, 1)) : null,
    heat: whole.heat,
    condensation: {
      centerTemp: cog.tInside,
      edgeTemp,
      centerRh: condensationOnsetRh(cog.tInside, NFRC_WINTER.tIn),
      edgeRh: condensationOnsetRh(edgeTemp, NFRC_WINTER.tIn),
    },
    iso,
  };
}
