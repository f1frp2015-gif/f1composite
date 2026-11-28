export type WindowMode = "profiles" | "finished";

export const PROFILE_WINDOW_SERIES = [
  "50",
  "55",
  "60",
  "65",
  "70",
  "80",
  "90-casement",
  "90-sliding",
  "140",
] as const;

export const FINISHED_WINDOW_SERIES = [
  "pu-65",
  "pu-72",
  "pu-83",
  "pu-85",
  "pu-95",
  "pu-103",
  "pu-103-microvent",
  "pu-114",
  "pu-entry",
  "pu-132",
  "pu-145",
] as const;

// Legacy profile IDs remain valid for existing finished-window links.
export const WINDOW_SERIES = [
  ...PROFILE_WINDOW_SERIES,
  ...FINISHED_WINDOW_SERIES,
] as const;

export const WINDOW_STAGES = [
  "sample",
  "budget",
  "quote",
  "technical",
] as const;

export function windowSeriesOptions(mode: WindowMode): readonly string[] {
  return mode === "profiles"
    ? PROFILE_WINDOW_SERIES
    : [...FINISHED_WINDOW_SERIES, ...PROFILE_WINDOW_SERIES];
}

export function isWindowSeriesAllowed(mode: WindowMode, series: string): boolean {
  return series === "unknown" || windowSeriesOptions(mode).includes(series);
}
