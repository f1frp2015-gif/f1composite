/**
 * Crawlable, deterministic Engineering Spec Sheet & Printable RFQ Brief builder
 * for all 114 published F1 Composite standard pultruded profiles (F1-STRUX).
 *
 * Exposes structured JSON, plain text, GFM Markdown, and printable HTML from
 * the exact same catalog, section engine, EN 13706 E23 laminate table, span
 * table, and company supply-term sources used across the site.
 */

import { company, companyStatements, moqText, supplyTerms, usdRange, weeks } from "@/content/data/company";
import { commercialFacts } from "@/content/data/engineeringEvidence";
import { CAD_SLUGS } from "@/lib/cadManifest";
import { E23_ISO_PUBLISHED, E23_MIN, PROPERTY_ROWS } from "@/lib/catalog/en13706";
import { PROFILE_FAMILIES } from "@/lib/catalog/profileFamilies";
import { computeProperties, dimensionRows, type ParametricGeometry, type ShapeId } from "@/lib/catalog/shapes";
import { findCatalogProductBySlugOrModel } from "@/lib/cadDxf";
import { buildRfqHref } from "@/lib/rfq";
import { SITE_URL } from "@/lib/seo";
import { buildSpanTables, DESIGN_BASIS, SPANS_MM } from "@/lib/spanTables";

export interface ProfileSpecSheetData {
  slug: string;
  model: string;
  productLine: "F1-STRUX";
  familyLabel: string;
  familyUrl: string;
  datasheetUrl: string;
  staticDxfUrl: string | null;
  dynamicDxfMmUrl: string;
  dynamicDxfInUrl: string;
  rfqUrl: string;
  dimensions: { symbol: string; label: string; mm: number; inches: number }[];
  publishedMassKgPerM: number;
  publishedMassLbPerFt: number;
  nominalGeometry: {
    areaMm2: number;
    areaIn2: number;
    ixCm4: number;
    ixIn4: number;
    iyCm4: number;
    iyIn4: number;
    wxCm3: number;
    wxIn3: number;
    wyCm3: number;
    wyIn3: number;
    rxMm: number;
    ryMm: number;
    torsionJcm4: number | null;
    note: string;
  };
  laminate: {
    standard: string;
    resin: string;
    glassContentPct: string;
    densityGcm3: number;
    rows: {
      property: string;
      publishedE23Iso: string | number;
      en13706E23Min: string | number;
      unit: string;
      method: string;
    }[];
  };
  spanLoads: {
    basis: string;
    cells: { spanM: number; allowableUdlKnPerM: number; governs: string }[];
  } | null;
  commercial: {
    exporter: string;
    relationship: string;
    moq: string;
    standardLengthM: number;
    catalogLeadTime: string;
    newDieLeadTime: string;
    dieCostSingleCavity: string;
    dieCostLargeMultiCavity: string;
    samplePolicy: string;
    responseCommitment: string;
    pricingBoundary: string;
    complianceBoundary: string;
    contactEmail: string;
    contactPhone: string;
  };
}

const KG_M_TO_LB_FT = 0.671968975;
const MM2_TO_IN2 = 1 / (25.4 * 25.4);
const MM4_TO_IN4 = 1 / 25.4 ** 4;
const MM3_TO_IN3 = 1 / 25.4 ** 3;

