import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { loadProjectModule } from "./load-project-module.mjs";

const blade = loadProjectModule("lib/bladeSection.ts");
const { getPultrusionGuide } = loadProjectModule("content/data/pultrusionGuides.ts");
const { dedicatedProductPages } = loadProjectModule("content/data/pultrusionGuideTypes.ts");
const { getSeoQueryTarget } = loadProjectModule("content/data/seoQueryTargets.ts");

const route = "/products/pultruded-frp-fan-blades";
const source = readFileSync(new URL("../app/products/pultruded-frp-fan-blades/page.tsx", import.meta.url), "utf8");
const page = getPultrusionGuide("product", "pultruded-frp-fan-blades");

test("the NACA outline reproduces the published thickness and closes on itself", () => {
  const section = blade.nacaFourDigit("4415");
  assert.deepEqual(section, { camber: 0.04, camberPosition: 0.4, thickness: 0.15 });
  // Maximum thickness of a four-digit section sits at 30% chord and equals the last two digits.
  assert.ok(Math.abs(2 * blade.halfThicknessAt(section, 0.3) - 0.15) < 0.0005);
  assert.ok(blade.halfThicknessAt(section, 1) < 1e-3, "trailing edge closes");
  const symmetric = blade.nacaFourDigit("0018");
  const outline = blade.nacaOutline(symmetric, 60);
  for (const [x, y] of outline) assert.ok(x >= -1e-9 && x <= 1 + 1e-9 && Math.abs(y) <= 0.0901, "symmetric outline stays inside its thickness");
  // A 15% thick section has an outline a little over twice its chord and an area near 0.1 chord².
  assert.ok(Math.abs(blade.perimeterRatio(section) - 2.06) < 0.02, `perimeter ratio ${blade.perimeterRatio(section)}`);
  assert.ok(Math.abs(blade.areaRatio(section) - 0.1027) < 0.002, `area ratio ${blade.areaRatio(section)}`);
  assert.throws(() => blade.nacaFourDigit("44150"));
});

test("planning mass follows the stated thin-wall formula", () => {
  const section = blade.nacaFourDigit("4415");
  const result = blade.hollowBladeSection({ section, chordMm: 400, skinMm: 3, webStations: [0.25, 0.55] });
  const skin = (blade.perimeterRatio(section) * 400 - Math.PI * 3) * 3;
  const webs = [0.25, 0.55].reduce((sum, station) => sum + (2 * blade.halfThicknessAt(section, station) * 400 - 6) * 3, 0);
  assert.ok(Math.abs(result.areaMm2 - (skin + webs)) < 1e-6);
  assert.ok(Math.abs(result.massKgPerM - ((skin + webs) * blade.BLADE_PLANNING_DENSITY) / 1000) < 1e-9);
  assert.equal(result.thicknessMm, 60);
  // Mass rises with chord and with wall, and no cell of the published table is implausible.
  const rows = blade.bladeMassTable();
  rows.forEach((row, i) => {
    row.cells.forEach((cell, j) => {
      assert.ok(cell.massKgPerM > 0.5 && cell.massKgPerM < 15, `${row.chordMm} mm / ${cell.skinMm} mm: ${cell.massKgPerM}`);
      if (j > 0) assert.ok(cell.massKgPerM > row.cells[j - 1].massKgPerM);
      if (i > 0) assert.ok(cell.massKgPerM > rows[i - 1].cells[j].massKgPerM);
    });
  });
  assert.ok(Math.max(...blade.BLADE_MASS_BASIS.chordsMm) <= 600, "chords stay inside the 600 mm die envelope");
});

