/**
 * Documents listed on /resources/downloads when the catalog database has no
 * rows (or is unreachable), plus the catalog and templates the page always shows.
 * The site search indexes the same list (lib/documents.ts).
 */

import { GRATING_MANUAL } from "./gratingManual";

export interface DownloadItem {
  title: string;
  format: string;
  size: string;
  description: string;
  file?: string;
}

export const finishedWindowCatalogDownload = {
  title: "Finished Fiberglass Windows & Doors Catalog (Edition 2026.11)",
  format: "PDF",
  size: "4.7 MB · 16 pages",
  description: "Eleven finished window and door families: casement, flush, tilt-and-turn, micro-vent, curtain-wall-style, insulated entrance, lift-and-slide and side-pressure systems. Includes glazing build-ups, catalogue-stated U-values, performance notes and an opening-schedule checklist. Confirm configuration-specific test evidence before ordering.",
  file: "/downloads/f1composite-finished-windows-doors-catalog-2026-11.pdf",
} satisfies DownloadItem;

export const cableTrayLadderCatalog = {
  title: "FRP Cable Tray & Ladder Product Catalog (Edition 2026.10)",
  format: "PDF",
  size: "1.3 MB",
  description: "6-page English catalog covering pultruded FRP cable ladders, CT50/CT80/CT110 trays, covers, routing fittings, resin and colour options, application examples and project inquiry requirements. Dimensions are selection options; availability, load/span ratings and supporting test documents are confirmed with the quotation.",
  file: "/downloads/f1composite-cable-tray-ladder-catalog-2026-10.pdf",
} satisfies DownloadItem;

export const basaltRebarManual = {
  title: "Basalt FRP Rebar — Product Manual (Edition 2026.11)",
  format: "PDF",
  size: "1.1 MB",
  description: "8-page product manual for F1 Composite basalt fiber reinforced polymer (BFRP) rebar: how the bar is made from rock, FengDu New Material as manufacturer, published values as classes (1,100 MPa, 50 GPa, 1.9–2.1 g/cm³), 11 sizes from Ø3 to Ø25 mm with area, mass and nominal capacity, the steel substitution guide with its caveats, ASTM D8505 / CSA S807 / ISO 10406-1, handling and the ordering checklist. Classes, not guaranteed values; the qualification report per size governs.",
  file: "/downloads/f1composite-basalt-frp-rebar-manual-2026-11.pdf",
} satisfies DownloadItem;

export const gratingManual = {
  title: `FRP Grating Product Manual — ${GRATING_MANUAL.code} Rev. ${GRATING_MANUAL.revision}`,
  format: "PDF",
  size: `3.7 MB · ${GRATING_MANUAL.pages} pages`,
  description: "Product manual for F1-GRID molded and pultruded fiberglass grating, generated from the same data as the grating pages: molded versus pultruded construction, four catalog resin systems, six walking surfaces, 49 molded configurations in 17 meshes, 36 pultruded bearing-bar series, stair treads and covers, 316 stainless steel clips, typical applications and the quotation checklist. Nominal selection data; load and span tables are issued for the selected configuration on request.",
  file: GRATING_MANUAL.file,
} satisfies DownloadItem;

