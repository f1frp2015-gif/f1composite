import { e40EvidenceHref, e40ReportDate, e40Reports, e40ReportScope, e40TestMethod } from "./e40Evidence";
import { pvFrameReports } from "./pvFrameEvidence";

/** Public document index. A listed file is not a blanket certification claim. */
export const evidenceRevision = "2026-12-11";

export const commercialFacts = {
  response: "We will acknowledge your requirements within one business day and confirm the next step. A formal quotation follows specification and delivery review.",
  pricing: "Pricing is confirmed against the section or assembly, resin, quantity, tooling, finishing, packing, destination and Incoterm. Calculator estimates are planning references, not offers.",
  availability: "Catalog dimensions identify standard section options, not live inventory. Confirm tooling, material, quantity and production timing in the quotation.",
  thermal: "Uf describes the frame, Ug the glazing and Uw the whole window. Compare values only for the stated window dimensions, glass, spacer, frame and calculation or test method. A component certificate does not cover every window configuration.",
  corrosion: "FRP avoids steel-like rusting, but chemical resistance depends on resin, medium, concentration, temperature and exposure. Confirm compatibility, surface protection and maintenance for the proposed application.",
  serviceLife: "Design life and maintenance depend on the material system, loads, exposure, connections and inspection plan. No universal service life or maintenance-free interval applies to the full catalog.",
  compliance: "Confirm the certificate holder, product or specimen, report number, method, date and scope. EN 13706 and ASTM D3917 are specification references, not proof of blanket certification. CE/UKCA documentation depends on the product, intended use and applicable assessment route.",
} as const;

export interface EvidenceRecord {
  id: string;
  title: string;
  kind: "Component certificate" | "Test report" | "Technical reference";
  reference: string;
  file: string;
  product: string;
  productLabel: string;
  scope: string;
  contextHref?: string;
}