export function buildProfileSpecData(slugOrModel: string): ProfileSpecSheetData | null {
  const found = findCatalogProductBySlugOrModel(slugOrModel);
  if (!found) return null;
  const { product, slug } = found;
  const shape = product.geometry.shape as ShapeId;
  const geo: ParametricGeometry = { kind: "parametric", shape, dims: product.geometry.dims };
  const family = PROFILE_FAMILIES[shape];
  const props = computeProperties(geo);
  const dims = dimensionRows(geo).map((row) => ({
    symbol: row.symbol,
    label: row.label,
    mm: row.value,
    inches: Number((row.value / 25.4).toFixed(3)),
  }));

  const spanMatch = buildSpanTables()
    .flatMap((group) => group.rows)
    .find((row) => row.model === product.model);

  const rfqPath = buildRfqHref({
    source: "spec-sheet",
    product: family.label,
    productPath: family.url,
    specification: `${product.model} (${product.weight} kg/m)`,
  });

  return {
    slug,
    model: product.model,
    productLine: "F1-STRUX",
    familyLabel: family.label,
    familyUrl: `${SITE_URL}${family.url}`,
    datasheetUrl: `${SITE_URL}/datasheets/${slug}`,
    staticDxfUrl: CAD_SLUGS.has(slug) ? `${SITE_URL}/cad/${slug}.dxf` : null,
    dynamicDxfMmUrl: `${SITE_URL}/api/cad-dxf?slug=${encodeURIComponent(slug)}&unit=mm`,
    dynamicDxfInUrl: `${SITE_URL}/api/cad-dxf?slug=${encodeURIComponent(slug)}&unit=in`,
    rfqUrl: `${SITE_URL}${rfqPath}`,
    dimensions: dims,
    publishedMassKgPerM: product.weight,
    publishedMassLbPerFt: Number((product.weight * KG_M_TO_LB_FT).toFixed(3)),
    nominalGeometry: {
      areaMm2: Number(props.A.toFixed(1)),
      areaIn2: Number((props.A * MM2_TO_IN2).toFixed(3)),
      ixCm4: Number((props.Ix / 1e4).toFixed(2)),
      ixIn4: Number((props.Ix * MM4_TO_IN4).toFixed(3)),
      iyCm4: Number((props.Iy / 1e4).toFixed(2)),
      iyIn4: Number((props.Iy * MM4_TO_IN4).toFixed(3)),
      wxCm3: Number((props.Sx / 1e3).toFixed(2)),
      wxIn3: Number((props.Sx * MM3_TO_IN3).toFixed(3)),
      wyCm3: Number((props.Sy / 1e3).toFixed(2)),
      wyIn3: Number((props.Sy * MM3_TO_IN3).toFixed(3)),
      rxMm: Number(props.rx.toFixed(2)),
      ryMm: Number(props.ry.toFixed(2)),
      torsionJcm4: props.J != null ? Number((props.J / 1e4).toFixed(3)) : null,
      note: "Calculated from the nominal sharp-cornered cross-section. Die corner fillets and manufacturing tolerances follow ASTM D3917 or EN 13706-2 as confirmed on the approved quotation drawing.",
    },
    laminate: {
      standard: "EN 13706-3:2002 Grade E23",
      resin: E23_ISO_PUBLISHED.resin,
      glassContentPct: String(E23_ISO_PUBLISHED.glass_content),
      densityGcm3: Number(E23_ISO_PUBLISHED.density_g_cm3),
      rows: PROPERTY_ROWS.map((row) => {
        const pub = E23_ISO_PUBLISHED[row.key as keyof typeof E23_ISO_PUBLISHED];
        const min = E23_MIN[row.key as keyof typeof E23_MIN];
        return {
          property: row.label,
          publishedE23Iso: typeof pub === "number" ? pub : String(pub),
          en13706E23Min: typeof min === "number" ? min : "Not specified",
          unit: row.unit,
          method: row.method,
        };
      }),
    },
    spanLoads: spanMatch
      ? {
          basis: `${DESIGN_BASIS.material}; ${DESIGN_BASIS.method}; ${DESIGN_BASIS.environment}; ${DESIGN_BASIS.loadCase}; deflection limit ${DESIGN_BASIS.deflectionLimit}. Preliminary engineering screen only.`,
          cells: spanMatch.cells.map((c, idx) => ({
            spanM: Number((SPANS_MM[idx] / 1000).toFixed(1)),
            allowableUdlKnPerM: Number(c.w.toFixed(2)),
            governs: c.governs,
          })),
        }
      : null,
    commercial: {
      exporter: `${company.brand} (${company.legalName})`,
      relationship: companyStatements.relationship,
      moq: moqText,
      standardLengthM: supplyTerms.standardLengthM,
      catalogLeadTime: weeks(supplyTerms.catalogLeadTimeWeeks),
      newDieLeadTime: `${weeks(supplyTerms.newDieLeadTimeWeeks)} (including ${weeks(supplyTerms.dieManufactureWeeks)} die tooling)`,
      dieCostSingleCavity: usdRange(supplyTerms.dieCostUsd.singleCavity),
      dieCostLargeMultiCavity: usdRange(supplyTerms.dieCostUsd.largeOrMultiCavity),
      samplePolicy: supplyTerms.samplePolicy,
      responseCommitment: `Within ${supplyTerms.responseTime}`,
      pricingBoundary: commercialFacts.pricing,
      complianceBoundary: commercialFacts.compliance,
      contactEmail: company.contact.email,
      contactPhone: company.contact.phone,
    },
  };
}

