import { buildSpanTables, DESIGN_BASIS, SPANS_MM } from "@/lib/spanTables";
import { astmGfrpChartRows, metricGfrpChartRows, GFRP_CHART_DENSITY_GCM3, STEEL_DENSITY_GCM3 } from "@/lib/gfrpRebar";
import { gratingSpecificationsCsv } from "@/lib/gratingInquiry";
import { E17_MIN, E23_ISO_PUBLISHED, E23_MIN, PROPERTY_ROWS } from "@/lib/catalog/en13706";
import { BENCHMARK_TOLERANCE_PERCENT, runSectionPropertyBenchmarks } from "@/lib/frpCalculatorValidation";
import { e40ReportDate, e40Reports, e40TestMethod } from "@/content/data/e40Evidence";
import { evidenceRevision } from "@/content/data/engineeringEvidence";
import { DESIGN_MANUAL } from "@/content/data/designManual";
import { GRATING_MANUAL } from "@/content/data/gratingManual";
import { orgRef, SITE_URL, websiteRef } from "@/lib/seo";

/**
 * The site's tables as static CSV files under /downloads/data, plus the
 * schema.org Dataset that points at them. Static files (not /api routes,
 * which robots.txt disallows) let Google Dataset Search and ordinary search
 * fetch the data, and give engineers a file to cite.
 *
 * scripts/build-dataset-files.mjs writes each file from the builders below;
 * scripts/dataset-files.test.mjs fails when a committed file no longer matches
 * the data, so rerun the script after changing a table.
 */

export const DATA_DIR = "/downloads/data";
export const OPEN_DATA_LICENSE = "https://creativecommons.org/licenses/by/4.0/";
export const CATALOG_JSON_PATH = `${DATA_DIR}/f1-catalog.json`;

const fixed = (value: number, digits: number) => value.toFixed(digits);
const cell = (value: string | number) => {
  const text = String(value);
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
};
// UTF-8 BOM so Excel reads ×, Ø, ² correctly (same as the grating files).
const toCsv = (rows: (string | number)[][]) => "\uFEFF" + rows.map((row) => row.map(cell).join(",")).join("\r\n") + "\r\n";

function spanTablesCsv(): string {
  const spans = SPANS_MM.map((mm) => fixed(mm / 1000, 1));
  const header = [
    "family", "model", "depth_h_mm", "width_b_mm", "web_tw_mm", "flange_tf_mm", "published_mass_kg_per_m", "ix_cm4", "wx_cm3",
    ...spans.flatMap((m) => [`allowable_udl_${m}m_kn_per_m`, `governs_${m}m`]),
  ];
  const rows = buildSpanTables().flatMap((family) =>
    family.rows.map((row) => [
      family.id, row.model, row.dims.h, row.dims.b, row.dims.tw, row.dims.tf, row.weightKgPerM,
      fixed(row.IxMm4 / 1e4, 1), fixed(row.WxMm3 / 1e3, 2),
      ...row.cells.flatMap((c) => [fixed(c.w, 2), c.governs]),
    ]),
  );
  return toCsv([header, ...rows]);
}

function rebarSizeChartCsv(): string {
  const header = ["system", "designation", "diameter_mm", "diameter_in", "area_mm2", "area_in2", "gfrp_kg_per_m", "gfrp_lb_per_ft", "steel_kg_per_m", "steel_lb_per_ft", "closest_astm_designation"];
  const row = (system: string, r: ReturnType<typeof astmGfrpChartRows>[number], closest: string) => [
    system, r.designation, fixed(r.diameterMm, 1), fixed(r.diameterIn, 3), fixed(r.areaMm2, 1), fixed(r.areaIn2, 3),
    fixed(r.gfrpKgPerM, 3), fixed(r.gfrpLbPerFt, 3), fixed(r.steelKgPerM, 3), fixed(r.steelLbPerFt, 3), closest,
  ];
  return toCsv([
    header,
    ...astmGfrpChartRows().map((r) => row("ASTM D7957", r, r.designation)),
    ...metricGfrpChartRows().map((r) => row("Metric (F1 inquiry sizes)", r, r.closestAstm)),
  ]);
}

