import { toIP, toSI } from "./glazingThermal";
import type { ProductGeometry, ProductTypeId } from "./naWindow";

/**
 * Spacer and frame libraries for the North American screen.
 *
 * Edge of glass: the ASHRAE correlation U_e = A + B·U_c + C·U_c² (Arasteh,
 * 1989), printed in the 1993 ASHRAE Handbook—Fundamentals, Chapter 27, Eq. 3
 * and Table 1, in Btu/h·ft²·°F. Later editions keep only the 63.5 mm band.
 * The 1993 text places steel spacers between the metal and insulating curves.
 *
 * Frames: representative frame U-factors from ASHRAE Handbook—Fundamentals
 * (2021 and 2025), Chapter 15, Table 1, by spacer type and pane count. F1 FRP
 * frames have EN ISO 10077-2 values; they are converted to the NFRC basis by
 * adding the part of the ISO edge loss Ψ·l_g that the NFRC edge-of-glass band
 * does not already count (NFRC rates the frame with the glazing in place, ISO
 * with an insulating panel and puts the spacer loss in Ψ).
 */

export type SpacerId = "aluminum" | "steel" | "insulating" | "tps";

export type EogCoefficients = { A: number; B: number; C: number };

export type NaSpacer = {
  label: string;
  note: string;
  /** ASHRAE edge-of-glass correlation coefficients, I-P */
  eog: EogCoefficients;
  /** ASHRAE Table 1 frame column used for this spacer */
  frameColumn: "metal" | "insulated" | "between";
  /** EN ISO 10077-1 linear thermal transmittance for the same spacer in an FRP (PVC-like) frame, W/(m·K) */
  isoPsi: number;
};

const METAL: EogCoefficients = { A: 0.223, B: 0.842, C: -0.153 };
const INSULATING: EogCoefficients = { A: 0.12, B: 0.682, C: 0.244 };
const BETWEEN: EogCoefficients = { A: (METAL.A + INSULATING.A) / 2, B: (METAL.B + INSULATING.B) / 2, C: (METAL.C + INSULATING.C) / 2 };
const TPS_ULTRA: EogCoefficients = { A: 0.095, B: 0.72, C: 0.22 };

export const NA_SPACERS: Record<SpacerId, NaSpacer> = {
  aluminum: {
    label: "Aluminum box spacer",
    note: "Conventional metal spacer: ASHRAE metal curve",
    eog: METAL,
    frameColumn: "metal",
    isoPsi: 0.08,
  },
  steel: {
    label: "Stainless steel warm-edge spacer",
    note: "Thin-wall stainless or steel U-channel: midway between the ASHRAE metal and insulating curves",
    eog: BETWEEN,
    frameColumn: "between",
    isoPsi: 0.06,
  },
  insulating: {
    label: "Non-metallic spacer (Super Spacer, silicone foam)",
    note: "Structural silicone or closed-cell foam: ASHRAE insulating curve",
    eog: INSULATING,
    frameColumn: "insulated",
    isoPsi: 0.04,
  },
  tps: {
    label: "Premium thermoplastic / composite spacer (TPS, Swisspacer)",
    note: "Ultra-low-conductivity passive-house warm edge",
    eog: TPS_ULTRA,
    frameColumn: "insulated",
    isoPsi: 0.026,
  },
};

/** Edge-of-glass U-factor in W/(m²·K) from the center-of-glass value in W/(m²·K). */
export function edgeOfGlassU(spacer: SpacerId, uCenterSI: number): number {
  const { A, B, C } = NA_SPACERS[spacer].eog;
  const u = toIP(uCenterSI);
  return toSI(A + B * u + C * u * u);
}

type PaneValues = { double: number; triple: number };
type TableColumns = { metal: PaneValues; insulated: PaneValues };

export type NaFrame = {
  id: string;
  label: string;
  group: "F1 FRP" | "Comparison" | "Custom";
  /** Profile frame depth, mm */
  depthMm?: number;
  /** Standard glazing bead max thickness and new custom bead max pocket thickness, mm */
  pocket?: { stdMm: number; maxMm: number };
  /** Visible face widths, mm: outer frame, sash or panel, fixed mullion */
  sight: { frame: number; sash: number; mullion: number };
  /** ASHRAE Table 1 frame U-factors, W/(m²·K) */
  ashrae?: { operable: TableColumns; fixed: TableColumns };
  /** EN ISO 10077-2 frame U-factor, W/(m²·K) (F1 frames) */
  isoUf?: number;
  /** Frame U-factor entered by the user (custom frame), W/(m²·K) */
  uFrame?: number;
  basis: string;
};

const ASHRAE_BASIS = "ASHRAE Handbook—Fundamentals Ch. 15, Table 1 representative value";
const F1_BASIS = "F1 estimate from the EN ISO 10077-2 frame value, not an NFRC rating";

const same = (double: number, triple: number): PaneValues => ({ double, triple });