export function buildProfileSpecMarkdown(spec: ProfileSpecSheetData): string {
  const dimLines = spec.dimensions
    .map((d) => `| ${d.symbol} | ${d.label} | ${d.mm} mm | ${d.inches} in |`)
    .join("\n");

  const propLines = [
    `| Published nominal mass | ${spec.publishedMassKgPerM} kg/m | ${spec.publishedMassLbPerFt} lb/ft | Published catalog |`,
    `| Cross-sectional area (A) | ${spec.nominalGeometry.areaMm2} mm² | ${spec.nominalGeometry.areaIn2} in² | Calculated nominal |`,
    `| Major-axis moment of inertia (Ix) | ${spec.nominalGeometry.ixCm4} cm⁴ | ${spec.nominalGeometry.ixIn4} in⁴ | Calculated nominal |`,
    `| Minor-axis moment of inertia (Iy) | ${spec.nominalGeometry.iyCm4} cm⁴ | ${spec.nominalGeometry.iyIn4} in⁴ | Calculated nominal |`,
    `| Major-axis section modulus (Wx) | ${spec.nominalGeometry.wxCm3} cm³ | ${spec.nominalGeometry.wxIn3} in³ | Calculated nominal |`,
    `| Minor-axis section modulus (Wy) | ${spec.nominalGeometry.wyCm3} cm³ | ${spec.nominalGeometry.wyIn3} in³ | Calculated nominal |`,
    `| Radius of gyration (rx / ry) | ${spec.nominalGeometry.rxMm} / ${spec.nominalGeometry.ryMm} mm | - | Calculated nominal |`,
  ].join("\n");

  const mechLines = spec.laminate.rows
    .map((r) => `| ${r.property} | ${r.publishedE23Iso} ${r.unit} | ${r.en13706E23Min}${typeof r.en13706E23Min === "number" ? ` ${r.unit}` : ""} | ${r.method} |`)
    .join("\n");

  const spanBlock = spec.spanLoads
    ? `\n## Preliminary Allowable Uniform Load (1.0 to 6.0 m Simple Span)\n\n${spec.spanLoads.basis}\n\n| Span (m) | Allowable UDL (kN/m) | Governing Check |\n| --- | --- | --- |\n${spec.spanLoads.cells.map((c) => `| ${c.spanM.toFixed(1)} | ${c.allowableUdlKnPerM.toFixed(2)} | ${c.governs} |`).join("\n")}\n`
    : "";

  return `# ${spec.model} Pultruded FRP Profile Engineering Brief (${spec.productLine})

- **Family**: [${spec.familyLabel}](${spec.familyUrl})
- **Datasheet URL**: ${spec.datasheetUrl}
- **1:1 CAD DXF (mm)**: ${spec.staticDxfUrl ?? spec.dynamicDxfMmUrl}
- **1:1 CAD DXF (in)**: ${spec.dynamicDxfInUrl}
- **RFQ URL**: ${spec.rfqUrl}

## Nominal Dimensions

| Symbol | Dimension | Metric | Imperial (approx.) |
| --- | --- | --- | --- |
${dimLines}

## Section Properties

| Property | SI Value | US Customary | Status |
| --- | --- | --- | --- |
${propLines}

> ${spec.nominalGeometry.note}

## Reference Laminate Data (${spec.laminate.standard})

- **Resin matrix**: ${spec.laminate.resin}
- **Glass content**: ${spec.laminate.glassContentPct}% by weight
- **Density**: ${spec.laminate.densityGcm3} g/cm³

| Property | F1 E23-ISO Published | EN 13706-3 E23 Minimum | Test Method |
| --- | --- | --- | --- |
${mechLines}
${spanBlock}
## Supply Terms & Quotation Checklist (${spec.commercial.exporter})

- **Corporate scope**: ${spec.commercial.relationship}
- **Minimum order quantity (MOQ)**: ${spec.commercial.moq}
- **Standard cut length**: ${spec.commercial.standardLengthM} m (5.8 m for 20 ft containers and 11.8 m for 40 ft containers available on request)
- **Production lead time**: ${spec.commercial.catalogLeadTime} (catalog / existing die); ${spec.commercial.newDieLeadTime} (new custom die)
- **Samples**: ${spec.commercial.samplePolicy}
- **Pricing & compliance**: ${spec.commercial.pricingBoundary} ${spec.commercial.complianceBoundary}
- **Direct sales & engineering contact**: ${spec.commercial.contactEmail} | ${spec.commercial.contactPhone} (response ${spec.commercial.responseCommitment.toLowerCase()})
`;
}

