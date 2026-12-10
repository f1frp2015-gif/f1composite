"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { track, ResultLeadCapture } from "@/components/calculators/leadCapture";
import { buildRfqHref } from "@/lib/rfq";
import { buildToolStateHref, readToolStateParams } from "@/lib/toolStateUrl";
import { toIP, toSI } from "@/lib/fenestration/glazingThermal";
import { GAS_FILLS, GLAZING_PRESETS, COATINGS, type GasFillId } from "@/lib/fenestration/naData";
import { NA_FRAMES, NA_SPACERS, type SpacerId } from "@/lib/fenestration/naFrames";
import { PRODUCT_TYPES, EOG_BAND, type ProductTypeId } from "@/lib/fenestration/naWindow";
import { computeNa, FRAME_ABSORPTANCE, SUMMER_H_OUT } from "@/lib/fenestration/naCalc";
import { DEFAULT_CITY, PROVINCES, findLocation, locationsIn, nbcClimateZone, type ProvinceCode } from "@/lib/fenestration/canadaClimate";
import { FDWR_BANDS, US_ZONES, screenRequirements, type FdwrBand, type Sector, type UsZoneId } from "@/lib/fenestration/naCodes";

const PATH = "/technology/frp-u-value-calculator";
const FENESTRATION_SLUG = "/products/frp-window-frames";
const IN_TO_MM = 25.4;
const M2_TO_FT2 = 10.7639104;

const selectClass = "w-full rounded-control border border-border-default bg-white px-[12px] py-[8px] text-f14 text-t1 outline-none focus:border-teal";
const labelClass = "mb-[4px] block font-mono text-f12 uppercase tracking-[0.06em] text-t3";
const hintClass = "mt-[4px] block text-f12 text-t3";

type Country = "US" | "CA";

type NaPreset = {
  id: string;
  label: string;
  country: Country;
  usZone?: UsZoneId;
  province?: ProvinceCode;
  city?: string;
  sector: Sector;
  productType: ProductTypeId;
  frame: string;
  glazing: string;
  spacer: SpacerId;
};

const PRESETS: NaPreset[] = [
  { id: "us-north-85", label: "US Northern (ENERGY STAR v7), 85 triple", country: "US", usZone: "5", sector: "residential", productType: "casement", frame: "frp-85", glazing: "tri-ds", spacer: "insulating" },
  { id: "us-south-70", label: "US South / Title 24, 70 solar-control", country: "US", usZone: "2", sector: "residential", productType: "casement", frame: "frp-70", glazing: "dbl-ts", spacer: "steel" },
  { id: "ca-triple", label: "Canada ENERGY STAR, 85 high-ER triple", country: "CA", province: "ON", city: "Toronto (City Hall)", sector: "residential", productType: "casement", frame: "frp-85", glazing: "tri-hsg", spacer: "insulating" },
  { id: "passive-95", label: "Passive house, 95 krypton triple", country: "US", usZone: "6", sector: "residential", productType: "fixed", frame: "frp-95", glazing: "tri-ds-kr", spacer: "tps" },
  { id: "commercial", label: "US commercial storefront, 80 series", country: "US", usZone: "4", sector: "commercial", productType: "fixed", frame: "frp-80", glazing: "com-ts", spacer: "steel" },
  { id: "aluminum", label: "Thermally broken aluminum baseline", country: "US", usZone: "5", sector: "residential", productType: "casement", frame: "alu-tb", glazing: "tri-ds", spacer: "steel" },
];

const f2 = (n: number) => n.toFixed(2);
const f3 = (n: number) => n.toFixed(3);
const pct = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 100) : 0);