export const NA_FRAMES: readonly NaFrame[] = [
  { id: "frp-70", label: "F1 FRP 70 series (70 mm, 3-chamber)", group: "F1 FRP", depthMm: 70, pocket: { stdMm: 36, maxMm: 54 }, sight: { frame: 58, sash: 58, mullion: 58 }, isoUf: 1.2, basis: F1_BASIS },
  { id: "frp-80", label: "F1 FRP 80 series (80 mm, 3-chamber)", group: "F1 FRP", depthMm: 80, pocket: { stdMm: 42, maxMm: 64 }, sight: { frame: 65, sash: 58, mullion: 65 }, isoUf: 1.0, basis: F1_BASIS },
  { id: "frp-85", label: "F1 FRP 85 series (85 mm, multi-chamber insulated)", group: "F1 FRP", depthMm: 85, pocket: { stdMm: 48, maxMm: 68 }, sight: { frame: 68, sash: 58, mullion: 68 }, isoUf: 0.92, basis: F1_BASIS },
  { id: "frp-90", label: "F1 FRP 90 series (90 mm, deep multi-chamber)", group: "F1 FRP", depthMm: 90, pocket: { stdMm: 54, maxMm: 74 }, sight: { frame: 72, sash: 58, mullion: 72 }, isoUf: 0.85, basis: F1_BASIS },
  { id: "frp-95", label: "F1 FRP 95 series (95 mm, passive-grade deep frame)", group: "F1 FRP", depthMm: 95, pocket: { stdMm: 60, maxMm: 78 }, sight: { frame: 76, sash: 58, mullion: 76 }, isoUf: 0.78, basis: F1_BASIS },
  { id: "frp-65", label: "F1 FRP 65 series (65 mm, 2-chamber)", group: "F1 FRP", depthMm: 65, pocket: { stdMm: 32, maxMm: 48 }, sight: { frame: 54, sash: 58, mullion: 54 }, isoUf: 1.4, basis: F1_BASIS },
  {
    id: "fg-generic", label: "Insulated fiberglass or vinyl (generic)", group: "Comparison", sight: { frame: 46, sash: 33, mullion: 46 }, basis: ASHRAE_BASIS,
    ashrae: { operable: { metal: same(1.87, 1.82), insulated: same(1.82, 1.48) }, fixed: { metal: same(1.87, 1.82), insulated: same(1.82, 1.48) } },
  },
  {
    id: "wood-vinyl", label: "Wood or vinyl (PVC)", group: "Comparison", sight: { frame: 41, sash: 30, mullion: 41 }, basis: ASHRAE_BASIS,
    ashrae: { operable: { metal: same(2.9, 2.73), insulated: same(2.78, 2.27) }, fixed: { metal: same(2.73, 2.38), insulated: same(2.38, 1.99) } },
  },
  {
    id: "clad-wood", label: "Aluminum-clad wood or reinforced vinyl", group: "Comparison", sight: { frame: 41, sash: 30, mullion: 41 }, basis: ASHRAE_BASIS,
    ashrae: { operable: { metal: same(3.29, 2.9), insulated: same(3.12, 2.73) }, fixed: { metal: same(2.9, 2.73), insulated: same(2.73, 2.5) } },
  },
  {
    id: "alu-tb", label: "Aluminum, thermally broken (9.5 mm break)", group: "Comparison", sight: { frame: 33, sash: 20, mullion: 33 }, basis: ASHRAE_BASIS,
    ashrae: { operable: { metal: same(5.22, 4.71), insulated: same(5.0, 4.37) }, fixed: { metal: same(6.42, 6.3), insulated: same(5.91, 5.79) } },
  },
  {
    id: "alu-nb", label: "Aluminum, no thermal break", group: "Comparison", sight: { frame: 33, sash: 5, mullion: 33 }, basis: ASHRAE_BASIS,
    ashrae: { operable: { metal: same(12.89, 12.49), insulated: same(12.89, 12.49) }, fixed: { metal: same(10.22, 9.88), insulated: same(10.22, 9.88) } },
  },
];

/** F1 sash or panel face width by product type, mm (the frame library's casement sash elsewhere). */
export const F1_SASH: Partial<Record<ProductTypeId, number>> = { slider: 70, "sliding-door": 70, door: 85, "door-double": 85 };

export function frameSightlines(frame: NaFrame, type: ProductTypeId, operable: boolean) {
  const sash = !operable ? 0 : frame.group === "F1 FRP" ? F1_SASH[type] ?? frame.sight.sash : frame.sight.sash;
  return { ...frame.sight, sash };
}

export type FrameUInput = {
  frame: NaFrame;
  operable: boolean;
  /** Number of glass layers */
  panes: number;
  spacer: SpacerId;
  geometry: ProductGeometry;
  uCenter: number;
  uEdge: number;
};

/** Frame U-factor on the NFRC basis, W/(m²·K), with the basis it came from. */
export function frameUFactor({ frame, operable, panes, spacer, geometry, uCenter, uEdge }: FrameUInput): { value: number; spacerShare: number } {
  if (frame.group === "Custom") return { value: frame.uFrame ?? 2, spacerShare: 0 };
  if (frame.ashrae) {
    const t = operable ? frame.ashrae.operable : frame.ashrae.fixed;
    const key = panes >= 3 ? "triple" : "double";
    const column = NA_SPACERS[spacer].frameColumn;
    const value = column === "between" ? (t.metal[key] + t.insulated[key]) / 2 : t[column][key];
    return { value, spacerShare: 0 };
  }
  const isoUf = frame.isoUf ?? 2;
  const edgeLoss = NA_SPACERS[spacer].isoPsi * geometry.perimeter;
  const countedInBand = (uEdge - uCenter) * geometry.edgeArea;
  const spacerShare = Math.max(0, edgeLoss - countedInBand) / geometry.frameArea;
  return { value: isoUf + spacerShare, spacerShare };
}