function e23LaminatePropertiesCsv(): string {
  const header = [
    "category",
    "property",
    "published_value",
    "en13706_e23_min",
    "en13706_e17_min",
    "unit",
    "test_method",
    "source_scope",
  ];
  const typicalKeys = new Set(["compressive_l_mpa", "barcol", "water_abs_pct"]);
  const e23Rows = PROPERTY_ROWS.map((row) => {
    const pub = E23_ISO_PUBLISHED[row.key as keyof typeof E23_ISO_PUBLISHED];
    const e23 = E23_MIN[row.key as keyof typeof E23_MIN];
    const e17 = E17_MIN[row.key as keyof typeof E17_MIN];
    const scope = typicalKeys.has(row.key)
      ? "Typical industry value pending F1 certified test data; not specified by EN 13706"
      : row.key === "shear_mpa"
        ? `F1 published general-purpose E23-ISO laminate (${DESIGN_MANUAL.code} Rev. ${DESIGN_MANUAL.revision}) above EN 13706-3:2002 Table 1 minimum`
        : `F1 published general-purpose E23-ISO laminate (${DESIGN_MANUAL.code} Rev. ${DESIGN_MANUAL.revision}); EN 13706-3:2002 Table 1 minimums`;
    return [
      "EN 13706 E23 laminate",
      row.label,
      typeof pub === "number" ? pub : String(pub),
      typeof e23 === "number" ? e23 : "Not specified",
      typeof e17 === "number" ? e17 : "Not specified",
      row.unit,
      row.method,
      scope,
    ];
  });
  const physicalRows: (string | number)[][] = [
    [
      "EN 13706 E23 laminate",
      "Density",
      E23_ISO_PUBLISHED.density_g_cm3,
      "Not specified",
      "Not specified",
      "g/cm³",
      "EN ISO 1183",
      `F1 published general-purpose E23-ISO laminate (${E23_ISO_PUBLISHED.resin})`,
    ],
    [
      "EN 13706 E23 laminate",
      "Glass content",
      E23_ISO_PUBLISHED.glass_content,
      "Not specified",
      "Not specified",
      "% by weight",
      "EN ISO 1172",
      `F1 published general-purpose E23-ISO laminate (${E23_ISO_PUBLISHED.resin})`,
    ],
  ];
  const sgsRows = e40Reports.map((report) => [
    "SGS full-section modulus report",
    `Full-section flexural modulus (spec ${report.specification}, specimen ${report.specimen})`,
    report.average,
    E23_MIN.e_l_gpa,
    E17_MIN.e_l_gpa,
    "GPa",
    e40TestMethod,
    `SGS ${report.reference} (${e40ReportDate}): specimens ${report.values.join("/")} GPa; span ${report.span} mm; sample-specific result, not EN 13706 E40 certification`,
  ]);
  return toCsv([header, ...e23Rows, ...physicalRows, ...sgsRows]);
}

function calculatorValidationBenchmarksCsv(): string {
  const header = [
    "benchmark_section",
    "shape",
    "h_mm",
    "b_mm",
    "tw_mm",
    "tf_mm",
    "expected_area_mm2",
    "engine_area_mm2",
    "area_error_percent",
    "expected_ix_mm4",
    "engine_ix_mm4",
    "ix_error_percent",
    "tolerance_percent",
    "status",
  ];
  const rows = runSectionPropertyBenchmarks().map((row) => [
    row.name,
    row.shape,
    row.h,
    row.b,
    row.tw,
    row.tf,
    fixed(row.expectedArea, 6),
    fixed(row.actualArea, 6),
    fixed(row.areaErrorPercent, 6),
    fixed(row.expectedIx, 6),
    fixed(row.actualIx, 6),
    fixed(row.ixErrorPercent, 6),
    fixed(BENCHMARK_TOLERANCE_PERCENT, 4),
    row.areaErrorPercent <= BENCHMARK_TOLERANCE_PERCENT && row.ixErrorPercent <= BENCHMARK_TOLERANCE_PERCENT ? "pass" : "fail",
  ]);
  return toCsv([header, ...rows]);
}

