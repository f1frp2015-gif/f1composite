import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { loadProjectModule } from "./load-project-module.mjs";

const { stairLayoutTable, layoutStair, goingWindow, stairRuleMatrix, STAIR_LAYOUT_CODES, STAIR_LAYOUT_BASIS } = loadProjectModule("lib/frpStairLayout.ts");
const { checkStair } = loadProjectModule("lib/accessGeometry.ts");

test("every published stair layout passes OSHA standard stairs, EN ISO 14122-3 and AS 1657", () => {
  const rows = stairLayoutTable();
  assert.ok(rows.length >= 8);
  for (const row of rows) {
    assert.ok(Math.abs(row.risers * row.riserMm - row.riseMm) < 1e-6, `${row.riseMm}: risers add up to the rise`);
    assert.equal(row.goingMm % STAIR_LAYOUT_BASIS.roundingMm, 0);
    const flightRises = row.flights.map((flight) => flight.riseMm);
    assert.ok(Math.max(...flightRises) <= STAIR_LAYOUT_BASIS.maxFlightRiseMm + 1e-6, `${row.riseMm}: flight rise`);
    assert.equal(row.flights.reduce((sum, flight) => sum + flight.risers, 0), row.risers);
    for (const flight of row.flights) {
      assert.equal(flight.treads, flight.risers - 1);
      assert.ok(Math.abs(flight.slopeLengthMm - Math.hypot(flight.riseMm, flight.runMm)) < 1e-6);
    }
    for (const code of STAIR_LAYOUT_CODES) {
      const checks = checkStair({ code, riserMm: row.riserMm, goingMm: row.goingMm, widthMm: 900, headroomMm: 2300, flightRiseMm: Math.max(...flightRises) });
      assert.ok(checks.every((check) => check.status !== "fail"), `${row.riseMm} mm fails ${code}: ${JSON.stringify(checks.filter((check) => check.status === "fail"))}`);
      assert.equal(row.passes[code], true);
    }
    assert.ok(row.angleDeg >= 30 && row.angleDeg <= 45);
  }
});

test("the going window and impossible inputs behave", () => {
  assert.equal(goingWindow(250), null, "risers above 241 mm fail OSHA");
  assert.equal(goingWindow(120), null, "risers below 130 mm fail AS 1657");
  const [lo, hi] = goingWindow(187.5);
  assert.ok(lo <= 255 && hi >= 255);
  assert.equal(layoutStair(3000).risers, 16);
  assert.throws(() => layoutStair(0));
});

test("the side-by-side rule matrix carries the encoded clauses", () => {
  const matrix = stairRuleMatrix();
  const angle = matrix.find((row) => row.label === "Angle");
  assert.match(angle.cells[0].text, /30° to 50°.*1910\.25\(c\)\(1\)/);
  assert.match(angle.cells[1].text, /50° to 70°/);
  const going = matrix.find((row) => row.label === "Tread depth (going)");
  assert.match(going.cells[4].text, /11 in/);
});

test("FRP stairs owns its query and the related pages link to it", () => {
  const { seoQueryTargets } = loadProjectModule("content/data/seoQueryTargets.ts");
  const stairs = seoQueryTargets.find((item) => item.targetUrl === "/products/frp-stairs");
  assert.equal(stairs.primaryQuery, "FRP stairs");
  assert.equal(seoQueryTargets.find((item) => item.targetUrl === "/products/frp-access-platforms-stairs").primaryQuery, "FRP access platforms and stairs");
  assert.equal(seoQueryTargets.find((item) => item.targetUrl === "/products/product-lines").primaryQuery, "FRP products");
  for (const route of stairs.supportingUrls) {
    const file = `app${route}/page.tsx`;
    assert.match(readFileSync(file, "utf8"), /href="\/products\/frp-stairs"/, `${file} links to /products/frp-stairs`);
  }
  assert.match(readFileSync("app/sitemap.ts", "utf8"), /\/products\/frp-stairs`/);
  const page = readFileSync("app/products/frp-stairs/page.tsx", "utf8");
  assert.doesNotMatch(page, /OSHA compliant stairs|engineered to OSHA|maintenance-free|ships from (stock|inventory)/i);
});
