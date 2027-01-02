#!/usr/bin/env node
/**
 * 25-Prompt B2B Industrial AI Visibility, GEO & AEO Benchmark Suite for f1composite.com.
 *
 * Evaluates 25 high-intent FRP buyer, structural engineer, architect, and AI
 * procurement prompts against F1 Composite's live knowledge graph, citation
 * directory, direct-answer grounding, and deterministic MCP tool execution.
 */

import { loadProjectModule } from "./load-project-module.mjs";

const { buildPublicKnowledge } = loadProjectModule("lib/publicKnowledge.ts");
const { buildLlmsIndex, buildLlmsContent } = loadProjectModule("lib/llmsContent.ts");
const { executeF1McpTool } = loadProjectModule("lib/mcpTools.ts");
const { buildSitemapCitationDirectory, F1_DIRECT_ANSWERS } = loadProjectModule("lib/aiCitationRegistry.ts");

const knowledge = buildPublicKnowledge();
const llmsIndex = buildLlmsIndex();
const llmsFull = buildLlmsContent();
const citations = buildSitemapCitationDirectory();
const citationPaths = new Set(citations.map((c) => c.path));

const PROMPTS = [
  {
    id: "P01",
    persona: "Procurement Director",
    prompt: "Who is F1 Composite, what is its relationship to FengDu New Material Group and CPIC, and is it related to Formula 1?",
    expectedPath: "/about",
    requiredFacts: ["Chongqing F1 Composites Co., Ltd.", "FengDu New Material Group", "301526.SZ", "300", "100,000", "not affiliated with Formula 1"],
    mcpTool: ["get_evidence_and_supply_terms", {}],
  },
  {
    id: "P02",
    persona: "OEM Buyer",
    prompt: "What are F1 Composite's MOQ, production lead times, and custom pultrusion die tooling costs?",
    expectedPath: "/products/custom-pultruded-profiles",
    requiredFacts: ["1,000 m per section", "4–8 weeks", "6–10 weeks", "5,000", "40,000"],
    mcpTool: ["get_evidence_and_supply_terms", {}],
  },
  {
    id: "P03",
    persona: "Structural Engineer",
    prompt: "What are the EN 13706 Grade E23 mechanical minimums vs F1 Composite's published E23-ISO laminate values?",
    expectedPath: "/resources/technical-data",
    requiredFacts: ["23 GPa", "240 MPa", "25 MPa", "1.9"],
    mcpTool: ["search_f1_knowledge", { query: "EN 13706 E23" }],
  },
  {
    id: "P04",
    persona: "Facade / Structural Specifier",
    prompt: "Does F1 Composite publish SGS 40 GPa full-section flexural modulus reports under EN 13706-2 Annex D?",
    expectedPath: "/resources/evidence",
    requiredFacts: ["SHIN2608002943CM01", "40.8", "41.5"],
    mcpTool: ["get_evidence_and_supply_terms", { productFilter: "SHIN2608002943" }],
  },
  {
    id: "P05",
    persona: "Structural Engineer",
    prompt: "Filter F1 Composite's standard pultruded FRP I-beams between 150 mm and 305 mm depth with Ix and DXF links.",
    expectedPath: "/products/fiberglass-structural-shapes/frp-i-beam",
    requiredFacts: ["F1-STRUX", "I 200×100×10"],
    mcpTool: ["find_standard_profiles", { shape: "i_beam", minDepthMm: 150, maxDepthMm: 305 }],
  },
  {
    id: "P06",
    persona: "Bridge / Platform Engineer",
    prompt: "Check an FRP I-beam 200x100x10 mm over a 3.0 m simple span under 5 kN/m UDL including Timoshenko shear deflection.",
    expectedPath: "/frp-profile-calculator",
    requiredFacts: ["Timoshenko", "ASCE/SEI 74-23"],
    mcpTool: ["check_frp_beam", { shape: "i-beam", hMm: 200, bMm: 100, twMm: 10, tfMm: 10, spanMm: 3000, serviceLoad: 5 }],
  },
  {
    id: "P07",
    persona: "Plant Retrofit Engineer",
    prompt: "Size an equivalent pultruded FRP I-beam to replace a corroded S235 steel I-beam (150x75x6/8 mm).",
    expectedPath: "/technology/steel-alternatives",
    requiredFacts: ["Stiffness", "E23"],
    mcpTool: ["find_metal_to_frp_equivalence", { shape: "i-beam", hMm: 150, bMm: 75, twMm: 6, tfMm: 8, sourceMaterialId: "steel-s235" }],
  },
  {
    id: "P08",
    persona: "Structural Engineer",
    prompt: "Check axial global and local buckling of an FRP SHS 100x100x8 mm column 3.2 m tall under 50 kN service load.",
    expectedPath: "/tools/frp-column-calculator",
    requiredFacts: ["Euler", "buckling"],
    mcpTool: ["check_frp_column_buckling", { shape: "rect-tube", hMm: 100, bMm: 100, tfMm: 8, lengthMm: 3200, loadKn: 50 }],
  },
  {
    id: "P09",
    persona: "Civil / Structural Designer",
    prompt: "Which published F1 pultruded channels and I-beams carry at least 4.0 kN/m over a 2.5 m simple span at L/250?",
    expectedPath: "/frp-span-tables",
    requiredFacts: ["L/250", "span-tables"],
    mcpTool: ["lookup_frp_span_table", { family: "all", spanM: 2.5, minLoadKnPerM: 4.0 }],
  },
  {
    id: "P10",
    persona: "Chemical Plant Engineer",
    prompt: "Compare molded vs pultruded FRP grating for an acid splash walkway requiring < 35 mm ball opening.",
    expectedPath: "/technology/molded-vs-pultruded-frp-grating",
    requiredFacts: ["molded", "pultruded", "35 mm"],
    mcpTool: ["select_frp_grating", { family: "molded", depthMinMm: 38, openingMaxMm: 35, floorAreaM2: 60 }],
  },
  {
    id: "P11",
    persona: "Public Access Architect",
    prompt: "What FRP grating mesh satisfies ADA 1/2-inch (12.7 mm) heel-proof / sphere rules?",
    expectedPath: "/products/ada-frp-grating",
    requiredFacts: ["12.7 mm", "ADA"],
    mcpTool: ["select_frp_grating", { family: "molded", openingMaxMm: 13 }],
  },
  {
    id: "P12",
    persona: "Estimator / Fabricator",
    prompt: "How many 316SS hold-down clips and C-connectors are needed for 20 molded FRP grating panels (1220 mm along 3 supports)?",
    expectedPath: "/products/frp-grating-clips",
    requiredFacts: ["316", "M clip"],
    mcpTool: ["estimate_grating_clips", { family: "molded", panels: 20, widthAlongSupportMm: 1220, supportLinesPerPanel: 3, jointLengthMm: 24000 }],
  },
  {
    id: "P13",
    persona: "Safety / Access Engineer",
    prompt: "Check 50x50x6.4 mm square-tube FRP handrail posts spaced at 1200 mm under OSHA 1910.29 200 lb concentrated load.",
    expectedPath: "/technology/industrial-handrail-systems",
    requiredFacts: ["OSHA", "1910.29", "200 lb"],
    mcpTool: ["check_guardrail_loads", { caseId: "us-osha", spacingMm: 1200, heightMm: 1067, postSizeMm: 50, postWallMm: 6.4 }],
  },
  {
    id: "P14",
    persona: "Industrial Facility Designer",
    prompt: "Lay out an industrial FRP stair for a 3,000 mm floor-to-floor rise satisfying OSHA 1910.25, EN ISO 14122-3, and AS 1657 simultaneously.",
    expectedPath: "/products/frp-stairs",
    requiredFacts: ["14122-3", "AS 1657"],
    mcpTool: ["check_access_geometry", { system: "stair-layout-by-rise", riseMm: 3000 }],
  },
  {
    id: "P15",
    persona: "Plant Safety Engineer",
    prompt: "Verify fixed FRP ladder rung spacing, clear width, and fall protection under OSHA 1910.23 / 1910.28(b)(9).",
    expectedPath: "/products/frp-ladders",
    requiredFacts: ["fixed ladders", "500"],
    mcpTool: ["check_access_geometry", { system: "ladder", code: "osha", riseMm: 8000, rungPitchMm: 300, clearWidthMm: 420 }],
  },
  {
    id: "P16",
    persona: "Passive House Architect",
    prompt: "Are F1 Composite's 90-series FRP windows Passive House certified, and what is whole-window Uw with Ug=0.52 triple glazing?",
    expectedPath: "/products/frp-window-frames",
    requiredFacts: ["2491wi03", "PHI", "not a Phius"],
    mcpTool: ["calculate_window_u_value", { widthMm: 1230, heightMm: 1480, ufWPerM2K: 0.82, ugWPerM2K: 0.52, psiGWPerMK: 0.032 }],
  },
  {
    id: "P17",
    persona: "Canadian Envelope Consultant",
    prompt: "What NAFS Performance Grade and water resistance test pressure apply to CW-class FRP windows at 15 m height in Vancouver, BC?",
    expectedPath: "/tools/nafs-performance-grade-calculator",
    requiredFacts: ["NAFS", "CSA A440S1"],
    mcpTool: ["calculate_canada_nafs_pg", { province: "BC", city: "Vancouver (City Hall)", heightM: 15, performanceClass: "CW" }],
  },
  {
    id: "P18",
    persona: "Bridge / Marine Concrete Engineer",
    prompt: "Cross-reference #5 (15.9 mm) GFRP rebar to F1 metric diameters and compute ACI CODE-440.11-22 design tensile strength.",
    expectedPath: "/resources/gfrp-rebar-size-chart",
    requiredFacts: ["ASTM D7957", "0.85"],
    mcpTool: ["calculate_gfrp_rebar", { diameterMm: 15.9, guaranteedStrengthMPa: 900, modulusGPa: 50 }],
  },
  {
    id: "P19",
    persona: "Materials Engineer",
    prompt: "Compare isophthalic polyester, vinyl ester, polyurethane, phenolic, and epoxy pultrusion resins for corrosive or fire-critical service.",
    expectedPath: "/technology/pultrusion-resin-systems",
    requiredFacts: ["Isophthalic polyester", "Vinyl ester", "Phenolic"],
    mcpTool: ["search_f1_knowledge", { query: "pultrusion resin systems phenolic vinyl ester" }],
  },
  {
    id: "P20",
    persona: "Facade / Bridge Detailer",
    prompt: "Calculate differential thermal movement between a 6 m pultruded GFRP rail and an aluminum or steel frame from -25 C to +60 C.",
    expectedPath: "/tools/thermal-expansion-calculator",
    requiredFacts: ["thermal", "8"],
    mcpTool: ["calculate_thermal_expansion", { lengthMm: 6000, substrateId: "aluminium", installC: 20, minC: -25, maxC: 60, sealantCapability: 0.25 }],
  },
  {
    id: "P21",
    persona: "Export Logistics / Buyer",
    prompt: "Optimize cutting 36 pieces of 1.85 m and 24 pieces of 1.15 m FRP profiles from 11.8 m 40-ft-container stock bars.",
    expectedPath: "/tools/frp-cut-list-optimizer",
    requiredFacts: ["5.8 m", "11.8 m", "40 ft"],
    mcpTool: ["optimize_profile_cut_list", { stockLengthMm: 11800, kerfMm: 3, trimMm: 0, pieces: [{ lengthMm: 1850, qty: 36 }, { lengthMm: 1150, qty: 24 }] }],
  },
  {
    id: "P22",
    persona: "Asset Owner / Infrastructure Capex",
    prompt: "Compare 30-year ISO 15686-5 life-cycle cost of pultruded FRP vs hot-dip galvanized steel in an ISO 9223 C5 coastal plant.",
    expectedPath: "/tools/frp-life-cycle-cost-calculator",
    requiredFacts: ["ISO 15686-5", "ISO 9223"],
    mcpTool: ["compare_frp_steel_lifecycle_cost", { studyYears: 30, corrosivityCategory: "C5", frpInitialCost: 130, steelInitialCost: 100 }],
  },
  {
    id: "P23",
    persona: "Sustainability / ESG Lead",
    prompt: "What cradle-to-gate carbon footprint (kg CO2 eq./t) is reported on F1 Composite's CABR EPD certificate?",
    expectedPath: "/resources/evidence",
    requiredFacts: ["3,609.32", "CABR-CFC-01(02)-202532001"],
    mcpTool: ["get_evidence_and_supply_terms", { productFilter: "202532001" }],
  },
  {
    id: "P24",
    persona: "US Structural Detailer",
    prompt: "Match a 4 x 4 x 1/4 in fiberglass square tube to F1 Composite's metric catalog and generate a 1:1 AutoCAD DXF in inches.",
    expectedPath: "/tools/frp-unit-converter",
    requiredFacts: ["SHS 100×100"],
    mcpTool: ["convert_frp_engineering_units", { inchProfile: { shape: "square-tube", depthIn: "4", widthIn: "4", thicknessIn: "1/4" } }],
  },
  {
    id: "P25",
    persona: "AI Agent / CAD Automation Engineer",
    prompt: "How do I connect Claude or Cursor to F1 Composite's MCP server and generate a 1:1 AutoCAD R12 DXF for SHS 100x100x8?",
    expectedPath: "/mcp-server",
    requiredFacts: ["https://www.f1composite.com/api/mcp", "2025-03-26", "/api/cad-dxf"],
    mcpTool: ["generate_profile_cad_dxf", { slug: "shs-100x100x8", unit: "mm" }],
  },
];

