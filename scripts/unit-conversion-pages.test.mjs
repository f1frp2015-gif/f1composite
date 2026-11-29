// Single-pair conversion pages (lib/unitConversionPages.ts) at /tools/frp-unit-converter/<pair>.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { loadProjectModule } from "./load-project-module.mjs";

const root = resolve(import.meta.dirname, "..");
const read = (file) => readFileSync(resolve(root, file), "utf8");
const m = loadProjectModule("lib/unitConversionPages.ts");

test("factors match NIST SP 811 definitions in both directions across all 10 pairs", () => {
  assert.equal(m.UNIT_CONVERSION_PAGES.length, 10);
  const msiGpa = m.conversionPage("msi-to-gpa");
  assert.ok(Math.abs(m.convertPair(msiGpa, 1) - 6.894757293168) < 1e-9);
  assert.equal(m.conversionFactor(msiGpa).forward, "6.894757");
  assert.equal(m.conversionFactor(m.conversionPage("mpa-to-ksi")).forward, "0.1450377");
  assert.equal(m.conversionFactor(m.conversionPage("msi-to-ksi")).forward, "1,000");
  assert.ok(Math.abs(m.convertPair(m.conversionPage("kg-m-to-lb-ft"), 1) - 0.3048 / 0.45359237) < 1e-9);
  assert.ok(Math.abs(m.convertPair(m.conversionPage("kn-m-to-lb-ft"), 1) - 1000 / ((0.45359237 * 9.80665) / 0.3048)) < 1e-9);
  assert.ok(Math.abs(m.convertPair(m.conversionPage("mm4-to-in4"), 25.4 ** 4) - 1) < 1e-9);
  assert.ok(Math.abs(m.convertPair(m.conversionPage("w-m2k-to-btu"), 1) - 0.17611018368) < 1e-7);
  for (const page of m.UNIT_CONVERSION_PAGES) {
    const there = m.convertPair(page, 7.5);
    assert.ok(Math.abs(m.convertPair(page, there, page.to, page.from) - 7.5) < 1e-9, page.slug);
  }
});

test("titles and descriptions fit the metadata limits and name the pair", () => {
  for (const page of m.UNIT_CONVERSION_PAGES) {
    const { from, to } = m.conversionLabels(page);
    const title = m.conversionTitle(page), description = m.conversionDescription(page);
    assert.ok(title.length <= 60 && title.startsWith(`${from} to ${to}`), title);
    assert.ok(description.length >= 120 && description.length <= 160, `${description.length}: ${description}`);
    assert.match(page.slug, /^[a-z0-9-]+-to-[a-z0-9-]+$/);
  }
});

test("FRP reference rows come from the converter's own examples", () => {
  const rows = m.referenceRows(m.conversionPage("gpa-to-msi"));
  assert.deepEqual(rows.find((row) => row.label === "E23 lengthwise modulus"), { label: "E23 lengthwise modulus", from: "23", to: "3.336" });
  assert.equal(m.referenceRows(m.conversionPage("mpa-to-ksi")).find((row) => row.label.includes("E23 tensile")).to, "34.81");
  for (const slug of ["kg-m-to-lb-ft", "kn-m-to-lb-ft", "mm4-to-in4", "w-m2k-to-btu"]) {
    const refRows = m.referenceRows(m.conversionPage(slug));
    assert.ok(refRows.length >= 1, `${slug} should have at least one FRP reference row`);
  }
});

test("pages are in the sitemap and linked from the converter", () => {
  assert.match(read("app/sitemap.ts"), /UNIT_CONVERSION_PAGES\.map\(\(page\) => \(\{ url: `\$\{BASE\}\$\{conversionPath\(page\.slug\)\}`/);
  const converter = read("app/tools/frp-unit-converter/page.tsx");
  assert.match(converter, /title: "Single conversions", links: UNIT_CONVERSION_PAGES\.map/);
  assert.match(converter, /"@id": `\$\{absoluteUrl\(pagePath\)\}#webapp`/);
  assert.match(read("app/tools/frp-unit-converter/[pair]/page.tsx"), /export const dynamicParams = false;/);
});
