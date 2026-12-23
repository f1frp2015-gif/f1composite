import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import test from "node:test";
import { loadProjectModule } from "./load-project-module.mjs";

const root = resolve(import.meta.dirname, "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");

const {
  compareHandrailOptions,
  compareFrpPostSizing,
  COMPARISON_SPACING_MM,
} = loadProjectModule("lib/handrailMaterialComparison.ts");
const { checkGuardrail } = loadProjectModule("lib/guardrailLoads.ts");
const { imagesForRoute } = loadProjectModule("lib/pageImages.ts");
const { coverFor } = loadProjectModule("lib/covers.ts");

const near = (actual, expected, tolerance) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not ${expected} ± ${tolerance}`);

test("FRP rows agree with the handrail load calculator", () => {
  const rows = compareHandrailOptions();
  assert.equal(rows.length, 5, "should compare carbon steel, aluminum, 316 stainless, FRP square and FRP round");
  for (const row of rows.filter((item) => item.id.startsWith("frp"))) {
    for (const [caseId, heightMm, deflection] of [
      ["us-osha", 1067, row.oshaDeflectionMm],
      ["eu-iso14122", 1100, row.isoDeflectionMm],
    ]) {
      const check = checkGuardrail({
        caseId,
        heightMm,
        spacingMm: COMPARISON_SPACING_MM,
        post: row.section,
        rail: row.section,
        materialId: "frp-e23",
        method: "lrfd-asce",
        envId: "outdoor",
      });
      near(deflection, check.deflectionMm, 0.01);
      if (caseId === "us-osha") near(row.strengthRatio, check.post.capacityRatio, 0.001);
    }
  }
});

test("metal rows match hand calculation and published pipe weights (carbon steel, 6061-T6 aluminum and 316SS)", () => {
  const [steel, aluminum, stainless316] = compareHandrailOptions();
  // NPS 1½ Schedule 40: 2.72 lb/ft carbon steel (4.05 kg/m), 0.94 lb/ft aluminum (1.39 kg/m), ~4.13 kg/m 316SS.
  near(steel.kgPerM, 4.05, 0.02);
  near(aluminum.kgPerM, 1.39, 0.02);
  near(stainless316.kgPerM, 4.13, 0.03);
  near(steel.oshaStressMPa, 178, 1);
  near(steel.oshaDeflectionMm, 14, 0.4);
  near(stainless316.oshaDeflectionMm, 14.3, 0.5);
  assert.ok(stainless316.strengthRatio > 1.1 && stainless316.strengthRatio < steel.strengthRatio);
});

test("FRP post-sizing sensitivity rows match checkGuardrail and show how 60 mm / 75 mm posts satisfy ISO 30 mm deflection", () => {
  const cases = compareFrpPostSizing();
  assert.equal(cases.length, 4);
  const [base1500, tight1200, post60, post75] = cases;

  // Under OSHA's 200 lb point load at a post, cantilever post deflection depends on post EI and height, not spacing;
  // tighter spacing cuts EN ISO 14122-3 (300 N/m × spacing) deflection instead, while stepping up post EI cuts both.
  near(tight1200.oshaDeflectionMm, base1500.oshaDeflectionMm, 0.01);
  assert.ok(tight1200.isoDeflectionMm < base1500.isoDeflectionMm);
  assert.ok(post60.oshaDeflectionMm < base1500.oshaDeflectionMm);
  assert.equal(post60.isoPassesDeflection, true, "60x60x5 post + 50x50x6.4 rail at 1,500 mm should meet EN ISO 14122-3 30 mm deflection");
  assert.ok(post75.oshaFactoredUtilisationPct < 100, "75x75x6 post should bring factored ASCE LRFD utilization below 100%");
  near(base1500.serviceBaseMomentKnm, 0.95, 0.01);
  near(base1500.factoredBaseMomentKnm, 1.52, 0.02);
});

test("the material guide and the fiberglass product page keep separate primary queries, deeper segmentation and registered assets", () => {
  const { seoQueryTargets } = loadProjectModule("content/data/seoQueryTargets.ts");
  const target = (url) => seoQueryTargets.find((item) => item.targetUrl === url);

  const guideTarget = target("/technology/industrial-handrail-systems");
  const productTarget = target("/products/frp-handrail-systems");

  assert.equal(guideTarget?.primaryQuery, "industrial handrail systems");
  assert.equal(productTarget?.primaryQuery, "fiberglass handrail systems");
  assert.ok(guideTarget.title.length <= 60 && guideTarget.description.length >= 120 && guideTarget.description.length <= 160);
  assert.ok(productTarget.title.length <= 60 && productTarget.description.length >= 120 && productTarget.description.length <= 160);

  const guidePage = read("app/technology/industrial-handrail-systems/page.tsx");
  const productPage = read("app/products/frp-handrail-systems/page.tsx");

  assert.match(guidePage, /<KeyFacts\b/);
  assert.match(guidePage, /<FAQList\b/);
  assert.match(guidePage, /Six industrial handrail system configurations by plant zone/);
  assert.match(guidePage, /Tube profile graspability and guard infill tiers/);
  assert.match(guidePage, /f1-frp-handrail-guide-specification\.txt/);

  // Traffic-safe invariants on /products/frp-handrail-systems
  assert.match(productPage, /title="Fiberglass handrail and guardrail systems"/);
  assert.match(productPage, /Square and round FRP handrail system specifications/);
  assert.match(productPage, /<KeyFacts\b/);
  assert.match(productPage, /FRP industrial handrail configurations, mounting and supply modes/);
  assert.match(productPage, /\/technology\/industrial-handrail-systems/);

  assert.ok(existsSync(join(root, "public/downloads/f1-frp-handrail-guide-specification.txt")));
  assert.equal(
    coverFor("/technology/industrial-handrail-systems")?.src,
    "/images/covers/technology/industrial-handrail-systems-overview.webp",
  );
  assert.ok(
    imagesForRoute("/technology/industrial-handrail-systems").includes(
      "/images/covers/technology/industrial-handrail-systems-overview.webp",
    ),
  );
  assert.ok(
    imagesForRoute("/products/frp-handrail-systems").includes(
      "/images/products/frp-handrail-systems/frp-industrial-handrail-configurations-mounting.webp",
    ),
  );
});
