// Knowledge-graph, schema integrity and GEO endpoint consistency checks.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { loadProjectModule } from "./load-project-module.mjs";

const root = resolve(import.meta.dirname, "..");
const read = (relativePath) => readFileSync(join(root, relativePath), "utf8");

function collectFiles(dir, filename) {
  const results = [];
  for (const entry of readdirSync(join(root, dir), { withFileTypes: true })) {
    const rel = join(dir, entry.name);
    if (entry.isDirectory()) results.push(...collectFiles(rel, filename));
    else if (entry.name === filename) results.push(rel);
  }
  return results;
}

/** RFC 9309 longest-match check for a robots.txt rule block. */
function isAllowedByRule(pathname, rule) {
  const allows = Array.isArray(rule.allow) ? rule.allow : rule.allow ? [rule.allow] : [];
  const disallows = Array.isArray(rule.disallow) ? rule.disallow : rule.disallow ? [rule.disallow] : [];
  let bestAllow = -1;
  let bestDisallow = -1;
  for (const prefix of allows) {
    if (prefix && pathname.startsWith(prefix)) bestAllow = Math.max(bestAllow, prefix.length);
  }
  for (const prefix of disallows) {
    if (prefix && pathname.startsWith(prefix)) bestDisallow = Math.max(bestDisallow, prefix.length);
  }
  return bestAllow >= bestDisallow;
}

test("buildProductFamilyPageSchema preserves additionalProperty, measurements, productLine and priceRange on Product mainEntity without retail offers", () => {
  const { buildProductFamilyPageSchema, ORGANIZATION_ID, WEBSITE_ID } = loadProjectModule("lib/seo.ts");
  const schema = buildProductFamilyPageSchema({
    name: "FRP I-Beam 200x100x10",
    description: "Pultruded fiberglass I-beam profile.",
    path: "/datasheets/frp-i-beam-200x100x10",
    image: "/opengraph-image",
    category: "Structural Profiles",
    material: ["Glass fiber reinforced polymer (GFRP)", "Isophthalic polyester"],
    productLine: "F1-STRUX",
    additionalProperty: [
      { name: "EN 13706 grade", value: "E23" },
      { name: "Designation", value: "I 200 × 100 × 10" },
    ],
    measurements: [{ propertyID: "massPerMetre", value: "5.2", unitText: "kg/m" }],
    priceRange: { lowPrice: "11.4", highPrice: "24", offerCount: "1" },
    dateModified: "2026-11-24",
    author: { name: "Haifeng Gong, Ph.D.", path: "/about/authors/haifeng-gong" },
    reviewedBy: { name: "Yifan Liu", path: "/about/authors/yifan-liu" },
  });

  assert.equal(schema["@type"], "WebPage");
  assert.equal(schema.isPartOf["@id"], WEBSITE_ID);
  assert.equal(schema.publisher["@id"], ORGANIZATION_ID);
  assert.equal(schema.mainEntity["@type"], "Product");
  assert.equal(schema.mainEntity["@id"], "https://www.f1composite.com/datasheets/frp-i-beam-200x100x10#product");
  assert.equal(schema.about["@id"], schema.mainEntity["@id"]);
  assert.equal(schema.mainEntity.brand["@id"], ORGANIZATION_ID);
  assert.equal(schema.mainEntity.manufacturer["@id"], ORGANIZATION_ID);
  assert.equal(schema.mainEntity.model, "F1-STRUX");
  assert.equal(schema.mainEntity.offers, undefined, "B2B quote-only families must not fabricate retail Offer prices");

  const props = schema.mainEntity.additionalProperty;
  assert.ok(Array.isArray(props) && props.length === 5, `expected 5 PropertyValues, got ${props?.length}`);
  assert.ok(props.some((p) => p.name === "Product line" && p.value === "F1-STRUX"));
  assert.ok(props.some((p) => p.name === "EN 13706 grade" && p.value === "E23"));
  assert.ok(props.some((p) => p.name === "Designation" && p.value === "I 200 × 100 × 10"));
  assert.ok(props.some((p) => p.propertyID === "massPerMetre" && p.value === "5.2" && p.unitText === "kg/m"));
  assert.ok(props.some((p) => p.propertyID === "indicativeFobPriceBand" && p.minValue === 11.4 && p.maxValue === 24));

  assert.equal(schema.author["@id"], "https://www.f1composite.com/about/authors/haifeng-gong#person");
  assert.equal(schema.reviewedBy["@id"], "https://www.f1composite.com/about/authors/yifan-liu#person");
});

