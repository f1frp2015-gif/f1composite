import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { loadProjectModule } from "./load-project-module.mjs";

const { compareHandrailOptions, COMPARISON_SPACING_MM } = loadProjectModule("lib/handrailMaterialComparison.ts");
const { checkGuardrail } = loadProjectModule("lib/guardrailLoads.ts");
const near = (actual, expected, tolerance) => assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not ${expected} ± ${tolerance}`);

test("FRP rows agree with the handrail load calculator", () => {
  for (const row of compareHandrailOptions().filter((item) => item.id.startsWith("frp"))) {
    for (const [caseId, heightMm, deflection] of [["us-osha", 1067, row.oshaDeflectionMm], ["eu-iso14122", 1100, row.isoDeflectionMm]]) {
      const check = checkGuardrail({ caseId, heightMm, spacingMm: COMPARISON_SPACING_MM, post: row.section, rail: row.section, materialId: "frp-e23", method: "lrfd-asce", envId: "outdoor" });
      near(deflection, check.deflectionMm, 0.01);
      if (caseId === "us-osha") near(row.strengthRatio, check.post.capacityRatio, 0.001);
    }
  }
});

test("metal rows match hand calculation and published pipe weights", () => {
  const [steel, aluminum] = compareHandrailOptions();
  // NPS 1½ Schedule 40: 2.72 lb/ft steel (4.05 kg/m), 0.94 lb/ft aluminum (1.40 kg/m).
  near(steel.kgPerM, 4.05, 0.02);
  near(aluminum.kgPerM, 1.39, 0.02);
  near(steel.oshaStressMPa, 178, 1);
  near(steel.oshaDeflectionMm, 14, 0.4);
});

test("the material guide and the fiberglass product page keep separate primary queries", () => {
  const { seoQueryTargets } = loadProjectModule("content/data/seoQueryTargets.ts");
  const primary = (url) => seoQueryTargets.find((item) => item.targetUrl === url)?.primaryQuery;
  assert.equal(primary("/technology/industrial-handrail-systems"), "industrial handrail systems");
  assert.equal(primary("/products/frp-handrail-systems"), "fiberglass handrail systems");
  assert.match(readFileSync("app/products/frp-handrail-systems/page.tsx", "utf8"), /\/technology\/industrial-handrail-systems/);
});
