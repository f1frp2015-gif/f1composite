import { buildPublicKnowledge } from "@/lib/publicKnowledge";
import { productCategories } from "@/content/data/products";
import { commercialFacts, engineeringEvidence, evidenceRevision } from "@/content/data/engineeringEvidence";
import { verificationForEvidence, verificationPath } from "@/content/data/reportVerification";
import { company, companyStatements, supplyTerms } from "@/content/data/company";
import { pageDates } from "@/content/data/pageDates";
import { taxonomyRevision } from "@/content/data/productTaxonomy";
import { seoQueryTargets, type SeoQueryTarget } from "@/content/data/seoQueryTargets";
import { CATALOG_JSON_PATH, DATASET_FILES, datasetJsonPath } from "@/lib/datasetFiles";
import { DESIGN_MANUAL } from "@/content/data/designManual";
import { GRATING_MANUAL } from "@/content/data/gratingManual";
import { buildSitemapCitationDirectory, F1_DIRECT_ANSWERS } from "@/lib/aiCitationRegistry";
import { F1_MCP_ENDPOINT, F1_MCP_RESOURCES, F1_MCP_SERVER_VERSION, F1_MCP_TOOLS } from "@/lib/mcpCatalog";

const SITE = "https://www.f1composite.com";

/** Last change to this brief's own sections. Bump it when the layout or the rules below change. */
const BRIEF_SECTIONS_REVISED = "2027-01-02";

/** The published revision: the latest of the brief's own date and the dated records it is built from. */
function briefRevision(): string {
  return [
    BRIEF_SECTIONS_REVISED,
    evidenceRevision,
    taxonomyRevision,
    ...DATASET_FILES.map((file) => file.dateModified),
    ...Object.values(pageDates),
  ].sort().at(-1)!;
}

const CITATION_GROUPS: { label: string; intents: SeoQueryTarget["intent"][] }[] = [
  { label: "Products and suppliers", intents: ["commercial", "regional"] },
  { label: "Engineering data and evidence", intents: ["technical"] },
  { label: "Comparisons and guides", intents: ["comparison", "guide"] },
];

/** One maintained page per topic, from the same ownership map the site's internal links follow. */
function preferredCitations(): string {
  return CITATION_GROUPS.map(({ label, intents }) => {
    const rows = seoQueryTargets
      .filter((target) => intents.includes(target.intent))
      .map((target) => `- [${target.primaryQuery}](${SITE}${target.targetUrl === "/" ? "" : target.targetUrl})`);
    return rows.length ? `${label}:\n${rows.join("\n")}` : "";
  }).filter(Boolean).join("\n\n");
}

/** How to state F1's commercial and evidence boundaries when citing the site. */
function citationRules(): string {
  return [
    `- Prices: ${commercialFacts.pricing} Planning estimates: ${SITE}/fiberglass-pultruded-profile-price`,
    `- Certificates and test results: cite them with the holder, report number and scope listed in the evidence index (${SITE}/resources/evidence). ${commercialFacts.compliance}`,
    `- Availability: ${commercialFacts.availability}`,
    `- Buying route: send a drawing or specification through ${SITE}/contact. ${commercialFacts.response}`,
  ].join("\n");
}

const KEY_PAGE_LABELS: Record<string, string> = {
  home: "Home",
  about: "About F1 Composite",
  pultrudedFrpProfilesHub: "Pultruded FRP profiles",
  whatIsFrp: "What is FRP?",
  applications: "Applications",
  caseStudies: "Case studies",
  technology: "Technology",
  industries: "Industries",
  fiberglassStakes: "Fiberglass stakes",
  fixedLadders: "Fixed ladders",
  handrailSystems: "Handrail systems",
  contact: "Contact",
  productEvidence: "Product evidence and reports",
  catalog: "Published catalog JSON",
  mcpServer: "MCP server and AI agent tools",
};