export interface DatasetFile {
  id: string;
  /** Public path of the CSV. */
  path: string;
  /** Page that shows the table and carries the Dataset markup. */
  pagePath: string;
  name: string;
  description: string;
  version: string;
  datePublished?: string;
  dateModified: string;
  measurementTechnique?: string;
  keywords: string[];
  variableMeasured: string[];
  csv: () => string;
}

export const DATASET_FILES: DatasetFile[] = [
  {
    id: "span-tables",
    path: `${DATA_DIR}/f1-frp-span-tables-allowable-uniform-load.csv`,
    pagePath: "/frp-span-tables",
    name: "FRP Profile Span Tables — Allowable Uniform Load (EN 13706 E23)",
    description: `Allowable service uniform load for the published F1 pultruded FRP I-beams, channels, square and rectangular tubes and round tubes at simple spans of 1–6 m, with the governing check. Basis: ${DESIGN_BASIS.material}; ${DESIGN_BASIS.method}; ${DESIGN_BASIS.environment}; ${DESIGN_BASIS.loadCase}; deflection ${DESIGN_BASIS.deflectionLimit}.`,
    version: `${DESIGN_MANUAL.code} Rev. ${DESIGN_MANUAL.revision}`,
    dateModified: "2026-11-08",
    keywords: ["FRP span table", "fiberglass beam span chart", "pultruded profile load table", "FRP I-beam span table", "FRP channel load capacity", "fiberglass tube span chart", "EN 13706 E23", "ASCE/SEI 74-23"],
    variableMeasured: ["Allowable uniform distributed load (kN/m)", "Governing check (deflection, bending or shear)", "Moment of inertia Ix (cm⁴)", "Section modulus Wx (cm³)", "Published mass (kg/m)"],
    csv: spanTablesCsv,
  },
  {
    id: "gfrp-rebar-size-chart",
    path: `${DATA_DIR}/gfrp-rebar-size-chart.csv`,
    pagePath: "/resources/gfrp-rebar-size-chart",
    name: "GFRP Rebar Size Chart — Nominal Diameter, Area and Weight",
    description: `Nominal diameter and area for ASTM D7957 GFRP bar designations No. 2–No. 10 and the metric diameters F1 quotes (Ø6–Ø36 mm), with weight per meter and per foot calculated from the nominal area at ${GFRP_CHART_DENSITY_GCM3} g/cm³ for GFRP and ${STEEL_DENSITY_GCM3} g/cm³ for steel.`,
    version: "2026-11",
    dateModified: "2026-11-14",
    keywords: ["GFRP rebar size chart", "fiberglass rebar weight per foot", "ASTM D7957 bar sizes", "GFRP bar area", "fiberglass rebar vs steel weight"],
    variableMeasured: ["Nominal diameter (mm, in)", "Nominal area (mm², in²)", "GFRP weight (kg/m, lb/ft)", "Steel weight of the same size (kg/m, lb/ft)"],
    csv: rebarSizeChartCsv,
  },
  {
    id: "molded-grating",
    path: `${DATA_DIR}/f1-molded-frp-grating-specifications.csv`,
    pagePath: "/products/molded-frp-grating",
    name: "Molded FRP Grating Specifications — Mesh, Depth, Weight and Open Area",
    description: "Nominal mesh designation, depth, bar top and bottom width, panel options, weight per square meter and open area for F1 molded FRP grating. Selection data; not a load table.",
    version: `${GRATING_MANUAL.code} Rev. ${GRATING_MANUAL.revision}`,
    dateModified: "2026-11-25",
    keywords: ["molded FRP grating specifications", "fiberglass grating weight per square meter", "FRP grating open area", "molded grating mesh sizes"],
    variableMeasured: ["Depth (mm)", "Bar width top / bottom (mm)", "Nominal weight (kg/m²)", "Open area (%)"],
    csv: () => gratingSpecificationsCsv("molded"),
  },
  {
    id: "pultruded-grating",
    path: `${DATA_DIR}/f1-pultruded-frp-grating-specifications.csv`,
    pagePath: "/products/frp-gratings",
    name: "Pultruded FRP Grating Specifications — Bar Type, Depth, Centers, Weight and Open Area",
    description: "Series family, bearing-bar type, depth, bearing-bar and cross-bar centers, weight per square meter and open area for F1 pultruded FRP grating. Selection data; not a load table.",
    version: `${GRATING_MANUAL.code} Rev. ${GRATING_MANUAL.revision}`,
    dateModified: "2026-11-25",
    keywords: ["pultruded FRP grating specifications", "I-bar T-bar fiberglass grating", "FRP grating bearing bar centers", "pultruded grating weight per square meter"],
    variableMeasured: ["Depth (mm)", "Bearing-bar center (mm)", "Cross-bar center (mm)", "Nominal weight (kg/m²)", "Open area (%)"],
    csv: () => gratingSpecificationsCsv("pultruded"),
  },
  {
    id: "e23-laminate-properties",
    path: `${DATA_DIR}/e23-laminate-properties.csv`,
    pagePath: "/resources/technical-data",
    name: "F1 Composite FRP Profile Technical Data — EN 13706 E23 Laminate & SGS Full-Section Modulus",
    description: "Published mechanical and physical properties for pultruded E-glass isophthalic polyester profiles alongside EN 13706-3 E23/E17 minimums and sample-specific SGS EN 13706-2 Annex D full-section modulus reports (40.8 and 41.5 GPa).",
    version: `${DESIGN_MANUAL.code} Rev. ${DESIGN_MANUAL.revision}`,
    dateModified: evidenceRevision,
    measurementTechnique:
      "EN 13706-2 and EN 13706-3 coupon and full-section test methods (EN ISO 527-4, EN ISO 14125, EN ISO 14130, EN ISO 604, EN ISO 1183, EN ISO 1172, ASTM D2583, EN 13706-2 Annex D)",
    keywords: [
      "FRP mechanical properties",
      "pultruded fiberglass specifications",
      "E-glass polyester data sheet",
      "EN 13706 Grade E23",
      "SGS full-section flexural modulus",
      "EN 13706-2 Annex D",
    ],
    variableMeasured: [
      ...PROPERTY_ROWS.map((row) => `${row.label}${row.unit ? ` (${row.unit})` : ""}`),
      "Density (g/cm³)",
      "Glass content (% by weight)",
      "Full-section flexural modulus (GPa)",
    ],
    csv: e23LaminatePropertiesCsv,
  },
  {
    id: "calculator-validation-benchmarks",
    path: `${DATA_DIR}/calculator-validation-benchmarks.csv`,
    pagePath: "/frp-profile-calculator/validation",
    name: "F1 Composite FRP Calculator Section-Property Validation Benchmarks",
    description: "Twelve reproducible closed-form section-property benchmarks (gross area A and strong-axis second moment of area Ix) across five pultruded profile families, verified against the production geometry engine at build time.",
    version: "1.0",
    datePublished: "2026-07-30",
    dateModified: "2026-07-30",
    measurementTechnique: "Closed-form geometry benchmark recomputed during static site generation",
    keywords: [
      "FRP section properties",
      "pultruded profile validation",
      "moment of inertia benchmark",
      "EN 13706",
      "ASCE/SEI 74-23",
    ],
    variableMeasured: ["Cross-sectional area A (mm²)", "Second moment of area Ix (mm⁴)", "Relative error (%)"],
    csv: calculatorValidationBenchmarksCsv,
  },
];