export const engineeringEvidence: EvidenceRecord[] = [
  ...e40Reports.map((report): EvidenceRecord => ({
    id: report.id,
    title: `E40 evidence — SGS full-section test, ${report.average} GPa`,
    kind: "Test report",
    reference: report.reference,
    file: report.file,
    product: "/products/fiberglass-structural-shapes/frp-square-tube",
    productLabel: "Square and rectangular tubes",
    scope: e40ReportScope(report),
    contextHref: e40EvidenceHref,
  })),
  { id: "phi-2491wi03", title: "90-series GFRP window component certificate", kind: "Component certificate", reference: "PHI 2491wi03", file: "/downloads/phi-certificate-gfrp-90-series-2491wi03.pdf", product: "/products/frp-window-frames", productLabel: "FRP windows and doors", scope: "PHI 2491wi03 names Chongqing Xianju New Material Co., Ltd. and Fengdu Passive GFRP 90 Series. The stated configuration is cool-temperate, efficiency class phB, Uw 0.78 W/(m²·K) with Ug 0.70; valid until 31 December 2026. It is not Arctic-climate, PHIUS or blanket F1-window certification. Confirm the original and proposed configuration." },
  { id: "cabr-cgp-035", title: "3-Star Green Building Material certificate — GFRP windows", kind: "Component certificate", reference: "CABR-01(02)-(2023)-CGP-035", file: "/downloads/cabr-3star-green-building-certificate-gfrp-windows-cgp-035-original-zh.pdf", product: "/products/frp-window-frames", productLabel: "FRP windows and doors", scope: "CABR-01(02)-(2023)-CGP-035 (initial issue 2025-06-05 as CABR-01(02)-(2025)-CGP-035; surveillance reissue 2026-09-01, valid until 2030-06-04) names Chongqing Xianju New Material Co., Ltd. as applicant and producer and Chongqing Fengdu New Material Co., Ltd. as manufacturer. Covers 65, 70, 80 and 90-series inward-opening tilt-and-turn GFRP-PU windows at the 3-Star tier under T/CECS 10026-2019 with 5 + 1.14 PVB + 5 + 9 Ar + 5 Low-E + 9 Ar + 5 Low-E (mm) glazing for cold, hot-summer-cold-winter and hot-summer-warm-winter climate zones. It is a Chinese Green Building Material rating, not CE, NFRC or PHI certification." },
  { id: "intertek-turn-tilt", title: "Turn-and-tilt GFRP window test report", kind: "Test report", reference: "Intertek 240821010SHF-001", file: "/downloads/intertek-report-240821010SHF-001-turn-tilt-window.pdf", product: "/products/frp-window-frames", productLabel: "FRP windows and doors", scope: "AS 2047 testing of the identified window specimen. Match dimensions, glazing, hardware, pressure and test conditions before using the results." },
  { id: "intertek-sliding", title: "Lift-sliding GFRP door test report", kind: "Test report", reference: "Intertek 240821010SHF-002", file: "/downloads/intertek-report-240821010SHF-002-lift-sliding-door.pdf", product: "/products/frp-window-frames", productLabel: "FRP windows and doors", scope: "Historical 140 Series Lift-Sliding Door specimen, 3000 × 2400 mm, as named in Intertek 240821010SHF-002. The original report is preserved. It does not automatically cover the current 140 Series Compression-Seal Sliding Door; configuration equivalence requires technical verification." },
  { id: "structural-design", title: "FRP profile design manual", kind: "Technical reference", reference: "DOC-PF-2026-EN Rev. B", file: "/downloads/f1composite-frp-profile-design-manual-2026-rev-b.pdf", product: "/products/fiberglass-structural-shapes", productLabel: "Structural shapes", scope: "Revision B (October 2026), generated from the website's catalog, laminate and design-basis data: EN 13706 E23 laminate values beside the grade minimums, section properties of all 114 catalog sizes, allowable uniform loads to the published LRFD screening basis, application guides, durability stated by resin formulation, fabrication and inspection. A preliminary-sizing reference, not a project approval or batch certificate; it supersedes the withdrawn Rev. A." },
  { id: "pu-gf-data", title: "PU-GF pultruded profile mechanical data", kind: "Technical reference", reference: "PU-GF data sheet", file: "/downloads/f1composite-pu-gf-pultruded-mechanical-data.pdf", product: "/products/custom-pultruded-profiles", productLabel: "Custom pultrusions", scope: "The material system and methods identified in the sheet. Confirm whether each value is typical, measured or a design value before applying it to another laminate or section." },
  { id: "wind-laminate", title: "Wind-energy pultruded laminate data", kind: "Technical reference", reference: "GFRP and CFRP laminate data sheet", file: "/downloads/f1composite-wind-energy-pultruded-laminate-datasheet.pdf", product: "/products/wind-turbine-blade-panels", productLabel: "Wind turbine blade panels", scope: "The tested laminate and reinforcement described in the document. Fatigue and fiber-content results apply to the stated specimens, not all blade or spar-cap designs." },
  { id: "window-catalog", title: "Pultruded FRP window and door catalog", kind: "Technical reference", reference: "Window and door catalog", file: "/downloads/f1composite-frp-window-door-catalog.pdf", product: "/products/frp-window-frames", productLabel: "FRP windows and doors", scope: "Nine-series purchasing reference: 50, 55, 60, 65, 70, 80, 90 casement, 90 sliding and 140 compression-seal sliding. Covers separate profile and finished-unit procurement paths, updated profile codes and configuration-specific evidence boundaries. Confirm drawings, glazing, hardware and supply scope at quotation." },
  { id: "cabr-cfc-202532001", title: "Environmental impact & carbon footprint — GFRP profiles", kind: "Test report", reference: "CABR-CFC-01(02)-202532001", file: "/downloads/cabr-epd-carbon-footprint-gfrp-profiles-202532001-original-zh.pdf", product: "/pultruded-frp-profiles", productLabel: "Pultruded FRP profiles", scope: "CABR Certification Center product environmental impact analysis (GB/T 24025-2009, GB/T 32161-2015) and carbon-footprint calculation statement CABR-CFC-01(02)-202532001 (ISO 14067, PAS 2050), issued 2025-04-30 to Fengdu New Material (Yancheng) Co., Ltd. Functional unit: 1 metric ton (1 t) of pultruded GFRP composite profile (2024 production data). Cradle-to-gate total: 3,609.32 kg CO₂ eq./t (raw-material acquisition 3,354.34; manufacturing and transport 254.99), calculated from enterprise-supplied data. Not an EN 15804 or third-party verified per-m² window EPD." },
  ...pvFrameReports.map((report): EvidenceRecord => ({
    id: report.id,
    title: report.indexTitle,
    kind: "Test report",
    reference: `${report.issuer} ${report.reference}`,
    file: `/downloads/${report.file}`,
    product: "/products/frp-solar-mounting-systems",
    productLabel: "Solar mounting and PV frames",
    scope: report.indexScope,
    contextHref: "/products/frp-solar-mounting-systems#material-test-reports",
  })),
];

/** A result as printed in the original document, for the tested item only. */
export interface ReportedResult {
  /** Evidence record id; the table links to its card on the evidence page. */
  id: string;
  issuer: string;
  reference: string;
  tested: string;
  method: string;
  result: string;
  /** YYYY-MM-DD */
  date: string;
  dateLabel: "Issued" | "Valid until";
  file: string;
}