test("no page emits a duplicate BreadcrumbList alongside PageHeader/Breadcrumbs", () => {
  const pages = collectFiles("app", "page.tsx");
  const duplicates = [];
  for (const file of pages) {
    const source = read(file);
    const hasAutoBreadcrumb = /<PageHeader\b/.test(source) || /<Breadcrumbs\b/.test(source);
    const hasManualBreadcrumb = /"@type"\s*:\s*"BreadcrumbList"/.test(source);
    if (hasAutoBreadcrumb && hasManualBreadcrumb) duplicates.push(file);
  }
  assert.deepEqual(duplicates, [], `duplicate BreadcrumbList found in: ${duplicates.join(", ")}`);
});

test("canonical orgRef and personRef resolve to #organization and /about/authors/<slug>#person", () => {
  const { orgRef, websiteRef, personRef, ORGANIZATION_ID, WEBSITE_ID } = loadProjectModule("lib/seo.ts");
  assert.deepEqual(orgRef, { "@id": ORGANIZATION_ID });
  assert.deepEqual(websiteRef, { "@id": WEBSITE_ID });

  for (const [input, slug] of [
    ["yifan-liu", "yifan-liu"],
    ["Yifan Liu, Application Engineer", "yifan-liu"],
    ["haifeng-gong", "haifeng-gong"],
    ["Haifeng Gong, Ph.D.", "haifeng-gong"],
    ["duowei-wang", "duowei-wang"],
    ["Duowei Wang, Ph.D.", "duowei-wang"],
  ]) {
    const node = personRef(input);
    assert.equal(node["@type"], "Person");
    assert.equal(node["@id"], `https://www.f1composite.com/about/authors/${slug}#person`);
    assert.equal(node.url, `https://www.f1composite.com/about/authors/${slug}`);
    assert.deepEqual(node.worksFor, orgRef);
  }

  const guardedPages = [
    "app/case-studies/beam-bridge/page.tsx",
    "app/technology/frp-profile-machining/page.tsx",
    "app/technology/quality-testing/page.tsx",
    "app/frp-profile-calculator/methodology/page.tsx",
    "app/pultruded-frp-profiles/page.tsx",
    "app/resources/frp-pultrusion-fob-ddp-export-guide/page.tsx",
    "app/resources/how-to-choose-frp-pultrusion-supplier/page.tsx",
    "app/technology/pultrusion-resin-systems/page.tsx",
    "app/technology/pultrusion-vs-extrusion-filament-winding/page.tsx",
  ];
  for (const file of guardedPages) {
    const source = read(file);
    assert.doesNotMatch(source, /"@type"\s*:\s*"Organization"/, `${file} still emits an inline Organization node`);
    assert.doesNotMatch(source, /"@type"\s*:\s*"Person"/, `${file} still emits a detached inline Person node`);
    assert.match(source, /\borgRef\b/, `${file} must reference orgRef`);
    assert.match(source, /\bwebsiteRef\b/, `${file} must reference websiteRef`);
  }
});