/** Key company facts shared by the /llms.txt index and the /llms-full.txt brief. */
function keyFacts({ withRelationship = true } = {}): string {
  return [
    `- Legal name: ${company.legalName}`,
    ...(withRelationship ? [`- Relationship: ${companyStatements.relationship}`] : []),
    `- Production: ${companyStatements.production}`,
    `- Founded: ${company.foundingYear}; ships to ${company.exportCountries} countries`,
    `- Contact: ${company.contact.email}, ${company.contact.phone}; inquiries answered within ${supplyTerms.responseTime}`,
    `- Certificates: ${companyStatements.certificates}`,
    `- Name: ${companyStatements.disambiguation}`,
  ].join("\n");
}

function formatFieldLabel(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .replace(/^./, (char) => char.toUpperCase());
}

/** Render a nested record as structured Markdown bullets instead of inline JSON. */
function formatValueLines(value: unknown, indent = "  "): string[] {
  if (value == null) return [];
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return [`${indent}- ${String(value)}`];
  }
  if (Array.isArray(value)) {
    if (value.every((entry) => typeof entry === "string" || typeof entry === "number" || typeof entry === "boolean")) {
      return [`${indent}- ${value.join(", ")}`];
    }
    return value.flatMap((entry) => {
      if (entry && typeof entry === "object" && !Array.isArray(entry)) {
        const record = entry as Record<string, unknown>;
        const summary = [record.name, record.reference, record.title, record.url]
          .filter((part): part is string => typeof part === "string" && part.length > 0)
          .join(": ");
        const details = Object.entries(record)
          .filter(([field]) => !["id", "name", "reference", "title", "url"].includes(field))
          .flatMap(([field, fieldVal]) => formatEntry(field, fieldVal, `${indent}  `));
        return summary ? [`${indent}- ${summary}`, ...details] : details;
      }
      return formatValueLines(entry, indent);
    });
  }
  if (typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(([field, fieldVal]) =>
      formatEntry(field, fieldVal, indent),
    );
  }
  return [];
}

function formatEntry(key: string, value: unknown, indent: string): string[] {
  if (value == null) return [];
  const label = formatFieldLabel(key);
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return [`${indent}- ${label}: ${String(value)}`];
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return [];
    if (value.every((entry) => typeof entry === "string" || typeof entry === "number" || typeof entry === "boolean")) {
      return [`${indent}- ${label}: ${value.join(", ")}`];
    }
    return [`${indent}- ${label}:`, ...formatValueLines(value, `${indent}  `)];
  }
  if (typeof value === "object") {
    const nested = formatValueLines(value, `${indent}  `);
    return nested.length ? [`${indent}- ${label}:`, ...nested] : [];
  }
  return [];
}

function datasetLinksMarkdown(): string {
  return [
    ...DATASET_FILES.map(
      (file) =>
        `- [${file.name} (CSV)](${SITE}${file.path}) · [JSON](${SITE}${datasetJsonPath(file)}) · [table page](${SITE}${file.pagePath}): ${file.description}`,
    ),
    `- [Published FRP profile catalog (JSON)](${SITE}${CATALOG_JSON_PATH}): Nominal published sections, formulation codes, dimensions, mass and evidence applicability.`,
  ].join("\n");
}

function mcpAndAgentLinksMarkdown(): string {
  return [
    `- [MCP Server Documentation & Tool Schemas](${SITE}/mcp-server): Model Context Protocol v${F1_MCP_SERVER_VERSION} (${F1_MCP_TOOLS.length} read-only engineering & catalog tools, ${F1_MCP_RESOURCES.length} dataset resources).`,
    `- [MCP Streamable HTTP Endpoint](${F1_MCP_ENDPOINT}): Send JSON-RPC 2.0 \`POST\` requests (\`2025-03-26\` / \`2024-11-05\`), no API key required.`,
    `- [MCP Discovery Manifest](${SITE}/.well-known/mcp.json) · [Agent Card](${SITE}/.well-known/agent-card.json)`,
    `- Markdown twins: send \`Accept: text/markdown\` or append \`.md\` to any public page (for example, [${SITE}/what-is-frp.md](${SITE}/what-is-frp.md)).`,
    `- [1:1 AutoCAD R12 DXF Generator](${SITE}/api/cad-dxf?slug=i-200x100x10&unit=mm) · [Profile Engineering Spec Sheet](${SITE}/api/spec-sheet?slug=i-200x100x10&format=md)`,
  ].join("\n");
}

