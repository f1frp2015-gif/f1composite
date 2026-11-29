"use client";

import { useState } from "react";
import Link from "next/link";
import { track, ResultLeadCapture } from "@/components/calculators/leadCapture";
import {
  LADDER_CODES,
  STAIR_CODES,
  WALKWAY_LOADS,
  checkLadder,
  checkStair,
  checkWalkway,
  ladderInputError,
  moldedGratingClearOpening,
  stairAngle,
  stairInputError,
  type FallProtection,
  type GeometryCheck,
  type LadderCode,
  type StairCode,
} from "@/lib/accessGeometry";
import { buildRfqHref } from "@/lib/rfq";

type Tab = "ladder" | "stair" | "walkway";

const inputClass = "w-full rounded-control border border-border-default bg-white px-[12px] py-[8px] text-f14 text-t1 outline-none focus:border-teal";
const labelClass = "mb-[4px] block font-mono text-f12 uppercase tracking-[0.06em] text-t3";

// Square-mesh molded grating from the F1 catalog: pitch and top bar width, mm.
const GRATING_MESHES = [
  { id: "38", label: "Molded 38.1 × 38.1 mesh (6.0 mm top bar)", pitch: 38.1, topBar: 6.0 },
  { id: "40", label: "Molded 40 × 40 mesh (7.0 mm top bar)", pitch: 40, topBar: 7.0 },
  { id: "50", label: "Molded 50.8 × 50.8 mesh (6.0 mm top bar)", pitch: 50.8, topBar: 6.0 },
];

// Always-rendered summary of the key limits encoded in lib/accessGeometry.ts so
// ladder, stair and walkway rules are present in initial HTML without tab clicks.
const ACCESS_STANDARD_SUMMARY = [
  {
    system: "Fixed ladder",
    standard: "OSHA 29 CFR 1910.23 & 1910.28(b)(9) (US)",
    limits: "Rung spacing 10–14 in (254–356 mm); clear width ≥ 16 in (406 mm); clearance behind rungs ≥ 7 in (178 mm); side-rail extension ≥ 42 in (1,067 mm); fall protection above 24 ft (7.3 m), ladder safety or personal fall arrest required on installations from 19 Nov 2018.",
  },
  {
    system: "Fixed ladder",
    standard: "EN ISO 14122-4:2016 (EU/UK)",
    limits: "Rung pitch 225–300 mm; clear width between stiles 400–600 mm; safety cage or guided-type fall arrester required above 3 m fall height (cage hoops typically 2.2–3 m above base, ≤ 1.5 m spacing).",
  },
  {
    system: "Fixed ladder",
    standard: "AS 1657:2018 (AU/NZ)",
    limits: "Rung spacing 250–300 mm; clear width between stiles 375–525 mm; clearance behind rungs ≥ 200 mm; confirm cage height and maximum 6 m flight between landings in the standard.",
  },
  {
    system: "Stair",
    standard: "OSHA 29 CFR 1910.25(c) & (e) (US)",
    limits: "Standard stairs: 30°–50° angle, riser ≤ 9.5 in (241 mm), tread depth ≥ 9.5 in (241 mm), width ≥ 22 in (559 mm), headroom ≥ 6 ft 8 in (2,032 mm). Ship stairs: 50°–70° angle, open risers 6.5–12 in (165–305 mm), tread depth ≥ 4 in (102 mm), width ≥ 18 in (457 mm).",
  },
  {
    system: "Stair",
    standard: "EN ISO 14122-3:2016 (EU/UK)",
    limits: "Angle 20°–45° (30°–38° preferred); step formula g + 2h = 600–660 mm; clear width ≥ 600 mm (800 mm recommended); headroom ≥ 2,300 mm; flight rise between landings ≤ 3,000 mm.",
  },
  {
    system: "Stair",
    standard: "AS 1657:2018 (AU/NZ) & IBC 2024 §1011 (US)",
    limits: "AS 1657: 20°–45°, riser 130–225 mm, going 215–355 mm, 2R + G = 540–700 mm, ≤ 18 risers per flight, headroom ≥ 2,000 mm. IBC §1011: riser 4–7 in (102–178 mm), tread ≥ 11 in (279 mm), width ≥ 44 in (36 in under 50 occupants), headroom ≥ 80 in (2,032 mm).",
  },
  {
    system: "Walkway & grating",
    standard: "EN ISO 14122-2:2016 (EU/UK)",
    limits: "Clear width ≥ 600 mm (800 mm recommended, 1,000 mm where people pass); headroom ≥ 2,100 mm; walking-surface opening blocks a 35 mm ball (20 mm ball where people or workstations are below); 2 kN/m² structure load, 1.5 kN on 200 × 200 mm, deflection ≤ span/200.",
  },
  {
    system: "Walkway & grating",
    standard: "ASCE 7-22 Table 4.3-1 & OSHA 1910.22(b) (US)",
    limits: "Catwalks for maintenance/service: 40 psf (1.92 kPa) and 300 lb (1.33 kN) concentrated; elevated walkways/platforms: 60 psf (2.87 kPa); OSHA 1910.22(b) requires supporting the maximum intended load.",
  },
] as const;

