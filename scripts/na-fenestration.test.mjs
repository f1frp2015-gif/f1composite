import test from "node:test";
import assert from "node:assert/strict";
import { loadProjectModule } from "./load-project-module.mjs";

const thermal = loadProjectModule("lib/fenestration/glazingThermal.ts");
const nafs = loadProjectModule("lib/fenestration/nafsCanada.ts");
const naWindow = loadProjectModule("lib/fenestration/naWindow.ts");

const clear = (mm) => ({ thickness: mm / 1000, emissFront: 0.84, emissBack: 0.84 });
const air = [{ gas: "air", fraction: 1 }];
const argon = [{ gas: "argon", fraction: 1 }];
const ip = (layers, gaps) => thermal.toIP(thermal.centerOfGlassU(layers, gaps).U);

// ASHRAE Handbook—Fundamentals, Chapter 15, center-of-glass U-factors computed
// with WINDOW at NFRC conditions (Btu/h·ft²·°F, two decimals).
test("ISO 15099 center-of-glass solver reproduces the ASHRAE/WINDOW NFRC values", () => {
  assert.equal(ip([clear(3)], []).toFixed(2), "1.04");
  assert.equal(ip([clear(3), clear(3)], [{ width: 0.0127, fill: air }]).toFixed(2), "0.48");
  assert.equal(ip([clear(3), clear(3)], [{ width: 0.0064, fill: air }]).toFixed(2), "0.55");
  assert.equal(ip([clear(3), clear(3)], [{ width: 0.0127, fill: argon }]).toFixed(2), "0.45");
  assert.equal(ip([clear(3), clear(3), clear(3)], [{ width: 0.0127, fill: air }, { width: 0.0127, fill: air }]).toFixed(2), "0.31");
});

test("gas mixtures fall between their components and low-e lowers the U-factor", () => {
  const T = 283.15;
  const k = (fill) => thermal.gasProperties(fill, T).k;
  const mix = k([{ gas: "argon", fraction: 0.9 }, { gas: "air", fraction: 0.1 }]);
  assert.ok(mix > k(argon) && mix < k(air));
  const le = { thickness: 0.003, emissFront: 0.84, emissBack: 0.04 };
  const plain = thermal.centerOfGlassU([clear(3), clear(3)], [{ width: 0.0127, fill: argon }]).U;
  const lowE = thermal.centerOfGlassU([le, clear(3)], [{ width: 0.0127, fill: argon }]).U;
  assert.ok(lowE < plain * 0.6);
});

test("NAFS performance grade steps and water pressures follow the NAFS SI table", () => {
  const pg = Object.fromEntries(nafs.PG_STEPS.map((s) => [s.pg, s]));
  assert.equal(pg[15].designPressure, 720);
  assert.equal(pg[15].water, 140);
  assert.equal(pg[30].water, 220);
  assert.equal(pg[40].waterAW, 390);
  assert.equal(pg[100].designPressure, 4800);
  assert.equal(pg[100].water, 720);
});

test("NFRC geometry splits each lite into a 63.5 mm edge band and center", () => {
  const g = naWindow.productGeometry("fixed", 1200, 1500, { frame: 60, sash: 0, mullion: 0 });
  assert.ok(g);
  const lite = g.lites[0];
  assert.equal(lite.width.toFixed(3), "1.080");
  assert.ok(Math.abs(lite.edge - (1.08 * 1.38 - (1.08 - 0.127) * (1.38 - 0.127))) < 1e-9);
  assert.ok(Math.abs(g.frameArea + g.glassArea - 1.8) < 1e-9);
});

const naData = loadProjectModule("lib/fenestration/naData.ts");
const naCalc = loadProjectModule("lib/fenestration/naCalc.ts");
const naCodes = loadProjectModule("lib/fenestration/naCodes.ts");
const en673 = loadProjectModule("lib/fenestration/en673.ts");
const climate = loadProjectModule("lib/fenestration/canadaClimate.ts");

const ar90 = [{ gas: "argon", fraction: 0.9 }, { gas: "air", fraction: 0.1 }];
const lite = (mm, front = 0.84, back = 0.84) => ({ thickness: mm / 1000, emissFront: front, emissBack: back });
const gap = (mm, fill = ar90) => ({ width: mm / 1000, fill });
const near = (actual, expected, tolerance, label) => assert.ok(Math.abs(actual - expected) <= tolerance, `${label}: ${actual} vs ${expected}`);

