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

test("llms.txt, llms-full.txt and publicKnowledge sync all 6 static CSV datasets, catalog JSON and both manuals in clean Markdown", () => {
  const { DATASET_FILES, CATALOG_JSON_PATH, OPEN_DATA_LICENSE, datasetSchema } = loadProjectModule("lib/datasetFiles.ts");
  const { DESIGN_MANUAL } = loadProjectModule("content/data/designManual.ts");
  const { GRATING_MANUAL } = loadProjectModule("content/data/gratingManual.ts");
  const { buildLlmsIndex, buildLlmsContent } = loadProjectModule("lib/llmsContent.ts");
  const { buildPublicKnowledge } = loadProjectModule("lib/publicKnowledge.ts");

  const index = buildLlmsIndex();
  const full = buildLlmsContent();
  const knowledge = buildPublicKnowledge();

  assert.equal(DATASET_FILES.length, 6);
  assert.equal(knowledge.datasets.length, 6);
  for (const file of DATASET_FILES) {
    assert.ok(existsSync(join(root, "public", file.path)), `static CSV missing on disk: public${file.path}`);
    assert.ok(index.includes(file.path), `llms.txt missing CSV dataset ${file.path}`);
    assert.ok(full.includes(file.path), `llms-full.txt missing CSV dataset ${file.path}`);
    assert.ok(knowledge.datasets.some((d) => d.id === file.id && d.csvUrl.endsWith(file.path)), `publicKnowledge missing ${file.id}`);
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
  assert.match(technicalData, /datasetSchema\("e23-laminate-properties"\)/);
  assert.match(technicalData, /datasetFile\("e23-laminate-properties"\)\.path/);
  assert.match(technicalData, /verificationPath\("sgs-shin2608002943cm01"\)/);
  assert.match(technicalData, /verificationPath\("sgs-shin2608002943cm02"\)/);
  assert.match(technicalData, /verificationPath\("sgs-gzmr260702529004"\)/);

  const validation = read("app/frp-profile-calculator/validation/page.tsx");
  assert.match(validation, /datasetSchema\("calculator-validation-benchmarks"\)/);
  assert.match(validation, /datasetFile\("calculator-validation-benchmarks"\)\.path/);

  const qualityTesting = read("app/technology/quality-testing/page.tsx");
  assert.match(qualityTesting, /<JsonLd\b/);
  assert.match(qualityTesting, /verificationPath\(verification\.slug\)/);
});

test("zero duplicate FAQPage entities across all pages and FAQDisclosure renders semantic h3", () => {
  const { buildFaqPageSchema } = loadProjectModule("lib/faqSchema.ts");
  const sample = buildFaqPageSchema([
    { question: "What is pultruded FRP?", answer: "A continuous-fiber composite." },
    {
      question: "Does it extract ReactNode answers?",
      answer: { props: { children: ["Yes, ", { props: { children: "clean plain text" } }, "."] } },
    },
  ]);
  assert.equal(sample["@type"], "FAQPage");
  assert.equal(sample.mainEntity.length, 2);
  assert.equal(sample.mainEntity[1].acceptedAnswer.text, "Yes, clean plain text.");

  const disclosure = read("components/ui/FAQDisclosure.tsx");
  assert.match(disclosure, /<summary[^>]*>[\s\S]*?<h3\b/);
  assert.doesNotMatch(disclosure, /<span className="flex items-start justify-between/);

  const pages = collectFiles("app", "page.tsx");
  const duplicates = [];
  for (const file of pages) {
    const source = read(file);
    const manualCount = (source.match(/"@type"\s*:\s*"FAQPage"/g) ?? []).length;
    const autoMatches = [...source.matchAll(/<(?:FAQ|FAQList|AnswerBlocks)\b[^>]*>/gs)]
      .filter((match) => !/\bomitSchema\b/.test(match[0]));
    if (manualCount + autoMatches.length > 1) {
      duplicates.push(`${file} (manual=${manualCount}, auto=${autoMatches.length})`);
    }
  }
  assert.deepEqual(duplicates, [], `duplicate FAQPage detected in: ${duplicates.join(", ")}`);
  assert.match(read("app/case-studies/beam-bridge/page.tsx"), /<FAQ\b[^>]*\bomitSchema\b/);
});

test("10 unit conversion pages, SpeakableSpecification and free tool offers are enforced", () => {
  const { UNIT_CONVERSION_PAGES } = loadProjectModule("lib/unitConversionPages.ts");
  assert.equal(UNIT_CONVERSION_PAGES.length, 10);
  for (const slug of ["kg-m-to-lb-ft", "kn-m-to-lb-ft", "mm4-to-in4", "w-m2k-to-btu"]) {
    assert.ok(UNIT_CONVERSION_PAGES.some((page) => page.slug === slug), `missing conversion page ${slug}`);
  }

  const whatIsFrp = read("app/what-is-frp/page.tsx");
  assert.match(whatIsFrp, /"@type":\s*"SpeakableSpecification"/);
  assert.match(whatIsFrp, /id="frp-definition-summary"/);

  const conversionPair = read("app/tools/frp-unit-converter/[pair]/page.tsx");
  assert.match(conversionPair, /"@type":\s*"SpeakableSpecification"/);
  assert.match(conversionPair, /id="conversion-summary"/);

  const toolPages = [
    "app/tools/page.tsx",
    "app/tools/frp-unit-converter/page.tsx",
    "app/tools/frp-unit-converter/[pair]/page.tsx",
    "app/tools/frp-grating-selector/page.tsx",
    "app/tools/access-geometry-checker/page.tsx",
    "app/tools/handrail-load-calculator/page.tsx",
    "app/tools/profile-finder/page.tsx",
    "app/tools/thermal-expansion-calculator/page.tsx",
    "app/tools/gfrp-rebar-calculator/page.tsx",
    "app/tools/frp-life-cycle-cost-calculator/page.tsx",
    "app/tools/frp-cut-list-optimizer/page.tsx",
    "app/tools/frp-column-calculator/page.tsx",
    "app/tools/nafs-performance-grade-calculator/page.tsx",
    "app/frp-profile-calculator/page.tsx",
    "app/frp-density-calculator/page.tsx",
    "app/technology/frp-u-value-calculator/page.tsx",
    "app/fiberglass-pultruded-profile-price/page.tsx",
  ];
  for (const file of toolPages) {
    const source = read(file);
    assert.match(source, /"@type":\s*"Offer"[\s\S]*?price:\s*"0"[\s\S]*?priceCurrency:\s*"USD"/, `${file} missing free Offer`);
  }
});

test("7 standard structural shape pages and 3 grating pages publish 40–60 word direct-answer KeyFacts", () => {
  const pages = [
    "app/products/fiberglass-structural-shapes/frp-i-beam/page.tsx",
    "app/products/fiberglass-structural-shapes/frp-channel/page.tsx",
    "app/products/fiberglass-structural-shapes/frp-angle/page.tsx",
    "app/products/fiberglass-structural-shapes/frp-square-tube/page.tsx",
    "app/products/fiberglass-structural-shapes/frp-tube/page.tsx",
    "app/products/fiberglass-structural-shapes/frp-flat-bar/page.tsx",
    "app/products/fiberglass-structural-shapes/frp-rod/page.tsx",
    "app/products/grating/page.tsx",
    "app/products/frp-gratings/page.tsx",
    "app/products/molded-frp-grating/page.tsx",
  ];
  for (const file of pages) {
    const source = read(file);
    assert.match(source, /<KeyFacts\b/, `${file} missing <KeyFacts>`);
    assert.match(source, /facts=\{keyFacts\}/, `${file} missing facts={keyFacts}`);
    const match = source.match(/<KeyFacts[\s\S]*?summary=(?:"([^"]+)"|\{`([^`]+)`\})/);
    assert.ok(match, `${file} missing KeyFacts summary`);
    const raw = (match[1] ?? match[2]).replace(/\$\{[^}]+\}/g, "23");
    const words = raw.trim().split(/\s+/).length;
    assert.ok(words >= 40 && words <= 60, `${file} KeyFacts summary has ${words} words (expected 40–60): "${raw}"`);
  }
});

test("AccessGeometryChecker renders SSR summary across ladder, stair and walkway standards and organizationSchema anchors knowsAbout to Wikidata", () => {
  const checker = read("components/tools/AccessGeometryChecker.tsx");
  assert.match(checker, /ACCESS_STANDARD_SUMMARY/);
  for (const token of ["OSHA 29 CFR 1910.23", "EN ISO 14122-4:2016", "OSHA 29 CFR 1910.25", "EN ISO 14122-3:2016", "EN ISO 14122-2:2016", "ASCE 7-22"]) {
    assert.ok(checker.includes(token), `AccessGeometryChecker SSR summary missing ${token}`);
  }

  const { organizationSchema } = loadProjectModule("lib/seo.ts");
  const { company } = loadProjectModule("content/data/company.ts");
  assert.equal(organizationSchema.knowsAbout.length, company.knowsAbout.length);
  for (const [index, entry] of organizationSchema.knowsAbout.entries()) {
    assert.equal(entry.name, company.knowsAbout[index]);
    assert.ok(entry["@type"] === "Thing" || entry["@type"] === "DefinedTerm", `unexpected knowsAbout @type for ${entry.name}`);
    assert.match(entry.url, /^https:\/\/www\.f1composite\.com\//);
    const sameAs = Array.isArray(entry.sameAs) ? entry.sameAs : [entry.sameAs];
    assert.ok(sameAs.length >= 1 && sameAs.every((url) => /^https:\/\/www\.wikidata\.org\/wiki\/Q\d+$/.test(url)), `invalid Wikidata sameAs for ${entry.name}`);
  }
});
