/**
 * Minimum NAFS performance requirements for windows, doors and side-lights in
 * Canada (unit skylights excluded), following the CSA A440S1 Canadian
 * Supplement procedure as published in Fenestration Canada's calculator
 * (NAFS-17 / CSA A440S1-19 basis):
 *
 *   design pressure  DP = 0.75 · q₁/₅₀ · Cₑ · F    (F = 2.7 Part 9, 3.75 other buildings)
 *   water pressure   P_w = DRWP · max(1, (h/10)^0.28)  (DRWP 1-in-5 Part 9, 1-in-10 other)
 *
 * then each value is rounded up to the next NAFS step, the water pressure is
 * never below the value tied to the chosen performance grade, and the
 * Performance Class gateway minimums apply. Air leakage: A2 is the Canadian
 * minimum level.
 */

export type BuildingType = "part9" | "other";
export type Terrain = "open" | "rough";
export type PerformanceClass = "R" | "LC" | "CW" | "AW";

export type PgStep = { pg: number; designPressure: number; water: number; waterAW: number | null };

/** NAFS performance grades in SI: PG × 48 Pa; water 15 % of DP (20 % for AW), 140 Pa min, 720 Pa max, rounded up to 10 Pa. */
export const PG_STEPS: readonly PgStep[] = Array.from({ length: 18 }, (_, i) => {
  const pg = 15 + 5 * i;
  const designPressure = pg * 48;
  const roundUp10 = (v: number) => Math.ceil(v / 10 - 1e-9) * 10;
  const water = Math.min(720, Math.max(140, roundUp10(0.15 * designPressure)));
  const waterAW = pg >= 40 ? Math.min(720, roundUp10(0.2 * designPressure)) : null;
  return { pg, designPressure, water, waterAW };
});

/** Performance Class gateway minimums (NAFS): design pressure and water test pressure. */
export const CLASS_GATEWAY: Record<PerformanceClass, { designPressure: number; water: number }> = {
  R: { designPressure: 0, water: 0 },
  LC: { designPressure: 1200, water: 180 },
  CW: { designPressure: 1440, water: 220 },
  AW: { designPressure: 1920, water: 390 },
};

/** Exposure factor Cₑ for cladding at height h (m), NBC 4.1.7.3 (2015/2020). */
export function exposureFactor(heightM: number, terrain: Terrain): number {
  const h = Math.max(heightM, 0.1);
  return terrain === "open" ? Math.max(0.9, (h / 10) ** 0.2) : Math.max(0.7, 0.7 * (h / 12) ** 0.3);
}

export const DESIGN_FACTOR: Record<BuildingType, number> = { part9: 2.7, other: 3.75 };
export const SLS_FACTOR = 0.75;

export type NafsInput = {
  /** 1-in-50 hourly wind pressure q, kPa (NBC Table C-2) */
  q50: number;
  /** 1-in-5 driving-rain wind pressure, Pa (NBC Table C-2) */
  drwp5: number;
  /** 1-in-10 driving-rain wind pressure, Pa, for buildings outside Part 9 (if known) */
  drwp10?: number | null;
  /** Height above grade to the top of the product, m */
  heightM: number;
  terrain: Terrain;
  buildingType: BuildingType;
  performanceClass?: PerformanceClass;
};

export type NafsResult = {
  exposure: number;
  /** Calculated (unrounded) design pressure, Pa */
  designPressureRequired: number;
  /** Required water penetration resistance test pressure from driving rain, Pa (unrounded) */
  waterRequired: number | null;
  heightFactor: number;
  drwpUsed: number | null;
  drwpBasis: "1-in-5" | "1-in-10" | "1-in-5 (1-in-10 not available)";
  step: PgStep | null;
  /** Minimum water penetration resistance test pressure, Pa (null if above the NAFS table) */
  waterPressure: number | null;
  waterGovernedBy: "performance grade" | "driving rain" | "class gateway" | null;
  air: "A2";
  exceedsTable: { designPressure: boolean; water: boolean };
};

export function nafsRequirements(input: NafsInput): NafsResult {
  const cls = input.performanceClass ?? "R";
  const exposure = exposureFactor(input.heightM, input.terrain);
  const dpRequired = 1000 * SLS_FACTOR * input.q50 * exposure * DESIGN_FACTOR[input.buildingType];
  const dpTarget = Math.max(dpRequired, CLASS_GATEWAY[cls].designPressure);
  const step = PG_STEPS.find((s) => s.designPressure >= dpTarget - 1e-9) ?? null;

  const useTen = input.buildingType === "other";
  const drwpUsed = useTen ? (input.drwp10 ?? input.drwp5) : input.drwp5;
  const drwpBasis: NafsResult["drwpBasis"] = !useTen ? "1-in-5" : input.drwp10 != null ? "1-in-10" : "1-in-5 (1-in-10 not available)";
  const heightFactor = Math.max(1, (Math.max(input.heightM, 0.1) / 10) ** 0.28);
  const waterRequired = drwpUsed != null ? drwpUsed * heightFactor : null;

  const waterOf = (s: PgStep) => (cls === "AW" ? s.waterAW ?? s.water : s.water);
  let waterPressure: number | null = null;
  let waterGovernedBy: NafsResult["waterGovernedBy"] = null;
  let waterExceeds = false;
  if (step) {
    const fromGrade = waterOf(step);
    let fromRain = 0;
    if (waterRequired != null) {
      const rainStep = PG_STEPS.find((s) => waterOf(s) >= waterRequired - 1e-9);
      if (rainStep) fromRain = waterOf(rainStep);
      else waterExceeds = true;
    }
    const gateway = CLASS_GATEWAY[cls].water;
    waterPressure = Math.max(fromGrade, fromRain, gateway);
    waterGovernedBy = waterPressure === fromRain && fromRain > fromGrade ? "driving rain" : waterPressure === gateway && gateway > fromGrade ? "class gateway" : "performance grade";
    if (waterExceeds) waterPressure = null;
  }
  return {
    exposure,
    designPressureRequired: dpRequired,
    waterRequired,
    heightFactor,
    drwpUsed,
    drwpBasis,
    step,
    waterPressure,
    waterGovernedBy: waterExceeds ? null : waterGovernedBy,
    air: "A2",
    exceedsTable: { designPressure: step == null, water: waterExceeds },
  };
}

export const PA_TO_PSF = 1 / 47.880259;