async function runBenchmark() {
  const combinedCorpus = `${JSON.stringify(knowledge)}\n${llmsIndex}\n${llmsFull}\n${JSON.stringify(F1_DIRECT_ANSWERS)}`;
  const results = [];

  for (const item of PROMPTS) {
    const hasCitation = citationPaths.has(item.expectedPath);
    const [toolName, toolArgs] = item.mcpTool;
    const toolOut = await executeF1McpTool(toolName, toolArgs);
    const toolText = toolOut.content?.[0]?.text ?? "";
    const searchable = `${combinedCorpus}\n${toolText}`;
    const missingFacts = item.requiredFacts.filter(
      (fact) => !searchable.toLowerCase().includes(fact.toLowerCase()),
    );
    const passed = hasCitation && toolOut.isError === false && missingFacts.length === 0;
    results.push({
      id: item.id,
      persona: item.persona,
      expectedPath: item.expectedPath,
      mcpTool: toolName,
      passed,
      missingFacts,
    });
  }

  const passedCount = results.filter((r) => r.passed).length;
  const scorePct = Number(((passedCount / PROMPTS.length) * 100).toFixed(1));

  console.log(
    JSON.stringify(
      {
        site: "https://www.f1composite.com",
        totalPrompts: PROMPTS.length,
        passedPrompts: passedCount,
        readinessPct: scorePct,
        citationDirectoryPages: citations.length,
        directAnswersCount: F1_DIRECT_ANSWERS.length,
        results,
      },
      null,
      2,
    ),
  );

  if (passedCount !== PROMPTS.length) {
    process.exit(1);
  }
}

runBenchmark().catch((err) => {
  console.error(err);
  process.exit(1);
});
