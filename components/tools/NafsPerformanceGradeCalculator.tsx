"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { track, ResultLeadCapture } from "@/components/calculators/leadCapture";
import { buildRfqHref } from "@/lib/rfq";
import { buildToolStateHref, readToolStateParams } from "@/lib/toolStateUrl";
import {
  CLASS_GATEWAY,
  DESIGN_FACTOR,
  PA_TO_PSF,
  SLS_FACTOR,
  nafsRequirements,
  type BuildingType,
  type NafsResult,
  type PerformanceClass,
  type Terrain,
} from "@/lib/fenestration/nafsCanada";
import {
  CLIMATE_EDITIONS,
  DEFAULT_CITY,
  PROVINCES,
  climateValues,
  findLocation,
  locationsIn,
  nbcClimateZone,
  type ClimateEdition,
  type ProvinceCode,
} from "@/lib/fenestration/canadaClimate";

const PATH = "/tools/nafs-performance-grade-calculator";
const inputClass = "w-full rounded-control border border-border-default bg-white px-[12px] py-[8px] text-f14 text-t1 outline-none focus:border-teal";
const labelClass = "mb-[4px] block font-mono text-f12 uppercase tracking-[0.06em] text-t3";
const hintClass = "mt-[4px] block text-f12 text-t3";

const CLASSES: { id: PerformanceClass; label: string }[] = [
  { id: "R", label: "R: residential (environmental minimum)" },
  { id: "LC", label: "LC: light commercial (gateway PG25)" },
  { id: "CW", label: "CW: commercial window (gateway PG30)" },
  { id: "AW", label: "AW: architectural window (gateway PG40)" },
];