// Center-of-glass U-factors the coating makers publish (Btu/h·ft²·°F, 3 mm glass,
// 90 % argon, LBNL WINDOW at NFRC 100): docs/research/na-fenestration-sources.md.
test("center-of-glass U matches published North American low-e data within 0.006 Btu", () => {
  near(ip([lite(3), lite(3, 0.068)], [gap(12.7)]), 0.26, 0.006, "single-silver #3");
  near(ip([lite(3, 0.84, 0.042), lite(3)], [gap(12.7)]), 0.25, 0.006, "double-silver #2");
  near(ip([lite(3, 0.84, 0.02), lite(3)], [gap(12.7)]), 0.24, 0.006, "triple-silver #2");
  near(ip([lite(3, 0.84, 0.02), lite(3, 0.84, 0.149)], [gap(12.7)]), 0.2, 0.006, "triple-silver #2 + room-side #4");
  near(ip([lite(3, 0.84, 0.068), lite(3), lite(3, 0.068)], [gap(12.7), gap(12.7)]), 0.13, 0.006, "triple, two single-silver, ½″ argon");
  near(ip([lite(3, 0.84, 0.068), lite(3), lite(3, 0.068)], [gap(9.8), gap(9.8)]), 0.15, 0.006, "triple, two single-silver, 9.8 mm argon");
  near(ip([lite(3), lite(3, 0.15)], [gap(12.7)]), 0.29, 0.006, "pyrolytic #3");
});

test("every glazing preset builds a valid system with typical solar values", () => {
  for (const preset of naData.GLAZING_PRESETS) {
    const system = naData.glazingSystem(preset);
    assert.equal(system.layers.length, preset.lites.length, preset.id);
    assert.equal(system.gaps.length, preset.lites.length - 1, preset.id);
    const u = thermal.centerOfGlassU(system.layers, system.gaps).U;
    assert.ok(u > 0.4 && u < 3, `${preset.id} U ${u}`);
    assert.ok(preset.shgc > 0.1 && preset.shgc < 0.8 && preset.vt > preset.shgc - 0.1, preset.id);
  }
});

test("EN 673 Ug reproduces the usual European values", () => {
  near(en673.en673Ug([lite(4), lite(4)], [gap(16, air)]), 2.7, 0.05, "4/16 air/4");
  near(en673.en673Ug([lite(4, 0.84, 0.03), lite(4)], [gap(16)]), 1.1, 0.03, "4/16 argon/4, ε 0.03");
  assert.equal(en673.en673Ug([lite(4), lite(4)], [gap(16, [{ gas: "xenon", fraction: 1 }])]), null);
});

test("Energy Rating uses the NRCan form with rounded inputs", () => {
  near(naCalc.energyRating(0.5, 1.2, 0.3), 42.009, 1e-9, "ER");
  const base = { productType: "casement", modelSize: true, width: 0, height: 0, frameId: "frp-80", glazingId: "tri-hsg", spacerId: "insulating", airLeakage: 0.3 };
  const r = naCalc.computeNa(base);
  assert.ok(r);
  const round2 = (v) => Math.round(v * 100) / 100;
  near(r.energyRating, naCalc.energyRating(round2(r.SHGC), round2(r.U), 0.3), 1e-9, "computeNa ER");
  assert.ok(naCalc.computeNa({ ...base, airLeakage: 1.5 }).energyRating < r.energyRating, "leakier windows rate lower");
});