export function buildProfileSpecText(spec: ProfileSpecSheetData): string {
  return buildProfileSpecMarkdown(spec)
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)");
}

function esc(text: string | number): string {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildProfileSpecHtml(spec: ProfileSpecSheetData): string {
  const dimRows = spec.dimensions
    .map((d) => `<tr><td><strong>${esc(d.symbol)}</strong></td><td>${esc(d.label)}</td><td>${esc(d.mm)} mm</td><td>${esc(d.inches)} in</td></tr>`)
    .join("");

  const mechRows = spec.laminate.rows
    .map(
      (r) =>
        `<tr><td>${esc(r.property)}</td><td>${esc(r.publishedE23Iso)} ${esc(r.unit)}</td><td>${esc(r.en13706E23Min)}${typeof r.en13706E23Min === "number" ? ` ${esc(r.unit)}` : ""}</td><td>${esc(r.method)}</td></tr>`,
    )
    .join("");

  const spanSection = spec.spanLoads
    ? `<section><h2>Preliminary Allowable Uniform Load (Simple Span)</h2><p class="note">${esc(spec.spanLoads.basis)}</p><table><thead><tr><th>Span (m)</th><th>Allowable UDL (kN/m)</th><th>Governing Check</th></tr></thead><tbody>${spec.spanLoads.cells.map((c) => `<tr><td>${c.spanM.toFixed(1)}</td><td>${c.allowableUdlKnPerM.toFixed(2)}</td><td>${esc(c.governs)}</td></tr>`).join("")}</tbody></table></section>`
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, follow" />
  <link rel="canonical" href="${esc(spec.datasheetUrl)}" />
  <title>${esc(spec.model)} Pultruded FRP Engineering Brief | F1 Composite</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #111827; max-width: 900px; margin: 24px auto; padding: 0 20px; line-height: 1.5; font-size: 14px; }
    header { border-bottom: 2px solid #00A199; padding-bottom: 14px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap; }
    h1 { font-size: 22px; margin: 4px 0; }
    h2 { font-size: 16px; margin: 22px 0 8px; color: #0b2545; border-bottom: 1px solid #e5e7eb; padding-bottom: 4px; }
    .tag { font-family: monospace; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #007a74; font-weight: 700; }
    .actions { display: flex; gap: 8px; flex-wrap: wrap; }
    .btn { display: inline-block; padding: 6px 12px; border-radius: 6px; border: 1px solid #00A199; color: #007a74; text-decoration: none; font-weight: 600; font-size: 12px; background: #fff; cursor: pointer; }
    .btn-primary { background: #0b2545; border-color: #0b2545; color: #fff; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 13px; }
    th, td { border: 1px solid #e5e7eb; padding: 6px 10px; text-align: left; }
    th { background: #f8fafc; font-weight: 600; }
    .note { font-size: 12px; color: #4b5563; margin: 6px 0; }
    ul { padding-left: 18px; margin: 8px 0; }
    li { margin-bottom: 4px; }
    @media print { .actions { display: none; } body { margin: 0; max-width: none; } }
  </style>
</head>
<body>
  <header>
    <div>
      <div class="tag">${esc(spec.productLine)} · ${esc(spec.familyLabel)}</div>
      <h1>${esc(spec.model)} Pultruded FRP Engineering &amp; RFQ Brief</h1>
      <div class="note">${esc(spec.commercial.exporter)} · <a href="${esc(spec.datasheetUrl)}">${esc(spec.datasheetUrl)}</a></div>
    </div>
    <div class="actions">
      <button class="btn" onclick="window.print()">Print / Save PDF</button>
      <a class="btn" href="${esc(spec.staticDxfUrl ?? spec.dynamicDxfMmUrl)}">1:1 DXF (mm)</a>
      <a class="btn" href="${esc(spec.dynamicDxfInUrl)}">1:1 DXF (in)</a>
      <a class="btn btn-primary" href="${esc(spec.rfqUrl)}">Request RFQ Quote</a>
    </div>
  </header>

  <section>
    <h2>Nominal Cross-Section Dimensions &amp; Properties</h2>
    <table>
      <thead><tr><th>Symbol</th><th>Dimension</th><th>Metric</th><th>Imperial (approx.)</th></tr></thead>
      <tbody>${dimRows}</tbody>
    </table>
    <table>
      <thead><tr><th>Property</th><th>SI Value</th><th>US Customary</th><th>Basis</th></tr></thead>
      <tbody>
        <tr><td>Published mass</td><td>${esc(spec.publishedMassKgPerM)} kg/m</td><td>${esc(spec.publishedMassLbPerFt)} lb/ft</td><td>Published catalog</td></tr>
        <tr><td>Cross-sectional area (A)</td><td>${esc(spec.nominalGeometry.areaMm2)} mm²</td><td>${esc(spec.nominalGeometry.areaIn2)} in²</td><td>Calculated nominal</td></tr>
        <tr><td>Moment of inertia (Ix / Iy)</td><td>${esc(spec.nominalGeometry.ixCm4)} / ${esc(spec.nominalGeometry.iyCm4)} cm⁴</td><td>${esc(spec.nominalGeometry.ixIn4)} / ${esc(spec.nominalGeometry.iyIn4)} in⁴</td><td>Calculated nominal</td></tr>
        <tr><td>Section modulus (Wx / Wy)</td><td>${esc(spec.nominalGeometry.wxCm3)} / ${esc(spec.nominalGeometry.wyCm3)} cm³</td><td>${esc(spec.nominalGeometry.wxIn3)} / ${esc(spec.nominalGeometry.wyIn3)} in³</td><td>Calculated nominal</td></tr>
        <tr><td>Radius of gyration (rx / ry)</td><td>${esc(spec.nominalGeometry.rxMm)} / ${esc(spec.nominalGeometry.ryMm)} mm</td><td>-</td><td>Calculated nominal</td></tr>
      </tbody>
    </table>
    <p class="note">${esc(spec.nominalGeometry.note)}</p>
  </section>

  <section>
    <h2>Reference Laminate Mechanical Properties (${esc(spec.laminate.standard)})</h2>
    <p class="note">Resin: ${esc(spec.laminate.resin)} · Glass content: ${esc(spec.laminate.glassContentPct)}% by weight · Density: ${esc(spec.laminate.densityGcm3)} g/cm³</p>
    <table>
      <thead><tr><th>Property</th><th>F1 E23-ISO Published</th><th>EN 13706-3 E23 Minimum</th><th>Test Method</th></tr></thead>
      <tbody>${mechRows}</tbody>
    </table>
  </section>

  ${spanSection}

  <section>
    <h2>Supply Terms &amp; RFQ Checklist</h2>
    <ul>
      <li><strong>Exporter &amp; manufacturing network:</strong> ${esc(spec.commercial.relationship)}</li>
      <li><strong>Minimum order quantity (MOQ):</strong> ${esc(spec.commercial.moq)}</li>
      <li><strong>Standard length:</strong> ${esc(spec.commercial.standardLengthM)} m (5.8 m and 11.8 m container lengths available by quotation)</li>
      <li><strong>Lead times:</strong> ${esc(spec.commercial.catalogLeadTime)} catalog/existing die; ${esc(spec.commercial.newDieLeadTime)} new custom die</li>
      <li><strong>Samples:</strong> ${esc(spec.commercial.samplePolicy)}</li>
      <li><strong>Quotation &amp; evidence boundary:</strong> ${esc(spec.commercial.pricingBoundary)} ${esc(spec.commercial.complianceBoundary)}</li>
      <li><strong>Contact:</strong> ${esc(spec.commercial.contactEmail)} · ${esc(spec.commercial.contactPhone)} (${esc(spec.commercial.responseCommitment)})</li>
    </ul>
  </section>
</body>
</html>`;
}
