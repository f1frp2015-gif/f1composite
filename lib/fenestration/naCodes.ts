import { toIP } from "./glazingThermal";
import type { NbcZone } from "./canadaClimate";

/**
 * Prescriptive fenestration limits for a numeric screen, checked 2026-12-07
 * against the published texts (sources in docs/research/na-fenestration-sources.md):
 *
 * United States (U in Btu/h·ft²·°F)
 * - IECC 2024 residential, Table R402.1.3 (same window values in R402.1.2)
 * - IECC 2024 commercial, Table C402.5, SHGC for projection factor < 0.2
 * - ASHRAE 90.1-2025 nonresidential vertical fenestration 0–40 % of wall
 *   (values of Addendum am to 90.1-2022, approved 2025-04-30)
 * - ENERGY STAR Windows, Doors and Skylights Version 7.0
 *
 * Canada (U in W/m²·K)
 * - NBC 2020 and NBC 2025 Table 9.36.2.7.-A (U or Energy Rating), NBC 2025
 *   Table 9.36.2.7.-B (maximum SHGC by FDWR), NBC 2025 Tier 5 prescriptive path
 * - NECB 2020 / 2025 Tables 3.2.2.3 (fenestration) and 3.2.2.4 (doors)
 * - ENERGY STAR Canada Version 5.0 and Most Efficient 2025
 */

export type Sector = "residential" | "commercial";
export type UsZoneId = "0" | "1" | "2" | "3" | "4" | "4C" | "5" | "6" | "7" | "8";
export type EnergyStarZone = "Northern" | "North-Central" | "South-Central" | "Southern";
export type FdwrBand = "le17" | "le22" | "le30" | "gt30";

export const US_ZONES: { id: UsZoneId; label: string; energyStar: EnergyStarZone }[] = [
  { id: "0", label: "Zone 0 (extremely hot)", energyStar: "Southern" },
  { id: "1", label: "Zone 1 (very hot: Miami)", energyStar: "Southern" },
  { id: "2", label: "Zone 2 (hot: Houston, Phoenix)", energyStar: "Southern" },
  { id: "3", label: "Zone 3 (warm: Atlanta, Dallas)", energyStar: "South-Central" },
  { id: "4", label: "Zone 4 except Marine (mixed: New York, Washington DC)", energyStar: "North-Central" },
  { id: "4C", label: "Zone 4 Marine (Seattle, Portland OR)", energyStar: "Northern" },
  { id: "5", label: "Zone 5 (cool: Chicago, Boston, Denver)", energyStar: "Northern" },
  { id: "6", label: "Zone 6 (cold: Minneapolis)", energyStar: "Northern" },
  { id: "7", label: "Zone 7 (very cold: Duluth)", energyStar: "Northern" },
  { id: "8", label: "Zone 8 (subarctic: Fairbanks)", energyStar: "Northern" },
];

export const FDWR_BANDS: { id: FdwrBand; label: string }[] = [
  { id: "le17", label: "FDWR ≤ 17 %" },
  { id: "le22", label: "17–22 %" },
  { id: "le30", label: "22–30 %" },
  { id: "gt30", label: "Over 30 %" },
];

const IECC_RES_U: Record<UsZoneId, number> = { "0": 0.5, "1": 0.5, "2": 0.4, "3": 0.3, "4": 0.3, "4C": 0.28, "5": 0.28, "6": 0.28, "7": 0.27, "8": 0.27 };
const IECC_RES_SHGC: Record<UsZoneId, number | null> = { "0": 0.25, "1": 0.25, "2": 0.25, "3": 0.25, "4": 0.4, "4C": null, "5": null, "6": null, "7": null, "8": null };

type CommercialRow = { fixed: number; operable: number; door: number; shgcFixed: number; shgcOperable: number };
const row = (fixed: number, operable: number, door: number, shgcFixed: number, shgcOperable: number): CommercialRow => ({ fixed, operable, door, shgcFixed, shgcOperable });

const IECC_COM: Record<UsZoneId, CommercialRow> = {
  "0": row(0.5, 0.62, 0.83, 0.23, 0.21),
  "1": row(0.5, 0.62, 0.83, 0.23, 0.21),
  "2": row(0.45, 0.6, 0.77, 0.25, 0.23),
  "3": row(0.38, 0.54, 0.68, 0.25, 0.23),
  "4": row(0.34, 0.45, 0.63, 0.36, 0.33),
  "4C": row(0.34, 0.45, 0.63, 0.38, 0.33),
  "5": row(0.34, 0.45, 0.63, 0.38, 0.33),
  "6": row(0.34, 0.42, 0.63, 0.38, 0.34),
  "7": row(0.28, 0.36, 0.63, 0.4, 0.36),
  "8": row(0.25, 0.32, 0.63, 0.4, 0.36),
};

