import { convertAll, formatValue, quantity } from "@/lib/unitConverter";

/**
 * One page per unit pair that people search for on its own ("msi to gpa",
 * "ksi to mpa"), at /tools/frp-unit-converter/<slug>. Every number comes from
 * the converter's own factors (lib/unitConverter.ts), and the FRP reference
 * values are the converter's examples for that quantity, so a page can never
 * disagree with the tool.
 */

export type ConversionQuantityId = "modulus" | "stress" | "mass-length" | "line-load" | "inertia" | "u-value";

export interface UnitConversionPage {
  slug: string;
  quantity: ConversionQuantityId;
  from: string;
  to: string;
  /** Values in the table, in the "from" unit. */
  values: readonly number[];
  /** One sentence on where the from-unit shows up. */
  context: string;
}

/**
 * Content date of the single-pair pages (expanded from 6 to 10 pairs on
 * 2026-11-28). Feeds the visible date, the JSON-LD dateModified and the
 * sitemap <lastmod>; change it when the pages or their values change.
 */
export const unitConversionPagesUpdated = "2026-12-25";

export const UNIT_CONVERSION_PAGES: readonly UnitConversionPage[] = [
  {
    slug: "msi-to-gpa",
    quantity: "modulus",
    from: "Msi",
    to: "GPa",
    values: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 10, 15, 20, 29, 30],
    context: "US data sheets give the elastic modulus of FRP, aluminum and steel in Msi (millions of psi); metric data sheets and EN 13706 use GPa.",
  },
  {
    slug: "gpa-to-msi",
    quantity: "modulus",
    from: "GPa",
    to: "Msi",
    values: [1, 5, 10, 15, 17, 20, 23, 25, 30, 35, 40, 50, 70, 100, 150, 200],
    context: "Converting a metric modulus, such as the 23 GPa EN 13706 E23 minimum, for comparison with a US data sheet that quotes Msi.",
  },
  {
    slug: "msi-to-mpa",
    quantity: "modulus",
    from: "Msi",
    to: "MPa",
    values: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 10, 15, 20, 29, 30],
    context: "Calculation software and Eurocode-style checks often take the modulus in MPa (N/mm²), while US data sheets give it in Msi.",
  },
  {
    slug: "msi-to-ksi",
    quantity: "modulus",
    from: "Msi",
    to: "ksi",
    values: [0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 10, 15, 20, 29, 30],
    context: "Both units are US customary: Msi is millions of psi and ksi thousands of psi, so a modulus in Msi times 1,000 is the same value in ksi.",
  },
  {
    slug: "ksi-to-mpa",
    quantity: "stress",
    from: "ksi",
    to: "MPa",
    values: [1, 2, 3, 4, 5, 10, 15, 20, 25, 30, 35, 40, 50, 60, 80, 100],
    context: "US data sheets and ASTM test reports give strengths in ksi; EN 13706, ISO test methods and metric design checks use MPa.",
  },
  {
    slug: "mpa-to-ksi",
    quantity: "stress",
    from: "MPa",
    to: "ksi",
    values: [5, 10, 25, 50, 75, 100, 150, 170, 200, 240, 250, 300, 350, 400, 500, 600],
    context: "Converting a metric strength, such as the 240 MPa EN 13706 E23 tensile minimum, for a US specification or submittal in ksi.",
  },
  {
    slug: "kg-m-to-lb-ft",
    quantity: "mass-length",
    from: "kg/m",
    to: "lb/ft",
    values: [0.25, 0.5, 1, 1.4, 2, 2.5, 3, 4, 5, 5.8, 7.5, 10, 12, 15, 20, 21.5],
    context: "Metric pultruded FRP catalogs list profile linear mass in kg/m; US drawings, freight schedules and structural bills of material use lb/ft.",
  },
  {
    slug: "kn-m-to-lb-ft",
    quantity: "line-load",
    from: "kN/m",
    to: "lbf/ft",
    values: [0.3, 0.5, 0.73, 0.74, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 15, 20],
    context: "Metric beam span tables and EN ISO 14122 guardrail checks express distributed line loads in kN/m; US calculations and IBC rules use lbf/ft (plf).",
  },
  {
    slug: "mm4-to-in4",
    quantity: "inertia",
    from: "mm4",
    to: "in4",
    values: [100000, 250000, 500000, 1000000, 2000000, 5000000, 10000000, 15000000, 22900000, 30000000, 40000000, 50000000, 75000000, 100000000, 150000000, 200000000],
    context: "Metric structural catalogs and CAD exports report second moment of area (Ix, Iy) in mm⁴; US deflection calculations and ASCE checks use in⁴.",
  },
  {
    slug: "w-m2k-to-btu",
    quantity: "u-value",
    from: "W/m2K",
    to: "Btu/hft2F",
    values: [0.5, 0.6, 0.7, 0.78, 0.8, 0.9, 1.0, 1.1, 1.22, 1.4, 1.6, 1.8, 2.0, 2.5, 3.0, 4.0],
    context: "EN ISO 10077-1 and Passive House window certificates give thermal transmittance (Uw, Uf) in W/(m²·K); North American U-factors use Btu/(h·ft²·°F).",
  },
];

