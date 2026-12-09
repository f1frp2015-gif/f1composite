// Standard-size library behind the density calculator: the published catalog sizes plus the
// additional standard sections, classified by category, deduplicated inside each unit system, with
// metric (mm) and inch (in) kept apart. Records never carry supplier, manufacturer or die data.

import { buildProducts } from "./catalog/standardProfiles";
import { catalogIdentity } from "./catalog/identity";
import { STANDARD_SIZE_SEED } from "../content/data/standardSizeSeed";

export type UnitSystem = "metric" | "inch";

export const CATEGORIES = [
  { id: "square-tube", label: "Square tube", shape: "rect-tube" },
  { id: "rectangular-tube", label: "Rectangular tube", shape: "rect-tube" },
  { id: "round-tube", label: "Round tube", shape: "round-tube" },
  { id: "rod", label: "Round rod", shape: "rod" },
  { id: "square-bar", label: "Square bar", shape: "flat" },
  { id: "flat", label: "Flat bar and strip", shape: "flat" },
  { id: "angle", label: "Angle", shape: "angle" },
  { id: "channel", label: "Channel", shape: "channel" },
  { id: "i-beam", label: "I-beam", shape: "i-beam" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];
export type CalcShape = (typeof CATEGORIES)[number]["shape"];

export interface SizeRecord {
  key: string;
  system: UnitSystem;
  category: CategoryId;
  shape: CalcShape;
  label: string;
  /** Dimensions in the record's own unit (mm for metric, in for inch). */
  h: number;
  b: number;
  t: number;
  tf: number;
  /** Datasheet slug when the size is a published catalog size. */
  datasheet?: string;
}

const MM_PER_IN = 25.4;

function frac(value: number): string {
  const whole = Math.floor(value + 1e-9);
  const rest = value - whole;
  if (rest < 1e-6) return String(whole);
  for (const den of [2, 4, 8, 16, 32, 64]) {
    const num = Math.round(rest * den);
    if (Math.abs(num / den - rest) < 1e-6) return whole ? `${whole}-${num}/${den}` : `${num}/${den}`;
  }
  return value.toFixed(3).replace(/0+$/, "");
}
const num = (v: number) => (Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2))));

function labelOf(system: UnitSystem, c: CategoryId, h: number, b: number, t: number, tf: number): string {
  const f = system === "inch" ? frac : num;
  const unit = system === "inch" ? " in" : " mm";
  const web = t !== tf ? ` (${f(t)} web)` : "";
  switch (c) {
    case "square-tube":
      return `${f(h)} × ${f(h)} × ${f(t)}${unit}`;
    case "rectangular-tube":
      return `${f(h)} × ${f(b)} × ${f(t)}${unit}`;
    case "round-tube":
      return system === "inch" ? `${f(h)} OD × ${f(h - 2 * t)} ID${unit}` : `Ø${f(h)} × ${f(t)}${unit}`;
    case "rod":
      return `Ø${f(h)}${unit}`;
    case "square-bar":
      return `${f(h)} square${unit}`;
    case "flat":
      return `${f(b)} × ${f(h)}${unit}`; // width × thickness
    case "angle":
      return `${f(h)} × ${f(b)} × ${f(t)}${unit}`;
    case "channel":
    case "i-beam":
      return `${f(h)} × ${f(b)} × ${f(tf)}${web}${unit}`;
  }
}

const shapeOf = (c: CategoryId): CalcShape => CATEGORIES.find((x) => x.id === c)!.shape;

/** Net section area in mm², the same formulas as the calculator (square corners). */
export function areaMm2(r: Pick<SizeRecord, "system" | "shape" | "h" | "b" | "t" | "tf">): number {
  const k = r.system === "inch" ? MM_PER_IN : 1;
  const [h, b, t, tf] = [r.h * k, r.b * k, r.t * k, r.tf * k];
  switch (r.shape) {
    case "rect-tube":
      return 2 * t * (h + b - 2 * t);
    case "round-tube":
      return Math.PI * t * (h - t);
    case "rod":
      return (Math.PI * h * h) / 4;
    case "flat":
      return h * b;
    case "angle":
      return t * (h + b - t);
    case "channel":
    case "i-beam":
      return 2 * b * tf + (h - 2 * tf) * t;
  }
}

/** Largest outside dimension in the record's unit. */
export const sizeOf = (r: Pick<SizeRecord, "h" | "b">) => Math.max(r.h, r.b);

const dedupeKey = (system: UnitSystem, c: CategoryId, h: number, b: number, t: number, tf: number) =>
  [system, c, ...[h, b, t, tf].map((v) => Math.round(v * (system === "inch" ? 1000 : 20)))].join("|");

function build(): SizeRecord[] {
  const out: SizeRecord[] = [];
  const seen = new Set<string>();
  const add = (system: UnitSystem, category: CategoryId, h: number, b: number, t: number, tf: number, datasheet?: string) => {
    const key = dedupeKey(system, category, h, b, t, tf);
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ key, system, category, shape: shapeOf(category), label: labelOf(system, category, h, b, t, tf), h, b, t, tf, datasheet });
  };

  // Published catalog sizes first, so a size listed in both places keeps its datasheet link.
  for (const p of buildProducts()) {
    const g = p.geometry;
    const d = g.dims;
    const slug = catalogIdentity(p.model, p.cat, d).slug;
    switch (p.cat) {
      case "i-beam":
        add("metric", "i-beam", d.H, d.B, d.tw, d.tf, slug);
        break;
      case "channel":
        add("metric", "channel", d.H, d.B, d.tw, d.tf, slug);
        break;
      case "angle":
        add("metric", "angle", Math.max(d.a, d.b), Math.min(d.a, d.b), d.t, 0, slug);
        break;
      case "square-tube":
        if (g.shape === "shs") add("metric", "square-tube", d.D, d.D, d.t, 0, slug);
        else add("metric", Math.abs(d.H - d.B) < 0.01 ? "square-tube" : "rectangular-tube", Math.max(d.H, d.B), Math.min(d.H, d.B), d.t, 0, slug);
        break;
      case "round-tube":
        add("metric", "round-tube", d.OD, 0, d.t, 0, slug);
        break;
      case "rod":
        add("metric", "rod", d.D, 0, 0, 0, slug);
        break;
      case "flat-bar":
        add("metric", "flat", d.B, d.H, 0, 0, slug); // h = thickness, b = width
        break;
      default:
        break;
    }
  }

  for (const [s, category, h, b, t, tf] of STANDARD_SIZE_SEED) {
    add(s === "m" ? "metric" : "inch", category as CategoryId, h, b, t, tf);
  }

  const order = (c: CategoryId) => CATEGORIES.findIndex((x) => x.id === c);
  return out.sort((x, y) => order(x.category) - order(y.category) || sizeOf(x) - sizeOf(y) || x.t - y.t);
}

export const SIZE_LIBRARY: readonly SizeRecord[] = build();

export const sizesFor = (system: UnitSystem) => SIZE_LIBRARY.filter((r) => r.system === system);

/** A record's dimensions in mm, as the calculator's input fields take them. */
export function toCalculatorValues(r: SizeRecord) {
  const k = r.system === "inch" ? MM_PER_IN : 1;
  const mm = (v: number) => String(Math.round(v * k * 1000) / 1000);
  return { h: mm(r.h), b: mm(r.b || r.h), t: mm(r.t || r.h), tf: mm(r.tf || r.t || r.h) };
}
