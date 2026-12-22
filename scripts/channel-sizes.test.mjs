import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { loadProjectModule } from "./load-project-module.mjs";

const source = readFileSync("app/products/fiberglass-structural-shapes/frp-channel/page.tsx", "utf8");
const { nearestStandardProfile } = loadProjectModule("lib/catalog/standardProfiles.ts");

test("inch sizes on the channel page match a catalog channel within 6% of depth", () => {
  const rows = [...source.matchAll(/\["[^"]+", (\d+), ([\d.]+), ([\d.]+)\]/g)].map((row) => row.slice(1).map(Number));
  assert.equal(rows.length, 10);
  for (const [h, b, t] of rows) {
    const match = nearestStandardProfile("channel", h * 25.4, b * 25.4, t * 25.4);
    assert.ok(Math.abs(match.geometry.dims.H / (h * 25.4) - 1) < 0.06, `${h} in -> ${match.model}`);
  }
});
