import test from "node:test";
import assert from "node:assert/strict";
import { FIBERS, RESINS, presetDensity, presetRows } from "../lib/frpFormulation.ts";
import { calculateMixture } from "../lib/frpMixture.ts";

test("quick formulation presets agree with the formulation calculator", () => {
  for (const fiber of FIBERS) {
    for (const resin of RESINS) {
      for (const percent of [50, 70, 80]) {
        const mixture = calculateMixture(presetRows(fiber.id, percent, resin.id), "weight", "0");
        assert.equal(mixture.error, undefined);
        assert.ok(Math.abs(mixture.theoretical - presetDensity(fiber.id, percent, resin.id)) < 1e-9);
      }
    }
  }
});

test("70 wt% E-glass in polyester lands on the 1.9 g/cm3 estimating density", () => {
  assert.ok(Math.abs(presetDensity("e-glass", 70, "polyester") - 1.9) < 0.05);
});
