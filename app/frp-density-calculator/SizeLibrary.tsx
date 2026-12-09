"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { buildRfqHref } from "@/lib/rfq";
import { CATEGORIES, areaMm2, sizeOf, sizesFor, type CategoryId, type SizeRecord, type UnitSystem } from "@/lib/sizeLibrary";

const MAX_QUOTE = 12;
const LB_PER_FT_PER_KG_PER_M = 0.3048 / 0.45359237;

const fmt = (n: number, d = 2) => n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });

/**
 * Standard-size library: filter by unit system, category, weight and size at the density the
 * calculator is using, put a size into the calculator, or tick sizes and send one RFQ.
 * Sizes carry no supplier information; the quotation names the producing party.
 */
export default function SizeLibrary({
  densityKg,
  densityBasis,
  length,
  quantity,
  onUse,
}: {
  densityKg: number;
  densityBasis: string;
  length: string;
  quantity: string;
  onUse: (record: SizeRecord) => void;
}) {
  const [system, setSystem] = useState<UnitSystem>("metric");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [wMin, setWMin] = useState("");
  const [wMax, setWMax] = useState("");
  const [sMin, setSMin] = useState("");
  const [sMax, setSMax] = useState("");
  const [picked, setPicked] = useState<string[]>([]);

  const metric = system === "metric";
  const wUnit = metric ? "kg/m" : "lb/ft";
  const sUnit = metric ? "mm" : "in";
  const pool = useMemo(() => sizesFor(system), [system]);
  const counts = useMemo(() => {
    const m = new Map<CategoryId, number>();
    for (const r of pool) m.set(r.category, (m.get(r.category) ?? 0) + 1);
    return m;
  }, [pool]);
  const val = (v: string) => {
    const n = Number.parseFloat(v);
    return Number.isFinite(n) && n >= 0 ? n : null;
  };
  const [lo, hi, sLo, sHi] = [val(wMin), val(wMax), val(sMin), val(sMax)];

  const rows = useMemo(
    () =>
      pool
        .filter((r) => category === "all" || r.category === category)
        .map((r) => {
          const kgPerM = (areaMm2(r) * densityKg) / 1e6;
          return { r, kgPerM, w: metric ? kgPerM : kgPerM * LB_PER_FT_PER_KG_PER_M, size: sizeOf(r) };
        })
        .filter((x) => (lo === null || x.w >= lo) && (hi === null || x.w <= hi) && (sLo === null || x.size >= sLo) && (sHi === null || x.size <= sHi))
        .sort((a, b) => a.w - b.w),
    [pool, category, densityKg, metric, lo, hi, sLo, sHi],
  );

  const chosen = picked.map((k) => pool.find((r) => r.key === k)).filter((r): r is SizeRecord => Boolean(r));
  const toggle = (key: string) =>
    setPicked((cur) => (cur.includes(key) ? cur.filter((k) => k !== key) : cur.length >= MAX_QUOTE ? cur : [...cur, key]));
  const categoryLabel = (id: CategoryId) => CATEGORIES.find((c) => c.id === id)!.label;

  const quoteHref = chosen.length
    ? buildRfqHref({
        source: "frp-density-calculator",
        product: `${chosen.length} standard FRP ${chosen.length === 1 ? "size" : "sizes"} (${metric ? "metric" : "inch"})`,
        specification: chosen.map((r) => `${categoryLabel(r.category)} ${r.label}`).join("; ").slice(0, 400),
        message: `Please quote these standard ${metric ? "metric" : "inch"} FRP sizes: ${chosen.map((r) => `${categoryLabel(r.category)} ${r.label}`).join("; ")}. Material: ${densityBasis}, ${fmt(densityKg / 1000)} g/cm³. Length per piece: ${length} m; pieces per size: ${quantity}. Please confirm lengths, quantities, resin system and delivery.`,
      })
    : "";

  const control = "mt-[4px] w-full rounded-control border border-border-default bg-white px-[10px] py-[6px] text-f14 text-t1 outline-none focus:border-teal";
  const labelText = "block font-mono text-f12 uppercase tracking-[0.06em] text-t3";

  return (
    <section id="size-library" aria-labelledby="size-library-title" className="mt-[32px] rounded-card border border-border-default bg-bg2 p-[20px]">
      <div className="flex flex-wrap items-end justify-between gap-[12px]">
        <div>
          <p className={labelText}>Standard size library</p>
          <h2 id="size-library-title" className="mt-[4px] text-f20 font-bold text-t1">Pick a standard size, then send it for a quote</h2>
          <p className="mt-[4px] max-w-[720px] text-f14 text-t2">
            {pool.length} {metric ? "metric" : "inch"} sizes, grouped by category. Weights use the density set above ({fmt(densityKg / 1000)} g/cm³).
            Put one size into the calculator, or tick up to {MAX_QUOTE} and send them as one request.
          </p>
        </div>
        <div role="group" aria-label="Unit system" className="flex overflow-hidden rounded-control border border-border-default text-f14 font-semibold">
          {(["metric", "inch"] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={system === s}
              onClick={() => { setSystem(s); setCategory("all"); setPicked([]); setWMin(""); setWMax(""); setSMin(""); setSMax(""); }}
              className={`px-[14px] py-[8px] ${system === s ? "bg-teal-text text-white" : "bg-white text-t2 hover:text-teal-text"}`}
            >
              {s === "metric" ? "Metric (mm, kg)" : "Inch (in, lb)"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-[16px] flex flex-wrap gap-[8px]" role="group" aria-label="Category">
        <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={`rounded-control border px-[12px] py-[6px] text-f14 font-semibold ${category === "all" ? "border-teal bg-teal-bg text-teal-text" : "border-border-default bg-white text-t2"}`}>
          All ({pool.length})
        </button>
        {CATEGORIES.filter((c) => counts.has(c.id)).map((c) => (
          <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)} className={`rounded-control border px-[12px] py-[6px] text-f14 font-semibold ${category === c.id ? "border-teal bg-teal-bg text-teal-text" : "border-border-default bg-white text-t2"}`}>
            {c.label} ({counts.get(c.id)})
          </button>
        ))}
      </div>

      <div className="mt-[16px] grid grid-cols-2 gap-[12px] sm:grid-cols-4">
        {([["Min weight", wUnit, wMin, setWMin], ["Max weight", wUnit, wMax, setWMax], ["Min size", sUnit, sMin, setSMin], ["Max size", sUnit, sMax, setSMax]] as const).map(([label, unit, value, set]) => (
          <label key={label} className="block">
            <span className={labelText}>{label} ({unit})</span>
            <input type="number" inputMode="decimal" min="0" step="any" value={value} onChange={(e) => set(e.target.value)} className={control} />
          </label>
        ))}
      </div>
      <p className="mt-[12px] text-f12 text-t3" aria-live="polite">
        {rows.length} {rows.length === 1 ? "size matches" : "sizes match"}. Size is the largest outside dimension.
        {(wMin || wMax || sMin || sMax) && (
          <button type="button" className="ml-[12px] font-semibold text-teal-text underline" onClick={() => { setWMin(""); setWMax(""); setSMin(""); setSMax(""); }}>
            Clear filters
          </button>
        )}
      </p>

      <div className="mt-[8px] max-h-[420px] overflow-auto rounded-control border border-border-default bg-white">
        <table className="w-full border-collapse text-left text-f14">
          <caption className="sr-only">Standard FRP sizes</caption>
          <thead className="sticky top-0 bg-bg2 font-mono text-f12 uppercase tracking-[0.06em] text-t3">
            <tr>
              <th scope="col" className="px-[12px] py-[8px]">Quote</th>
              <th scope="col" className="px-[12px] py-[8px]">Category</th>
              <th scope="col" className="px-[12px] py-[8px]">Size</th>
              <th scope="col" className="px-[12px] py-[8px] text-right">{wUnit}</th>
              <th scope="col" className="px-[12px] py-[8px]"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ r, w }) => (
              <tr key={r.key} className="border-t border-border-default">
                <td className="px-[12px] py-[6px]">
                  <input type="checkbox" aria-label={`Add ${categoryLabel(r.category)} ${r.label} to quote`} checked={picked.includes(r.key)} disabled={!picked.includes(r.key) && picked.length >= MAX_QUOTE} onChange={() => toggle(r.key)} />
                </td>
                <td className="px-[12px] py-[6px] text-t2">{categoryLabel(r.category)}</td>
                <td className="px-[12px] py-[6px] font-semibold text-t1">{r.label}</td>
                <td className="px-[12px] py-[6px] text-right font-mono tabular-nums">{fmt(w, w < 0.1 ? 3 : 2)}</td>
                <td className="px-[12px] py-[6px] text-right text-f12">
                  <button type="button" className="font-semibold text-teal-text underline" onClick={() => onUse(r)}>Use in calculator</button>
                  {r.datasheet && (
                    <>
                      {" · "}
                      <Link href={`/datasheets/${r.datasheet}`} prefetch={false} className="font-semibold text-teal-text underline">Datasheet</Link>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-[12px] py-[16px] text-t3">
                  No standard size fits these limits. Widen the range, or enter your own section above and request a custom profile.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-[16px] flex flex-wrap items-center gap-[12px]">
        {chosen.length > 0 ? (
          <>
            <Link href={quoteHref} className="inline-flex min-h-[44px] items-center justify-center rounded-control bg-teal-text px-[20px] py-[10px] text-f14 font-bold text-white transition-colors hover:bg-teal">
              Request a quote for {chosen.length} selected {chosen.length === 1 ? "size" : "sizes"}
            </Link>
            <button type="button" className="text-f14 font-semibold text-teal-text underline" onClick={() => setPicked([])}>Clear selection</button>
          </>
        ) : (
          <span className="text-f14 text-t3">Tick up to {MAX_QUOTE} sizes to build one quote request.</span>
        )}
      </div>
    </section>
  );
}