const ASHRAE_901_2025: Record<Exclude<UsZoneId, "4C">, CommercialRow> = {
  "0": row(0.48, 0.62, 0.83, 0.21, 0.19),
  "1": row(0.48, 0.62, 0.83, 0.23, 0.21),
  "2": row(0.45, 0.6, 0.77, 0.23, 0.21),
  "3": row(0.38, 0.54, 0.68, 0.25, 0.23),
  "4": row(0.35, 0.43, 0.63, 0.34, 0.31),
  "5": row(0.32, 0.39, 0.63, 0.38, 0.33),
  "6": row(0.31, 0.38, 0.63, 0.38, 0.34),
  "7": row(0.28, 0.35, 0.63, 0.4, 0.36),
  "8": row(0.25, 0.31, 0.63, 0.4, 0.36),
};

const ZONES: NbcZone[] = ["4", "5", "6", "7A", "7B", "8"];
const byZone = (values: number[]) => Object.fromEntries(ZONES.map((z, i) => [z, values[i]])) as Record<NbcZone, number>;

const NBC_U = byZone([1.84, 1.84, 1.61, 1.61, 1.44, 1.44]);
const NBC_ER = byZone([21, 21, 25, 25, 29, 29]);
const NBC2025_SHGC: Record<FdwrBand, Record<NbcZone, number>> = {
  le17: byZone([0.35, 0.4, 0.45, 0.5, 0.55, 0.6]),
  le22: byZone([0.3, 0.35, 0.4, 0.45, 0.5, 0.55]),
  le30: byZone([0.26, 0.3, 0.35, 0.4, 0.45, 0.5]),
  gt30: byZone([0.26, 0.26, 0.26, 0.26, 0.26, 0.26]),
};
const NBC2025_TIER5_U = byZone([1.05, 1.05, 0.94, 0.94, 0.82, 0.82]);
const NBC2025_TIER5_ER = byZone([40, 40, 42, 42, 44, 44]);
const NECB_U = byZone([1.9, 1.9, 1.73, 1.73, 1.44, 1.44]);
const NECB_DOOR_U = byZone([2.12, 1.9, 1.9, 1.9, 1.9, 1.44]);

export type CodeCheck = {
  id: string;
  program: string;
  requirement: string;
  /** true meets, false fails, null not applicable / needs data */
  pass: boolean | null;
  note?: string;
};

export type ScreenInput = {
  country: "US" | "CA";
  usZone: UsZoneId;
  caZone: NbcZone;
  sector: Sector;
  operable: boolean;
  /** Side-hinged door */
  isDoor: boolean;
  /** Sliding glass door */
  isSlidingDoor: boolean;
  /** Whole-product values: U in W/m²·K */
  U: number;
  SHGC: number;
  /** CSA A440.2 Energy Rating, null where it does not apply */
  ER: number | null;
  fdwr: FdwrBand;
};

const r2 = (v: number) => Math.round(v * 100) / 100;
const f2 = (v: number) => v.toFixed(2);
const ip = (uSI: number) => r2(toIP(uSI));
const meets = (value: number, max: number) => r2(value) <= max + 1e-9;

function energyStarUS(zone: EnergyStarZone, door: boolean, uIP: number, shgc: number): CodeCheck {
  if (door) {
    const north = zone === "Northern" || zone === "North-Central";
    const [u, s] = north ? [0.26, 0.4] : [0.28, 0.23];
    return { id: "es-us", program: "ENERGY STAR v7.0", requirement: `${zone} glazed door (> ½ lite): U ≤ ${f2(u)}, SHGC ≤ ${f2(s)}`, pass: uIP <= u && shgc <= s };
  }
  switch (zone) {
    case "Northern": {
      const pass = (uIP <= 0.22 && shgc >= 0.17) || (uIP <= 0.24 && shgc >= 0.35) || (uIP <= 0.26 && shgc >= 0.4);
      return { id: "es-us", program: "ENERGY STAR v7.0", requirement: "Northern: U ≤ 0.22 with SHGC ≥ 0.17", pass, note: "Equivalent paths: U 0.23–0.24 with SHGC ≥ 0.35, U 0.25–0.26 with SHGC ≥ 0.40" };
    }
    case "North-Central":
      return { id: "es-us", program: "ENERGY STAR v7.0", requirement: "North-Central: U ≤ 0.25, SHGC ≤ 0.40", pass: uIP <= 0.25 && shgc <= 0.4 };
    case "South-Central":
      return { id: "es-us", program: "ENERGY STAR v7.0", requirement: "South-Central: U ≤ 0.28, SHGC ≤ 0.23", pass: uIP <= 0.28 && shgc <= 0.23 };
    default:
      return { id: "es-us", program: "ENERGY STAR v7.0", requirement: "Southern: U ≤ 0.32, SHGC ≤ 0.23", pass: uIP <= 0.32 && shgc <= 0.23 };
  }
}

