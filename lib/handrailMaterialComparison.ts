// Post-and-rail comparison of common industrial handrail tubes in carbon steel,
// aluminum, 316 stainless steel and pultruded FRP, plus FRP post-sizing
// sensitivity, for /technology/industrial-handrail-systems.
//
// Same model as lib/guardrailLoads.ts: posts are cantilevers fixed at the
// base, the top rail spans simply between posts, and deflection includes the
// shear term. Section properties and material values come from the shared
// libraries, so the page cannot drift from the handrail load calculator
// (scripts/industrial-handrail-page.test.mjs checks the FRP rows against it).

import { DESIGN_MATERIALS, envFactor, flexuralStrength, shearModulus, type DesignMaterial } from "@/lib/frpDesignBasis";
import { calcArea, calcIx, calcShearArea, calcWx } from "@/lib/frpSectionProperties";
import { checkGuardrail, guardLoadCase, type TubeSection } from "@/lib/guardrailLoads";

export interface HandrailOption {
  id: string;
  label: string;
  tube: string;
  basis: string;
  section: TubeSection;
  material: DesignMaterial;
}

// ASTM A53 Grade B pipe: 35 ksi (240 MPa) minimum yield; E and density as the A36 row.
const A53_GRADE_B: DesignMaterial = {
  ...DESIGN_MATERIALS["steel-a36"],
  label: "Steel ASTM A53 Grade B",
  standard: "ASTM A53/A53M",
  sigma: 240,
};

// ASTM A312 TP316 austenitic stainless steel pipe: 30 ksi (205 MPa) minimum yield,
// E = 193 GPa, nu = 0.30, density = 8.00 g/cm³.
const STAINLESS_316: DesignMaterial = {
  ...DESIGN_MATERIALS["steel-a36"],
  label: "316 Stainless ASTM A312 TP316",
  standard: "ASTM A312/A312M TP316",
  E: 193,
  sigma: 205,
  density: 8.0,
};

// NPS 1½ Schedule 40: 1.900 in outside diameter, 0.145 in wall.
const NPS_1_5_SCH_40: TubeSection = { shape: "round-tube", d: 48.26, t: 3.683 };
const FRP_SQUARE_50: TubeSection = { shape: "square-tube", d: 50, t: 6.4 };
const FRP_ROUND_50: TubeSection = { shape: "round-tube", d: 50, t: 5 };

// Order note: steel and aluminum remain indices 0 and 1 for existing destructuring callers.
export const HANDRAIL_OPTIONS: readonly HandrailOption[] = [
  { id: "steel", label: "Carbon steel pipe", tube: "1½ in Schedule 40, 48.3 × 3.7 mm", basis: "ASTM A53 Grade B, 240 MPa yield", section: NPS_1_5_SCH_40, material: A53_GRADE_B },
  { id: "aluminum", label: "Aluminum pipe", tube: "1½ in Schedule 40, 48.3 × 3.7 mm", basis: "6061-T6, 240 MPa yield, unwelded", section: NPS_1_5_SCH_40, material: DESIGN_MATERIALS["alu-6061"] },
  { id: "stainless-316", label: "316 stainless pipe", tube: "1½ in Schedule 40, 48.3 × 3.7 mm", basis: "ASTM A312 TP316, 205 MPa yield", section: NPS_1_5_SCH_40, material: STAINLESS_316 },
  { id: "frp-square", label: "FRP square tube", tube: "50 × 50 × 6.4 mm", basis: "EN 13706 E23 minimums, outdoor factor 0.85", section: FRP_SQUARE_50, material: DESIGN_MATERIALS["frp-e23"] },
  { id: "frp-round", label: "FRP round tube", tube: "50 × 5 mm", basis: "EN 13706 E23 minimums, outdoor factor 0.85", section: FRP_ROUND_50, material: DESIGN_MATERIALS["frp-e23"] },
];

export const COMPARISON_SPACING_MM = 1500;

function respond(option: HandrailOption, forceKn: number, heightMm: number, spacingMm: number) {
  const { shape, d, t } = option.section;
  const I = calcIx(shape, d, d, t, t);
  const W = calcWx(I, d, shape, d, t);
  const Av = calcShearArea(shape, d, d, t, t);
  const E = (option.material.group === "FRP" ? envFactor("outdoor").stiffness : 1) * option.material.E * 1000;
  const G = (option.material.group === "FRP" ? envFactor("outdoor").stiffness : 1) * shearModulus(option.material) * 1000;
  const cantilever = (kn: number) => ((kn * 1000 * heightMm ** 3) / (3 * E * I)) * (1 + (3 * E * I) / (G * Av * heightMm ** 2));
  const railMid = ((forceKn * 1000 * spacingMm ** 3) / (48 * E * I)) * (1 + (12 * E * I) / (G * Av * spacingMm ** 2));
  return {
    postStressMPa: (forceKn * 1000 * heightMm) / W,
    deflectionMm: Math.max(cantilever(forceKn), cantilever(forceKn / 2) + railMid),
  };
}

