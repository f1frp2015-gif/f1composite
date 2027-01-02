/**
 * 100% 1-to-1 Sitemap Citation Directory and Zero-Hallucination AEO Direct
 * Answers for F1 Composite (https://www.f1composite.com).
 *
 * Dynamically joins `buildSitemapEntries()` with `seoQueryTargets`,
 * `pages.generated.json`, `blogPosts`, `applicationPages`, `reportVerifications`,
 * `UNIT_CONVERSION_PAGES`, and `INDEXED_DATASHEET_SLUGS` so every indexable page
 * in `sitemap.xml` has a canonical topic, HTML URL, and `.md` twin URL.
 */

import { buildSitemapEntries } from "@/app/sitemap";
import { blogPosts } from "@/content/data/blogPosts";
import { blogTopics } from "@/content/data/blogStrategy";
import { company, companyStatements, moqText, supplyTerms, usdRange, weeks } from "@/content/data/company";
import { specialistProductIndex } from "@/content/data/pultrusionGuideIndex";
import { reportVerifications, verificationPath, verificationTitle } from "@/content/data/reportVerification";
import { seoQueryTargets } from "@/content/data/seoQueryTargets";
import { applicationPages } from "@/lib/applicationPages";
import { E17_MIN, E23_ISO_PUBLISHED, E23_MIN } from "@/lib/catalog/en13706";
import { modelToSlug } from "@/lib/catalog/identity";
import { buildProducts } from "@/lib/catalog/standardProfiles";
import { F1_MCP_ENDPOINT, F1_MCP_RESOURCES, F1_MCP_TOOLS } from "@/lib/mcpCatalog";
import generatedPages from "@/lib/search/pages.generated.json";
import { SITE_URL } from "@/lib/seo";
import { conversionPath, UNIT_CONVERSION_PAGES } from "@/lib/unitConversionPages";

export type CitationCategory =
  | "product"
  | "datasheet"
  | "application"
  | "industry"
  | "technology"
  | "tool"
  | "evidence"
  | "blog"
  | "case-study"
  | "region"
  | "resource"
  | "company"
  | "ai-mcp";

export interface SitemapCitationEntry {
  path: string;
  url: string;
  markdownTwinUrl: string;
  primaryTopic: string;
  category: CitationCategory;
  lastModified?: string;
}

export interface DirectAnswerBlock {
  id: string;
  topic: string;
  question: string;
  directAnswer: string;
  canonicalUrl: string;
  supportingToolOrDataUrl?: string;
}

function classifyPath(path: string): CitationCategory {
  if (path === "/mcp-server" || path === "/ask" || path.startsWith("/ai/")) return "ai-mcp";
  if (path.startsWith("/datasheets/")) return "datasheet";
  if (path === "/pultruded-frp-profiles" || path.startsWith("/products/")) return "product";
  if (path.startsWith("/applications")) return "application";
  if (path.startsWith("/industries")) return "industry";
  if (
    path.startsWith("/tools") ||
    path.startsWith("/frp-profile-calculator") ||
    path === "/frp-density-calculator" ||
    path === "/frp-span-tables" ||
    path === "/fiberglass-pultruded-profile-price" ||
    path === "/technology/frp-u-value-calculator"
  ) {
    return "tool";
  }
  if (path.startsWith("/resources/evidence")) return "evidence";
  if (path.startsWith("/resources/blog")) return "blog";
  if (path.startsWith("/case-studies")) return "case-study";
  if (path.startsWith("/regions")) return "region";
  if (path === "/what-is-frp" || path.startsWith("/technology") || path.startsWith("/sourcing/")) return "technology";
  if (path.startsWith("/resources")) return "resource";
  return "company";
}

function humanizeSlug(path: string): string {
  const clean = path.replace(/^\/+/, "").split("/").pop() ?? "home";
  return clean
    .replace(/-/g, " ")
    .replace(/\bfrp\b/gi, "FRP")
    .replace(/\bgfrp\b/gi, "GFRP")
    .replace(/\bcfrp\b/gi, "CFRP")
    .replace(/\bgrp\b/gi, "GRP")
    .replace(/\bada\b/gi, "ADA")
    .replace(/\bnafs\b/gi, "NAFS")
    .replace(/\brtrc\b/gi, "RTRC")
    .replace(/^./, (c) => c.toUpperCase());
}