function NumberField({ id, label, value, onChange, step = "1" }: { id: string; label: string; value: number; onChange: (value: number) => void; step?: string }) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>{label}</label>
      <input id={id} type="number" min="0" step={step} value={value} onChange={(e) => onChange(+e.target.value)} className={inputClass} />
    </div>
  );
}

function Results({ checks, error }: { checks: GeometryCheck[]; error: string | null }) {
  if (error) {
    return <div className="rounded-control border border-fail-border bg-fail-bg p-[12px] text-f14 text-fail" role="alert">{error}</div>;
  }
  const failed = checks.filter((check) => check.status === "fail").length;
  return (
    <div className="space-y-[8px]">
      <div className={`rounded-control border p-[12px] text-f16 font-bold ${failed ? "border-fail-border bg-fail-bg text-fail" : "border-teal-border bg-teal-bg text-teal-text"}`}>
        {failed ? `${failed} requirement${failed > 1 ? "s" : ""} not met` : "All checked requirements met"}
      </div>
      <ul className="space-y-[8px]">
        {checks.map((check) => (
          <li key={check.label} className="rounded-control bg-white p-[12px] text-f14 text-t2">
            <div className="flex flex-wrap items-baseline justify-between gap-[8px]">
              <span className="font-bold text-t1">{check.label}</span>
              <span
                className={`rounded-tag px-[8px] py-[2px] font-mono text-f12 uppercase tracking-[0.06em] ${check.status === "pass" ? "bg-teal-bg text-teal-text" : check.status === "fail" ? "bg-fail-bg text-fail" : "bg-warn-bg text-warn"}`}
              >
                {check.status === "pass" ? "Meets" : check.status === "fail" ? "Does not meet" : "Check"}
              </span>
            </div>
            <div className="mt-[4px]">{check.value}</div>
            <div className="mt-[2px] text-f12 text-t3">{check.requirement} · {check.clause}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AccessGeometryChecker() {
  const [tab, setTab] = useState<Tab>("ladder");

  const [ladder, setLadder] = useState({
    code: "osha" as LadderCode,
    rungPitchMm: 300,
    clearWidthMm: 420,
    toeClearanceMm: 180,
    heightMm: 6000,
    railExtensionMm: 1070,
    fallProtection: "none" as FallProtection,
    newInstallation: true,
  });
  const [stair, setStair] = useState({ code: "osha-standard" as StairCode, riserMm: 200, goingMm: 250, widthMm: 800, headroomMm: 2300, flightRiseMm: 2800 });
  const [walkway, setWalkway] = useState({ widthMm: 800, headroomMm: 2200, clearOpeningMm: 32.1, peopleBelow: false });
  const [meshId, setMeshId] = useState("38");

  const ladderChecks = checkLadder(ladder);
  const stairChecks = checkStair(stair);
  const walkwayChecks = checkWalkway(walkway);

  function chooseMesh(id: string) {
    setMeshId(id);
    const mesh = GRATING_MESHES.find((item) => item.id === id);
    if (mesh) setWalkway((w) => ({ ...w, clearOpeningMm: Number(moldedGratingClearOpening(mesh.pitch, mesh.topBar).toFixed(1)) }));
  }

  const checks = tab === "ladder" ? ladderChecks : tab === "stair" ? stairChecks : walkwayChecks;
  const product = tab === "ladder"
    ? { name: "FRP fixed ladders", href: "/products/frp-ladders" }
    : tab === "stair"
      ? { name: "FRP stair treads", href: "/products/frp-stair-treads" }
      : { name: "FRP grating", href: "/products/grating" };
  const summary =
    `Access geometry check (F1 Composite tool): ${tab}\n` +
    checks.map((check) => `- ${check.label}: ${check.value} (${check.status === "pass" ? "meets" : check.status === "fail" ? "does not meet" : "check"}; ${check.requirement}, ${check.clause})`).join("\n");

  const tabs: { id: Tab; label: string }[] = [
    { id: "ladder", label: "Fixed ladder" },
    { id: "stair", label: "Stair" },
    { id: "walkway", label: "Walkway & grating" },
  ];

  return (
    <div>
      <div className="mb-[20px] flex flex-wrap gap-[8px]" role="tablist" aria-label="Access system">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => { setTab(item.id); track("access_tab", { tab: item.id }); }}
            className={`rounded-control px-[20px] py-[8px] text-f14 font-semibold transition-colors ${tab === item.id ? "bg-teal-text text-white" : "bg-bg2 text-t2 hover:bg-teal-bg"}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-[20px] lg:grid-cols-[1fr_1fr]">
        <div className="space-y-[12px] rounded-card border border-border-default bg-bg2 p-[20px]">
          {tab === "ladder" && (
            <>
              <div>
                <label className={labelClass} htmlFor="ag-ladder-code">Rule</label>
                <select id="ag-ladder-code" value={ladder.code} onChange={(e) => setLadder({ ...ladder, code: e.target.value as LadderCode })} className={inputClass}>
                  {Object.entries(LADDER_CODES).map(([id, label]) => (
                    <option key={id} value={id}>{label}</option>
                  ))}
                </select>
              </div>
              <div className="grid gap-[12px] sm:grid-cols-2">
                <NumberField id="ag-pitch" label="Rung spacing (mm)" value={ladder.rungPitchMm} onChange={(v) => setLadder({ ...ladder, rungPitchMm: v })} />
                <NumberField id="ag-width" label="Clear width between rails (mm)" value={ladder.clearWidthMm} onChange={(v) => setLadder({ ...ladder, clearWidthMm: v })} />
                <NumberField id="ag-toe" label="Clearance behind rungs (mm)" value={ladder.toeClearanceMm} onChange={(v) => setLadder({ ...ladder, toeClearanceMm: v })} />
                <NumberField id="ag-ext" label="Rail extension above landing (mm)" value={ladder.railExtensionMm} onChange={(v) => setLadder({ ...ladder, railExtensionMm: v })} />
                <NumberField id="ag-height" label={ladder.code === "osha" ? "Height above lower level (mm)" : "Fall height (mm)"} value={ladder.heightMm} onChange={(v) => setLadder({ ...ladder, heightMm: v })} />
                <div>
                  <label className={labelClass} htmlFor="ag-fall">Fall protection</label>
                  <select id="ag-fall" value={ladder.fallProtection} onChange={(e) => setLadder({ ...ladder, fallProtection: e.target.value as FallProtection })} className={inputClass}>
                    <option value="none">None</option>
                    <option value="cage">Cage</option>
                    <option value="ladder-safety-system">Ladder safety system / guided fall arrester</option>
                    <option value="personal-fall-arrest">Personal fall arrest system</option>
                  </select>
                </div>
              </div>
              {ladder.code === "osha" && (
                <label className="flex items-center gap-[8px] text-f14 text-t2">
                  <input type="checkbox" checked={ladder.newInstallation} onChange={(e) => setLadder({ ...ladder, newInstallation: e.target.checked })} />
                  Installed on or after 19 November 2018
                </label>
              )}
              <p className="text-f12 text-t3">
                Clear width is measured between the inside faces of the side rails, so it is the overall width minus both
                rails. AS 1657:2018 values are taken from state-regulator and designer summaries of the standard. Canadian
                provincial rules are not encoded; check their limits on the drawing.
              </p>
            </>
          )}

          {tab === "stair" && (
            <>
              <div>
                <label className={labelClass} htmlFor="ag-stair-code">Rule</label>
                <select id="ag-stair-code" value={stair.code} onChange={(e) => setStair({ ...stair, code: e.target.value as StairCode })} className={inputClass}>
                  {Object.entries(STAIR_CODES).map(([id, label]) => (
                    <option key={id} value={id}>{label}</option>
                  ))}
                </select>
              </div>
              <div className="grid gap-[12px] sm:grid-cols-2">
                <NumberField id="ag-riser" label="Riser height h (mm)" value={stair.riserMm} onChange={(v) => setStair({ ...stair, riserMm: v })} />
                <NumberField id="ag-going" label="Going / tread depth g (mm)" value={stair.goingMm} onChange={(v) => setStair({ ...stair, goingMm: v })} />
                <NumberField id="ag-swidth" label="Clear width (mm)" value={stair.widthMm} onChange={(v) => setStair({ ...stair, widthMm: v })} />
                <NumberField id="ag-head" label="Headroom (mm)" value={stair.headroomMm} onChange={(v) => setStair({ ...stair, headroomMm: v })} />
                <NumberField id="ag-flight" label="Rise of one flight (mm)" value={stair.flightRiseMm} onChange={(v) => setStair({ ...stair, flightRiseMm: v })} />
                <div className="rounded-control bg-white p-[10px] text-f14 text-t2">
                  <div className={labelClass}>Angle</div>
                  {stair.riserMm > 0 && stair.goingMm > 0 ? `${stairAngle(stair.riserMm, stair.goingMm).toFixed(1)}°` : "—"}
                </div>
              </div>
              <p className="text-f12 text-t3">
                The FRP stair tread depth is the going. AS 1657:2018 values are taken from state-regulator and designer
                summaries of the standard; confirm them in your copy.
              </p>
            </>
          )}

          {tab === "walkway" && (
            <>
              <div className="grid gap-[12px] sm:grid-cols-2">
                <NumberField id="ag-wwidth" label="Clear width (mm)" value={walkway.widthMm} onChange={(v) => setWalkway({ ...walkway, widthMm: v })} />
                <NumberField id="ag-whead" label="Headroom (mm)" value={walkway.headroomMm} onChange={(v) => setWalkway({ ...walkway, headroomMm: v })} />
                <div>
                  <label className={labelClass} htmlFor="ag-mesh">F1 grating mesh</label>
                  <select id="ag-mesh" value={meshId} onChange={(e) => chooseMesh(e.target.value)} className={inputClass}>
                    {GRATING_MESHES.map((mesh) => (
                      <option key={mesh.id} value={mesh.id}>{mesh.label}</option>
                    ))}
                    <option value="custom">Other opening</option>
                  </select>
                </div>
                <NumberField id="ag-open" label="Largest clear opening (mm)" step="0.1" value={walkway.clearOpeningMm} onChange={(v) => { setMeshId("custom"); setWalkway({ ...walkway, clearOpeningMm: v }); }} />
              </div>
              <label className="flex items-center gap-[8px] text-f14 text-t2">
                <input type="checkbox" checked={walkway.peopleBelow} onChange={(e) => setWalkway({ ...walkway, peopleBelow: e.target.checked })} />
                People or workstations below the walkway
              </label>
              <p className="text-f12 text-t3">
                Clear opening of a molded grating = mesh pitch minus the top bar width. Where the ball test fails, a solid
                top or a cover plate closes the openings. Geometry follows EN ISO 14122-2; the floor loads below are for the
                grating load table.
              </p>
              <div className="overflow-x-auto rounded-control bg-white">
                <table className="w-full min-w-[520px] text-f12">
                  <thead className="text-left text-t1">
                    <tr><th className="p-[8px]">Rule</th><th className="p-[8px]">Use</th><th className="p-[8px]">Design load</th></tr>
                  </thead>
                  <tbody>
                    {WALKWAY_LOADS.map((row) => (
                      <tr key={`${row.rule}-${row.use}`} className="border-t border-border-default align-top text-t2">
                        <td className="p-[8px]">{row.rule}</td><td className="p-[8px]">{row.use}</td><td className="p-[8px]">{row.load}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        <div className="space-y-[12px] rounded-card border border-border-default bg-bg2 p-[20px]">
          <Results
            checks={checks}
            error={tab === "ladder" ? ladderInputError(ladder) : tab === "stair" ? stairInputError(stair) : checks.length ? null : "Enter positive dimensions in millimetres."}
          />
          <Link href={product.href} className="block rounded-control border border-teal/30 bg-white p-[12px] text-f14 text-t2 transition-colors hover:border-teal">
            <span className="font-mono text-f12 uppercase tracking-[0.06em] text-t3 block">Related product</span>
            {product.name} <span aria-hidden>→</span>
          </Link>
          <a
            href={buildRfqHref({ source: "access-geometry-checker", product: product.name, productPath: product.href, message: `${summary}\nDrawing, jurisdiction and quantities (please add): ____` })}
            onClick={() => track("access_quote_click", { tab })}
            className="block rounded-control bg-teal-text px-[16px] py-[10px] text-center text-f14 font-bold text-white transition-colors hover:bg-teal"
          >
            Send to engineering
          </a>
          <ResultLeadCapture source="access-geometry-checker" inquiryType="Tool result review" summary={summary} context={{ product: product.name, productPath: product.href, check: tab }} />
          <p className="text-f12 text-t3">
            A geometry check against the listed clauses only. Loads, fixings, the fall protection system and the complete
            drawing are reviewed for the rule adopted on the site.
          </p>
        </div>
      </div>

      <section aria-labelledby="access-standards-summary-heading" className="mt-[28px] rounded-card border border-border-default bg-white p-[20px]">
        <h2 id="access-standards-summary-heading" className="text-f18 font-bold text-t1">
          Reference geometry limits: fixed ladders, stairs and walkways
        </h2>
        <p className="mt-[6px] text-f14 leading-golden text-t2">
          Key OSHA 1910, EN ISO 14122, AS 1657:2018 and IBC 2024 clauses evaluated across all three tabs of the checker above.
        </p>
        <div className="mt-[14px] overflow-x-auto rounded-control border border-border-default">
          <table className="w-full min-w-[680px] border-collapse text-left text-f14">
            <caption className="sr-only">Summary of fixed ladder, stair and walkway geometry limits across OSHA 1910 and EN ISO 14122</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className="px-[12px] py-[8px] font-semibold text-t1">Access system</th>
                <th scope="col" className="px-[12px] py-[8px] font-semibold text-t1">Standard</th>
                <th scope="col" className="px-[12px] py-[8px] font-semibold text-t1">Key geometry &amp; load limits</th>
              </tr>
            </thead>
            <tbody>
              {ACCESS_STANDARD_SUMMARY.map((row) => (
                <tr key={`${row.system}-${row.standard}`} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className="whitespace-nowrap px-[12px] py-[10px] font-semibold text-t1">{row.system}</th>
                  <td className="px-[12px] py-[10px] font-medium text-t1">{row.standard}</td>
                  <td className="px-[12px] py-[10px] leading-golden text-t2">{row.limits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
