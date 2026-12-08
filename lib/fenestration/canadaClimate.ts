import { CANADA_CLIMATE_ROWS } from "@/content/data/canadaClimate";

/**
 * Canadian locations with NBC Table C-2 climatic data, for the NAFS / CSA
 * A440S1 performance grade and the NBC energy climate zone of the U-factor
 * screen. Two editions: NBC 2020, the basis of the codes in force in 2026
 * (BCBC 2024, OBC 2024, NBC(AE) 2023 …), and NBC 2025, published in December
 * 2025 and not yet adopted by a province.
 */

export type ProvinceCode = "BC" | "AB" | "SK" | "MB" | "ON" | "QC" | "NB" | "NS" | "PE" | "NL" | "YT" | "NT" | "NU";

export type ClimateEdition = "nbc2020" | "nbc2025";

export const CLIMATE_EDITIONS: { id: ClimateEdition; label: string; note: string }[] = [
  { id: "nbc2020", label: "NBC 2020", note: "Basis of most provincial codes in force" },
  { id: "nbc2025", label: "NBC 2025", note: "Published December 2025; adopted province by province" },
];

export type ClimateValues = {
  /** Heating degree-days below 18 °C */
  hdd: number;
  /** Driving rain wind pressure, 1-in-5-year, Pa */
  drwp5: number;
  /** Hourly wind pressure, 1-in-50-year, kPa */
  q50: number;
};

export type CanadaLocation = {
  name: string;
  province: ProvinceCode;
  nbc2020: ClimateValues;
  nbc2025: ClimateValues | null;
};

export const PROVINCES: { code: ProvinceCode; name: string }[] = [
  { code: "BC", name: "British Columbia" },
  { code: "AB", name: "Alberta" },
  { code: "SK", name: "Saskatchewan" },
  { code: "MB", name: "Manitoba" },
  { code: "ON", name: "Ontario" },
  { code: "QC", name: "Quebec" },
  { code: "NB", name: "New Brunswick" },
  { code: "NS", name: "Nova Scotia" },
  { code: "PE", name: "Prince Edward Island" },
  { code: "NL", name: "Newfoundland and Labrador" },
  { code: "YT", name: "Yukon" },
  { code: "NT", name: "Northwest Territories" },
  { code: "NU", name: "Nunavut" },
];

export const CANADA_LOCATIONS: readonly CanadaLocation[] = CANADA_CLIMATE_ROWS.map(([name, province, hdd, drwp5, q50, hdd25, drwp25, q25]) => ({
  name,
  province,
  nbc2020: { hdd, drwp5, q50 },
  nbc2025: hdd25 != null && drwp25 != null && q25 != null ? { hdd: hdd25, drwp5: drwp25, q50: q25 } : null,
}));

export function climateValues(location: CanadaLocation, edition: ClimateEdition): ClimateValues | null {
  return edition === "nbc2025" ? location.nbc2025 : location.nbc2020;
}

export function locationsIn(province: ProvinceCode, edition: ClimateEdition = "nbc2020"): CanadaLocation[] {
  return CANADA_LOCATIONS.filter((l) => l.province === province && (edition === "nbc2020" || l.nbc2025));
}

export function findLocation(province: string, name: string): CanadaLocation | undefined {
  return CANADA_LOCATIONS.find((l) => l.province === province && l.name === name);
}

export const DEFAULT_CITY: Record<ProvinceCode, string> = {
  BC: "Vancouver (City Hall)",
  AB: "Calgary",
  SK: "Regina",
  MB: "Winnipeg",
  ON: "Toronto (City Hall)",
  QC: "Montréal (City Hall)",
  NB: "Moncton",
  NS: "Halifax",
  PE: "Charlottetown",
  NL: "St. John's",
  YT: "Whitehorse",
  NT: "Yellowknife",
  NU: "Iqaluit",
};

export type NbcZone = "4" | "5" | "6" | "7A" | "7B" | "8";

/** NBC 9.36 / NECB energy climate zone from heating degree-days below 18 °C. */
export function nbcClimateZone(hdd: number): NbcZone {
  if (hdd < 3000) return "4";
  if (hdd < 4000) return "5";
  if (hdd < 5000) return "6";
  if (hdd < 6000) return "7A";
  if (hdd < 7000) return "7B";
  return "8";
}