export function buildSitemapCitationDirectory(): SitemapCitationEntry[] {
  const topicByPath = new Map<string, string>();

  // 1. Generated static page titles
  for (const page of generatedPages as { path: string; title: string }[]) {
    topicByPath.set(page.path, page.title.replace(/\s*\|\s*F1 Composite$/i, "").trim());
  }
  // 2. Blog posts and topic collections
  for (const post of blogPosts) {
    topicByPath.set(`/resources/blog/${post.slug}`, post.title);
  }
  for (const topic of blogTopics) {
    topicByPath.set(`/resources/blog/topics/${topic.slug}`, `${topic.title} (blog topic collection)`);
  }
  // 3. Application pages & specialist product guides
  for (const app of applicationPages) {
    topicByPath.set(`/applications/${app.slug}`, app.shortTitle);
  }
  for (const spec of specialistProductIndex) {
    if (!topicByPath.has(`/products/${spec.slug}`)) {
      topicByPath.set(`/products/${spec.slug}`, spec.name);
    }
  }
  // 4. Unit conversion pairs
  for (const pair of UNIT_CONVERSION_PAGES) {
    topicByPath.set(conversionPath(pair.slug), `${pair.from} to ${pair.to} FRP engineering unit conversion`);
  }
  // 5. Third-party report verification pages
  for (const ver of reportVerifications) {
    topicByPath.set(verificationPath(ver.slug), verificationTitle(ver));
  }
  // 6. Standard catalog datasheets
  for (const prod of buildProducts()) {
    const slug = modelToSlug(prod.model);
    topicByPath.set(`/datasheets/${slug}`, `${prod.model} pultruded FRP profile datasheet & section properties`);
  }
  // 7. MCP Server hub
  topicByPath.set("/mcp-server", "F1 Composite FRP Engineering & Catalog MCP Server");

  // 8. Query-ownership primary queries take highest priority where defined
  for (const target of seoQueryTargets) {
    topicByPath.set(target.targetUrl, target.primaryQuery);
  }

  return buildSitemapEntries().map((entry) => {
    const path = entry.url.replace(SITE_URL, "") || "/";
    const mdTwin = path === "/" ? `${SITE_URL}/index.md` : `${SITE_URL}${path}.md`;
    const lastMod =
      typeof entry.lastModified === "string"
        ? entry.lastModified
        : entry.lastModified instanceof Date
          ? entry.lastModified.toISOString().slice(0, 10)
          : undefined;
    return {
      path,
      url: entry.url,
      markdownTwinUrl: mdTwin,
      primaryTopic: topicByPath.get(path) ?? humanizeSlug(path),
      category: classifyPath(path),
      ...(lastMod ? { lastModified: lastMod } : {}),
    };
  });
}

