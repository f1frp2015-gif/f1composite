import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { loadProjectModule } from "./load-project-module.mjs";

const source = readFileSync("app/products/fiberglass-structural-shapes/page.tsx", "utf8");
const catalog = loadProjectModule("lib/catalog/standardProfiles.ts").buildProducts();

test("the structural shapes size chart only lists catalog sizes", () => {
  const block = source.slice(source.indexOf("const chartFamilies"), source.indexOf("const sizeChart"));
  const models = [...block.matchAll(/"((?:I|U|L|SHS|RHS|CHS|FB|Rod) [^"]+)"/g)].map((match) => match[1]);
  assert.ok(models.length >= 25);
  for (const model of models) assert.ok(catalog.some((item) => item.model === model), `${model} is not in the catalog`);
});

test("the heaviest catalog section is the wide flange named on the hub", () => {
  const heaviest = [...catalog].sort((a, b) => b.weight - a.weight)[0];
  assert.equal(heaviest.model, "I 305×305×12.7");
  assert.equal(heaviest.weight, 21.5);
});