const unit = (quantityId: string, id: string) => {
  const found = quantity(quantityId)?.units.find((u) => u.id === id);
  if (!found) throw new Error(`Unknown unit ${quantityId}/${id}`);
  return found;
};

/** Plain label without a trailing space-separated parenthetical: "Msi (10⁶ psi)" → "Msi", while keeping "W/(m²·K)". */
const short = (label: string) => label.replace(/\s+\([^)]*\)$/, "");

export function conversionPage(slug: string): UnitConversionPage | undefined {
  return UNIT_CONVERSION_PAGES.find((page) => page.slug === slug);
}

export const conversionPath = (slug: string) => `/tools/frp-unit-converter/${slug}`;

/** The converted value of `value` from one unit to another, with full precision. */
export function convertPair(page: UnitConversionPage, value: number, from = page.from, to = page.to): number {
  return convertAll(page.quantity, value, from).find((row) => row.unit.id === to)?.value ?? NaN;
}

const significant = (value: number, digits: number) => value.toLocaleString("en-US", { maximumSignificantDigits: digits });

/** Factor printed on the page: 1 from = factor to, to 7 significant figures (exact factors print as such). */
export function conversionFactor(page: UnitConversionPage): { forward: string; reverse: string } {
  return {
    forward: significant(convertPair(page, 1), 7),
    reverse: significant(convertPair(page, 1, page.to, page.from), 6),
  };
}

export function conversionLabels(page: UnitConversionPage) {
  return { from: short(unit(page.quantity, page.from).label), to: short(unit(page.quantity, page.to).label) };
}

/** Rounded for the table: 4 significant figures, never more than 3 decimals. */
export function tableValue(value: number): string {
  const rounded = Number(value.toPrecision(4));
  return formatValue(Math.abs(rounded) >= 1000 ? Math.round(rounded) : rounded);
}

/** The converter's reference FRP values for this quantity, in both units. */
export function referenceRows(page: UnitConversionPage) {
  const q = quantity(page.quantity);
  return (q?.examples ?? []).map((example) => {
    const fromValue = convertAll(page.quantity, example.value, example.unit).find((row) => row.unit.id === page.from)?.value ?? NaN;
    return { label: example.label, from: tableValue(fromValue), to: tableValue(convertPair(page, fromValue)) };
  });
}

export function conversionTitle(page: UnitConversionPage): string {
  const { from, to } = conversionLabels(page);
  if (page.quantity === "stress") {
    const withMaterials = `${from} to ${to} Converter & FRP / Steel Table (×${tableValue(convertPair(page, 1))})`;
    if (withMaterials.length <= 60) return withMaterials;
  }
  const full = `${from} to ${to} Converter: 1 ${from} = ${tableValue(convertPair(page, 1))} ${to}`;
  if (full.length <= 60) return full;
  const compact = `${from} to ${to} Converter (×${tableValue(convertPair(page, 1))})`;
  return compact.length <= 60 ? compact : `${from} to ${to} Converter`;
}

const DESCRIPTION_REFS: Record<ConversionQuantityId, string> = {
  modulus: "FRP and steel moduli",
  stress: "FRP E17/E23, A36 steel & 6061-T6 strengths",
  "mass-length": "FRP profile weights",
  "line-load": "IBC and UK guard line loads",
  inertia: "FRP I-beam inertia values",
  "u-value": "Passive House window U-values",
};

export function conversionDescription(page: UnitConversionPage): string {
  const { from, to } = conversionLabels(page);
  const { forward } = conversionFactor(page);
  const refs = DESCRIPTION_REFS[page.quantity];
  const range = `${formatValue(page.values[0])} to ${formatValue(page.values[page.values.length - 1])} ${from}`;
  const base = `Convert ${from} to ${to}: 1 ${from} = ${forward} ${to}, so multiply by ${forward}. Conversion table from ${range}, plus ${refs} in both units.`;
  if (base.length <= 160) return base;
  const mid = `Convert ${from} to ${to}: multiply by ${forward}. Conversion table from ${range}, plus ${refs} in both units.`;
  if (mid.length <= 160) return mid;
  return `Convert ${from} to ${to} (multiply by ${forward}). Reference table for ${range}, plus ${refs} in both units.`;
}