// Intertek and TÜV Rheinland restrict partial reproduction of their reports,
// so their rows give only the conclusion printed in the report. Open the
// complete report for measured values.
export const reportedResults: ReportedResult[] = [
  ...e40Reports.map((report): ReportedResult => ({
    id: report.id,
    issuer: "SGS",
    reference: report.reference,
    tested: `Square tube sample; the report lists specification ${report.specification} and specimen ${report.specimen}`,
    method: `${e40TestMethod}, ${report.span.toLocaleString("en-US")} mm span`,
    result: `Full-section modulus ${report.average} GPa, mean of three specimens (${report.values.join(", ")})`,
    date: e40ReportDate,
    dateLabel: "Issued",
    file: report.file,
  })),
  { id: "phi-2491wi03", issuer: "Passive House Institute", reference: "2491wi03", tested: "Fengdu Passive GFRP 90 Series window frame", method: "PHI component certificate, cool-temperate climate", result: "Uw 0.78 W/(m²·K) with Ug 0.70 W/(m²·K); efficiency class phB", date: "2026-12-31", dateLabel: "Valid until", file: "/downloads/phi-certificate-gfrp-90-series-2491wi03.pdf" },
  { id: "cabr-cgp-035", issuer: "CABR", reference: "CABR-01(02)-(2023)-CGP-035", tested: "65, 70, 80 and 90-series inward-opening tilt-and-turn GFRP-PU windows", method: "T/CECS 10026-2019, CNCA-CGP-13:2023 and CABRCC/TD-CGP-09:2024", result: "3-Star Green Building Material rating for the stated glazing and climate zones (reissued 2026-09-01)", date: "2030-06-04", dateLabel: "Valid until", file: "/downloads/cabr-3star-green-building-certificate-gfrp-windows-cgp-035-original-zh.pdf" },
  { id: "cabr-cfc-202532001", issuer: "CABR", reference: "CABR-CFC-01(02)-202532001", tested: "Pultruded GFRP composite profile, 1 metric ton (1 t) functional unit (Yancheng plant, 2024)", method: "ISO 14067 and PAS 2050 cradle-to-gate carbon footprint; GB/T 24025-2009 environmental analysis", result: "3,609.32 kg CO₂ eq./t cradle-to-gate (raw materials 3,354.34; manufacturing and transport 254.99), from enterprise data", date: "2025-04-30", dateLabel: "Issued", file: "/downloads/cabr-epd-carbon-footprint-gfrp-profiles-202532001-original-zh.pdf" },
  { id: "intertek-turn-tilt", issuer: "Intertek", reference: "240821010SHF-001", tested: "80 Series turn-and-tilt window, 1200 × 1800 mm", method: "AS/NZS 4420.1-2016 test sequence against AS 2047-2014 (Amdt 2-2017)", result: "Results met the applicable AS 2047-2014 requirements, as concluded in the report", date: "2024-12-11", dateLabel: "Issued", file: "/downloads/intertek-report-240821010SHF-001-turn-tilt-window.pdf" },
  { id: "intertek-sliding", issuer: "Intertek", reference: "240821010SHF-002", tested: "Historical 140 Series lift-sliding door, 3000 × 2400 mm", method: "AS/NZS 4420.1-2016 test sequence against AS 2047-2014 (Amdt 2-2017)", result: "Results met the applicable AS 2047-2014 requirements, as concluded in the report", date: "2024-12-11", dateLabel: "Issued", file: "/downloads/intertek-report-240821010SHF-002-lift-sliding-door.pdf" },
  ...pvFrameReports.map((report): ReportedResult => ({
    id: report.id,
    issuer: report.issuer,
    reference: report.reference,
    tested: report.tested,
    method: report.method,
    result: report.result,
    date: report.issued,
    dateLabel: "Issued",
    file: `/downloads/${report.file}`,
  })),
];

/**
 * Files still on the server but withdrawn from the site until a revised
 * edition is published. Catalog rows in the database may still list them, so
 * the downloads page filters them out, and next.config.ts serves them with
 * noindex.
 */
export const withdrawnDownloads: readonly string[] = [
  // Design manual DOC-PF-2026-EN Rev. A was replaced by Rev. B in October 2026;
  // its URL now redirects to the current edition (next.config.ts), so nothing
  // is withdrawn at present.
];

export const quotationChecklist = [
  { topic: "Section and material", requirement: "Compare the same geometry, tolerances, resin, reinforcement and finish." },
  { topic: "Quantity and tooling", requirement: "Separate production quantity, minimum run, die cost, sampling and tooling ownership." },
  { topic: "Evidence", requirement: "Match report holders, tested specimens, grades and acceptance criteria to the offered product." },
  { topic: "Delivered cost", requirement: "Use the same quotation date, currency, Incoterm, destination, packing and tax assumptions." },
  { topic: "Schedule and support", requirement: "Confirm drawing release, sample approval, production, inspection, shipping and after-sales scope." },
];