export function compareHandrailOptions(spacingMm = COMPARISON_SPACING_MM) {
  const osha = guardLoadCase("us-osha")!;
  const iso = guardLoadCase("eu-iso14122")!;
  const oshaHeight = osha.defaultHeightMm!;
  return HANDRAIL_OPTIONS.map((option) => {
    const { shape, d, t } = option.section;
    const kgPerM = (calcArea(shape, d, d, t, t) * option.material.density) / 1000;
    const oshaResult = respond(option, osha.pointKn!, oshaHeight, spacingMm);
    const isoResult = respond(option, iso.pointPerSpacingKnPerM! * (spacingMm / 1000), iso.heightMinMm!, spacingMm);
    const strength = flexuralStrength(option.material) * (option.material.group === "FRP" ? envFactor("outdoor").factor : 1);
    return {
      ...option,
      kgPerM,
      /** One post plus top and middle rail, per meter of straight run; no fittings, toe board or bases. */
      runKgPerM: (kgPerM * (oshaHeight + 2 * spacingMm)) / spacingMm,
      oshaStressMPa: oshaResult.postStressMPa,
      /** Characteristic strength ÷ stress at the post base under 200 lb. */
      strengthRatio: strength / oshaResult.postStressMPa,
      oshaDeflectionMm: oshaResult.deflectionMm,
      isoDeflectionMm: isoResult.deflectionMm,
    };
  });
}

export interface FrpPostSizingCase {
  id: string;
  label: string;
  postLabel: string;
  railLabel: string;
  spacingMm: number;
  post: TubeSection;
  rail: TubeSection;
  runKgPerM: number;
  oshaDeflectionMm: number;
  oshaFactoredUtilisationPct: number;
  oshaCapacityRatio: number;
  isoDeflectionMm: number;
  isoPassesDeflection: boolean;
  serviceBaseMomentKnm: number;
  factoredBaseMomentKnm: number;
}

const FRP_POST_SIZING_CONFIGS: readonly {
  id: string;
  label: string;
  postLabel: string;
  railLabel: string;
  spacingMm: number;
  post: TubeSection;
  rail: TubeSection;
}[] = [
  {
    id: "sq50-1500",
    label: "Catalog square post at 1,500 mm",
    postLabel: "50 × 50 × 6.4 mm",
    railLabel: "50 × 50 × 6.4 mm",
    spacingMm: 1500,
    post: FRP_SQUARE_50,
    rail: FRP_SQUARE_50,
  },
  {
    id: "sq50-1200",
    label: "Catalog square post at 1,200 mm",
    postLabel: "50 × 50 × 6.4 mm",
    railLabel: "50 × 50 × 6.4 mm",
    spacingMm: 1200,
    post: FRP_SQUARE_50,
    rail: FRP_SQUARE_50,
  },
  {
    id: "sq60-1500",
    label: "Stepped-up 60 mm post at 1,500 mm",
    postLabel: "60 × 60 × 5 mm",
    railLabel: "50 × 50 × 6.4 mm",
    spacingMm: 1500,
    post: { shape: "square-tube", d: 60, t: 5 },
    rail: FRP_SQUARE_50,
  },
  {
    id: "sq75-1500",
    label: "Heavy-duty 75 mm post at 1,500 mm",
    postLabel: "75 × 75 × 6 mm",
    railLabel: "50 × 50 × 6.4 mm",
    spacingMm: 1500,
    post: { shape: "square-tube", d: 75, t: 6 },
    rail: FRP_SQUARE_50,
  },
];

/**
 * Evaluates four FRP post-and-rail arrangements directly through checkGuardrail()
 * so engineers see how tighter post spacing or a larger post section controls
 * top-rail deflection and LRFD post-base utilization.
 */
export function compareFrpPostSizing(): FrpPostSizingCase[] {
  const frpDensity = DESIGN_MATERIALS["frp-e23"].density;
  return FRP_POST_SIZING_CONFIGS.map((cfg) => {
    const osha = checkGuardrail({
      caseId: "us-osha",
      heightMm: 1067,
      spacingMm: cfg.spacingMm,
      post: cfg.post,
      rail: cfg.rail,
      materialId: "frp-e23",
      method: "lrfd-asce",
      envId: "outdoor",
    })!;
    const iso = checkGuardrail({
      caseId: "eu-iso14122",
      heightMm: 1100,
      spacingMm: cfg.spacingMm,
      post: cfg.post,
      rail: cfg.rail,
      materialId: "frp-e23",
      method: "lrfd-cents19101",
      envId: "outdoor",
    })!;
    const postKgPerM = (calcArea(cfg.post.shape, cfg.post.d, cfg.post.d, cfg.post.t, cfg.post.t) * frpDensity) / 1000;
    const railKgPerM = (calcArea(cfg.rail.shape, cfg.rail.d, cfg.rail.d, cfg.rail.t, cfg.rail.t) * frpDensity) / 1000;
    const runKgPerM = (postKgPerM * 1067) / cfg.spacingMm + 2 * railKgPerM;
    return {
      ...cfg,
      runKgPerM,
      oshaDeflectionMm: osha.deflectionMm,
      oshaFactoredUtilisationPct: Math.round(osha.post.utilisation * 100),
      oshaCapacityRatio: osha.post.capacityRatio,
      isoDeflectionMm: iso.deflectionMm,
      isoPassesDeflection: !iso.flags.deflectionExceeds,
      serviceBaseMomentKnm: osha.base.serviceMomentKnm,
      factoredBaseMomentKnm: osha.base.factoredMomentKnm,
    };
  });
}
