import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { loadProjectModule } from "./load-project-module.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(path.join(root, rel), "utf8");
const data = loadProjectModule("content/data/aquacultureWalkway.ts");
const { getSeoQueryTarget } = loadProjectModule("content/data/seoQueryTargets.ts");

test("plank size is the supplied 360 x 27 x 16,000 mm and no test data is invented", () => {
  assert.deepEqual({ ...data.plankSize }, { widthMm: 360, thicknessMm: 27, maxLengthMm: 16000 });
  const reports = data.walkwaySizes.find((row) => row.item === "Test reports");
  assert.match(reports.value, /Not yet issued/);
  const page = read("app/products/frp-aquaculture-walkway/page.tsx") + read("content/data/aquacultureWalkway.ts");
  assert.doesNotMatch(page, /Freshet|kg\/m|\bMPa\b|ISO\/IEC 17025|service life of \d|years? of service/);
});

test("thermal movement is calculated, not typed", () => {
  assert.ok(Math.abs(data.thermalMovement(16000, 6e-6, 30) - 2.88) < 1e-9);
  assert.ok(Math.abs(data.thermalMovement(16000, 10e-6, 30) - 4.8) < 1e-9);
  const faq = read("app/products/frp-aquaculture-walkway/page.tsx");
  assert.match(faq, /about 2\.9 to 4\.8 mm for a 30 °C swing/);
});

test("page owns its query and is registered", () => {
  assert.equal(getSeoQueryTarget("/products/frp-aquaculture-walkway").primaryQuery, "FRP aquaculture walkway");
  assert.match(read("app/sitemap.ts"), /products\/frp-aquaculture-walkway/);
  assert.match(read("app/products/fiberglass-plates/page.tsx"), /\/products\/frp-aquaculture-walkway/);
  assert.match(read("app/products/thick-pultruded-fiberglass-plate/page.tsx"), /\/products\/frp-aquaculture-walkway/);
});