const psf = (pa: number) => (pa * PA_TO_PSF).toFixed(pa * PA_TO_PSF < 10 ? 2 : 1);
const designation = (cls: PerformanceClass, r: NafsResult) => (r.step ? `${cls}-PG${r.step.pg}` : "> PG100");
const numberOrNull = (v: string | null) => {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

export default function NafsPerformanceGradeCalculator() {
  const [edition, setEdition] = useState<ClimateEdition>("nbc2020");
  const [province, setProvince] = useState<ProvinceCode>("ON");
  const [city, setCity] = useState(DEFAULT_CITY.ON);
  const [override, setOverride] = useState(false);
  const [q50Input, setQ50Input] = useState("");
  const [drwpInput, setDrwpInput] = useState("");
  const [drwp10Input, setDrwp10Input] = useState("");
  const [buildingType, setBuildingType] = useState<BuildingType>("part9");
  const [height, setHeight] = useState(10);
  const [terrain, setTerrain] = useState<Terrain>("rough");
  const [cls, setCls] = useState<PerformanceClass>("R");
  const [copied, setCopied] = useState(false);

  const cities = useMemo(() => locationsIn(province, edition), [province, edition]);
  const location = cities.find((l) => l.name === city) ?? cities.find((l) => l.name === DEFAULT_CITY[province]) ?? cities[0];
  const table = location ? climateValues(location, edition) : null;

  useEffect(() => {
    /* One-time hydration from a shared link; window.location is unavailable during server rendering. */
    /* eslint-disable react-hooks/set-state-in-effect */
    const sp = readToolStateParams(window.location);
    const ed = sp.get("ed");
    if (ed === "nbc2020" || ed === "nbc2025") setEdition(ed);
    const p = sp.get("prov");
    if (p && PROVINCES.some((x) => x.code === p)) {
      setProvince(p as ProvinceCode);
      const c = sp.get("city");
      setCity(c && findLocation(p, c) ? c : DEFAULT_CITY[p as ProvinceCode]);
    }
    const bt = sp.get("bt");
    if (bt === "part9" || bt === "other") setBuildingType(bt);
    const h = Number(sp.get("h"));
    if (sp.has("h") && Number.isFinite(h) && h >= 1 && h <= 200) setHeight(h);
    const t = sp.get("terrain");
    if (t === "open" || t === "rough") setTerrain(t);
    const k = sp.get("class");
    if (k && CLASSES.some((x) => x.id === k)) setCls(k as PerformanceClass);
    const q = numberOrNull(sp.get("q"));
    const dr = numberOrNull(sp.get("dr"));
    if (q != null && dr != null) {
      setOverride(true);
      setQ50Input(String(q));
      setDrwpInput(String(dr));
    }
    const d10 = numberOrNull(sp.get("d10"));
    if (d10 != null) setDrwp10Input(String(d10));
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  function changeProvince(code: ProvinceCode) {
    setProvince(code);
    setCity(DEFAULT_CITY[code]);
  }

  function toggleOverride(on: boolean) {
    setOverride(on);
    if (on && table) {
      setQ50Input(String(table.q50));
      setDrwpInput(String(table.drwp5));
    }
  }

  const q50 = override ? numberOrNull(q50Input) : table?.q50 ?? null;
  const drwp5 = override ? numberOrNull(drwpInput) : table?.drwp5 ?? null;
  const drwp10 = buildingType === "other" ? numberOrNull(drwp10Input) : null;
  const heightOk = Number.isFinite(height) && height >= 1 && height <= 200;
  const climateOk = q50 != null && q50 > 0 && q50 <= 2 && drwp5 != null && drwp5 >= 0 && drwp5 <= 1500 && (drwp10 == null || (drwp10 >= 0 && drwp10 <= 1500));

  const run = (values: { q50: number; drwp5: number }) =>
    nafsRequirements({ q50: values.q50, drwp5: values.drwp5, drwp10, heightM: height, terrain, buildingType, performanceClass: cls });
  const result = heightOk && climateOk ? run({ q50: q50 as number, drwp5: drwp5 as number }) : null;

  // The same project under the other NBC edition, for the table values only.
  const otherEdition: ClimateEdition = edition === "nbc2020" ? "nbc2025" : "nbc2020";
  const otherValues = location && !override ? climateValues(location, otherEdition) : null;
  const otherResult = heightOk && otherValues ? run(otherValues) : null;

  const zone = table ? nbcClimateZone(table.hdd) : null;
  const provinceName = PROVINCES.find((p) => p.code === province)?.name ?? province;
  const editionLabel = CLIMATE_EDITIONS.find((e) => e.id === edition)?.label ?? edition;
  const placeLabel = override ? `${location?.name ?? "site"}, ${province} (site-specific climatic values)` : `${location?.name}, ${provinceName}`;
  const fixedAirNote = buildingType === "other" ? "Where the NECB applies (NECB 2020 3.2.4.3): operable ≤ 0.5 L/(s·m²) and fixed ≤ 0.2 L/(s·m²) at 75 Pa, i.e. A3 and Fixed." : "Fixed windows usually rate at the Fixed level (0.2 L/(s·m²)).";

  const summary = result
    ? [
        `NAFS minimum requirements for ${placeLabel}; climatic data ${override ? "entered by the user" : `${editionLabel} Table C-2`} (q1/50 ${q50} kPa, DRWP1/5 ${drwp5} Pa${drwp10 != null ? `, DRWP1/10 ${drwp10} Pa` : ""})`,
        `Building: ${buildingType === "part9" ? "Part 9 (houses and small buildings)" : "outside Part 9"}, top of product ${height} m above grade, ${terrain} terrain, class ${cls}`,
        result.step
          ? `Minimum performance grade: ${designation(cls, result)}; design pressure +${result.step.designPressure} / −${result.step.designPressure} Pa (${psf(result.step.designPressure)} psf)`
          : `Design pressure ${Math.round(result.designPressureRequired)} Pa exceeds PG100: project-specific design required`,
        result.waterPressure != null
          ? `Minimum water penetration resistance test pressure: ${result.waterPressure} Pa (${psf(result.waterPressure)} psf), governed by ${result.waterGovernedBy}`
          : `Water penetration test pressure above the 720 Pa NAFS table: project-specific`,
        `Canadian air infiltration/exfiltration level: A2 minimum. ${fixedAirNote}`,
        `Screening per the CSA A440S1-19 method (referenced by NBC 2020 and NBC 2025); confirm with the authority having jurisdiction.`,
      ].join("\n")
    : "";

  const context = result
    ? {
        tool: "nafs-pg-canada",
        location: placeLabel,
        climateData: override ? "user" : editionLabel,
        q50_kPa: q50,
        drwp5_Pa: drwp5,
        drwp10_Pa: drwp10,
        buildingType,
        height_m: height,
        terrain,
        performanceClass: cls,
        designPressure_Pa: result.step?.designPressure ?? null,
        performanceGrade: result.step?.pg ?? null,
        waterTestPressure_Pa: result.waterPressure,
        air: "A2",
      }
    : {};

  function copyLink() {
    const state: Record<string, string | number> = { ed: edition, prov: province, city: location?.name ?? city, bt: buildingType, h: height, terrain, class: cls };
    if (override && q50 != null && drwp5 != null) { state.q = q50; state.dr = drwp5; }
    if (drwp10 != null) state.d10 = drwp10;
    const url = `${window.location.origin}${buildToolStateHref(PATH, state)}`;
    navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }, () => {});
    track("nafs_share", { province });
  }

  return (
    <div className="grid items-start gap-[20px] lg:grid-cols-[1fr_380px]">
      <div className="space-y-[20px] rounded-card border border-border-default bg-bg2 p-[20px]">
        <div>
          <span className={labelClass}>Climatic data</span>
          <div className="grid grid-cols-2 gap-[8px]" role="radiogroup" aria-label="Climatic data edition">
            {CLIMATE_EDITIONS.map((e) => (
              <button key={e.id} type="button" role="radio" aria-checked={edition === e.id} onClick={() => { setEdition(e.id); track("nafs_edition", { edition: e.id }); }}
                className={`rounded-control border bg-white px-[12px] py-[8px] text-left ${edition === e.id ? "border-teal" : "border-border-default"}`}>
                <span className="block text-f14 font-semibold text-t1">{e.label} Table C-2</span>
                <span className="block text-f12 text-t3">{e.note}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-[16px] sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="nafs-province">Province or territory</label>
            <select id="nafs-province" value={province} onChange={(e) => changeProvince(e.target.value as ProvinceCode)} className={inputClass}>
              {PROVINCES.map((p) => <option key={p.code} value={p.code}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="nafs-city">Location</label>
            <select id="nafs-city" value={location?.name ?? ""} onChange={(e) => setCity(e.target.value)} className={inputClass}>
              {cities.map((l) => <option key={l.name} value={l.name}>{l.name}</option>)}
            </select>
            {table && (
              <span className={hintClass}>
                q<sub>1/50</sub> {table.q50.toFixed(2)} kPa · DRWP<sub>1/5</sub> {table.drwp5} Pa · {table.hdd.toLocaleString("en-US")} degree-days (zone {zone})
              </span>
            )}
          </div>
        </div>

        <div>
          <label className="flex items-center gap-[8px] text-f14 text-t2">
            <input type="checkbox" checked={override} onChange={(e) => toggleOverride(e.target.checked)} />
            Enter site-specific climatic values (from Environment and Climate Change Canada or the code in force)
          </label>
          {override && (
            <div className="mt-[8px] grid grid-cols-2 gap-[8px]">
              <label className="text-f12 text-t3">
                q<sub>1/50</sub> hourly wind pressure (kPa)
                <input type="number" min={0.1} max={2} step={0.01} value={q50Input} onChange={(e) => setQ50Input(e.target.value)} className={`${inputClass} mt-[2px]`} />
              </label>
              <label className="text-f12 text-t3">
                DRWP<sub>1/5</sub> driving rain wind pressure (Pa)
                <input type="number" min={0} max={1500} step={10} value={drwpInput} onChange={(e) => setDrwpInput(e.target.value)} className={`${inputClass} mt-[2px]`} />
              </label>
            </div>
          )}
        </div>

        <fieldset>
          <legend className={labelClass}>Building</legend>
          <div className="grid gap-[8px] sm:grid-cols-2">
            {([
              ["part9", "Part 9: houses and small buildings", "Up to 3 storeys and 600 m² building area"],
              ["other", "Other buildings (Part 3 and Part 4)", "Taller or larger buildings"],
            ] as const).map(([id, title, hint]) => (
              <label key={id} className={`flex cursor-pointer gap-[8px] rounded-control border bg-white px-[12px] py-[10px] text-f14 ${buildingType === id ? "border-teal" : "border-border-default"}`}>
                <input type="radio" name="nafs-building" value={id} checked={buildingType === id} onChange={() => setBuildingType(id)} className="mt-[3px]" />
                <span><span className="block font-semibold text-t1">{title}</span><span className="block text-f12 text-t3">{hint}</span></span>
              </label>
            ))}
          </div>
          {buildingType === "other" && (
            <label className="mt-[8px] block text-f12 text-t3">
              DRWP<sub>1/10</sub> from CSA A440S1 Table A.1 (Pa), if you have it
              <input type="number" min={0} max={1500} step={10} value={drwp10Input} placeholder="Not entered" onChange={(e) => setDrwp10Input(e.target.value)} className={`${inputClass} mt-[2px]`} />
            </label>
          )}
        </fieldset>

        <div className="grid gap-[16px] sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="nafs-height">Height to top of product (m)</label>
            <input id="nafs-height" type="number" min={1} max={200} step={0.5} value={height} onChange={(e) => setHeight(Number(e.target.value))} className={inputClass} />
            <span className={hintClass}>Above grade, at the highest window or door of this type</span>
          </div>
          <fieldset>
            <legend className={labelClass}>Terrain upwind</legend>
            <div className="grid grid-cols-2 gap-[8px]">
              {(["open", "rough"] as const).map((t) => (
                <label key={t} className={`flex cursor-pointer items-center gap-[8px] rounded-control border bg-white px-[12px] py-[8px] text-f14 capitalize ${terrain === t ? "border-teal" : "border-border-default"}`}>
                  <input type="radio" name="nafs-terrain" value={t} checked={terrain === t} onChange={() => setTerrain(t)} />
                  {t}
                </label>
              ))}
            </div>
            <span className={hintClass}>{terrain === "open" ? "Level ground with scattered obstructions, open water or shoreline" : "Suburban, urban or wooded for at least 1 km or 20 × the building height upwind"}</span>
          </fieldset>
        </div>

        <div>
          <label className={labelClass} htmlFor="nafs-class">NAFS performance class</label>
          <select id="nafs-class" value={cls} onChange={(e) => setCls(e.target.value as PerformanceClass)} className={inputClass}>
            {CLASSES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
          <span className={hintClass}>R gives the minimum the climate requires; a higher class returns its gateway value where that is greater.</span>
        </div>

        {result && q50 != null && (
          <div className="rounded-control bg-white px-[12px] py-[10px] font-mono text-f12 leading-relaxed text-t2">
            <p className="text-t3">Design pressure</p>
            <p>
              DP = {SLS_FACTOR} × q<sub>1/50</sub> × C<sub>e</sub> × {DESIGN_FACTOR[buildingType]} = {SLS_FACTOR} × {q50.toFixed(2)} kPa × {result.exposure.toFixed(3)} × {DESIGN_FACTOR[buildingType]} = <strong className="text-t1">{Math.round(result.designPressureRequired)} Pa</strong>
              {CLASS_GATEWAY[cls].designPressure > result.designPressureRequired && <> → class {cls} gateway {CLASS_GATEWAY[cls].designPressure} Pa</>}
            </p>
            <p className="mt-[6px] text-t3">Water penetration</p>
            <p>
              P<sub>w</sub> = DRWP<sub>{result.drwpBasis === "1-in-10" ? "1/10" : "1/5"}</sub> × max(1, (h/10)<sup>0.28</sup>) = {result.drwpUsed} Pa × {result.heightFactor.toFixed(3)} = <strong className="text-t1">{Math.round(result.waterRequired ?? 0)} Pa</strong>, then the next NAFS step
            </p>
            {result.drwpBasis === "1-in-5 (1-in-10 not available)" && (
              <p className="mt-[6px] text-warn">
                Outside Part 9 the Supplement uses the 1-in-10-year driving rain wind pressure, which NBC Table C-2 does not list. This result uses the 1-in-5 value and can be low: enter the Table A.1 value above or confirm with the building envelope consultant.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="space-y-[12px]">
        {result ? (
          <>
            <div className="rounded-card border border-teal-border bg-teal-bg p-[28px] text-center">
              <span className="block font-mono text-f12 uppercase tracking-[0.06em] text-t3">Minimum performance grade</span>
              <span className="mt-[8px] block text-f56 font-extrabold leading-none tracking-[-0.02em] text-t1">{designation(cls, result)}</span>
              <span className="mt-[8px] block text-f14 text-t2">{placeLabel}</span>
              {otherResult && (
                <span className="mt-[6px] block text-f12 text-t3">
                  With {CLIMATE_EDITIONS.find((e) => e.id === otherEdition)?.label} data: {designation(cls, otherResult)}, water {otherResult.waterPressure ?? "> 720"} Pa
                </span>
              )}
            </div>
            <dl className="space-y-[8px] rounded-card border border-border-default bg-bg2 p-[20px] text-f14">
              <div className="flex justify-between gap-[8px]">
                <dt className="text-t3">Design pressure (±)</dt>
                <dd className="text-right font-medium text-t1">{result.step ? <>{result.step.designPressure} Pa<span className="block text-f12 text-t3">{psf(result.step.designPressure)} psf</span></> : "Project-specific"}</dd>
              </div>
              <div className="flex justify-between gap-[8px]">
                <dt className="text-t3">Water penetration test pressure</dt>
                <dd className="text-right font-medium text-t1">{result.waterPressure != null ? <>{result.waterPressure} Pa<span className="block text-f12 text-t3">{psf(result.waterPressure)} psf · {result.waterGovernedBy}</span></> : "> 720 Pa, project-specific"}</dd>
              </div>
              <div className="flex justify-between gap-[8px]">
                <dt className="text-t3">Air infiltration / exfiltration</dt>
                <dd className="text-right font-medium text-t1">A2 minimum<span className="block text-f12 text-t3">A3 and Fixed are tighter</span></dd>
              </div>
              <div className="flex justify-between gap-[8px] border-t border-border-default pt-[8px]">
                <dt className="text-t3">Exposure factor C<sub>e</sub></dt>
                <dd className="font-medium text-t1">{result.exposure.toFixed(3)}</dd>
              </div>
              {zone && (
                <div className="flex justify-between gap-[8px]">
                  <dt className="text-t3">NBC energy climate zone</dt>
                  <dd className="font-medium text-t1">Zone {zone}</dd>
                </div>
              )}
            </dl>
            <ul className="space-y-[6px] text-f12 leading-relaxed text-t3">
              <li>{fixedAirNote}</li>
              {province === "BC" && buildingType === "part9" && (
                <li>British Columbia: BCBC 2024 9.7.4.3 lets Part 9 windows up to 10 m use the grade tables in its Appendix C; where you calculate instead, BC takes the driving rain pressure from CSA A440S1 Table A.1.</li>
              )}
            </ul>
            <Link
              href={`/technology/frp-u-value-calculator#m=na&cc=CA&prov=${encodeURIComponent(province)}&city=${encodeURIComponent(location?.name ?? "")}`}
              onClick={() => track("nafs_to_uvalue", { province })}
              className="block rounded-card border border-teal-border bg-white p-[16px] text-f14 text-t2 transition-colors hover:border-teal"
            >
              <span className="block font-mono text-f12 uppercase tracking-[0.06em] text-t3">Next: energy performance</span>
              Check the U-factor and Energy Rating for zone {zone} in the window U-value calculator <span aria-hidden>→</span>
            </Link>
            <a
              href={buildRfqHref({ source: "nafs-calculator", product: "FRP windows and doors for Canada", productPath: "/products/frp-window-frames", context, message: `${summary}\n\nWindow types, sizes and quantities (please add): ____` })}
              onClick={() => track("nafs_quote_click", { province, pg: result.step?.pg ?? 0 })}
              className="block rounded-control bg-teal-text px-[16px] py-[12px] text-center text-f14 font-bold text-white transition-colors hover:bg-teal"
            >
              Request FRP windows to this grade
            </a>
            <ResultLeadCapture source="nafs-calculator" inquiryType="Tool result review" summary={summary} context={context} />
            <button type="button" onClick={copyLink} className="w-full rounded-control border border-border-default bg-white px-[16px] py-[10px] text-center text-f14 font-medium text-t2 transition-colors hover:border-teal hover:text-teal-text">
              {copied ? "Link copied" : "Copy a link to this result"}
            </button>
          </>
        ) : (
          <div className="rounded-card border border-fail-border bg-fail-bg p-[20px] text-f14 text-fail">
            {heightOk ? "Enter a wind pressure above 0 and up to 2 kPa, and driving rain pressures from 0 to 1,500 Pa." : "Enter a product height between 1 and 200 m."}
          </div>
        )}
      </div>
    </div>
  );
}