test("every site URL advertised by llms.txt, llms-full.txt and publicKnowledge is allowed by robots.ts", () => {
  const robots = loadProjectModule("app/robots.ts").default();
  const { buildLlmsIndex, buildLlmsContent } = loadProjectModule("lib/llmsContent.ts");
  const { buildPublicKnowledge } = loadProjectModule("lib/publicKnowledge.ts");

  const rules = Array.isArray(robots.rules) ? robots.rules : [robots.rules];
  const surfaces = [
    ["llms.txt", buildLlmsIndex()],
    ["llms-full.txt", buildLlmsContent()],
    ["publicKnowledge", JSON.stringify(buildPublicKnowledge())],
  ];

  const urlPattern = /https:\/\/www\.f1composite\.com(\/[^\s)"'`,>}]*)/g;
  for (const [label, content] of surfaces) {
    assert.doesNotMatch(content, /\/api\/catalog\b/, `${label} must not advertise disallowed /api/catalog`);
    const paths = new Set([...content.matchAll(urlPattern)].map((match) => match[1].replace(/[.,;]+$/, "")));
    assert.ok(paths.size > 20, `${label} should advertise site URLs`);
    for (const pathname of paths) {
      for (const rule of rules) {
        assert.ok(
          isAllowedByRule(pathname, rule),
          `${label} advertises ${pathname}, which is blocked by robots.ts rule for ${JSON.stringify(rule.userAgent)}`,
        );
      }
    }
  }

  const aiContextRoute = read("app/api/ai-context/route.ts");
  assert.match(aiContextRoute, /export const revalidate\s*=\s*\d+/);
  assert.doesNotMatch(aiContextRoute, /force-dynamic/);
  assert.doesNotMatch(aiContextRoute, /rateLimit/);

  assert.ok(existsSync(join(root, "app/downloads/data/f1-catalog.json/route.ts")));
  const catalogRoute = read("app/downloads/data/f1-catalog.json/route.ts");
  assert.match(catalogRoute, /export const revalidate\s*=\s*\d+/);
});

test("llms.txt and llms-full.txt list all 4 static CSV datasets, catalog JSON and both manuals in clean Markdown", () => {
  const { DATASET_FILES, CATALOG_JSON_PATH, OPEN_DATA_LICENSE, datasetSchema } = loadProjectModule("lib/datasetFiles.ts");
  const { DESIGN_MANUAL } = loadProjectModule("content/data/designManual.ts");
  const { GRATING_MANUAL } = loadProjectModule("content/data/gratingManual.ts");
  const { buildLlmsIndex, buildLlmsContent } = loadProjectModule("lib/llmsContent.ts");

  const index = buildLlmsIndex();
  const full = buildLlmsContent();

  assert.equal(DATASET_FILES.length, 4);
  for (const file of DATASET_FILES) {
    assert.ok(index.includes(file.path), `llms.txt missing CSV dataset ${file.path}`);
    assert.ok(full.includes(file.path), `llms-full.txt missing CSV dataset ${file.path}`);
    const schema = datasetSchema(file.id);
    assert.ok(schema["@id"] && schema.version && schema.dateModified);
    assert.equal(schema.isAccessibleForFree, true);
    assert.equal(schema.license, OPEN_DATA_LICENSE);
    assert.ok(!schema.license.endsWith("/terms"), `${file.id} license should not point to noindex /terms`);
  }

  for (const asset of [CATALOG_JSON_PATH, DESIGN_MANUAL.file, GRATING_MANUAL.file]) {
    assert.ok(index.includes(asset), `llms.txt missing ${asset}`);
    assert.ok(full.includes(asset), `llms-full.txt missing ${asset}`);
  }

  assert.doesNotMatch(full, /Specification:\s*\{/, "llms-full.txt should render structured Markdown instead of JSON.stringify");
  assert.doesNotMatch(full, /## Concrete reinforcement\n\{/, "llms-full.txt rebar section should render structured Markdown");
});

test("technical-data, calculator validation and quality-testing emit complete schemas and verification links", () => {
  const technicalData = read("app/resources/technical-data/page.tsx");
  assert.match(technicalData, /"@type": "Dataset"/);
  assert.match(technicalData, /"@id": `\$\{absoluteUrl\(pagePath\)\}#dataset`/);
  assert.match(technicalData, /variableMeasured:/);
  assert.match(technicalData, /dateModified:/);
  assert.match(technicalData, /license:\s*OPEN_DATA_LICENSE/);
  assert.match(technicalData, /verificationPath\("sgs-shin2608002943cm01"\)/);
  assert.match(technicalData, /verificationPath\("sgs-shin2608002943cm02"\)/);
  assert.match(technicalData, /verificationPath\("sgs-gzmr260702529004"\)/);

  const validation = read("app/frp-profile-calculator/validation/page.tsx");
  assert.match(validation, /"@type": "Dataset"/);
  assert.match(validation, /"@id": `\$\{absoluteUrl\(pagePath\)\}#dataset`/);
  assert.match(validation, /isAccessibleForFree:\s*true/);
  assert.match(validation, /license:\s*OPEN_DATA_LICENSE/);

  const qualityTesting = read("app/technology/quality-testing/page.tsx");
  assert.match(qualityTesting, /<JsonLd\b/);
  assert.match(qualityTesting, /verificationPath\(verification\.slug\)/);
});
