// Post-and-rail comparison of common industrial handrail tubes in steel,
// aluminum and FRP, for /technology/industrial-handrail-systems.
//
// Same model as lib/guardrailLoads.ts: posts are cantilevers fixed at the
// base, the top rail spans simply between posts, and deflection includes the
// shear term. Section properties and material values come from the shared
// libraries, so the page cannot drift from the handrail load calculator
// (scripts/industrial-handrail-page.test.mjs checks the FRP rows against it).

import { DESIGN_MATERIALS, envFactor, flexuralStrength, shearModulus, type DesignMaterial } from "@/lib/frpDesignBasis";
import { calcArea, calcIx, calcShearArea, calcWx } from "@/lib/frpSectionProperties";
import { guardLoadCase, type TubeSection } from "@/lib/guardrailLoads";

export interface HandrailOption {
  id: string;
  label: string;
  tube: string;
  basis: string;
  section: TubeSection;
  material: DesignMaterial;
}

// ASTM A53 Grade B pipe: 35 ksi (240 MPa) minimum yield; E and density as the A36 row.
const A53_GRADE_B: DesignMaterial = { ...DESIGN_MATERIALS["steel-a36"], label: "Steel ASTM A53 Grade B", standard: "ASTM A53/A53M", sigma: 240 };
// NPS 1½ Schedule 40: 1.900 in outside diameter, 0.145 in wall.
const NPS_1_5_SCH_40: TubeSection = { shape: "round-tube", d: 48.26, t: 3.683 };

export const HANDRAIL_OPTIONS: readonly HandrailOption[] = [
  { id: "steel", label: "Steel pipe", tube: "1½ in Schedule 40, 48.3 × 3.7 mm", basis: "ASTM A53 Grade B, 240 MPa yield", section: NPS_1_5_SCH_40, material: A53_GRADE_B },
  { id: "aluminum", label: "Aluminum pipe", tube: "1½ in Schedule 40, 48.3 × 3.7 mm", basis: "6061-T6, 240 MPa yield, unwelded", section: NPS_1_5_SCH_40, material: DESIGN_MATERIALS["alu-6061"] },
  { id: "frp-square", label: "FRP square tube", tube: "50 × 50 × 6.4 mm", basis: "EN 13706 E23 minimums, outdoor factor 0.85", section: { shape: "square-tube", d: 50, t: 6.4 }, material: DESIGN_MATERIALS["frp-e23"] },
  { id: "frp-round", label: "FRP round tube", tube: "50 × 5 mm", basis: "EN 13706 E23 minimums, outdoor factor 0.85", section: { shape: "round-tube", d: 50, t: 5 }, material: DESIGN_MATERIALS["frp-e23"] },
];

export const COMPARISON_SPACING_MM = 1500;

function respond(option: HandrailOption, forceKn: number, heightMm: number, spacingMm: number) {
  const { shape, d, t } = option.section;
  const I = calcIx(shape, d, d, t, t);
  const W = calcWx(I, d, shape, d, t);
  const Av = calcShearArea(shape, d, d, t, t);
  const E = option.material.E * 1000;
  const G = shearModulus(option.material) * 1000;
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
      /** One post plus top and middle rail, per metre of straight run; no fittings, toe board or bases. */
      runKgPerM: (kgPerM * (oshaHeight + 2 * spacingMm)) / spacingMm,
      oshaStressMPa: oshaResult.postStressMPa,
      /** Characteristic strength ÷ stress at the post base under 200 lb. */
      strengthRatio: strength / oshaResult.postStressMPa,
      oshaDeflectionMm: oshaResult.deflectionMm,
      isoDeflectionMm: isoResult.deflectionMm,
    };
  });
}
