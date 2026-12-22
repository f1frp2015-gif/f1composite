import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { loadProjectModule } from "./load-project-module.mjs";

const { screenGirders, PEDESTRIAN_LOAD_KPA } = loadProjectModule("lib/pedestrianBridgeScreening.ts");
const { buildSpanTables, DESIGN_BASIS } = loadProjectModule("lib/spanTables.ts");

test("two-girder spans sit at the L/500 limit and deflection governs", () => {
  assert.ok(Math.abs(PEDESTRIAN_LOAD_KPA - 4.309) < 0.001);
  const rows = buildSpanTables()[0].rows;
  for (const { model, spansM } of screenGirders()) {
    const { IxMm4, WxMm3 } = rows.find((row) => row.model === model);
    [4, 6, 8].forEach((feet, index) => {
      const w = (PEDESTRIAN_LOAD_KPA * feet * 0.3048) / 2;
      const span = spansM[index] * 1000;
      const bendingOnly = (5 * w * span ** 4) / (384 * 23000 * IxMm4);
      // Shear flexibility takes the rest of the allowance.
      assert.ok(bendingOnly < span / 500 && bendingOnly > (span / 500) * 0.5, `${model} ${feet} ft: ${bendingOnly}`);
      assert.ok((1.75 * w * span ** 2) / 8 / WxMm3 < DESIGN_BASIS.bendingAllowableMPa * 0.8);
    });
  }
});

test("the prefabricated guide and the FRP bridge page keep separate primary queries", () => {
  const { seoQueryTargets } = loadProjectModule("content/data/seoQueryTargets.ts");
  assert.equal(seoQueryTargets.find((item) => item.targetUrl === "/technology/prefabricated-pedestrian-bridge")?.primaryQuery, "prefabricated pedestrian bridge");
  assert.match(readFileSync("lib/applicationPages.ts", "utf8"), /\/technology\/prefabricated-pedestrian-bridge/);
});