test("whole-product screen behaves like an NFRC rating", () => {
  const base = { productType: "casement", modelSize: true, width: 0, height: 0, frameId: "frp-80", glazingId: "tri-hsg", spacerId: "insulating", airLeakage: 0.3 };
  const frp = naCalc.computeNa(base);
  assert.ok(frp);
  assert.equal(frp.geometry.width, 600);
  assert.equal(frp.geometry.height, 1500);
  assert.ok(frp.U > frp.uCenter && frp.U < 1.4, `F1 80 triple casement U ${frp.U}`);
  assert.ok(frp.SHGC < frp.shgcCenter && frp.VT < frp.vtCenter);
  assert.ok(frp.iso && frp.iso.uw > 0);
  const aluminum = naCalc.computeNa({ ...base, frameId: "alu-nb" });
  assert.ok(aluminum.U > frp.U + 1, "an aluminum frame without a thermal break loses far more heat");
  const metalSpacer = naCalc.computeNa({ ...base, spacerId: "aluminum" });
  assert.ok(metalSpacer.U > frp.U && metalSpacer.uEdge > frp.uEdge);
  const door = naCalc.computeNa({ ...base, productType: "door" });
  assert.equal(door.energyRating, null);
  assert.equal(naCalc.computeNa({ ...base, modelSize: false, width: 200, height: 1500 }), null);
  const custom = naCalc.computeNa({ ...base, frameId: "custom", customFrame: { uFrame: 1.5, frame: 60, sash: 55, mullion: 80 } });
  assert.equal(custom.uFrame, 1.5);
  // Series Uf override and FRP 70–95 glazing pocket checks (standard vs custom narrow bead up to 54 mm on 70 series)
  const ufOverride = naCalc.computeNa({ ...base, frameId: "frp-85", uFrameOverride: 1.1 });
  assert.equal(ufOverride.uFrame, 1.1);
  assert.equal(ufOverride.frameSpacerShare, 0);
  const wideTripleOn70 = naCalc.computeNa({ ...base, frameId: "frp-70", glazingId: "com-tri-ds" });
  assert.equal(wideTripleOn70.iguThicknessMm, 43);
  assert.equal(wideTripleOn70.pocketFit, "custom-bead");
  for (const id of ["frp-70", "frp-80", "frp-85", "frp-90", "frp-95"]) {
    const res = naCalc.computeNa({ ...base, frameId: id, glazingId: "tri-ds" });
    assert.ok(res && res.U > 0.6 && res.U < 1.35, `${id} Uw ${res?.U}`);
  }
  for (const pt of ["door-double", "curtain-wall", "transom"]) {
    const res = naCalc.computeNa({ ...base, productType: pt });
    assert.ok(res && res.U > 0.6 && res.U < 1.35, `${pt} Uw ${res?.U}`);
  }
});

test("code screen applies the US and Canadian limits", () => {
  const W = (btu) => btu / thermal.W_TO_IP;
  const base = { country: "US", usZone: "5", caZone: "6", sector: "residential", operable: true, isDoor: false, isSlidingDoor: false, U: W(0.27), SHGC: 0.3, ER: null, fdwr: "le17" };
  const us = naCodes.screenRequirements(base);
  assert.equal(us.find((c) => c.id === "iecc-r").pass, true);
  assert.equal(us.find((c) => c.id === "es-us").pass, false);
  assert.equal(naCodes.screenRequirements({ ...base, U: W(0.22), SHGC: 0.2 }).find((c) => c.id === "es-us").pass, true);
  assert.equal(naCodes.screenRequirements({ ...base, U: W(0.25), SHGC: 0.42 }).find((c) => c.id === "es-us").pass, true, "Northern equivalent path");
  const com = naCodes.screenRequirements({ ...base, usZone: "4C", sector: "commercial", U: W(0.35), SHGC: 0.3 });
  assert.match(com.find((c) => c.id === "ashrae-901").requirement, /Zone 4, operable: U ≤ 0.43/);

  const ca = { ...base, country: "CA", caZone: "6", U: 1.6, SHGC: 0.4, ER: null };
  assert.equal(naCodes.screenRequirements(ca).find((c) => c.id === "nbc-9362").pass, true);
  assert.equal(naCodes.screenRequirements({ ...ca, U: 1.7, ER: 26 }).find((c) => c.id === "nbc-9362").pass, true, "ER path");
  assert.equal(naCodes.screenRequirements({ ...ca, U: 1.7, ER: 24 }).find((c) => c.id === "nbc-9362").pass, false);
  assert.equal(naCodes.screenRequirements({ ...ca, caZone: "4", SHGC: 0.4 }).find((c) => c.id === "nbc2025-shgc").pass, false);
  assert.equal(naCodes.screenRequirements({ ...ca, U: 1.2 }).find((c) => c.id === "es-ca").pass, true);
  const necbDoor = naCodes.screenRequirements({ ...ca, caZone: "4", sector: "commercial", isDoor: true, U: 2.1 });
  assert.match(necbDoor[0].requirement, /U ≤ 2.12/);
  assert.equal(necbDoor[0].pass, true);
});

test("Canadian climatic data covers both NBC editions", () => {
  assert.equal(climate.CANADA_LOCATIONS.length, 680);
  assert.equal(climate.CANADA_LOCATIONS.filter((l) => l.nbc2025).length, 675);
  const calgary = climate.findLocation("AB", "Calgary");
  assert.deepEqual([calgary.nbc2020.drwp5, calgary.nbc2020.q50, calgary.nbc2025.drwp5, calgary.nbc2025.q50], [220, 0.48, 240, 0.5]);
  const stJohns = climate.findLocation("NL", "St. John's");
  assert.deepEqual([stJohns.nbc2020.drwp5, stJohns.nbc2020.q50, stJohns.nbc2025.drwp5, stJohns.nbc2025.q50], [400, 0.78, 420, 0.86]);
  for (const [province, name] of Object.entries(climate.DEFAULT_CITY)) {
    for (const edition of ["nbc2020", "nbc2025"]) assert.ok(climate.locationsIn(province, edition).some((l) => l.name === name), `${name} ${edition}`);
  }
  assert.deepEqual([2999, 3000, 4999, 5000, 6999, 7000].map(climate.nbcClimateZone), ["4", "5", "6", "7A", "7B", "8"]);
});

