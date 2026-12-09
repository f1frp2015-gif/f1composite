"use client";

import { useState } from "react";
import { FIBERS, FIBER_PERCENTS, RESINS, presetDensity, type FiberId, type ResinId } from "@/lib/frpFormulation";

/**
 * Quick formulation: pick fiber type, fiber weight content and resin. In formulation mode it fills
 * the recipe rows; in weight mode it fills the density. Every value stays editable afterwards.
 */
export default function FormulationPreset({
  target,
  onApply,
}: {
  target: "recipe" | "weight";
  onApply: (fiber: FiberId, weightPercent: number, resin: ResinId) => void;
}) {
  const [fiber, setFiber] = useState<FiberId>("e-glass");
  const [percent, setPercent] = useState<number>(70);
  const [resin, setResin] = useState<ResinId>("polyester");
  const density = presetDensity(fiber, percent, resin);
  const control = "mt-[4px] w-full rounded-control border border-border-default bg-white px-[8px] py-[6px] text-f14 text-t1 outline-none focus:border-teal";
  const labelText = "block font-mono text-f12 uppercase tracking-[0.06em] text-t3";
  return (
    <fieldset className="mt-[20px] rounded-control border border-border-default bg-white p-[12px]">
      <legend className="px-[4px] text-f14 font-bold text-t1">Quick formulation</legend>
      <div className="grid gap-[12px] sm:grid-cols-3">
        <label className="block">
          <span className={labelText}>Fiber</span>
          <select value={fiber} onChange={(e) => setFiber(e.target.value as FiberId)} className={control}>
            {FIBERS.map((f) => <option key={f.id} value={f.id}>{f.label} ({f.density} g/cm³)</option>)}
          </select>
        </label>
        <label className="block">
          <span className={labelText}>Fiber content (wt%)</span>
          <select value={percent} onChange={(e) => setPercent(Number(e.target.value))} className={control}>
            {FIBER_PERCENTS.map((p) => <option key={p} value={p}>{p}%</option>)}
          </select>
        </label>
        <label className="block">
          <span className={labelText}>Resin</span>
          <select value={resin} onChange={(e) => setResin(e.target.value as ResinId)} className={control}>
            {RESINS.map((r) => <option key={r.id} value={r.id}>{r.label} ({r.density} g/cm³)</option>)}
          </select>
        </label>
      </div>
      <div className="mt-[12px] flex flex-wrap items-center justify-between gap-[8px]">
        <p className="text-f14 text-t2">Void-free density: <strong className="text-t1">{density.toFixed(3)} g/cm³</strong></p>
        <button
          type="button"
          onClick={() => onApply(fiber, percent, resin)}
          className="rounded-control border border-teal-border bg-teal-bg px-[14px] py-[8px] text-f14 font-bold text-teal-text hover:bg-white"
        >
          {target === "recipe" ? "Use this formulation" : "Use this density"}
        </button>
      </div>
      <p className="mt-[8px] text-f12 leading-relaxed text-t3">
        Weight-fraction rule of mixtures with the constituent densities shown; all editable. Fillers, binders and voids move the real value, so check the laminate datasheet.
      </p>
    </fieldset>
  );
}
