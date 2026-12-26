// Stair layouts by floor-to-floor rise for the FRP stairs page.
//
// For each rise the riser count is chosen so that one riser height and one
// going satisfy three industrial stair rules at once: OSHA 1910.25(c)
// standard stairs, EN ISO 14122-3:2016 and AS 1657:2018, as encoded in
// lib/accessGeometry.ts. The going is the value closest to the comfortable
// step formula g + 2h = 630 mm inside the range all three rules allow, and
// flights are split so no flight rises more than 3,000 mm (EN ISO 14122-3).
// scripts/frp-stairs-page.test.mjs re-checks every row with checkStair.
//
// These are geometry layouts for early planning, not structural designs:
// stringers, treads, connections and anchors are sized by the project engineer.

import { checkStair, stairAngle, type StairCode } from "./accessGeometry";

const IN = 25.4;
const DEG = Math.PI / 180;

export const STAIR_LAYOUT_BASIS = {
  /** Riser height the layout aims for when several riser counts work. */
  preferredRiserMm: 185,
  /** Comfortable step formula target, g + 2h. */
  stepFormulaMm: 630,
  /** EN ISO 14122-3: maximum rise of one flight between landings. */
  maxFlightRiseMm: 3000,
  /** Goings are rounded inward to this increment. */
  roundingMm: 5,
  /** Width and headroom used only to run the code checks. */
  checkWidthMm: 900,
  checkHeadroomMm: 2300,
} as const;

export const STAIR_LAYOUT_CODES = ["osha-standard", "iso14122-3", "as1657"] as const satisfies readonly StairCode[];

export const STAIR_LAYOUT_RISES_MM = [750, 1000, 1500, 2000, 2500, 3000, 3600, 4500, 6000] as const;

export interface StairFlight {
  risers: number;
  treads: number;
  riseMm: number;
  runMm: number;
  /** Length along the nosing line, before end cuts and connection allowances. */
  slopeLengthMm: number;
}

export interface StairLayout {
  riseMm: number;
  risers: number;
  riserMm: number;
  goingMm: number;
  angleDeg: number;
  stepFormulaMm: number;
  flights: StairFlight[];
  /** Horizontal run of all flights, landings excluded. */
  totalRunMm: number;
  passes: Record<(typeof STAIR_LAYOUT_CODES)[number], boolean>;
}

/** The going range every encoded rule allows for a riser height h, or null. */
export function goingWindow(h: number): readonly [number, number] | null {
  if (h < 130 || h > 9.5 * IN) return null; // AS 1657 lower bound, OSHA upper bound
  const lower = Math.max(
    9.5 * IN, // OSHA minimum tread depth
    h / Math.tan(45 * DEG), // ISO and AS: no steeper than 45°
    600 - 2 * h, // ISO g + 2h ≥ 600
    540 - 2 * h, // AS 2R + G ≥ 540
    215, // AS minimum going
  );
  const upper = Math.min(
    h / Math.tan(30 * DEG), // OSHA: no shallower than 30°
    660 - 2 * h, // ISO g + 2h ≤ 660
    700 - 2 * h, // AS 2R + G ≤ 700
    355, // AS maximum going
  );
  const step = STAIR_LAYOUT_BASIS.roundingMm;
  const lo = Math.ceil(lower / step - 1e-9) * step;
  const hi = Math.floor(upper / step + 1e-9) * step;
  return lo <= hi ? [lo, hi] : null;
}

function splitFlights(risers: number, riserMm: number): number[] {
  for (let flights = 1; flights <= risers; flights += 1) {
    const base = Math.floor(risers / flights);
    const extra = risers % flights;
    const counts = Array.from({ length: flights }, (_, index) => base + (index < extra ? 1 : 0));
    if (counts[0] * riserMm <= STAIR_LAYOUT_BASIS.maxFlightRiseMm + 1e-9) return counts;
  }
  return [risers];
}

