import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { loadProjectModule } from "./load-project-module.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(path.join(root, rel), "utf8");
const data = loadProjectModule("content/data/thickPlate.ts");
const { getSeoQueryTarget } = loadProjectModule("content/data/seoQueryTargets.ts");

// SHA-256 of the laboratory files as issued; they must never be altered.
const REPORT_HASHES = {
  "/downloads/f1composite-thick-plate-500x12.7-longitudinal-flexural-s261259.pdf": "2d1ebaf331b45db28a59900ad72e4d94a4b8c47aefe11a826e7fbb8a9a0ef2b4",
  "/downloads/f1composite-thick-plate-500x12.7-transverse-flexural-s261260.pdf": "9f809267e9f3ad972cfdeee20598c1be8a33effdd83c4f7e1943db64875405c0",
  "/downloads/f1composite-thick-plate-500x12.7-longitudinal-interlaminar-shear-s261261.pdf": "903bb8a958435093425811580032d7ebfc61daeb012f0709e54e004e8cb09e30",
  "/downloads/f1composite-thick-plate-500x12.7-transverse-interlaminar-shear-s261262.pdf": "e101723ea1d31652667fa942a0f780d5d6c905eb389961d3d6b2630977b9ca9e",
  "/downloads/f1composite-thick-plate-500x12.7-appearance-barcol-tg-certificate-en.pdf": "ef9e5d6fff12ef1765eef8755e8074a7177513527f3bb6db15c010adcf7539a8",
};

test("every published report file exists unaltered and is listed on the page", () => {
  assert.equal(data.thickPlateReportFiles.length, 5);
  for (const report of data.thickPlateReportFiles) {
    const file = path.join(root, "public", report.file);
    assert.ok(existsSync(file), `${report.file} is missing`);
    const hash = createHash("sha256").update(readFileSync(file)).digest("hex");
    assert.equal(hash, REPORT_HASHES[report.file], `${report.file} changed; laboratory files must stay as issued`);
  }
});

test("reported results match the laboratory reports", () => {
  const byName = Object.fromEntries(data.thickPlateResults.map((row) => [row.property, row]));
  assert.equal(byName["Longitudinal flexural strength"].average, "662 MPa");
  assert.equal(byName["Longitudinal flexural strength"].lowest, "639 MPa");
  assert.equal(byName["Transverse flexural strength"].average, "161 MPa");
  assert.equal(byName["Transverse flexural strength"].lowest, "159 MPa");
  assert.equal(byName["Longitudinal interlaminar shear"].average, "34.1 MPa");
  assert.equal(byName["Transverse interlaminar shear"].average, "19.2 MPa");
  assert.equal(byName["Barcol hardness"].average, "50 HBa");
  assert.equal(byName["Glass transition temperature (Tg)"].average, "87 °C");
});

test("the 1,220 mm width is not presented as tested", () => {
  const wide = data.thickPlateSizes.find((row) => row.range.includes("1,220"));
  assert.ok(wide);
  assert.match(wide.status, /Quoted per order/);
  assert.match(wide.note, /No test report/);
});

test("page stays inside its evidence and keyword boundaries", () => {
  const page = read("app/products/thick-pultruded-fiberglass-plate/page.tsx");
  const text = page + read("content/data/thickPlate.ts");
  assert.doesNotMatch(text, /Freshet|P1267|PO-1047|Fengdu Composite Materials/i, "customer or project identifiers must not be published");
  assert.doesNotMatch(text, /ISO\/IEC 17025|UL ?94|ASTM E84|thermal insulation board manufacturer/i);
  assert.match(page, /not a thermal insulation board|Thermal break, not insulation board/);
  assert.match(page, /href="\/products\/fiberglass-sheets"/);
  assert.match(page, /href="\/products\/fiberglass-plates"/);
  const target = getSeoQueryTarget("/products/thick-pultruded-fiberglass-plate");
  assert.equal(target.primaryQuery, "thick fiberglass sheet");
  assert.notEqual(getSeoQueryTarget("/products/fiberglass-plates").primaryQuery, target.primaryQuery);
});

test("page is in the sitemap and linked from the sheets page", () => {
  assert.match(read("app/sitemap.ts"), /products\/thick-pultruded-fiberglass-plate/);
  assert.match(read("app/products/fiberglass-sheets/page.tsx"), /href: "\/products\/thick-pultruded-fiberglass-plate"/);
});