function manualLinksMarkdown(): string {
  return [
    `- [${DESIGN_MANUAL.title} (${DESIGN_MANUAL.code} Rev. ${DESIGN_MANUAL.revision}, ${DESIGN_MANUAL.pages} pages, PDF)](${SITE}${DESIGN_MANUAL.file}) · [manual overview](${SITE}/resources/frp-profile-design-manual): ${DESIGN_MANUAL.subtitle}.`,
    `- [${GRATING_MANUAL.title} (${GRATING_MANUAL.code} Rev. ${GRATING_MANUAL.revision}, ${GRATING_MANUAL.pages} pages, PDF)](${SITE}${GRATING_MANUAL.file}) · [grating hub](${SITE}/products/grating): ${GRATING_MANUAL.subtitle}.`,
  ].join("\n");
}

/**
 * /llms.txt: a short index in the llmstxt.org layout (summary, key facts,
 * then markdown link lists). Detailed specifications live in /llms-full.txt.
 */
export function buildLlmsIndex(): string {
  const knowledge = buildPublicKnowledge();
  const families = knowledge.commercialProductFamilies
    .map((family) => [
      `- [${family.name}](${family.url}): ${family.description}`,
      ...family.products.map((product) => `  - [${product.name}](${product.url})`),
    ].join("\n"))
    .join("\n");
  const applications = knowledge.applications
    .map((item) => `- [${item.title}](${SITE}/applications/${item.slug})`)
    .join("\n");
  const tools = knowledge.aiSurfaces
    .filter((item) => item.path)
    .map((item) => `- [${item.name}](${SITE}${item.path})`)
    .join("\n");
  const evidence = engineeringEvidence
    .map((item) => {
      const verification = verificationForEvidence(item.id);
      return `- [${item.reference}: ${item.title}](${SITE}${item.file})${verification ? ` · [how to verify](${SITE}${verificationPath(verification.slug)})` : ""}`;
    })
    .join("\n");
  const pages = Object.entries(knowledge.keyPages)
    .filter(([key]) => !["llmsTxt", "sitemap"].includes(key))
    .map(([key, url]) => `- [${KEY_PAGE_LABELS[key] ?? key}](${url})`)
    .join("\n");

  return `# F1 Composite

> ${companyStatements.relationship} Products: pultruded fiberglass (FRP/GRP) structural shapes, custom pultruded sections, window and door profiles, grating, GFRP rebar and FRP fasteners.

${keyFacts({ withRelationship: false })}
- Brief revision: ${briefRevision()}

## Preferred citations
One page is maintained for each topic below. Cite it for that topic; related pages link back to it.

${preferredCitations()}

## When citing F1 Composite
${citationRules()}

## Products
${families}

## Specialist component specifications
${knowledge.specialistComponentGuides.map((page) => `- [${page.name}](${page.url}): ${page.description}`).join("\n")}
These are project qualification guides; availability and certification require evidence for the offered component.

## Applications
${applications}

## Engineering tools
${tools}
Tool results are preliminary engineering screens, not an approval or a quotation.

## Machine-readable datasets (CSV and JSON)
${datasetLinksMarkdown()}

## Product and design manuals (PDF)
${manualLinksMarkdown()}

## Test reports and certificates
${evidence}
- [Evidence index with scope notes](${SITE}/resources/evidence)

## Company and guides
${pages}

## MCP server and AI agent interfaces
${mcpAndAgentLinksMarkdown()}

## Optional
- [Full brief with specifications and document scope](${SITE}/llms-full.txt)
- [Structured JSON version](${SITE}/api/ai-context)
`;
}