export function screenRequirements(input: ScreenInput): CodeCheck[] {
  const { country, usZone, caZone, sector, operable, isDoor, isSlidingDoor, U, SHGC, ER, fdwr } = input;
  const shgc = r2(SHGC);
  const checks: CodeCheck[] = [];

  if (country === "US") {
    const uIP = ip(U);
    const esZone = US_ZONES.find((z) => z.id === usZone)?.energyStar ?? "Northern";
    if (sector === "residential") {
      const uMax = IECC_RES_U[usZone];
      const sMax = IECC_RES_SHGC[usZone];
      checks.push({
        id: "iecc-r",
        program: "IECC 2024 R402.1.3",
        requirement: `Zone ${usZone}: U ≤ ${f2(uMax)}${sMax != null ? `, SHGC ≤ ${f2(sMax)}` : ", SHGC not regulated"}`,
        pass: uIP <= uMax && (sMax == null || shgc <= sMax),
      });
      checks.push({ ...energyStarUS(esZone, isDoor || isSlidingDoor, uIP, shgc), note: `ENERGY STAR zone assumed from the IECC zone (${esZone}); check the ENERGY STAR map for the ZIP code.` });
    } else {
      const kind: "fixed" | "operable" | "door" = isDoor ? "door" : operable ? "operable" : "fixed";
      const label = kind === "door" ? "entrance door" : kind;
      const sKey = kind === "fixed" ? "shgcFixed" : "shgcOperable";
      const iecc = IECC_COM[usZone];
      checks.push({
        id: "iecc-c",
        program: "IECC 2024 C402.5",
        requirement: `Zone ${usZone}, ${label}: U ≤ ${f2(iecc[kind])}, SHGC ≤ ${f2(iecc[sKey])}`,
        pass: uIP <= iecc[kind] && shgc <= iecc[sKey],
        note: "SHGC for a projection factor below 0.2; window area up to 30 % of the wall (40 % with daylight controls).",
      });
      const ashrae = ASHRAE_901_2025[usZone === "4C" ? "4" : usZone];
      checks.push({
        id: "ashrae-901",
        program: "ASHRAE 90.1-2025",
        requirement: `Zone ${usZone === "4C" ? "4" : usZone}, ${label}: U ≤ ${f2(ashrae[kind])}, SHGC ≤ ${f2(ashrae[sKey])}`,
        pass: uIP <= ashrae[kind] && shgc <= ashrae[sKey],
        note: "Nonresidential vertical fenestration, 0–40 % of the wall.",
      });
    }
    return checks;
  }

  const uSI = r2(U);
  const er = ER != null ? Math.round(ER) : null;
  if (sector === "residential") {
    const uMax = NBC_U[caZone];
    const erMin = NBC_ER[caZone];
    const byU = meets(uSI, uMax);
    const byER = er != null && er >= erMin;
    checks.push({
      id: "nbc-9362",
      program: "NBC 2020 / 2025 9.36.2.7",
      requirement: `Zone ${caZone}: U ≤ ${f2(uMax)}${er != null ? ` or ER ≥ ${erMin}` : ""}`,
      pass: byU || byER,
      note: byU || byER ? (byU ? "Meets on U-value" : "Meets on Energy Rating") : undefined,
    });
    const sMax = NBC2025_SHGC[fdwr][caZone];
    checks.push({
      id: "nbc2025-shgc",
      program: "NBC 2025 9.36.2.7.(2)",
      requirement: `Zone ${caZone}, ${FDWR_BANDS.find((b) => b.id === fdwr)?.label}: SHGC ≤ ${f2(sMax)}`,
      pass: shgc <= sMax,
      note: "New in NBC 2025 (overheating limit); applies once a province adopts it.",
    });
    if (!isDoor) {
      const t5u = NBC2025_TIER5_U[caZone];
      const t5er = NBC2025_TIER5_ER[caZone];
      checks.push({
        id: "nbc2025-tier5",
        program: "NBC 2025 Tier 5 prescriptive",
        requirement: `Zone ${caZone}: U ≤ ${f2(t5u)}${er != null ? ` or ER ≥ ${t5er}` : ""}`,
        pass: meets(uSI, t5u) || (er != null && er >= t5er),
      });
    }
    checks.push({
      id: "es-ca",
      program: "ENERGY STAR Canada v5.0",
      requirement: `U ≤ 1.22${er != null ? " or ER ≥ 34" : ""}`,
      pass: meets(uSI, 1.22) || (er != null && er >= 34),
    });
    if (!isDoor) {
      checks.push({
        id: "es-ca-me",
        program: "ENERGY STAR Most Efficient 2025 (Canada)",
        requirement: `U ≤ 1.05${er != null ? " or ER ≥ 40" : ""}`,
        pass: meets(uSI, 1.05) || (er != null && er >= 40),
      });
    }
  } else {
    const uMax = isDoor ? NECB_DOOR_U[caZone] : NECB_U[caZone];
    checks.push({
      id: "necb",
      program: "NECB 2020 / 2025",
      requirement: `Zone ${caZone}, ${isDoor ? "door (Table 3.2.2.4)" : "fenestration (Table 3.2.2.3)"}: U ≤ ${f2(uMax)}`,
      pass: meets(uSI, uMax),
      note: "NECB has no Energy Rating path.",
    });
  }
  return checks;
}