export function datasetFile(id: string): DatasetFile {
  const file = DATASET_FILES.find((item) => item.id === id);
  if (!file) throw new Error(`Unknown dataset ${id}`);
  return file;
}

export function datasetJsonPath(idOrFile: string | DatasetFile): string {
  const file = typeof idOrFile === "string" ? datasetFile(idOrFile) : idOrFile;
  return `${DATA_DIR}/${file.id}.json`;
}

function parseCsvRows(rawCsv: string): string[][] {
  const clean = rawCsv.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").trimEnd();
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"' && clean[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function coerceCellValue(raw: string): string | number {
  if (/^-?(?:0|[1-9]\d*)(?:\.\d+)?$/.test(raw)) {
    const n = Number(raw);
    if (Number.isFinite(n)) return n;
  }
  return raw;
}

/** Structured JSON representation of a static CSV dataset, derived from the same builder. */
export function datasetJsonPayload(id: string) {
  const file = datasetFile(id);
  const parsed = parseCsvRows(file.csv());
  // Grating specification CSVs start with 3 preamble lines followed by a blank row before the table header.
  const blankIdx = parsed.findIndex((r) => r.length === 0 || (r.length === 1 && r[0].trim() === ""));
  const preambleNotes =
    blankIdx > 0
      ? parsed.slice(0, blankIdx).map((r) => r.filter(Boolean).join(" — ")).filter(Boolean)
      : [];
  const headerIdx = blankIdx >= 0 ? blankIdx + 1 : 0;
  const columns = parsed[headerIdx] ?? [];
  const rows = parsed
    .slice(headerIdx + 1)
    .filter((cells) => cells.some((c) => c.trim() !== ""))
    .map((cells) =>
      Object.fromEntries(columns.map((col, idx) => [col, coerceCellValue(cells[idx] ?? "")])),
    );

  return {
    id: file.id,
    name: file.name,
    description: file.description,
    version: file.version,
    ...(file.datePublished ? { datePublished: file.datePublished } : {}),
    dateModified: file.dateModified,
    ...(file.measurementTechnique ? { measurementTechnique: file.measurementTechnique } : {}),
    ...(preambleNotes.length ? { notes: preambleNotes } : {}),
    license: OPEN_DATA_LICENSE,
    pageUrl: `${SITE_URL}${file.pagePath}`,
    csvUrl: `${SITE_URL}${file.path}`,
    jsonUrl: `${SITE_URL}${datasetJsonPath(file)}`,
    variableMeasured: file.variableMeasured,
    columns,
    rowCount: rows.length,
    rows,
  };
}

/** schema.org Dataset for a page that shows one of the tables, with both CSV and JSON distributions. */
export function datasetSchema(id: string) {
  const file = datasetFile(id);
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    "@id": `${SITE_URL}${file.pagePath}#dataset`,
    name: file.name,
    description: file.description,
    url: `${SITE_URL}${file.pagePath}`,
    version: file.version,
    ...(file.datePublished ? { datePublished: file.datePublished } : {}),
    dateModified: file.dateModified,
    ...(file.measurementTechnique ? { measurementTechnique: file.measurementTechnique } : {}),
    keywords: file.keywords,
    variableMeasured: file.variableMeasured,
    isPartOf: websiteRef,
    creator: orgRef,
    publisher: orgRef,
    license: OPEN_DATA_LICENSE,
    isAccessibleForFree: true,
    inLanguage: "en",
    distribution: [
      { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: `${SITE_URL}${file.path}` },
      { "@type": "DataDownload", encodingFormat: "application/json", contentUrl: `${SITE_URL}${datasetJsonPath(file)}` },
    ],
  };
}