test("NAFS method reproduces the published Canadian worked examples", () => {
  // Alberta guideline: Calgary, Part 9, open terrain, up to 10 m → 972 Pa.
  const calgary = nafs.nafsRequirements({ q50: 0.48, drwp5: 220, heightM: 10, terrain: "open", buildingType: "part9" });
  assert.equal(Math.round(calgary.designPressureRequired), 972);
  assert.equal(calgary.step.pg, 25);
  // BCBEC: Victoria, other buildings, open terrain → about 1,600 Pa.
  const victoria = nafs.nafsRequirements({ q50: 0.57, drwp5: 160, heightM: 10, terrain: "open", buildingType: "other" });
  assert.equal(Math.round(victoria.designPressureRequired), 1603);
  assert.equal(victoria.step.pg, 35);
  assert.equal(victoria.drwpBasis, "1-in-5 (1-in-10 not available)");
  // Toronto, Part 9, rough terrain: the grade is the floor and rain sets the water pressure.
  const toronto = nafs.nafsRequirements({ q50: 0.44, drwp5: 160, heightM: 10, terrain: "rough", buildingType: "part9" });
  assert.equal(toronto.step.pg, 15);
  assert.equal(toronto.waterPressure, 180);
  assert.equal(toronto.waterGovernedBy, "driving rain");
  const aw = nafs.nafsRequirements({ q50: 0.44, drwp5: 160, heightM: 10, terrain: "rough", buildingType: "part9", performanceClass: "AW" });
  assert.equal(aw.step.pg, 40);
  assert.equal(aw.waterPressure, 390);
  const tall = nafs.nafsRequirements({ q50: 0.45, drwp5: 160, drwp10: 220, heightM: 60, terrain: "open", buildingType: "other" });
  assert.equal(tall.drwpBasis, "1-in-10");
  near(tall.heightFactor, 6 ** 0.28, 1e-12, "height factor");
});

test("the North American tab and the NAFS tool render a quote with their results", async () => {
  const { createElement } = await import("react");
  const { renderToStaticMarkup } = await import("react-dom/server");
  const { parseRfqFragment } = loadProjectModule("lib/rfq.ts");
  const quote = (html, text) => {
    const match = html.match(new RegExp(`href="([^"]+)"[^>]*>${text}</a>`));
    assert.ok(match, `no "${text}" link`);
    return parseRfqFragment(new URL(match[1].replaceAll("&amp;", "&"), "https://www.f1composite.com").hash);
  };

  const UValue = loadProjectModule("app/technology/frp-u-value-calculator/UValueCalculator.tsx").default;
  const naDefault = renderToStaticMarkup(createElement(UValue));
  assert.match(naDefault, /aria-selected="true"[^>]*>.*?United States &amp; Canada/s, "North America is now the default tab");
  assert.match(naDefault, /Whole-product U-factor/);
  const naQuote = quote(naDefault, "Get a window quote");
  assert.equal(naQuote.context.tool, "u-factor-na");
  assert.equal(naQuote.context.location, "US climate zone 5");
  assert.ok(naQuote.context.U_SI > 0.6 && naQuote.context.U_SI < 1.4);
  assert.ok(Number.isInteger(naQuote.context.ER));
  const iso = renderToStaticMarkup(createElement(UValue, { initialMethod: "iso" }));
  assert.match(iso, /aria-selected="true"[^>]*>.*?Europe &amp; international/s, "EN ISO 10077-1 tab still renders cleanly");

  const Nafs = loadProjectModule("components/tools/NafsPerformanceGradeCalculator.tsx").default;
  const nafsHtml = renderToStaticMarkup(createElement(Nafs));
  assert.match(nafsHtml, />R-PG15</);
  const nafsQuote = quote(nafsHtml, "Request FRP windows to this grade");
  assert.equal(nafsQuote.context.tool, "nafs-pg-canada");
  assert.equal(nafsQuote.context.waterTestPressure_Pa, 180);
  assert.match(nafsHtml, /href="\/technology\/frp-u-value-calculator#m=na&amp;cc=CA&amp;prov=ON&amp;city=Toronto%20\(City%20Hall\)"/);
});