test("tip speed and root pull are the closed-form values", () => {
  assert.ok(Math.abs(blade.tipSpeed(3, 300) - Math.PI * 15) < 1e-9);
  assert.ok(Math.abs(blade.rpmForTipSpeed(3, blade.tipSpeed(3, 300)) - 300) < 1e-9);
  // 2.5 kg/m at 50 m/s with a 25% hub: 2.5 × 2500 × (1 − 0.0625) / 2 = 2929.7 N.
  assert.ok(Math.abs(blade.rootPullN(2.5, 50, 0.25) - 2929.6875) < 1e-6);
  // The same blade integrated numerically along a 2 m radius gives the same pull.
  const R = 2, rh = 0.5, omega = 50 / R, steps = 20000;
  let pull = 0;
  for (let i = 0; i < steps; i++) { const r = rh + ((i + 0.5) * (R - rh)) / steps; pull += 2.5 * omega ** 2 * r * ((R - rh) / steps); }
  assert.ok(Math.abs(pull - blade.rootPullN(2.5, 50, 0.25)) < 0.01);
  assert.throws(() => blade.rootPullN(1, 50, 1));
  assert.equal(blade.rpmTable().length, blade.BLADE_SPEED_BASIS.diametersM.length);
  assert.equal(blade.rootPullTable()[0].pullKn.length, blade.BLADE_SPEED_BASIS.tipSpeedsMs.length);
});

test("the page is registered as a dedicated specialist page that owns its query", () => {
  assert.ok(page, "guide entry exists");
  assert.ok(dedicatedProductPages.includes("pultruded-frp-fan-blades"));
  const target = getSeoQueryTarget(route);
  assert.equal(target.primaryQuery, "pultruded fan blades");
  assert.equal(target.title, page.title);
  assert.equal(target.description, page.description);
  for (const file of ["app/sitemap.ts", "WEBSITE.md", "docs/seo/pultruded-fan-blades-keywords.md"]) {
    assert.ok(readFileSync(new URL(`../${file}`, import.meta.url), "utf8").includes(route), `${file} does not list ${route}`);
  }
  for (const supporting of ["components/sections/CoolingTowerGuide.tsx", "app/products/custom-pultruded-profiles/page.tsx", "app/products/wind-turbine-blade-panels/page.tsx"]) {
    assert.ok(readFileSync(new URL(`../${supporting}`, import.meta.url), "utf8").includes(route), `${supporting} does not link to ${route}`);
  }
});

test("figures exist and the page renders the sourced guide material", () => {
  const figures = [...source.matchAll(/\$\{figureDir\}\/([a-z0-9-]+\.webp)/g)].map((match) => match[1]);
  assert.equal(figures.length, 4);
  for (const name of figures) assert.ok(existsSync(new URL(`../public/images/products/pultruded-fan-blades/${name}`, import.meta.url)), name);
  assert.ok(existsSync(new URL(`../public${page.image}`, import.meta.url)));
  for (const marker of ["<GuideSection", "<GuideStandards", "<GuideSources", "bladeMassTable()", "rpmTable()", "rootPullTable()", "dateModified: updated", "updated={updated}"]) {
    assert.ok(source.includes(marker), `page is missing ${marker}`);
  }
});

test("the page keeps to what can be supported", () => {
  const text = `${source}\n${JSON.stringify(page)}`;
  // No stock blade, rating, certificate, life or efficiency figure is offered for an F1 blade.
  for (const banned of [/maintenance[- ]free/i, /\bAMCA[- ]certified\b/i, /\bCTI[- ]certified\b/i, /design life of/i, /\b\d+\s?% (more|higher) efficien/i, /in stock\b/i, /API 661/]) {
    assert.ok(!banned.test(text), `unsupported wording: ${banned}`);
  }
  assert.match(page.scope, /No stock airfoil die/);
  assert.match(source, /No fatigue life, temperature rating, fan efficiency or noise figure is stated/);
  // Supplier and sister-site names stay out of public copy.
  for (const name of [/sibel/i, /enbuess/i, /shengshi/i, /pultrx/i]) assert.ok(!name.test(text), `names ${name}`);
  // Published third-party figures are labelled as such wherever they appear in the table.
  assert.ok((source.match(/Published (case|patent):/g) ?? []).length >= 4);
});