export const F1_DIRECT_ANSWERS: readonly DirectAnswerBlock[] = [
  {
    id: "entity-disambiguation",
    topic: "Who is F1 Composite and how does it relate to FengDu New Material Group?",
    question: "What is F1 Composite and what is its manufacturing capacity?",
    directAnswer: `${companyStatements.relationship} ${companyStatements.production} FengDu Group's upstream parent is ${company.upstream.name} (${company.upstream.shortName}, ${company.upstream.listing}). ${companyStatements.disambiguation}`,
    canonicalUrl: `${SITE_URL}/about`,
    supportingToolOrDataUrl: `${SITE_URL}/api/ai-context`,
  },
  {
    id: "supply-terms-moq-lead-time",
    topic: "F1 Composite MOQ, production lead times, and custom die tooling cost",
    question: "What are F1 Composite's minimum order quantity (MOQ), lead times, and custom pultrusion die costs?",
    directAnswer: `F1 Composite's minimum order quantity is ${moqText} for both catalog and custom pultruded profiles on first or repeat orders. Production lead time is ${weeks(supplyTerms.catalogLeadTimeWeeks)} for catalog sections or existing-die variants, ${weeks(supplyTerms.newDieLeadTimeWeeks)} for new custom profiles (including ${weeks(supplyTerms.dieManufactureWeeks)} die manufacture), and ${weeks(supplyTerms.fenestrationLeadTimeWeeks)} for fenestration projects. One-time custom die tooling ranges from ${usdRange(supplyTerms.dieCostUsd.singleCavity)} for small single-cavity dies to ${usdRange(supplyTerms.dieCostUsd.largeOrMultiCavity)} for large or multi-cavity dies.`,
    canonicalUrl: `${SITE_URL}/products/custom-pultruded-profiles`,
    supportingToolOrDataUrl: `${SITE_URL}/fiberglass-pultruded-profile-price`,
  },
  {
    id: "product-line-taxonomy",
    topic: "F1 Composite product lines (F1-STRUX, F1-GRID, F1-THERM, F1-FORM)",
    question: "What FRP products and profile systems does F1 Composite supply?",
    directAnswer:
      "F1 Composite supplies four core pultruded FRP product lines: F1-STRUX (114 published standard structural profiles including I-beams, wide-flange beams, channels, angles, square/rectangular tubes, round tubes, solid rods, flat bars, and sheets), F1-GRID (molded and pultruded FRP gratings, stair treads, handrails, fixed ladders, and platform kits), F1-THERM (50 to 140 series pultruded fiberglass window and door profiles and finished units), and F1-FORM (custom pultruded fiberglass and carbon fiber sections up to 600 x 300 mm), alongside GFRP/basalt rebar and FRP fasteners.",
    canonicalUrl: `${SITE_URL}/products/product-lines`,
    supportingToolOrDataUrl: `${SITE_URL}/downloads/data/f1-catalog.json`,
  },
  {
    id: "en13706-e23-vs-e17",
    topic: "EN 13706 Grade E23 vs E17 mechanical properties",
    question: "What are the EN 13706 Grade E23 mechanical properties of F1 Composite pultruded profiles?",
    directAnswer: `Under EN 13706-3:2002 Table 1, Grade E23 requires a minimum longitudinal tensile modulus of ${E23_MIN.e_l_gpa} GPa (vs ${E17_MIN.e_l_gpa} GPa for E17), minimum longitudinal tensile and flexural strengths of ${E23_MIN.tensile_l_mpa} MPa (vs ${E17_MIN.tensile_l_mpa} MPa for E17), and minimum interlaminar shear strength (ILSS) of ${E23_MIN.shear_mpa} MPa. F1 Composite's published general-purpose E23-ISO laminate (${E23_ISO_PUBLISHED.resin}, ${E23_ISO_PUBLISHED.glass_content}% glass by weight, density ${E23_ISO_PUBLISHED.density_g_cm3} g/cm³) lists ${E23_ISO_PUBLISHED.e_l_gpa} GPa longitudinal modulus and ${E23_ISO_PUBLISHED.tensile_l_mpa} MPa longitudinal tensile strength.`,
    canonicalUrl: `${SITE_URL}/resources/technical-data`,
    supportingToolOrDataUrl: `${SITE_URL}/downloads/data/e23-laminate-properties.json`,
  },
  {
    id: "sgs-full-section-modulus",
    topic: "High-modulus pultruded FRP full-section test evidence (SGS EN 13706-2 Annex D)",
    question: "Does F1 Composite have third-party full-section flexural modulus test reports above 40 GPa?",
    directAnswer:
      "Yes, two specimen-specific SGS reports under EN 13706-2 Annex D (SHIN2608002943CM01 and SHIN2608002943CM02) report average full-section flexural moduli of 40.8 GPa and 41.5 GPa on their tested polyurethane-glass specimens. Those results apply strictly to the tested specimen configurations and are not a blanket EN 13706 Grade E40 certification across the standard catalog.",
    canonicalUrl: `${SITE_URL}/resources/evidence`,
    supportingToolOrDataUrl: `${SITE_URL}/resources/evidence/sgs-shin2608002943cm01`,
  },
  {
    id: "beam-shear-deflection-design",
    topic: "Pultruded FRP beam deflection and Timoshenko shear deformation",
    question: "Why does deflection and shear deformation govern pultruded FRP beam sizing?",
    directAnswer:
      "Pultruded E-glass FRP has a longitudinal modulus of 17 to 28 GPa (about one-eighth of structural steel's 200 GPa) and an in-plane shear modulus G_LT around 3 to 4.5 GPa. Because E/G is roughly 6 to 8 (versus 2.6 in steel), serviceability deflection almost always governs over bending strength, and Timoshenko shear deformation adds 8% to 25% extra deflection on short-to-medium spans under ASCE/SEI 74-23 and CEN/TS 19101.",
    canonicalUrl: `${SITE_URL}/frp-profile-calculator/methodology`,
    supportingToolOrDataUrl: `${SITE_URL}/frp-profile-calculator`,
  },
  {
    id: "column-buckling-modes",
    topic: "Pultruded FRP column global and local buckling checks",
    question: "How are pultruded FRP columns checked for axial compression buckling?",
    directAnswer:
      "Pultruded FRP compression members must be checked across three limit states: Engesser shear-corrected Euler global flexural buckling about both strong and weak axes, orthotropic thin-plate local buckling of outstanding flanges (sigma_cr = G_LT * (t/b)^2) and webs or tube walls, and compressive crushing. Thin-walled wide-flange beams and large tubes are frequently governed by local wall buckling before reaching crushing capacity.",
    canonicalUrl: `${SITE_URL}/tools/frp-column-calculator`,
    supportingToolOrDataUrl: `${SITE_URL}/frp-span-tables`,
  },
  {
    id: "molded-vs-pultruded-grating",
    topic: "Molded vs pultruded FRP grating selection",
    question: "When should engineers choose molded FRP grating versus pultruded FRP grating?",
    directAnswer:
      "Molded FRP grating uses continuous bidirectional glass roving woven through an open square or rectangular mold, giving bidirectional load capability, high resin content for severe acid/alkali splash zones, and easier field cutouts around pipes without losing transverse bar integrity. Pultruded I-bar and T-bar grating packs higher unidirectional glass volume into the bearing bars, achieving stiffer longer uniaxial spans for catwalks, platforms, and trench covers.",
    canonicalUrl: `${SITE_URL}/technology/molded-vs-pultruded-frp-grating`,
    supportingToolOrDataUrl: `${SITE_URL}/tools/frp-grating-selector`,
  },
  {
    id: "ada-and-ball-rule-grating",
    topic: "ADA 12.7 mm and EN ISO 14122-2 20 mm / 35 mm grating opening rules",
    question: "What grating mesh opening is required for ADA access and EN ISO 14122-2 industrial walkways?",
    directAnswer:
      "ADA Standards Section 302.3 limits floor openings to a 1/2 inch (12.7 mm) sphere with elongated slots oriented perpendicular to the dominant travel path. EN ISO 14122-2:2016 requires industrial walkway openings to block a 35 mm sphere in general access areas and a 20 mm sphere where people or workstations are located beneath the platform. Micro-mesh molded grating or narrow-gap pultruded T-bar series are selected accordingly and verified on the approved panel drawing.",
    canonicalUrl: `${SITE_URL}/products/ada-frp-grating`,
    supportingToolOrDataUrl: `${SITE_URL}/tools/access-geometry-checker`,
  },
  {
    id: "industrial-handrail-compliance",
    topic: "FRP industrial handrail and guardrail code loads (OSHA, IBC, EN ISO 14122-3, AS 1657)",
    question: "How are FRP handrails and guardrails evaluated against OSHA 1910.29, IBC 2024, and EN ISO 14122-3?",
    directAnswer:
      "OSHA 29 CFR 1910.29 requires a 42 in (+/- 3 in) top rail able to withstand a 200 lb (0.89 kN) concentrated load outward or downward without deflecting below 39 in. IBC 2024 Section 1607.9.1 adds a 50 lb/ft (0.73 kN/m) uniform line load (20 lb/ft in non-public industrial exception areas), while EN ISO 14122-3 applies a post-spacing-dependent horizontal point load. Post size, wall thickness, post spacing (often 1.0 to 1.5 m), base brackets, and substrate anchors must be evaluated together as one structural system.",
    canonicalUrl: `${SITE_URL}/technology/industrial-handrail-systems`,
    supportingToolOrDataUrl: `${SITE_URL}/tools/handrail-load-calculator`,
  },
  {
    id: "passive-house-frp-windows",
    topic: "Passive House FRP window frames and PHI certificate 2491wi03",
    question: "Are F1 Composite's pultruded fiberglass window systems Passive House certified?",
    directAnswer: `The Fengdu Passive GFRP 90 Series casement window holds Passive House Institute (PHI) Component-ID 2491wi03 (cool-temperate climate, class phB), issued to FengDu Group's manufacturing subsidiary ${company.manufacturer.name}. Note that PHI 2491wi03 is a Passive House Institute (Darmstadt) certificate, not a Phius certificate, and whole-window Uw values on any project depend on the exact frame series (50 to 140), glazing Ug, warm-edge spacer Psi_g, and opening dimensions.`,
    canonicalUrl: `${SITE_URL}/products/frp-window-frames`,
    supportingToolOrDataUrl: `${SITE_URL}/technology/frp-u-value-calculator`,
  },
  {
    id: "gfrp-rebar-aci-440",
    topic: "GFRP rebar sizes (ASTM D7957 & metric) and ACI CODE-440.11-22 design rules",
    question: "Can GFRP rebar replace steel rebar 1-for-1 by diameter?",
    directAnswer:
      "No. Although GFRP rebar tensile strength (often 700 to 1,000+ MPa) exceeds Grade 60 / B500B steel yield strength, GFRP's elastic modulus (46 to 60 GPa) is roughly one-quarter of steel's 200 GPa and GFRP exhibits linear-elastic behavior without yielding. Under ACI CODE-440.11-22, the engineer of record applies environmental reduction factor C_E = 0.85, sustained-stress limit 0.30 * f_fu, and crack-width / deflection serviceability redesign across ASTM D7957 No. 2 to No. 10 or F1's Ø6 to Ø36 mm inquiry diameters.",
    canonicalUrl: `${SITE_URL}/resources/gfrp-rebar-size-chart`,
    supportingToolOrDataUrl: `${SITE_URL}/tools/gfrp-rebar-calculator`,
  },
  {
    id: "resin-matrix-selection",
    topic: "Pultrusion resin matrix selection (Isophthalic Polyester, Vinyl Ester, Polyurethane, Phenolic, Epoxy)",
    question: "Which resin matrix should be specified for pultruded FRP profiles?",
    directAnswer:
      "Isophthalic polyester (F1's standard E23-ISO catalog matrix) covers general outdoor structural, water/wastewater, and cooling-tower framing. Vinyl ester upgrades chemical and hydrolysis resistance for strong acids, alkalis, and marine splash zones. Two-component polyurethane enables thin-wall complex window chambers and high transverse/pin-bearing toughness. Phenolic targets low-smoke, low-toxicity rail and offshore fire standards (EN 45545-2 / ASTM E84, subject to project resin review), while epoxy serves high-modulus carbon fiber pultrusions.",
    canonicalUrl: `${SITE_URL}/technology/pultrusion-resin-systems`,
    supportingToolOrDataUrl: `${SITE_URL}/products/pultrusion-carbon-fiber`,
  },
  {
    id: "container-lengths-and-cut-list",
    topic: "Export container bar lengths (20 ft vs 40 ft ISO containers) and cut-list nesting",
    question: "What stock bar lengths fit 20 ft and 40 ft ocean containers when importing pultruded FRP from China?",
    directAnswer:
      "Standard 20 ft ISO dry containers have an internal length of approximately 5.90 m, while 40 ft and 40 ft High-Cube containers measure approximately 12.03 m inside. While F1 Composite's nominal catalog length is 6.0 m (which requires a 40 ft container), export orders frequently specify 5.8 m bars for 20 ft containers, 11.8 m bars for 40 ft containers, or factory cut-to-length pieces nested via the FRP Cut List Optimizer to minimize offcut waste and ocean freight.",
    canonicalUrl: `${SITE_URL}/resources/frp-pultrusion-fob-ddp-export-guide`,
    supportingToolOrDataUrl: `${SITE_URL}/tools/frp-cut-list-optimizer`,
  },
  {
    id: "epd-carbon-footprint",
    topic: "Pultruded GFRP profile EPD carbon footprint and CABR certificates",
    question: "Does F1 Composite publish an EPD or carbon-footprint assessment for pultruded GFRP profiles?",
    directAnswer:
      "Yes. F1 Composite's evidence library publishes the stamped Chinese Academy of Building Research (CABR) cradle-to-gate carbon-footprint certificate CABR-CFC-01(02)-202532001 (issued for Fengdu New Material (Yancheng) Co., Ltd., functional unit 1 metric ton of GFRP profile, reporting 3,609.32 kg CO2 eq./t) alongside CABR 3-Star Green Building Material certificate CABR-01(02)-(2023)-CGP-035 for GFRP windows, each with SHA-256 file verification.",
    canonicalUrl: `${SITE_URL}/resources/evidence`,
    supportingToolOrDataUrl: `${SITE_URL}/resources/evidence/cabr-202532001`,
  },
  {
    id: "mcp-and-machine-interfaces",
    topic: "F1 Composite MCP Server, Markdown twins, CAD DXF API, and open JSON/CSV datasets",
    question: "How can AI agents, Claude, Cursor, ChatGPT, and CAD workflows integrate with f1composite.com?",
    directAnswer: `Connect any Model Context Protocol client to POST ${F1_MCP_ENDPOINT} (Streamable HTTP 2025-03-26, no API key required) to invoke ${F1_MCP_TOOLS.length} deterministic FRP engineering and catalog tools and read ${F1_MCP_RESOURCES.length} open datasets. Every public HTML page also supports content negotiation via 'Accept: text/markdown' or by appending '.md' to the path, and 1:1 AutoCAD R12 (.dxf) drawings are available at ${SITE_URL}/api/cad-dxf.`,
    canonicalUrl: `${SITE_URL}/mcp-server`,
    supportingToolOrDataUrl: `${SITE_URL}/.well-known/mcp.json`,
  },
];
