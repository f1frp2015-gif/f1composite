import type { GasFill, GlassLayer, GasGap } from "./glazingThermal";

/**
 * North American glazing, spacer and frame libraries for the NFRC-style
 * screen. Center-of-glass U-factors are computed from these build-ups with the
 * ISO 15099 model; SHGC and VT are typical published center-of-glass values for
 * the stated build-up and coating class, to be replaced by the IGU supplier's
 * NFRC / IGDB data for a real rating.
 */

export type GasFillId = "air" | "ar90" | "ar95" | "kr90";
export const GAS_FILLS: Record<GasFillId, { label: string; fill: GasFill }> = {
  air: { label: "Air", fill: [{ gas: "air", fraction: 1 }] },
  ar90: { label: "Argon 90 %", fill: [{ gas: "argon", fraction: 0.9 }, { gas: "air", fraction: 0.1 }] },
  ar95: { label: "Argon 95 %", fill: [{ gas: "argon", fraction: 0.95 }, { gas: "air", fraction: 0.05 }] },
  kr90: { label: "Krypton 90 %", fill: [{ gas: "krypton", fraction: 0.9 }, { gas: "air", fraction: 0.1 }] },
};

export type CoatingId = "clear" | "hard-coat" | "single-silver" | "double-silver" | "triple-silver" | "room-side";
export const COATINGS: Record<CoatingId, { label: string; emissivity: number; note: string }> = {
  clear: { label: "Uncoated clear", emissivity: 0.84, note: "Float glass" },
  "hard-coat": { label: "Pyrolytic (hard-coat) low-e", emissivity: 0.15, note: "High solar gain; durable" },
  "single-silver": { label: "Single-silver high-solar-gain low-e", emissivity: 0.07, note: "Passive-solar coating favoured for Canadian Energy Ratings" },
  "double-silver": { label: "Double-silver low-e", emissivity: 0.04, note: "Moderate solar gain; the common US residential coating" },
  "triple-silver": { label: "Triple-silver low-e", emissivity: 0.02, note: "Low solar gain for cooling-dominated climates and commercial glazing" },
  "room-side": { label: "Room-side (surface 4 or 6) low-e", emissivity: 0.15, note: "Conductive-oxide coating on the indoor face; lowers U, colder glass outdoors" },
};

export type GlazingPreset = {
  id: string;
  label: string;
  group: "Double" | "Triple" | "Commercial";
  /** Glass thicknesses from outdoors, mm */
  lites: number[];
  /** Gap widths, mm */
  gaps: number[];
  gas: GasFillId;
  /** Low-e coatings keyed by surface number (#1 outdoors) */
  coatings: Partial<Record<number, CoatingId>>;
  /** Typical center-of-glass SHGC and VT for this build-up */
  shgc: number;
  vt: number;
  use: string;
};

export const GLAZING_PRESETS: readonly GlazingPreset[] = [
  { id: "dbl-clear", label: "Double clear, 3 / ½″ air / 3", group: "Double", lites: [3, 3], gaps: [12.7], gas: "air", coatings: {}, shgc: 0.76, vt: 0.81, use: "Baseline only; no current code accepts it" },
  { id: "dbl-pyro", label: "Double, pyrolytic (hard-coat) low-e #3, argon", group: "Double", lites: [3, 3], gaps: [12.7], gas: "ar90", coatings: { 3: "hard-coat" }, shgc: 0.75, vt: 0.77, use: "Highest solar gain; durable coating for passive-solar Canadian ratings" },
  { id: "dbl-hsg", label: "Double, high-solar-gain low-e #3, argon", group: "Double", lites: [3, 3], gaps: [12.7], gas: "ar90", coatings: { 3: "single-silver" }, shgc: 0.69, vt: 0.79, use: "Heating climates where solar gain raises the Canadian Energy Rating" },
  { id: "dbl-ds", label: "Double, double-silver low-e #2, argon", group: "Double", lites: [3, 3], gaps: [12.7], gas: "ar90", coatings: { 2: "double-silver" }, shgc: 0.41, vt: 0.72, use: "Mixed US climates: ENERGY STAR North-Central" },
  { id: "dbl-ts", label: "Double, triple-silver low-e #2, argon", group: "Double", lites: [3, 3], gaps: [12.7], gas: "ar90", coatings: { 2: "triple-silver" }, shgc: 0.27, vt: 0.65, use: "Cooling climates: IECC zones 0–3 and ENERGY STAR South-Central and Southern" },
  { id: "dbl-ts-rs", label: "Double, triple-silver #2 + room-side low-e #4, argon", group: "Double", lites: [3, 3], gaps: [12.7], gas: "ar90", coatings: { 2: "triple-silver", 4: "room-side" }, shgc: 0.27, vt: 0.63, use: "Reaches the ENERGY STAR Northern U-factor with two lites" },
  { id: "tri-hsg", label: "Triple, high-solar-gain low-e #2 and #5, argon", group: "Triple", lites: [3, 3, 3], gaps: [12.7, 12.7], gas: "ar90", coatings: { 2: "single-silver", 5: "single-silver" }, shgc: 0.56, vt: 0.7, use: "Canadian triple for a high Energy Rating" },
  { id: "tri-lsg", label: "Triple, triple-silver #2 + high-solar-gain #5, argon", group: "Triple", lites: [3, 3, 3], gaps: [12.7, 12.7], gas: "ar90", coatings: { 2: "triple-silver", 5: "single-silver" }, shgc: 0.25, vt: 0.57, use: "Cold climates with overheating risk; low SHGC for NBC 2025 at high FDWR" },
  { id: "tri-hsg-kr", label: "Triple, high-solar-gain low-e #2 and #5, krypton, narrow gaps", group: "Triple", lites: [3, 3, 3], gaps: [9.5, 9.5], gas: "kr90", coatings: { 2: "single-silver", 5: "single-silver" }, shgc: 0.56, vt: 0.7, use: "Slim triple units for 1-1/8″ glazing pockets" },
  { id: "tri-ph", label: "Triple, wide argon gaps, low-e #2 and #5 (passive house)", group: "Triple", lites: [4, 4, 4], gaps: [18, 18], gas: "ar90", coatings: { 2: "double-silver", 5: "single-silver" }, shgc: 0.4, vt: 0.6, use: "PHIUS and passive house projects" },
  { id: "com-ts", label: "Commercial 1″ unit, 6 / ½″ argon / 6, triple-silver #2", group: "Commercial", lites: [6, 6], gaps: [12.7], gas: "ar90", coatings: { 2: "triple-silver" }, shgc: 0.27, vt: 0.64, use: "Storefront, window wall and curtain wall" },
];

export function glazingSystem(preset: GlazingPreset, gas: GasFillId = preset.gas, gaps: number[] = preset.gaps): { layers: GlassLayer[]; gaps: GasGap[] } {
  const layers = preset.lites.map((mm, i) => {
    const front = preset.coatings[2 * i + 1];
    const back = preset.coatings[2 * i + 2];
    return {
      thickness: mm / 1000,
      emissFront: front ? COATINGS[front].emissivity : COATINGS.clear.emissivity,
      emissBack: back ? COATINGS[back].emissivity : COATINGS.clear.emissivity,
    };
  });
  return { layers, gaps: gaps.map((w) => ({ width: w / 1000, fill: GAS_FILLS[gas].fill })) };
}