export const fallbackDownloads: DownloadItem[] = [
  finishedWindowCatalogDownload,
  cableTrayLadderCatalog,
  gratingManual,
  basaltRebarManual,
  {
    title: "Pultruded FRP Pipe — Mining & Oilfield Catalog (Edition 2026.06)",
    format: "PDF",
    size: "991 KB",
    description: "3-page product catalog for F1 Composite serial-production pultruded FRP pipe in two product families. Series 01 — Oilfield Surface Gathering: DN50–DN300, 0.7–3.5 MPa, −40 °C to +140 °C continuous (short-term peak +160 °C), vinyl-ester / epoxy / polyurethane matrices with 0.5–2.5 mm resin-rich liner (novolac VE for sour H₂S / CO₂ service); reference standards API 15LR, ISO 14692, NORSOK M-622, ASTM D2992, SY/T 6266. Series 02 — Mine Methane Drainage: DN25–DN300, 0.6–1.6 MPa, surface resistance ≤3×10⁸ Ω, LOI ≥28%, UL 94 V-0; reference standards MT/T 558.3, GB 16413, MT 113, ISO 4589-2, ASTM E84. Qualification reports, holders and scope are provided on request. Edition 2026.06, Rev v1.3.",
    file: "/downloads/f1composite-oilfield-mine-pipe-catalog-2026-06.pdf",
  },
  {
    title: "FRP Profile Design Manual — DOC-PF-2026-EN Rev. B",
    format: "PDF",
    size: "3 MB",
    description: "46-page engineering reference for F1 Composite pultruded structural profiles, generated from the same data as the website. EN 13706 E23 laminate values with grade minimums and test methods, resin systems, design basis (ASCE/SEI 74-23, CEN/TS 19101 and GB 50608 screening factors, time-effect and environment factors), section properties of all 114 catalog sizes, allowable uniform-load tables over 1–6 m spans, application guides, handrail and ladder data, durability by resin formulation, fabrication, inspection and ordering. Doc no. DOC-PF-2026-EN Rev. B, October 2026; supersedes the withdrawn Rev. A.",
    file: "/downloads/f1composite-frp-profile-design-manual-2026-rev-b.pdf",
  },
  {
    title: "Nine-Series FRP Window & Door Purchasing Catalog",
    format: "PDF",
    size: "2026 edition",
    description: "Nine series, two purchasing paths: system profiles for local fabrication and finished units for local installation. Updated 50/55/90-sliding/140 profile codes, configuration review, BOM and window-schedule requirements.",
    file: "/downloads/f1composite-frp-window-door-catalog.pdf",
  },
  {
    title: "Wind Energy Pultruded Laminate — Mechanical Data Sheet",
    format: "PDF",
    size: "13 KB",
    description: "GFRP (WE-G80) and CFRP (WE-C100) pultruded spar-cap laminates for wind turbine rotor blades. Tension-tension S-N fatigue per ISO 13003, full static envelope per ISO 527-5 / 14125 / 14126 / 14130 and ASTM D7078, with characteristic values per DNVGL-ST-0376 and GL 2010. Independent DNV·GL-accredited laboratory testing.",
    file: "/downloads/f1composite-wind-energy-pultruded-laminate-datasheet.pdf",
  },
  {
    title: "PU-GF Pultruded Profile — Mechanical Data Sheet",
    format: "PDF",
    size: "8 KB",
    description: "Mechanical performance summary for PU-GF (polyurethane / E-glass) pultruded composite, 80 mm structural section. Tensile, compressive, flexural, ILSS, and water absorption against GB/T, ISO, and ASTM standards. Independent third-party laboratory testing.",
    file: "/downloads/f1composite-pu-gf-pultruded-mechanical-data.pdf",
  },
  {
    title: "PHI Component Certificate — 90-Series GFRP Window",
    format: "PDF",
    size: "0.4 MB",
    description: "Passive House Institute (PHI) component certification for the 90-series pultruded GFRP window. Component-ID 2491wi03, phB efficiency class for the cool-temperate climate zone. Issued by PHI Darmstadt.",
    file: "/downloads/phi-certificate-gfrp-90-series-2491wi03.pdf",
  },
  {
    title: "Intertek AS 2047 Test Report — Turn-and-Tilt GFRP Window",
    format: "PDF",
    size: "3 MB",
    description: "Intertek Report No. 240821010SHF-001. Full AS 2047-2014 / AS/NZS 4420.1-2016 performance test on a pultruded GFRP turn-and-tilt window. Air infiltration, water penetration (600 Pa), structural at 3000 Pa. IAS-accredited Intertek Shanghai Fengxian lab.",
    file: "/downloads/intertek-report-240821010SHF-001-turn-tilt-window.pdf",
  },
  {
    title: "Intertek AS 2047 Test Report — Lift-Sliding GFRP Door",
    format: "PDF",
    size: "2.8 MB",
    description: "Intertek Report No. 240821010SHF-002. Full AS 2047-2014 / AS/NZS 4420.1-2016 performance test on a 3000 × 2400 mm 140-Series pultruded GFRP lift-sliding door. Tested Oct 2024, issued Dec 2024 at IAS-accredited Intertek Shanghai Fengxian.",
    file: "/downloads/intertek-report-240821010SHF-002-lift-sliding-door.pdf",
  },
  {
    title: "3-Star Green Building Material Certificate — Pultruded GFRP Windows",
    format: "PDF",
    size: "689 KB",
    description: "CABR Certificate No. CABR-01(02)-(2023)-CGP-035 (initial issue 2025-06-05 as CABR-01(02)-(2025)-CGP-035; surveillance reissue 2026-09-01, valid until 2030-06-04). Official Chinese certificate and annex naming Chongqing Xianju New Material Co., Ltd. as applicant/producer and Chongqing Fengdu New Material Co., Ltd. as manufacturer for 65, 70, 80 and 90-series inward-opening tilt-and-turn GFRP-PU windows at the 3-Star tier under T/CECS 10026-2019.",
    file: "/downloads/cabr-3star-green-building-certificate-gfrp-windows-cgp-035-original-zh.pdf",
  },
  {
    title: "EPD & Carbon Footprint — Pultruded GFRP Composite Profiles",
    format: "PDF",
    size: "406 KB",
    description: "Official Chinese life-cycle environmental impact analysis (GB/T 24025-2009, GB/T 32161-2015) and stamped product carbon-footprint calculation statement CABR-CFC-01(02)-202532001 (ISO 14067, PAS 2050), issued 2025-04-30 by CABR Certification Center to Fengdu New Material (Yancheng) Co., Ltd. Functional unit: 1 metric ton (1 t) of pultruded GFRP composite profile (2024 production data). Cradle-to-gate total: 3,609.32 kg CO₂ eq./t (raw-material acquisition 3,354.34; manufacturing and transport 254.99).",
    file: "/downloads/cabr-epd-carbon-footprint-gfrp-profiles-202532001-original-zh.pdf",
  },
  {
    title: "CNAS ISO/IEC 17025 Laboratory Accreditation Certificate — CNAS L19536",
    format: "PDF",
    size: "145 KB",
    description: "Official English CNAS Laboratory Accreditation Certificate (Registration No. CNAS L19536, ILAC-MRA / APAC-MRA) accrediting group testing laboratory Chongqing Fast Testing Technology Co., Ltd. to ISO/IEC 17025:2017 (CNAS-CL01), effective 2023-11-20 to 2029-11-19. Covers the testing competence listed in the attached CNAS schedule; it is not a blanket product certificate.",
    file: "/downloads/cnas-iso-17025-laboratory-accreditation-l19536-en.pdf",
  },
  {
    title: "Product Catalog 2024",
    format: "PDF",
    size: "12 MB",
    description: "Complete catalog of standard pultruded FRP profiles with dimensions, properties, and ordering information.",
  },
  {
    title: "Fenestration Systems Brochure",
    format: "PDF",
    size: "8 MB",
    description: "Project-specific window and door information; use the nine-series purchasing catalog for the current range.",
  },
  {
    title: "ISO 9001 Certificate",
    format: "PDF",
    size: "0.5 MB",
    description: "Request the current quality-management certificate with its edition (ISO 9001:2015, or ISO 9001:2026 after transition), holder, validity and scope for your proposed supply.",
  },
  {
    title: "CE Declaration of Performance",
    format: "PDF",
    size: "1 MB",
    description: "Request product-specific performance and applicable conformity documentation; confirm the intended use and assessment route.",
  },
  {
    title: "Standard Profiles — CAD Library",
    format: "DWG/STEP",
    size: "25 MB",
    description: "2D and 3D CAD models for all standard I-beam, channel, angle, and tube profiles.",
  },
  {
    title: "Chemical Resistance Chart",
    format: "PDF",
    size: "2 MB",
    description: "Chemical resistance ratings for polyester, vinyl ester, and epoxy resin systems across 200+ chemicals.",
  },
];

export const windowTemplates: DownloadItem[] = [
  { title: "Window Profile BOM Template", format: "CSV", size: "Editable template", description: "For profile supply: series, section code, drawing revision, lengths, quantities, finishing and requested accessories.", file: "/downloads/f1-window-profile-bom-template.csv" },
  { title: "Finished Window & Door Schedule Template", format: "CSV", size: "Editable template", description: "For finished units: opening ID, series, dimensions, opening type, glazing, hardware, quantity and delivery requirements.", file: "/downloads/f1-window-schedule-template.csv" },
];