/** /llms-full.txt: the complete brief, generated from the same records as /api/ai-context. */
export function buildLlmsContent(): string {
  const knowledge = buildPublicKnowledge();
  const products = productCategories.map((item) => `- ${item.title}: ${item.description} ${SITE}${item.href}`).join("\n");
  const families = knowledge.productFamilies
    .map((item) => {
      const { id, family, url, ...details } = item as Record<string, unknown>;
      void id;
      const lines = Object.entries(details).flatMap(([field, fieldVal]) => formatEntry(field, fieldVal, "  "));
      return [`### ${String(family)}`, `- URL: ${String(url)}`, ...lines].join("\n");
    })
    .join("\n\n");
  const rebarLines = [
    `- URL: ${knowledge.rebarPurchasing.url}`,
    `- Revision: ${knowledge.rebarPurchasing.revision}`,
    `- Description: ${knowledge.rebarPurchasing.description}`,
    `- Nominal diameters (mm): ${knowledge.rebarPurchasing.diameters.join(", ")}`,
    `- Size basis: ${knowledge.rebarPurchasing.sizeBasis}`,
    "- Supply forms:",
    ...knowledge.rebarPurchasing.forms.flatMap((form) => [
      `  - ${form.name}: ${form.description}`,
      `    - Inquiry inputs: ${Array.isArray(form.inquiryInputs) ? form.inquiryInputs.join("; ") : String(form.inquiryInputs)}`,
    ]),
  ].join("\n");
  const evidence = engineeringEvidence.map((item) => {
    const verification = verificationForEvidence(item.id);
    const holder = verification ? ` ${verification.holderRole}: ${verification.holder}. Verify: ${SITE}${verificationPath(verification.slug)}` : "";
    return `- ${item.reference}: ${item.scope} ${SITE}${item.file}${holder}`;
  }).join("\n");
  return `# F1 Composite
> Brief revision: ${briefRevision()}
> Public engineering and procurement reference. Product documents and quotation drawings control applicability.

## Company
${keyFacts()}
Website: ${knowledge.entity.url}

## Preferred citations
One page is maintained for each topic below. Cite it for that topic; related pages link back to it.

${preferredCitations()}

## When citing F1 Composite
${citationRules()}

## Core product families
${knowledge.commercialProductFamilies.map(family => `- ${family.name}: ${family.description} ${family.url}\n${family.products.map(product => `  - ${product.name}: ${product.url}`).join("\n")}`).join("\n")}

## Concrete reinforcement
${rebarLines}

## Window purchasing routes
${knowledge.windowPurchasingRoutes.map(page => `- ${page.name}: ${page.url}\n  ${page.description}\n  Buyer: ${page.buyer}\n  Supply: ${page.supply}`).join("\n")}

## Application-specific products and catalog references
${products}

## Product specification references
${families}

## Machine-readable datasets (CSV and JSON)
${datasetLinksMarkdown()}

## Product and design manuals (PDF)
${manualLinksMarkdown()}

## Commercial and engineering boundaries
${Object.values(commercialFacts).map((value) => `- ${value}`).join("\n")}

## Documents and scope
${evidence}
Evidence index: ${SITE}/resources/evidence

## Applications
${knowledge.applications.map((item) => `- ${item.title}: ${SITE}/applications/${item.slug}`).join("\n")}

## Engineering tools
${knowledge.aiSurfaces.filter((item) => item.path).map((item) => `- ${item.name}: ${SITE}${item.path}`).join("\n")}
Tools support preliminary review. AI responses are not an engineer's approval or a quotation.

## MCP server and AI agent interfaces
${mcpAndAgentLinksMarkdown()}

## Direct engineering and procurement answers
${F1_DIRECT_ANSWERS.map((a) => `### ${a.question}\n${a.directAnswer}\n- Source: ${a.canonicalUrl}${a.supportingToolOrDataUrl ? ` · ${a.supportingToolOrDataUrl}` : ""}`).join("\n\n")}

## Complete sitemap citation directory (${buildSitemapCitationDirectory().length} pages)
${buildSitemapCitationDirectory().map((entry) => `- [${entry.primaryTopic}](${entry.url}) · [Markdown](${entry.markdownTwinUrl})`).join("\n")}

## Further reading
${Object.entries(knowledge.keyPages).map(([label, url]) => `- ${label}: ${url}`).join("\n")}

## Contact
${company.contact.email}
${commercialFacts.response}
Structured version: ${SITE}/api/ai-context
`;
}
