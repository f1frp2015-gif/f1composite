/**
 * Deterministic 1:1 AutoCAD R12 (AC1009) ASCII DXF cross-section generator
 * for F1 Composite pultruded FRP structural profiles (F1-STRUX).
 *
 * Supports both:
 *   1. Published catalog profiles by slug or model designation (e.g. "i-200x100x10")
 *   2. Custom parametric dimensions in millimeters (mm) or inches (in)
 *
 * Uses true CIRCLE entities for round tubes and solid rods, and closed LINE
 * segments on dedicated CAD layers (F1_OUTER, F1_INNER, F1_CENTER, F1_NOTES)
 * for rectilinear shapes so every CAD package (AutoCAD, BricsCAD, SolidWorks,
 * Rhino, FreeCAD, Fusion, QCAD) opens the file without version errors.
 */

import { company } from "@/content/data/company";
import { modelToSlug } from "@/lib/catalog/identity";
import type { Point } from "@/lib/catalog/section";
import {
  buildSection,
  computeProperties,
  designation as formatDesignation,
  SHAPES,
  type ParametricGeometry,
  type ShapeId,
} from "@/lib/catalog/shapes";
import { buildProducts, type StandardProfileProduct } from "@/lib/catalog/standardProfiles";

export type DxfUnit = "mm" | "in";

export interface DxfRequest {
  /** Optional catalog slug (e.g. "i-200x100x10") or model (e.g. "I 200x100x10"). */
  slug?: string;
  /** Parametric shape ID when generating from explicit dimensions. */
  shape?: ShapeId;
  /** Dimension values in the requested `unit` (or mm when `slug` is used). */
  dims?: Record<string, number>;
  /** Output CAD drawing unit: "mm" ($INSUNITS 4) or "in" ($INSUNITS 1). Defaults to "mm". */
  unit?: DxfUnit;
}

export interface GeneratedDxf {
  filename: string;
  dxf: string;
  unit: DxfUnit;
  shape: ShapeId;
  label: string;
  catalogSlug: string | null;
  publishedStaticDxfPath: string | null;
  dimsMm: Record<string, number>;
  dimsOutput: Record<string, number>;
  propertiesMm: {
    areaMm2: number;
    ixCm4: number;
    iyCm4: number;
    sxCm3: number;
    syCm3: number;
    rxMm: number;
    ryMm: number;
    nominalMassKgPerM: number;
    publishedMassKgPerM: number | null;
  };
}

const MM_PER_INCH = 25.4;
const NOMINAL_DENSITY_KG_M3 = 1900;

const SHAPE_ALIASES: Record<string, ShapeId> = {
  i_beam: "i_beam",
  "i-beam": "i_beam",
  ibeam: "i_beam",
  wf: "i_beam",
  channel: "channel",
  "u-channel": "channel",
  c_channel: "channel",
  angle: "angle",
  "l-angle": "angle",
  shs: "shs",
  "square-tube": "shs",
  square_tube: "shs",
  rhs: "rhs",
  "rect-tube": "rhs",
  rectangular_tube: "rhs",
  tube: "tube",
  "round-tube": "tube",
  round_tube: "tube",
  chs: "tube",
  rod: "rod",
  "round-rod": "rod",
  flat: "flat",
  "flat-bar": "flat",
  flat_bar: "flat",
  strip: "flat",
};

export function normalizeDxfShape(raw: string | null | undefined): ShapeId | null {
  if (!raw) return null;
  return SHAPE_ALIASES[raw.trim().toLowerCase()] ?? null;
}

export function findCatalogProductBySlugOrModel(query: string): {
  product: StandardProfileProduct;
  slug: string;
} | null {
  const cleaned = query.trim().toLowerCase();
  if (!cleaned) return null;
  const normalizedModel = cleaned.replace(/\s+/g, " ").replace(/x/g, "×");
  for (const product of buildProducts()) {
    const slug = modelToSlug(product.model);
    if (
      slug === cleaned ||
      product.model.toLowerCase() === cleaned ||
      product.model.toLowerCase() === normalizedModel
    ) {
      return { product, slug };
    }
  }
  return null;
}

function asciiClean(value: string): string {
  return value
    .replace(/[×✕]/g, "x")
    .replace(/[⌀∅Øø]/g, "DIA ")
    .replace(/[–—−]/g, "-")
    .replace(/[^\x20-\x7e]/g, "")
    .trim();
}

function fmtNum(value: number, decimals = 4): string {
  if (!Number.isFinite(value)) return "0";
  const rounded = Number(value.toFixed(decimals));
  return Object.is(rounded, -0) ? "0" : String(rounded);
}