export default function NaCalculator() {
  const [country, setCountry] = useState<Country>("US");
  const [usZone, setUsZone] = useState<UsZoneId>("5");
  const [province, setProvince] = useState<ProvinceCode>("ON");
  const [city, setCity] = useState("Toronto (City Hall)");
  const [sector, setSector] = useState<Sector>("residential");
  const [productType, setProductType] = useState<ProductTypeId>("casement");
  const [modelSize, setModelSize] = useState(true);
  const [widthMm, setWidthMm] = useState(900);
  const [heightMm, setHeightMm] = useState(1500);
  const [frameId, setFrameId] = useState("frp-85");
  /** Stored in SI W/(m²·K) internally so switching I-P <-> SI preserves the exact physical Uf override */
  const [ufOverrideSI, setUfOverrideSI] = useState<number | null>(null);
  const [ufInputText, setUfInputText] = useState("");
  const [customFrame, setCustomFrame] = useState({ uFrame: 1.4, frame: 60, sash: 58, mullion: 65 });
  const [glazingId, setGlazingId] = useState("tri-ds");
  const [gas, setGas] = useState<GasFillId | "">("");
  const [gapMm, setGapMm] = useState<number | "">("");
  const [shgcOverride, setShgcOverride] = useState<number | "">("");
  const [vtOverride, setVtOverride] = useState<number | "">("");
  const [spacerId, setSpacerId] = useState<SpacerId>("insulating");
  const [airLeakage, setAirLeakage] = useState(0.3);
  const [fdwr, setFdwr] = useState<FdwrBand>("le17");
  const [units, setUnits] = useState<"ip" | "si">("ip");
  const [copied, setCopied] = useState(false);

  const type = PRODUCT_TYPES.find((t) => t.id === productType) ?? PRODUCT_TYPES[0];
  const preset = GLAZING_PRESETS.find((p) => p.id === glazingId) ?? GLAZING_PRESETS[0];
  const cities = useMemo(() => locationsIn(province), [province]);
  const location = cities.find((l) => l.name === city) ?? cities.find((l) => l.name === DEFAULT_CITY[province]) ?? cities[0];
  const caZone = location ? nbcClimateZone(location.nbc2020.hdd) : "6";

  function switchUnits(next: "ip" | "si") {
    if (next === units) return;
    setUnits(next);
    if (ufOverrideSI != null) {
      setUfInputText(next === "ip" ? f3(toIP(ufOverrideSI)) : f2(ufOverrideSI));
    }
  }

  useEffect(() => {
    /* One-time hydration from a shared link (fragment); window.location is unavailable on the server. */
    /* eslint-disable react-hooks/set-state-in-effect */
    const sp = readToolStateParams(window.location);
    const m = sp.get("m");
    if (m && m !== "na") return;
    if ([...sp.keys()].length === 0) return;
    const cc = sp.get("cc");
    let targetUnits: "ip" | "si" = "ip";
    if (cc === "US" || cc === "CA") {
      setCountry(cc);
      targetUnits = cc === "US" ? "ip" : "si";
      setUnits(targetUnits);
    }
    const uParam = sp.get("u");
    if (uParam === "ip" || uParam === "si") {
      targetUnits = uParam;
      setUnits(uParam);
    }
    const z = sp.get("zone");
    if (z && US_ZONES.some((x) => x.id === z)) setUsZone(z as UsZoneId);
    const p = sp.get("prov");
    if (p && PROVINCES.some((x) => x.code === p)) {
      setProvince(p as ProvinceCode);
      const c = sp.get("city");
      setCity(c && findLocation(p, c) ? c : DEFAULT_CITY[p as ProvinceCode]);
    }
    const sec = sp.get("sector");
    if (sec === "residential" || sec === "commercial") setSector(sec);
    const pt = sp.get("pt");
    if (pt && PRODUCT_TYPES.some((t) => t.id === pt)) {
      const found = PRODUCT_TYPES.find((t) => t.id === pt)!;
      setProductType(found.id);
      setAirLeakage(found.defaultL75);
    }
    const fr = sp.get("fr");
    if (fr && (fr === "custom" || NA_FRAMES.some((f) => f.id === fr))) setFrameId(fr);
    const ufSiParam = Number(sp.get("uf"));
    if (Number.isFinite(ufSiParam) && ufSiParam > 0 && ufSiParam < 15) {
      setUfOverrideSI(ufSiParam);
      setUfInputText(targetUnits === "ip" ? f3(toIP(ufSiParam)) : f2(ufSiParam));
    }
    const gl = sp.get("gl");
    if (gl && GLAZING_PRESETS.some((g) => g.id === gl)) setGlazingId(gl);
    const sv = sp.get("sp");
    if (sv && sv in NA_SPACERS) setSpacerId(sv as SpacerId);
    const w = Number(sp.get("w"));
    const h = Number(sp.get("h"));
    if (Number.isFinite(w) && Number.isFinite(h) && w >= 300 && h >= 300 && w <= 4000 && h <= 4000) {
      setModelSize(false);
      setWidthMm(w);
      setHeightMm(h);
    }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  function applyPreset(p: NaPreset) {
    const nextUnits = p.country === "US" ? "ip" : "si";
    setCountry(p.country);
    setUnits(nextUnits);
    if (p.usZone) setUsZone(p.usZone);
    if (p.province) { setProvince(p.province); setCity(p.city ?? ""); }
    setSector(p.sector);
    setProductType(p.productType);
    const ptObj = PRODUCT_TYPES.find((t) => t.id === p.productType);
    if (ptObj) setAirLeakage(ptObj.defaultL75);
    setModelSize(true);
    setFrameId(p.frame);
    setUfOverrideSI(null);
    setUfInputText("");
    setGlazingId(p.glazing);
    setGas(""); setGapMm(""); setShgcOverride(""); setVtOverride("");
    setSpacerId(p.spacer);
    track("uvalue_na_preset", { preset: p.id });
  }

  function changeProvince(code: ProvinceCode) {
    setProvince(code);
    setCity(DEFAULT_CITY[code]);
  }

  function changeProductType(next: ProductTypeId) {
    setProductType(next);
    const ptObj = PRODUCT_TYPES.find((t) => t.id === next);
    if (ptObj) setAirLeakage(ptObj.defaultL75);
  }

  function changeGlazing(id: string) {
    setGlazingId(id);
    setGas(""); setGapMm(""); setShgcOverride(""); setVtOverride("");
  }

  function handleUfOverrideChange(raw: string) {
    setUfInputText(raw);
    if (raw.trim() === "") {
      setUfOverrideSI(null);
      return;
    }
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed > 0) {
      setUfOverrideSI(units === "ip" ? toSI(parsed) : parsed);
    }
  }

  const ufUnitMismatchWarning = useMemo(() => {
    if (ufInputText.trim() === "") return null;
    const v = Number(ufInputText);
    if (!Number.isFinite(v) || v <= 0) return null;
    if (units === "ip" && v > 0.95) return "Note: I-P units selected — values > 0.95 look like metric W/(m²·K). Switch to SI or enter Btu/(h·ft²·°F).";
    if (units === "si" && v < 0.45) return "Note: SI units selected — values < 0.45 look like imperial Btu/(h·ft²·°F). Switch to I-P or enter W/(m²·K).";
    return null;
  }, [ufInputText, units]);

  const result = computeNa({
    productType,
    modelSize,
    width: widthMm,
    height: heightMm,
    frameId,
    uFrameOverride: ufOverrideSI,
    customFrame,
    glazingId,
    gas: gas || undefined,
    gapMm: gapMm === "" ? null : gapMm,
    shgcOverride: shgcOverride === "" ? null : shgcOverride,
    vtOverride: vtOverride === "" ? null : vtOverride,
    spacerId,
    airLeakage,
  });

  const isHingedDoor = productType === "door" || productType === "door-double";
  const checks = result
    ? screenRequirements({
        country,
        usZone,
        caZone,
        sector,
        operable: type.operable,
        isDoor: isHingedDoor,
        isSlidingDoor: productType === "sliding-door",
        U: result.U,
        SHGC: result.SHGC,
        ER: result.energyRating,
        fdwr,
      })
    : [];

  const uMain = result ? (units === "ip" ? f2(toIP(result.U)) : f2(result.U)) : "";
  const uAlt = result ? (units === "ip" ? `${f2(result.U)} W/m²·K` : `${f2(toIP(result.U))} Btu/h·ft²·°F`) : "";
  const unitLabel = units === "ip" ? "Btu/h·ft²·°F" : "W/m²·K";
  const sizeLabel = result
    ? units === "ip"
      ? `${(result.geometry.width / IN_TO_MM).toFixed(1)} × ${(result.geometry.height / IN_TO_MM).toFixed(1)} in (${result.geometry.width} × ${result.geometry.height} mm)${modelSize ? " · NFRC model size" : ""}`
      : `${result.geometry.width} × ${result.geometry.height} mm (${(result.geometry.width / IN_TO_MM).toFixed(1)} × ${(result.geometry.height / IN_TO_MM).toFixed(1)} in)${modelSize ? " · NFRC model size" : ""}`
    : "";
  const placeLabel = country === "US" ? `US climate zone ${usZone}` : `${location?.name ?? ""}, ${province} (NBC zone ${caZone})`;

  const summary = result
    ? [
        `North American whole-window screen (NFRC 100 / NFRC 200 / CSA A440.2 method, F1 calculator):`,
        `Location: ${placeLabel}, ${sector}`,
        `Product: ${type.label}, ${sizeLabel}`,
        `Frame: ${result.frame.label} (frame U ${f2(toIP(result.uFrame))} Btu/h·ft²·°F / ${f2(result.uFrame)} W/m²·K${ufOverrideSI != null ? ", custom Uf override" : ""})`,
        `Glazing: ${preset.label} (${result.iguThicknessMm} mm)${gas ? `, ${GAS_FILLS[gas].label}` : ""}${gapMm ? `, ${gapMm} mm gaps` : ""}; spacer ${NA_SPACERS[spacerId].label}`,
        `U-factor ${f2(toIP(result.U))} Btu/h·ft²·°F (${f2(result.U)} W/m²·K), SHGC ${f2(result.SHGC)}, VT ${f2(result.VT)}${result.energyRating != null ? `, ER ${Math.round(result.energyRating)}` : ""}`,
        `Center-of-glass U ${f2(result.uCenter)}, edge ${f2(result.uEdge)}, frame ${f2(result.uFrame)} W/m²·K`,
        `Estimate for screening; NFRC or CSA ratings need an accredited simulation and certification.`,
      ].join("\n")
    : "";

  const context = result
    ? {
        tool: "u-factor-na",
        method: "NFRC 100 / CSA A440.2 area weighting",
        location: placeLabel,
        sector,
        productType: type.label,
        size_mm: `${result.geometry.width}x${result.geometry.height}`,
        frame: result.frame.label,
        uf_override_SI: ufOverrideSI != null ? Number(f3(ufOverrideSI)) : undefined,
        glazing: preset.label,
        igu_mm: result.iguThicknessMm,
        spacer: NA_SPACERS[spacerId].label,
        U_SI: Number(f2(result.U)),
        U_IP: Number(f2(toIP(result.U))),
        SHGC: Number(f2(result.SHGC)),
        VT: Number(f2(result.VT)),
        ER: result.energyRating != null ? Math.round(result.energyRating) : null,
      }
    : {};

  function copyLink() {
    const state: Record<string, string | number> = { m: "na", cc: country, u: units, sector, pt: productType, fr: frameId, gl: glazingId, sp: spacerId };
    if (ufOverrideSI != null) state.uf = Number(f3(ufOverrideSI));
    if (country === "US") state.zone = usZone;
    else { state.prov = province; state.city = city; }
    if (!modelSize) { state.w = Math.round(widthMm); state.h = Math.round(heightMm); }
    const url = `${window.location.origin}${buildToolStateHref(PATH, state)}`;
    navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }, () => {});
    track("uvalue_na_share", { frame: frameId });
  }

  const frameGroups = ["F1 FRP", "Comparison"] as const;
  const isF1 = result?.frame.group === "F1 FRP";
  const dispWidth = units === "ip" ? Number((widthMm / IN_TO_MM).toFixed(1)) : Math.round(widthMm);
  const dispHeight = units === "ip" ? Number((heightMm / IN_TO_MM).toFixed(1)) : Math.round(heightMm);

  return (
    <div>
      <div className="grid items-start gap-[20px] lg:grid-cols-[1fr_380px]">
        {/* ── Inputs ── */}
        <div className="space-y-[20px] rounded-card border border-border-default bg-bg2 p-[20px] lg:col-start-1 lg:row-start-1">
          <div className="flex flex-wrap items-center gap-[6px]">
            <span className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Quick start:</span>
            {PRESETS.map((p) => (
              <button key={p.id} type="button" onClick={() => applyPreset(p)} className="rounded-full border border-border-default bg-white px-[12px] py-[4px] text-f12 font-medium text-t2 transition-colors hover:border-teal hover:text-teal-text">
                {p.label}
              </button>
            ))}
          </div>

          {/* Country, Units and Building Sector */}
          <div className="grid gap-[16px] sm:grid-cols-3">
            <div>
              <span className={labelClass}>Country</span>
              <div className="grid grid-cols-2 gap-[6px]" role="radiogroup" aria-label="Country">
                {(["US", "CA"] as const).map((c) => (
                  <button key={c} type="button" role="radio" aria-checked={country === c} onClick={() => { setCountry(c); switchUnits(c === "US" ? "ip" : "si"); }}
                    className={`rounded-control border px-[10px] py-[8px] text-f14 font-semibold ${country === c ? "border-teal bg-white text-teal-text" : "border-border-default bg-white text-t2"}`}>
                    {c === "US" ? "USA" : "Canada"}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className={labelClass}>Units (Metric / Imperial)</span>
              <div className="grid grid-cols-2 gap-[6px]" role="radiogroup" aria-label="Unit system">
                {(["ip", "si"] as const).map((u) => (
                  <button key={u} type="button" role="radio" aria-checked={units === u} onClick={() => switchUnits(u)}
                    className={`rounded-control border px-[10px] py-[8px] text-f14 font-semibold ${units === u ? "border-teal bg-white text-teal-text" : "border-border-default bg-white text-t2"}`}>
                    {u === "ip" ? "I-P (Btu, in)" : "SI (W/m²K, mm)"}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="na-sector">Building</label>
              <select id="na-sector" value={sector} onChange={(e) => setSector(e.target.value as Sector)} className={selectClass}>
                <option value="residential">{country === "CA" ? "Houses & Part 9 (NBC)" : "Residential (IECC R / ENERGY STAR)"}</option>
                <option value="commercial">{country === "CA" ? "Commercial (NECB)" : "Commercial (IECC C / ASHRAE 90.1)"}</option>
              </select>
            </div>
          </div>

          {country === "US" ? (
            <div>
              <label className={labelClass} htmlFor="na-zone">US climate zone (IECC &amp; ENERGY STAR v7.0)</label>
              <select id="na-zone" value={usZone} onChange={(e) => setUsZone(e.target.value as UsZoneId)} className={selectClass}>
                {US_ZONES.map((z) => <option key={z.id} value={z.id}>{z.label} — ENERGY STAR {z.energyStar}</option>)}
              </select>
            </div>
          ) : (
            <div className="grid gap-[16px] sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="na-prov">Province or territory</label>
                <select id="na-prov" value={province} onChange={(e) => changeProvince(e.target.value as ProvinceCode)} className={selectClass}>
                  {PROVINCES.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="na-city">Location</label>
                <select id="na-city" value={location?.name ?? ""} onChange={(e) => setCity(e.target.value)} className={selectClass}>
                  {cities.map((l) => <option key={l.name} value={l.name}>{l.name}</option>)}
                </select>
                {location && <span className={hintClass}>{location.nbc2020.hdd.toLocaleString("en-US")} heating degree-days (NBC 2020 Table C-2) → climate zone {caZone}</span>}
              </div>
            </div>
          )}

          {/* Product & Dimensions */}
          <div className="grid gap-[16px] sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="na-type">Product type (NFRC 100 Table 4-3)</label>
              <select id="na-type" value={productType} onChange={(e) => changeProductType(e.target.value as ProductTypeId)} className={selectClass}>
                {PRODUCT_TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
              </select>
              <span className={hintClass}>
                Model size: {units === "ip" ? `${(type.model.width / IN_TO_MM).toFixed(1)} × ${(type.model.height / IN_TO_MM).toFixed(1)} in (${type.model.width} × ${type.model.height} mm)` : `${type.model.width} × ${type.model.height} mm (${(type.model.width / IN_TO_MM).toFixed(1)} × ${(type.model.height / IN_TO_MM).toFixed(1)} in)`}
              </span>
            </div>
            <div>
              <span className={labelClass}>Dimensions ({units === "ip" ? "in" : "mm"})</span>
              <label className="flex items-center gap-[8px] text-f14 text-t2">
                <input type="checkbox" checked={modelSize} onChange={(e) => setModelSize(e.target.checked)} />
                Rate at the NFRC standard model size
              </label>
              {!modelSize && (
                <div className="mt-[8px] flex items-center gap-[8px]">
                  <input
                    aria-label={units === "ip" ? "Width in inches" : "Width in mm"}
                    type="number"
                    min={units === "ip" ? 12 : 300}
                    max={units === "ip" ? 157 : 4000}
                    step={units === "ip" ? 0.5 : 10}
                    value={dispWidth}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      if (Number.isFinite(v)) setWidthMm(units === "ip" ? v * IN_TO_MM : v);
                    }}
                    className={selectClass}
                  />
                  <span className="text-t3">×</span>
                  <input
                    aria-label={units === "ip" ? "Height in inches" : "Height in mm"}
                    type="number"
                    min={units === "ip" ? 12 : 300}
                    max={units === "ip" ? 157 : 4000}
                    step={units === "ip" ? 0.5 : 10}
                    value={dispHeight}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      if (Number.isFinite(v)) setHeightMm(units === "ip" ? v * IN_TO_MM : v);
                    }}
                    className={selectClass}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Frame Series + Optional Uf Override */}
          <div className="grid gap-[16px] sm:grid-cols-[1fr_210px]">
            <div>
              <label className={labelClass} htmlFor="na-frame">FRP series / frame system</label>
              <select id="na-frame" value={frameId} onChange={(e) => setFrameId(e.target.value)} className={selectClass}>
                {frameGroups.map((g) => (
                  <optgroup key={g} label={g === "F1 FRP" ? "F1 Composite FRP (70 / 80 / 85 / 90 / 95 & 65 series)" : "Comparison frames (ASHRAE representative values)"}>
                    {NA_FRAMES.filter((f) => f.group === g).map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
                  </optgroup>
                ))}
                <option value="custom">Custom frame &amp; sightlines (full custom)</option>
              </select>
            </div>
            {frameId !== "custom" && (
              <div>
                <label className={labelClass} htmlFor="na-uf-override">
                  Enter U<sub>f</sub> ({units === "ip" ? "Btu/h·ft²·°F" : "W/m²·K"})
                </label>
                <input
                  id="na-uf-override"
                  type="number"
                  min={0.05}
                  max={12}
                  step={units === "ip" ? 0.005 : 0.01}
                  placeholder={result ? (units === "ip" ? `${f3(toIP(result.uFrame))} (series)` : `${f2(result.uFrame)} (series)`) : "Optional"}
                  value={ufInputText}
                  onChange={(e) => handleUfOverrideChange(e.target.value)}
                  className={selectClass}
                />
              </div>
            )}
          </div>

          {ufUnitMismatchWarning && (
            <div className="rounded-control border border-warn-border bg-warn-bg px-[12px] py-[8px] text-f12 text-warn">
              {ufUnitMismatchWarning}
            </div>
          )}

          {frameId === "custom" ? (
            <div className="grid grid-cols-2 gap-[8px] sm:grid-cols-4">
              <label className="text-f12 text-t3">
                Frame U ({units === "ip" ? "Btu/h·ft²·°F" : "W/m²·K"})
                <input
                  type="number"
                  step={units === "ip" ? 0.01 : 0.02}
                  min={0.05}
                  value={units === "ip" ? Number(toIP(customFrame.uFrame).toFixed(3)) : Number(customFrame.uFrame.toFixed(2))}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (Number.isFinite(v) && v >= 0) setCustomFrame({ ...customFrame, uFrame: units === "ip" ? toSI(v) : v });
                  }}
                  className={`${selectClass} mt-[2px]`}
                />
              </label>
              {([["frame", "Frame face", 1], ["sash", "Sash face", 1], ["mullion", "Mullion face", 1]] as const).map(([key, label, step]) => (
                <label key={key} className="text-f12 text-t3">
                  {label} ({units === "ip" ? "in" : "mm"})
                  <input
                    type="number"
                    step={units === "ip" ? 0.1 : step}
                    min={0}
                    value={units === "ip" ? Number((customFrame[key] / IN_TO_MM).toFixed(2)) : customFrame[key]}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      if (Number.isFinite(v) && v >= 0) setCustomFrame({ ...customFrame, [key]: units === "ip" ? v * IN_TO_MM : v });
                    }}
                    className={`${selectClass} mt-[2px]`}
                  />
                </label>
              ))}
            </div>
          ) : result ? (
            <span className="-mt-[12px] block text-f12 text-t3">
              Adopted frame U<sub>f</sub>:{" "}
              <strong className="text-t1">
                {units === "ip" ? `${f3(toIP(result.uFrame))} Btu/h·ft²·°F (${f2(result.uFrame)} W/m²·K)` : `${f2(result.uFrame)} W/m²·K (${f3(toIP(result.uFrame))} Btu/h·ft²·°F)`}
              </strong>
              {ufOverrideSI != null ? (
                <> · user-entered U<sub>f</sub> override</>
              ) : result.frame.isoUf ? (
                <> = EN ISO 10077-2 U<sub>f</sub> {f2(result.frame.isoUf)} + {f2(result.frameSpacerShare)} NFRC spacer-in-frame share</>
              ) : null}
              {" "}· sightlines {result.sightlines.frame} + {result.sightlines.sash} mm
              {result.pocketFit === "standard-bead" && result.frame.pocket ? ` · IGU ${result.iguThicknessMm} mm fits standard bead (≤ ${result.frame.pocket.stdMm} mm)` : null}
              {result.pocketFit === "custom-bead" && result.frame.pocket ? ` · IGU ${result.iguThicknessMm} mm fits with custom narrow bead (≤ ${result.frame.pocket.maxMm} mm)` : null}
              {result.pocketFit === "exceeds-pocket" && result.frame.pocket ? ` · Warning: IGU ${result.iguThicknessMm} mm exceeds max pocket (${result.frame.pocket.maxMm} mm)` : null}
            </span>
          ) : null}

          {/* Glazing & Spacer */}
          <div className="grid gap-[16px] sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="na-glass">Glazing (common North American IGU build-ups)</label>
              <select id="na-glass" value={glazingId} onChange={(e) => changeGlazing(e.target.value)} className={selectClass}>
                {(["Double", "Triple", "Commercial"] as const).map((g) => (
                  <optgroup key={g} label={g}>
                    {GLAZING_PRESETS.filter((p) => p.group === g).map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                  </optgroup>
                ))}
              </select>
              <span className={hintClass}>
                {preset.lites.join(" / ")} mm glass · {preset.gaps.map((g) => g.toFixed(1)).join(" + ")} mm gaps{result ? ` (${result.iguThicknessMm} mm total)` : ""} · {Object.entries(preset.coatings).map(([s, c]) => `#${s} ${COATINGS[c!].label.toLowerCase()} (ε ${COATINGS[c!].emissivity})`).join(" · ") || "no coating"} · {preset.use}
              </span>
            </div>
            <div>
              <label className={labelClass} htmlFor="na-gas">Gas fill</label>
              <select id="na-gas" value={gas} onChange={(e) => setGas(e.target.value as GasFillId | "")} className={selectClass}>
                <option value="">As built-up ({GAS_FILLS[preset.gas].label})</option>
                {(Object.keys(GAS_FILLS) as GasFillId[]).map((id) => <option key={id} value={id}>{GAS_FILLS[id].label}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="na-gap">Gap width</label>
              <select id="na-gap" value={gapMm} onChange={(e) => setGapMm(e.target.value === "" ? "" : Number(e.target.value))} className={selectClass}>
                <option value="">As built-up</option>
                {[6.4, 9.5, 10, 11.1, 12.7, 14, 15.9, 18, 20].map((g) => <option key={g} value={g}>{g} mm{[6.4, 9.5, 11.1, 12.7, 15.9].includes(g) ? ` (${({ 6.4: "¼", 9.5: "⅜", 11.1: "7⁄16", 12.7: "½", 15.9: "⅝" } as Record<number, string>)[g]}″)` : ""}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="na-spacer">Spacer</label>
              <select id="na-spacer" value={spacerId} onChange={(e) => setSpacerId(e.target.value as SpacerId)} className={selectClass}>
                {(Object.keys(NA_SPACERS) as SpacerId[]).map((id) => <option key={id} value={id}>{NA_SPACERS[id].label}</option>)}
              </select>
              <span className={hintClass}>{NA_SPACERS[spacerId].note}</span>
            </div>
            <div className="grid grid-cols-2 gap-[8px]">
              <label className="text-f12 text-t3">
                Center SHGC
                <input type="number" min={0.05} max={0.9} step={0.01} placeholder={String(preset.shgc)} value={shgcOverride} onChange={(e) => setShgcOverride(e.target.value === "" ? "" : Number(e.target.value))} className={`${selectClass} mt-[2px]`} />
              </label>
              <label className="text-f12 text-t3">
                Center VT
                <input type="number" min={0.05} max={0.95} step={0.01} placeholder={String(preset.vt)} value={vtOverride} onChange={(e) => setVtOverride(e.target.value === "" ? "" : Number(e.target.value))} className={`${selectClass} mt-[2px]`} />
              </label>
              <span className="col-span-2 text-f12 text-t3">Typical values shown; enter your IGU supplier&apos;s NFRC center-of-glass data to replace them.</span>
            </div>
          </div>

          {country === "CA" && (
            <div className="grid gap-[16px] sm:grid-cols-2">
              {type.energyRating && (
                <div>
                  <label className={labelClass} htmlFor="na-air">Air leakage L<sub>75</sub>, L/(s·m²)</label>
                  <input id="na-air" type="number" min={0} max={1.5} step={0.1} value={airLeakage} onChange={(e) => setAirLeakage(Math.max(0, Number(e.target.value) || 0))} className={selectClass} />
                  <span className={hintClass}>Tested at 75 Pa, mean of infiltration and exfiltration; A3 allows 0.5, A2 1.5. Used in ER = 57.76·SHGC − 21.90·U − 1.97·L<sub>75</sub> + 40.</span>
                </div>
              )}
              {sector === "residential" && (
                <div>
                  <label className={labelClass} htmlFor="na-fdwr">Window-to-wall ratio (FDWR)</label>
                  <select id="na-fdwr" value={fdwr} onChange={(e) => setFdwr(e.target.value as FdwrBand)} className={selectClass}>
                    {FDWR_BANDS.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
                  </select>
                  <span className={hintClass}>Sets the NBC 2025 maximum SHGC for the house</span>
                </div>
              )}
            </div>
          )}

          <div className="rounded-control bg-white px-[12px] py-[10px] text-f12 leading-relaxed text-t3">
            <strong>NFRC 100 area weighting:</strong> U<sub>t</sub> = (U<sub>f</sub>·A<sub>f</sub> + U<sub>e</sub>·A<sub>e</sub> + U<sub>c</sub>·A<sub>c</sub>) / A<sub>pf</sub>, with a {EOG_BAND * 1000} mm (2.5 in) edge-of-glass band. Center of glass by ISO 15099 at −18 °C outdoors, 21 °C indoors and 5.5 m/s wind, as in LBNL WINDOW.
          </div>
        </div>

        {/* ── Results ── */}
        <div className="space-y-[12px] lg:col-start-2 lg:row-start-1 lg:row-span-2">
          {result ? (
            <>
              <div className="rounded-card border border-teal-border bg-teal-bg p-[28px] text-center">
                <div className="flex justify-center gap-[6px]" role="radiogroup" aria-label="Result units">
                  {(["ip", "si"] as const).map((u) => (
                    <button key={u} type="button" role="radio" aria-checked={units === u} onClick={() => switchUnits(u)} className={`rounded-full px-[10px] py-[2px] text-f12 font-semibold ${units === u ? "bg-teal-text text-white" : "bg-white text-t2"}`}>
                      {u === "ip" ? "I-P (Btu/h·ft²·°F)" : "SI (W/m²·K)"}
                    </button>
                  ))}
                </div>
                <span className="mt-[12px] block font-mono text-f12 uppercase tracking-[0.06em] text-t3">Whole-product U-factor</span>
                <span className="mt-[8px] block text-f56 font-extrabold leading-none tracking-[-0.02em] text-t1">{uMain}</span>
                <span className="block text-f14 text-t3">{unitLabel}</span>
                <span className="mt-[6px] block text-f12 text-t3">= {uAlt}</span>
                <div className="mt-[16px] grid grid-cols-3 gap-[8px] border-t border-teal-border pt-[12px]">
                  <div><span className="block text-f12 text-t3">SHGC</span><span className="text-f20 font-bold text-t1">{f2(result.SHGC)}</span></div>
                  <div><span className="block text-f12 text-t3">VT</span><span className="text-f20 font-bold text-t1">{f2(result.VT)}</span></div>
                  <div><span className="block text-f12 text-t3">ER</span><span className="text-f20 font-bold text-t1">{result.energyRating != null ? Math.round(result.energyRating) : "—"}</span></div>
                </div>
                <span className="mt-[10px] block text-f12 text-t3">{type.label} · {sizeLabel}</span>
              </div>

              <div className="rounded-card border border-border-default bg-bg2 p-[20px]">
                <h2 className="mb-[4px] font-mono text-f12 uppercase tracking-[0.06em] text-t3">Code and program screen</h2>
                <p className="mb-[10px] text-f12 text-t3">{placeLabel} · {sector === "residential" ? "residential" : "commercial"}</p>
                <ul className="space-y-[8px] text-f12">
                  {checks.map((c) => (
                    <li key={c.id} className="flex items-start justify-between gap-[8px]">
                      <span className="text-t2">
                        <strong className="text-t1">{c.program}</strong> {c.requirement}
                        {c.note && <span className="block text-t3">{c.note}</span>}
                      </span>
                      <span className={`shrink-0 font-semibold ${c.pass === true ? "text-teal-text" : c.pass === false ? "text-fail" : "text-t3"}`}>
                        {c.pass === true ? "Meets" : c.pass === false ? "Does not meet" : "Check"}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-[10px] text-f12 leading-relaxed text-t3">Numeric screen only. Code compliance needs NFRC-certified (US) or CSA A440.2-rated (Canada) values on the product label.</p>
              </div>

              <Link href={`${FENESTRATION_SLUG}?source=u-value-calculator`} onClick={() => track("uvalue_product_click", { frame: frameId, method: "na" })} className="block rounded-card border border-teal-border bg-white p-[16px] text-f14 text-t2 transition-colors hover:border-teal">
                <span className="block font-mono text-f12 uppercase tracking-[0.06em] text-t3">{isF1 ? "F1 makes this frame" : "Compare with F1 FRP"}</span>
                {isF1 ? <>Request the {result.frame.label} for this U-factor target. </> : <>Switch the frame to an F1 FRP series to see the difference at the same glass. </>}
                View FRP fenestration <span aria-hidden>→</span>
              </Link>
              <a href={buildRfqHref({ source: "u-value-calculator", context, message: `${summary}\n\nProject location / quantities (please add): ____` })} onClick={() => track("uvalue_quote_click", { frame: frameId, method: "na" })} className="block rounded-control bg-teal-text px-[16px] py-[12px] text-center text-f14 font-bold text-white transition-colors hover:bg-teal">
                Get a window quote
              </a>
              <ResultLeadCapture source="u-value-calculator" inquiryType="Fenestration quote request" summary={summary} context={context} />
              <button type="button" onClick={copyLink} className="w-full rounded-control border border-border-default bg-white px-[16px] py-[10px] text-center text-f14 font-medium text-t2 transition-colors hover:border-teal hover:text-teal-text">
                {copied ? "Link copied" : "Copy a link to this result"}
              </button>
              {country === "CA" && (
                <Link href={`/tools/nafs-performance-grade-calculator#prov=${encodeURIComponent(province)}&city=${encodeURIComponent(location?.name ?? "")}`} className="block text-center text-f12 font-semibold text-teal-text hover:underline">
                  Performance grade and water test pressure for {location?.name} →
                </Link>
              )}
            </>
          ) : (
            <div className="rounded-card border border-fail-border bg-fail-bg p-[20px] text-f14 text-fail">The frame closes the opening, or the size is outside 300–4000 mm (12–157 in). Increase the size or check the frame face widths.</div>
          )}
        </div>

        {/* ── Breakdown under the inputs ── */}
        {result && (
          <div className="space-y-[20px] lg:col-start-1 lg:row-start-2">
            <div className="rounded-card border border-border-default bg-bg2 p-[20px]">
              <h2 className="mb-[8px] font-mono text-f12 uppercase tracking-[0.06em] text-t3">Where the heat goes (NFRC 100 components)</h2>
              <div className="flex h-[26px] w-full gap-[2px] overflow-hidden rounded-tag">
                {[
                  { k: "frame", v: result.heat.frame, c: "#0f766e" },
                  { k: "edge", v: result.heat.edge, c: "#f59e0b" },
                  { k: "center", v: result.heat.center, c: "#38bdf8" },
                ].map((x) => <div key={x.k} style={{ width: `${pct(x.v, result.heat.total)}%`, background: x.c }} className="h-full" />)}
              </div>
              <table className="mt-[12px] w-full text-left text-f12">
                <thead>
                  <tr className="text-t3">
                    <th className="py-[4px] font-normal">Component</th>
                    <th className="py-[4px] text-right font-normal">Area {units === "ip" ? "ft²" : "m²"} (%)</th>
                    <th className="py-[4px] text-right font-normal">U {unitLabel}</th>
                    <th className="py-[4px] text-right font-normal">Heat share</th>
                  </tr>
                </thead>
                <tbody className="text-t1">
                  <tr>
                    <td className="py-[3px]">Frame and sash</td>
                    <td className="text-right tabular-nums">{f2(units === "ip" ? result.geometry.frameArea * M2_TO_FT2 : result.geometry.frameArea)} ({pct(result.geometry.frameArea, result.geometry.area)}%)</td>
                    <td className="text-right tabular-nums">{units === "ip" ? f3(toIP(result.uFrame)) : f2(result.uFrame)}</td>
                    <td className="text-right tabular-nums">{pct(result.heat.frame, result.heat.total)}%</td>
                  </tr>
                  <tr>
                    <td className="py-[3px]">Edge of glass ({units === "ip" ? "2.5 in" : `${EOG_BAND * 1000} mm`} band)</td>
                    <td className="text-right tabular-nums">{f2(units === "ip" ? result.geometry.edgeArea * M2_TO_FT2 : result.geometry.edgeArea)} ({pct(result.geometry.edgeArea, result.geometry.area)}%)</td>
                    <td className="text-right tabular-nums">{units === "ip" ? f3(toIP(result.uEdge)) : f2(result.uEdge)}</td>
                    <td className="text-right tabular-nums">{pct(result.heat.edge, result.heat.total)}%</td>
                  </tr>
                  <tr>
                    <td className="py-[3px]">Center of glass</td>
                    <td className="text-right tabular-nums">{f2(units === "ip" ? result.geometry.centerArea * M2_TO_FT2 : result.geometry.centerArea)} ({pct(result.geometry.centerArea, result.geometry.area)}%)</td>
                    <td className="text-right tabular-nums">{units === "ip" ? f3(toIP(result.uCenter)) : f2(result.uCenter)}</td>
                    <td className="text-right tabular-nums">{pct(result.heat.center, result.heat.total)}%</td>
                  </tr>
                </tbody>
              </table>
              <p className="mt-[10px] font-mono text-f12 leading-relaxed text-t2">
                U<sub>t</sub> = ({f2(result.uFrame)}×{f2(result.geometry.frameArea)} + {f2(result.uEdge)}×{f2(result.geometry.edgeArea)} + {f2(result.uCenter)}×{f2(result.geometry.centerArea)}) / {f2(result.geometry.area)} = <strong className="text-t1">{f2(toIP(result.U))} Btu/h·ft²·°F</strong> ({f2(result.U)} W/m²·K)
              </p>
              <p className="mt-[6px] font-mono text-f12 leading-relaxed text-t2">
                SHGC<sub>t</sub> = ({f3(result.shgcFrame)}×A<sub>f</sub> + {f2(result.shgcCenter)}×A<sub>g</sub>) / A<sub>pf</sub> = {f2(result.SHGC)} · VT<sub>t</sub> = {f2(result.vtCenter)}×A<sub>g</sub>/A<sub>pf</sub> = {f2(result.VT)}
              </p>
              <p className="mt-[6px] text-f12 text-t3">Frame SHGC = α·U<sub>f</sub>/h<sub>out</sub> with α {FRAME_ABSORPTANCE} and h<sub>out</sub> {SUMMER_H_OUT} W/m²·K.</p>
            </div>

            <div className="grid gap-[20px] md:grid-cols-2">
              <div className="rounded-card border border-border-default bg-bg2 p-[20px]">
                <h2 className="mb-[8px] font-mono text-f12 uppercase tracking-[0.06em] text-t3">Glazing system (ISO 15099)</h2>
                <dl className="space-y-[4px] text-f12">
                  <div className="flex justify-between"><dt className="text-t3">Center-of-glass U</dt><dd className="text-t1">{f3(toIP(result.uCenter))} Btu · {f2(result.uCenter)} W/m²·K</dd></div>
                  {result.cog.gaps.map((g, i) => (
                    <div key={i} className="flex justify-between"><dt className="text-t3">Gap {i + 1}: convection + conduction / radiation</dt><dd className="text-t1">{f2(g.hConvective)} / {f2(g.hRadiative)} W/m²·K</dd></div>
                  ))}
                  <div className="flex justify-between"><dt className="text-t3">Indoor / outdoor film</dt><dd className="text-t1">{f2(result.cog.hIn)} / {f2(result.cog.hOut)} W/m²·K</dd></div>
                  <div className="flex justify-between"><dt className="text-t3">Edge-of-glass U ({NA_SPACERS[spacerId].label.toLowerCase()})</dt><dd className="text-t1">{f3(toIP(result.uEdge))} Btu · {f2(result.uEdge)} W/m²·K</dd></div>
                </dl>
              </div>
              <div className="rounded-card border border-border-default bg-bg2 p-[20px]">
                <h2 className="mb-[8px] font-mono text-f12 uppercase tracking-[0.06em] text-t3">Condensation at −18 °C (0 °F) outdoors</h2>
                <dl className="space-y-[4px] text-f12">
                  <div className="flex justify-between"><dt className="text-t3">Center-of-glass surface, indoors</dt><dd className="text-t1">{result.condensation.centerTemp.toFixed(1)} °C → condenses above {Math.round(result.condensation.centerRh)} % RH</dd></div>
                  <div className="flex justify-between"><dt className="text-t3">Edge-of-glass surface (estimate)</dt><dd className="text-t1">{result.condensation.edgeTemp.toFixed(1)} °C → above {Math.round(result.condensation.edgeRh)} % RH</dd></div>
                </dl>
                <p className="mt-[8px] text-f12 text-t3">Room at 21 °C (70 °F). The edge value is a one-dimensional estimate from the edge U-factor; the sightline corner is colder. NFRC 500 condensation ratings need a THERM model.</p>
              </div>
            </div>

            {result.iso && (
              <div className="rounded-card border border-border-default bg-white p-[20px] text-f14 text-t2">
                <h2 className="mb-[6px] font-mono text-f12 uppercase tracking-[0.06em] text-t3">Same window, European method</h2>
                EN ISO 10077-1 at this size, with the frame&apos;s EN ISO 10077-2 value U<sub>f</sub> {f2(result.frame.isoUf ?? 0)}, U<sub>g</sub> {f2(result.iso.ug)} by EN 673 and Ψ<sub>g</sub> {result.iso.psi}, gives U<sub>w</sub> ≈ <strong className="text-t1">{f2(result.iso.uw)} W/m²·K</strong>, against an NFRC-style {f2(result.U)} W/m²·K ({f2(toIP(result.U))} Btu/h·ft²·°F) here.{" "}
                {Math.abs(result.iso.uw - result.U) < 0.03
                  ? <>The two land close together for this window, but by different routes: NFRC rates the glass at −18 °C outdoors in a 5.5 m/s wind and EN 673 at a 15 K difference around 10 °C, and the frame and edge terms are split differently.</>
                  : <>Most of the difference is the glass: NFRC rates it at −18 °C outdoors in a 5.5 m/s wind, EN 673 at a 15 K difference around 10 °C; the frame and edge terms are also split differently.</>}{" "}
                The two numbers are not interchangeable, so compare windows on the same basis.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
