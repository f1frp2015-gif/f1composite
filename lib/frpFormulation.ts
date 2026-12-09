// Quick formulation presets for the density calculator: fiber type, fiber weight content and resin
// give a starting recipe and density. Constituent densities are editable assumptions, in g/cm³.
// Density by weight fractions: ρ = 1 / (w_f/ρ_f + (1 − w_f)/ρ_r), as on the page's formulation method.

export const FIBERS = [
  { id: "e-glass", label: "E-glass", density: 2.54 },
  { id: "basalt", label: "Basalt", density: 2.67 },
  { id: "carbon", label: "Carbon", density: 1.8 },
] as const;

export const RESINS = [
  { id: "polyester", label: "Isophthalic polyester", density: 1.2 },
  { id: "vinyl-ester", label: "Vinyl ester", density: 1.14 },
  { id: "epoxy", label: "Epoxy", density: 1.2 },
  { id: "polyurethane", label: "Polyurethane", density: 1.15 },
] as const;

export const FIBER_PERCENTS = [40, 50, 55, 60, 65, 70, 75, 80] as const;

export type FiberId = (typeof FIBERS)[number]["id"];
export type ResinId = (typeof RESINS)[number]["id"];

const fiberOf = (id: FiberId) => FIBERS.find((f) => f.id === id)!;
const resinOf = (id: ResinId) => RESINS.find((r) => r.id === id)!;

export function presetDensity(fiber: FiberId, weightPercent: number, resin: ResinId): number {
  const w = weightPercent / 100;
  return 1 / (w / fiberOf(fiber).density + (1 - w) / resinOf(resin).density);
}

/** Recipe rows in the calculator's constituent order: roving, mat, fabric, resin, filler. */
export function presetRows(fiber: FiberId, weightPercent: number, resin: ResinId) {
  const f = fiberOf(fiber);
  const r = resinOf(resin);
  return [
    { name: `${f.label} roving`, percent: String(weightPercent), density: String(f.density) },
    { name: `${f.label} mat`, percent: "0", density: String(f.density) },
    { name: `${f.label} fabric`, percent: "0", density: String(f.density) },
    { name: `Cured ${r.label.toLowerCase()}`, percent: String(100 - weightPercent), density: String(r.density) },
    { name: "Filler / additive", percent: "0", density: "2.41" },
  ];
}