function group(code: number, value: string | number): string {
  return `${code}\n${value}\n`;
}

function dxfLine(layer: string, x1: number, y1: number, x2: number, y2: number): string {
  return (
    group(0, "LINE") +
    group(8, layer) +
    group(10, fmtNum(x1, 6)) +
    group(20, fmtNum(y1, 6)) +
    group(30, 0) +
    group(11, fmtNum(x2, 6)) +
    group(21, fmtNum(y2, 6)) +
    group(31, 0)
  );
}

function dxfCircle(layer: string, cx: number, cy: number, radius: number): string {
  return (
    group(0, "CIRCLE") +
    group(8, layer) +
    group(10, fmtNum(cx, 6)) +
    group(20, fmtNum(cy, 6)) +
    group(30, 0) +
    group(40, fmtNum(radius, 6))
  );
}

function dxfText(layer: string, x: number, y: number, height: number, rawValue: string): string {
  const safe = asciiClean(rawValue);
  if (!safe) return "";
  return (
    group(0, "TEXT") +
    group(8, layer) +
    group(10, fmtNum(x, 6)) +
    group(20, fmtNum(y, 6)) +
    group(30, 0) +
    group(40, fmtNum(height, 4)) +
    group(1, safe) +
    group(50, 0)
  );
}

function dxfClosedRing(layer: string, points: readonly Point[], scale: number): string {
  const parts: string[] = [];
  for (let i = 0; i < points.length; i += 1) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[(i + 1) % points.length];
    parts.push(dxfLine(layer, x1 * scale, y1 * scale, x2 * scale, y2 * scale));
  }
  return parts.join("");
}

function validateShapeLogic(shape: ShapeId, dimsMm: Record<string, number>): string | null {
  for (const field of SHAPES[shape].fields) {
    const val = dimsMm[field.key];
    if (typeof val !== "number" || !Number.isFinite(val) || val <= 0) {
      return `Dimension ${field.key} (${field.label}) must be a positive finite number.`;
    }
    if (val > 5000) {
      return `Dimension ${field.key} (${field.label}) exceeds 5000 mm physical pultrusion range.`;
    }
  }
  switch (shape) {
    case "i_beam":
    case "channel":
      if (2 * dimsMm.tf >= dimsMm.H) return "Twice the flange thickness (2 * tf) must be less than depth H.";
      if (dimsMm.tw >= dimsMm.B) return "Web thickness (tw) must be less than flange width B.";
      return null;
    case "angle":
      if (dimsMm.t >= Math.min(dimsMm.a, dimsMm.b)) return "Leg thickness (t) must be less than both legs (a, b).";
      return null;
    case "shs":
      if (2 * dimsMm.t >= dimsMm.D) return "Twice the wall thickness (2 * t) must be less than outside width D.";
      return null;
    case "rhs":
      if (2 * dimsMm.t >= Math.min(dimsMm.H, dimsMm.B)) {
        return "Twice the wall thickness (2 * t) must be less than both H and B.";
      }
      return null;
    case "tube":
      if (2 * dimsMm.t >= dimsMm.OD) return "Twice the wall thickness (2 * t) must be less than outside diameter OD.";
      return null;
    case "rod":
    case "flat":
      return null;
  }
}

function coerceDimsForShape(shape: ShapeId, raw: Record<string, number>): Record<string, number> {
  const get = (...keys: string[]): number | undefined => {
    for (const k of keys) {
      const found = raw[k] ?? raw[k.toLowerCase()] ?? raw[k.toUpperCase()];
      if (typeof found === "number" && Number.isFinite(found)) return found;
    }
    return undefined;
  };

  switch (shape) {
    case "i_beam":
    case "channel": {
      const H = get("H", "h", "depth") ?? NaN;
      const B = get("B", "b", "width") ?? NaN;
      const tw = get("tw", "t", "web") ?? NaN;
      const tf = get("tf", "flange") ?? tw;
      return { H, B, tf, tw };
    }
    case "angle": {
      const a = get("a", "H", "h", "leg1") ?? NaN;
      const b = get("b", "B", "leg2") ?? a;
      const t = get("t", "tw", "thickness") ?? NaN;
      return { a, b, t };
    }
    case "shs": {
      const D = get("D", "H", "h", "B", "b", "side") ?? NaN;
      const t = get("t", "tw", "wall") ?? NaN;
      return { D, t };
    }
    case "rhs": {
      const H = get("H", "h", "depth") ?? NaN;
      const B = get("B", "b", "width") ?? NaN;
      const t = get("t", "tw", "wall") ?? NaN;
      return { H, B, t };
    }
    case "tube": {
      const OD = get("OD", "od", "D", "d", "H", "h") ?? NaN;
      const t = get("t", "tw", "wall") ?? NaN;
      return { OD, t };
    }
    case "rod": {
      const D = get("D", "d", "OD", "od", "H", "h") ?? NaN;
      return { D };
    }
    case "flat": {
      const H = get("H", "h", "width", "W", "w") ?? NaN;
      const B = get("B", "b", "t", "tw", "thickness") ?? NaN;
      return { H, B };
    }
  }
}