export function layoutStair(riseMm: number): StairLayout {
  if (!Number.isFinite(riseMm) || riseMm <= 0) throw new Error("Rise must be a positive number of millimeters");
  const candidates: { risers: number; h: number; window: readonly [number, number] }[] = [];
  for (let risers = Math.max(1, Math.ceil(riseMm / (9.5 * IN))); risers <= Math.floor(riseMm / 130); risers += 1) {
    const h = riseMm / risers;
    const window = goingWindow(h);
    if (window) candidates.push({ risers, h, window });
  }
  if (!candidates.length) throw new Error(`No riser count satisfies all encoded stair rules for a ${riseMm} mm rise`);
  candidates.sort((a, b) => Math.abs(a.h - STAIR_LAYOUT_BASIS.preferredRiserMm) - Math.abs(b.h - STAIR_LAYOUT_BASIS.preferredRiserMm));
  const { risers, h, window } = candidates[0];
  const step = STAIR_LAYOUT_BASIS.roundingMm;
  const target = Math.round((STAIR_LAYOUT_BASIS.stepFormulaMm - 2 * h) / step) * step;
  const goingMm = Math.min(window[1], Math.max(window[0], target));

  const flights = splitFlights(risers, h).map((count) => {
    const treads = count - 1;
    const rise = count * h;
    const run = treads * goingMm;
    return { risers: count, treads, riseMm: rise, runMm: run, slopeLengthMm: Math.hypot(rise, run) };
  });
  const maxFlightRise = Math.max(...flights.map((flight) => flight.riseMm));
  const passes = Object.fromEntries(
    STAIR_LAYOUT_CODES.map((code) => [
      code,
      checkStair({
        code,
        riserMm: h,
        goingMm,
        widthMm: STAIR_LAYOUT_BASIS.checkWidthMm,
        headroomMm: STAIR_LAYOUT_BASIS.checkHeadroomMm,
        flightRiseMm: maxFlightRise,
      }).every((check) => check.status !== "fail"),
    ]),
  ) as StairLayout["passes"];

  return {
    riseMm,
    risers,
    riserMm: h,
    goingMm,
    angleDeg: stairAngle(h, goingMm),
    stepFormulaMm: goingMm + 2 * h,
    flights,
    totalRunMm: flights.reduce((sum, flight) => sum + flight.runMm, 0),
    passes,
  };
}

export function stairLayoutTable(): StairLayout[] {
  return STAIR_LAYOUT_RISES_MM.map((rise) => layoutStair(rise));
}

/** Requirement text per code, grouped by the quantity it limits, for a side-by-side table. */
export const STAIR_RULE_ROWS = [
  { label: "Angle", aliases: ["Angle"] },
  { label: "Riser height", aliases: ["Riser height"] },
  { label: "Tread depth (going)", aliases: ["Tread depth", "Going"] },
  { label: "Step formula", aliases: ["Step formula g + 2h", "Step formula 2R + G"] },
  { label: "Width", aliases: ["Width", "Clear width"] },
  { label: "Headroom", aliases: ["Headroom"] },
  { label: "Flight limit", aliases: ["Flight rise between landings", "Risers in one flight"] },
] as const;

export const STAIR_RULE_CODES = ["osha-standard", "osha-ship", "iso14122-3", "as1657", "ibc"] as const satisfies readonly StairCode[];

export function stairRuleMatrix() {
  const sample = { riserMm: 180, goingMm: 260, widthMm: 900, headroomMm: 2300, flightRiseMm: 3000 };
  const byCode = STAIR_RULE_CODES.map((code) => ({ code, checks: checkStair({ code, ...sample }) }));
  return STAIR_RULE_ROWS.map((row) => ({
    label: row.label,
    cells: byCode.map(({ code, checks }) => {
      const check = checks.find((item) => (row.aliases as readonly string[]).includes(item.label));
      return { code, text: check ? `${check.requirement} (${check.clause})` : "Not checked here" };
    }),
  }));
}