export function generateProfileDxf(req: DxfRequest): GeneratedDxf {
  const unit: DxfUnit = req.unit === "in" ? "in" : "mm";
  const scale = unit === "in" ? 1 / MM_PER_INCH : 1;

  let shape: ShapeId;
  let dimsMm: Record<string, number>;
  let catalogSlug: string | null = null;
  let publishedMassKgPerM: number | null = null;
  let label: string;

  if (req.slug) {
    const found = findCatalogProductBySlugOrModel(req.slug);
    if (!found) {
      throw new RangeError(`Unknown catalog profile slug or model "${req.slug}".`);
    }
    shape = found.product.geometry.shape as ShapeId;
    dimsMm = { ...found.product.geometry.dims };
    catalogSlug = found.slug;
    publishedMassKgPerM = found.product.weight;
    label = found.product.model;
  } else {
    if (!req.shape || !(req.shape in SHAPES)) {
      throw new RangeError("Provide a valid catalog `slug` or parametric `shape` (i_beam, channel, angle, shs, rhs, tube, rod, flat).");
    }
    shape = req.shape;
    const coerced = coerceDimsForShape(shape, req.dims ?? {});
    const toMm = unit === "in" ? MM_PER_INCH : 1;
    dimsMm = Object.fromEntries(Object.entries(coerced).map(([k, v]) => [k, v * toMm]));
    const err = validateShapeLogic(shape, dimsMm);
    if (err) throw new RangeError(err);
    const geoForLabel: ParametricGeometry = { kind: "parametric", shape, dims: dimsMm };
    label = formatDesignation(geoForLabel) ?? `${shape.toUpperCase()}`;
  }

  const logicError = validateShapeLogic(shape, dimsMm);
  if (logicError) throw new RangeError(logicError);

  const geoMm: ParametricGeometry = { kind: "parametric", shape, dims: dimsMm };
  const props = computeProperties(geoMm, NOMINAL_DENSITY_KG_M3);
  const section = buildSection(geoMm);

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x, y] of section.outer) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }

  const spanMm = Math.max(maxX - minX, maxY - minY, 10);
  const margin = spanMm * 0.35 * scale;
  const extMinX = minX * scale - margin;
  const extMinY = minY * scale - margin * 1.8;
  const extMaxX = maxX * scale + margin;
  const extMaxY = maxY * scale + margin;

  const entities: string[] = [];

  if (shape === "tube") {
    const outerR = (dimsMm.OD / 2) * scale;
    const innerR = (dimsMm.OD / 2 - dimsMm.t) * scale;
    entities.push(dxfCircle("F1_OUTER", 0, 0, outerR));
    entities.push(dxfCircle("F1_INNER", 0, 0, innerR));
  } else if (shape === "rod") {
    const outerR = (dimsMm.D / 2) * scale;
    entities.push(dxfCircle("F1_OUTER", 0, 0, outerR));
  } else {
    entities.push(dxfClosedRing("F1_OUTER", section.outer, scale));
    for (const hole of section.holes ?? []) {
      entities.push(dxfClosedRing("F1_INNER", hole, scale));
    }
  }

  // Centroid crosshair on F1_CENTER
  const cx = props.cx * scale;
  const cy = props.cy * scale;
  const crossHalf = Math.max(spanMm * 0.08 * scale, unit === "in" ? 0.08 : 2);
  entities.push(dxfLine("F1_CENTER", cx - crossHalf, cy, cx + crossHalf, cy));
  entities.push(dxfLine("F1_CENTER", cx, cy - crossHalf, cx, cy + crossHalf));

  // Engineering notes on F1_NOTES below section
  const textHeight = Math.max(spanMm * 0.045 * scale, unit === "in" ? 0.06 : 1.5);
  const lineStep = textHeight * 1.55;
  const noteX = minX * scale;
  const noteStartY = minY * scale - textHeight * 2.2;

  const dimsOutput = Object.fromEntries(
    Object.entries(dimsMm).map(([k, v]) => [k, Number((v * scale).toFixed(unit === "in" ? 4 : 2))]),
  );
  const dimText = Object.entries(dimsOutput)
    .map(([k, v]) => `${k}=${v}${unit}`)
    .join(" ");

  const massText =
    publishedMassKgPerM != null
      ? `PUBLISHED MASS=${publishedMassKgPerM} kg/m`
      : `NOMINAL MASS=${fmtNum(props.massPerMetre ?? 0, 2)} kg/m (AT 1.90 g/cm3)`;

  const notes = [
    `F1 COMPOSITE (${company.legalName.toUpperCase()}) - 1:1 NOMINAL SECTION`,
    `SECTION: ${asciiClean(label)} | UNITS: ${unit.toUpperCase()} (${dimText})`,
    `GEOMETRY: A=${fmtNum(props.A, 1)} mm2 | Ix=${fmtNum(props.Ix / 1e4, 2)} cm4 | Iy=${fmtNum(props.Iy / 1e4, 2)} cm4 | ${massText}`,
    "NOTE: SHARP-CORNERED NOMINAL GEOMETRY. DIE FILLETS & TOLERANCES PER ASTM D3917 / EN 13706-2 CONFIRMED ON APPROVED DRAWING.",
    "RFQ & SPECS: HTTPS://WWW.F1COMPOSITE.COM/CONTACT",
  ];

  notes.forEach((noteLine, idx) => {
    entities.push(dxfText("F1_NOTES", noteX, noteStartY - idx * lineStep, textHeight, noteLine));
  });

  const insUnits = unit === "in" ? 1 : 4; // AutoCAD: 1 = Inches, 4 = Millimeters
  const measurement = unit === "in" ? 0 : 1; // 0 = English, 1 = Metric

  const layerRecord = (name: string, color: number) =>
    group(0, "LAYER") +
    group(2, name) +
    group(70, 0) +
    group(62, color) +
    group(6, "CONTINUOUS");

  const dxf =
    group(0, "SECTION") +
    group(2, "HEADER") +
    group(9, "$ACADVER") +
    group(1, "AC1009") +
    group(9, "$INSUNITS") +
    group(70, insUnits) +
    group(9, "$MEASUREMENT") +
    group(70, measurement) +
    group(9, "$EXTMIN") +
    group(10, fmtNum(extMinX, 4)) +
    group(20, fmtNum(extMinY, 4)) +
    group(30, 0) +
    group(9, "$EXTMAX") +
    group(10, fmtNum(extMaxX, 4)) +
    group(20, fmtNum(extMaxY, 4)) +
    group(30, 0) +
    group(0, "ENDSEC") +
    group(0, "SECTION") +
    group(2, "TABLES") +
    group(0, "TABLE") +
    group(2, "LTYPE") +
    group(70, 1) +
    group(0, "LTYPE") +
    group(2, "CONTINUOUS") +
    group(70, 0) +
    group(3, "Solid line") +
    group(72, 65) +
    group(73, 0) +
    group(40, 0) +
    group(0, "ENDTAB") +
    group(0, "TABLE") +
    group(2, "LAYER") +
    group(70, 4) +
    layerRecord("F1_OUTER", 4) +
    layerRecord("F1_INNER", 3) +
    layerRecord("F1_CENTER", 8) +
    layerRecord("F1_NOTES", 7) +
    group(0, "ENDTAB") +
    group(0, "ENDSEC") +
    group(0, "SECTION") +
    group(2, "ENTITIES") +
    entities.join("") +
    group(0, "ENDSEC") +
    group(0, "EOF");

  const baseSlug =
    catalogSlug ??
    asciiClean(label)
      .toLowerCase()
      .replace(/[^a-z0-9.]+/g, "-")
      .replace(/\./g, "-")
      .replace(/^-|-$/g, "");

  const filename = `f1composite-${baseSlug}-1to1-${unit}.dxf`;

  return {
    filename,
    dxf,
    unit,
    shape,
    label,
    catalogSlug,
    publishedStaticDxfPath: catalogSlug ? `/cad/${catalogSlug}.dxf` : null,
    dimsMm,
    dimsOutput,
    propertiesMm: {
      areaMm2: Number(props.A.toFixed(2)),
      ixCm4: Number((props.Ix / 1e4).toFixed(2)),
      iyCm4: Number((props.Iy / 1e4).toFixed(2)),
      sxCm3: Number((props.Sx / 1e3).toFixed(2)),
      syCm3: Number((props.Sy / 1e3).toFixed(2)),
      rxMm: Number(props.rx.toFixed(2)),
      ryMm: Number(props.ry.toFixed(2)),
      nominalMassKgPerM: Number((props.massPerMetre ?? 0).toFixed(3)),
      publishedMassKgPerM,
    },
  };
}
