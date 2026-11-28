"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { ResultLeadCapture } from "@/components/calculators/leadCapture";
import type { SourcingObject, SourcingRuntimeState } from "./SourcingWizardRuntime";

// Lazy-load the @ai-sdk/react + zod runtime only after user interaction
// (focus, click, or submit) so initial /ai/sourcing loads stay lightweight.
const SourcingWizardRuntime = dynamic(() => import("./SourcingWizardRuntime"), { ssr: false });

interface Example {
  label: string;
  prompt: string;
}

interface SourcingWizardProps {
  examples: Example[];
}

function buildSourcingMessage(userPrompt: string, object: SourcingObject | undefined) {
  const lines: string[] = [];
  lines.push("=== From AI Sourcing Assistant ===");
  lines.push("");
  lines.push("Project description:");
  lines.push(userPrompt.trim());
  if (object?.summary) {
    lines.push("");
    lines.push("AI recommendation summary:");
    lines.push(object.summary);
  }
  if (object?.profileFamily?.name) {
    lines.push("");
    lines.push(`Recommended profile family: ${object.profileFamily.name}`);
  }
  if (object?.resinSystem?.recommended) {
    lines.push(`Recommended resin: ${object.resinSystem.recommended}`);
  }
  if (object?.standards && object.standards.length > 0) {
    const cleaned = object.standards.filter((s): s is string => typeof s === "string");
    if (cleaned.length > 0) {
      lines.push(`Applicable standards: ${cleaned.join(", ")}`);
    }
  }
  lines.push("");
  lines.push("Please send a formal DDP USA quote with Section 301 pre-quoted inline.");
  return lines.join("\n");
}

function buildContactPrefillHref(userPrompt: string, object: SourcingObject | undefined) {
  const message = buildSourcingMessage(userPrompt, object);
  const params = new URLSearchParams({
    ref: "ai-sourcing",
    source: "ai-sourcing",
    inquiry_type: "rfq",
    message,
  });
  return `/contact?${params.toString()}`;
}

const INITIAL_RUNTIME: SourcingRuntimeState = {
  object: undefined,
  isLoading: false,
  error: undefined,
  stop: () => {},
  ready: false,
};

export default function SourcingWizard({ examples }: SourcingWizardProps) {
  const [value, setValue] = useState("");
  const [runtimeActive, setRuntimeActive] = useState(false);
  const [request, setRequest] = useState<{ id: number; prompt: string } | null>(null);
  const [runtime, setRuntime] = useState<SourcingRuntimeState>(INITIAL_RUNTIME);
  const requestIdRef = useRef(0);

  const handleRuntimeState = useCallback((next: SourcingRuntimeState) => {
    setRuntime(next);
  }, []);

  const activateRuntime = () => {
    if (!runtimeActive) setRuntimeActive(true);
  };

  const handleSubmit = (prompt: string) => {
    const trimmed = prompt.trim();
    if (trimmed.length < 10) return;
    setRuntimeActive(true);
    requestIdRef.current += 1;
    setRequest({ id: requestIdRef.current, prompt: trimmed });
  };

  const handleStop = () => {
    if (runtime.ready) {
      runtime.stop();
    } else {
      setRequest(null);
    }
  };

  const { object, error } = runtime;
  const isWaitingForRuntime = request !== null && !runtime.ready;
  const isLoading = runtime.isLoading || isWaitingForRuntime;
  const hasResult = !!object && Object.keys(object).length > 0;

  return (
    <div className="rounded-card border border-border-default bg-bg2 p-[20px]">
      {runtimeActive && <SourcingWizardRuntime request={request} onStateChange={handleRuntimeState} />}

      <label className="font-mono text-f12 uppercase tracking-[0.06em] text-t3 block">
        Describe your project
      </label>
      <textarea
        value={value}
        onFocus={activateRuntime}
        onChange={(e) => {
          activateRuntime();
          setValue(e.target.value);
        }}
        rows={5}
        placeholder="For example: I need FRP structural beams and grating for a 300 m coastal walkway in Saudi Arabia. It will carry pedestrian loads and face salt and chlorine splash. We need a lightweight system with a 25-year design life and minimal maintenance. What do you recommend?"
        className="mt-[8px] w-full rounded-card border border-border-default bg-white px-[16px] py-[12px] text-f16 leading-golden text-t1 outline-none focus:border-teal"
      />

      <div className="mt-[12px] flex flex-col gap-[8px] sm:flex-row sm:items-center sm:justify-between">
        <p className="text-f12 text-t3">
          AI returns a structured recommendation: profile family, resin, standards, RFQ inputs, and next steps.
        </p>
        <div className="flex items-center gap-[8px]">
          {isLoading ? (
            <button
              type="button"
              onClick={handleStop}
              className="rounded-control border border-border-default bg-white px-[20px] py-[10px] text-f14 font-bold text-t1 transition-colors hover:border-teal-border hover:text-teal-text"
            >
              Stop
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSubmit(value)}
              disabled={value.trim().length < 10}
              className="rounded-control bg-teal-text px-[20px] py-[10px] text-f14 font-bold text-white transition-colors hover:bg-teal disabled:cursor-not-allowed disabled:opacity-40"
            >
              Get an AI recommendation
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="mt-[20px] rounded-card border border-fail-border bg-fail-bg p-[16px] text-f14 text-fail">
          The recommendation failed to load. Try again, or open the{" "}
          <Link href="/ask" className="underline">
            engineering assistant
          </Link>
          .
        </div>
      )}

      {(isLoading || hasResult) && (
        <div className="mt-[32px] space-y-[20px]">
          {object?.summary && (
            <section className="rounded-card border border-teal-border bg-teal-bg p-[24px]">
              <h3 className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">
                AI recommendation
              </h3>
              <p className="mt-[10px] text-f16 leading-golden text-t1">{object.summary}</p>
            </section>
          )}

          {object?.profileFamily?.name && (
            <section className="rounded-card border border-border-default bg-white p-[24px]">
              <h3 className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">
                Profile family
              </h3>
              <p className="mt-[4px] text-f18 font-bold text-t1">{object.profileFamily.name}</p>
              {object.profileFamily.why && (
                <p className="mt-[8px] text-f16 leading-golden text-t2">
                  {object.profileFamily.why}
                </p>
              )}
              {object.profileFamily.products && object.profileFamily.products.length > 0 && (
                <ul className="mt-[16px] grid gap-[8px] sm:grid-cols-2">
                  {object.profileFamily.products
                    .filter(
                      (p): p is { name: string; path: string } =>
                        !!p && typeof p.name === "string" && typeof p.path === "string",
                    )
                    .map((p) => (
                      <li key={`${p.name}-${p.path}`}>
                        <Link
                          href={p.path}
                          className="block rounded-card border border-border-default bg-bg2 p-[12px] text-f14 text-t1 transition-colors hover:border-teal"
                        >
                          <span className="font-semibold">{p.name}</span>
                          <span className="ml-[8px] text-f12 text-t3">{p.path}</span>
                        </Link>
                      </li>
                    ))}
                </ul>
              )}
            </section>
          )}

          <div className="grid gap-[20px] md:grid-cols-2">
            {object?.resinSystem?.recommended && (
              <section className="rounded-card border border-border-default bg-white p-[24px]">
                <h3 className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">
                  Resin system
                </h3>
                <p className="mt-[4px] text-f18 font-bold text-t1">
                  {object.resinSystem.recommended}
                </p>
                {object.resinSystem.why && (
                  <p className="mt-[8px] text-f14 leading-golden text-t2">
                    {object.resinSystem.why}
                  </p>
                )}
                {object.resinSystem.alternatives &&
                  object.resinSystem.alternatives.length > 0 && (
                    <p className="mt-[10px] text-f12 text-t3">
                      Alternatives: {object.resinSystem.alternatives.filter(Boolean).join(", ")}
                    </p>
                  )}
              </section>
            )}

            {object?.standards && object.standards.length > 0 && (
              <section className="rounded-card border border-border-default bg-white p-[24px]">
                <h3 className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">
                  Applicable standards
                </h3>
                <div className="mt-[10px] flex flex-wrap gap-[6px]">
                  {object.standards.filter(Boolean).map((s) => (
                    <span
                      key={s}
                      className="rounded-tag bg-bg2 px-[8px] py-[4px] text-f14 font-medium text-t2"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </section>
            )}
          </div>

          {object?.caseStudyMatches && object.caseStudyMatches.length > 0 && (
            <section className="rounded-card border border-border-default bg-white p-[24px]">
              <h3 className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">
                Similar case studies
              </h3>
              <ul className="mt-[10px] space-y-[10px]">
                {object.caseStudyMatches
                  .filter(
                    (cs): cs is { title: string; slug: string; why: string } =>
                      !!cs && typeof cs.title === "string" && typeof cs.slug === "string",
                  )
                  .map((cs) => (
                    <li key={cs.slug} className="border-b border-border-default pb-[10px] last:border-b-0">
                      <Link
                        href={`/case-studies/${cs.slug}`}
                        className="font-semibold text-teal-text hover:text-teal"
                      >
                        {cs.title} →
                      </Link>
                      {cs.why && (
                        <p className="mt-[4px] text-f14 leading-golden text-t2">{cs.why}</p>
                      )}
                    </li>
                  ))}
              </ul>
            </section>
          )}

          {object?.rfqInputs && object.rfqInputs.length > 0 && (
            <section className="rounded-card border border-border-default bg-white p-[24px]">
              <h3 className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">
                Quote-ready inputs
              </h3>
              <ul className="mt-[10px] space-y-[6px]">
                {object.rfqInputs.filter(Boolean).map((input) => (
                  <li key={input} className="text-f14 leading-golden text-t2">
                    <span className="font-bold text-teal-text">·</span> {input}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {object?.nextSteps && object.nextSteps.length > 0 && (
            <section className="flex flex-wrap gap-[10px]">
              {object.nextSteps
                .filter(
                  (s): s is { label: string; href: string } =>
                    !!s && typeof s.label === "string" && typeof s.href === "string",
                )
                .map((step) => (
                  <Link
                    key={`${step.label}-${step.href}`}
                    href={step.href}
                    className="rounded-card bg-teal-text px-[20px] py-[10px] text-f14 font-bold text-white transition-colors hover:bg-teal"
                  >
                    {step.label} →
                  </Link>
                ))}
            </section>
          )}

          {hasResult && !isLoading && (
            <section className="rounded-card border-2 border-teal-border bg-teal-bg p-[24px]">
              <h3 className="text-f18 font-bold text-t1">Ready for a formal quote?</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">
                Your project description and this AI recommendation will be added to the contact form automatically. Doris on the F1 sales team replies within one business day and quotes once the drawings and quantities are reviewed; US quotes are DDP with duties itemized.
              </p>
              <Link
                href={buildContactPrefillHref(value, object)}
                className="mt-[16px] inline-flex items-center gap-[8px] rounded-control bg-teal-text px-[24px] py-[12px] text-f14 font-bold text-white transition-colors hover:bg-teal"
              >
                Send formal RFQ to F1 team →
              </Link>
              <div className="mt-[16px] max-w-[560px]">
                <ResultLeadCapture
                  source="ai-sourcing-email"
                  inquiryType="AI sourcing"
                  summary={buildSourcingMessage(value, object)}
                  context={{ product: object?.profileFamily?.name ?? "", resin: object?.resinSystem?.recommended ?? "", standards: (object?.standards ?? []).filter((s): s is string => typeof s === "string") }}
                  heading="Or send it now with only your email"
                  hint="Your project description and this recommendation go to the F1 team as one inquiry. The team replies to your email."
                />
              </div>
              <p className="mt-[12px] text-f12 italic text-t3">
                AI-generated recommendation. Verify critical engineering data with the F1 Composite team.
              </p>
            </section>
          )}
        </div>
      )}

      <div className="mt-[32px]">
        <div className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Or pick a starting point</div>
        <div className="mt-[12px] grid gap-[8px]">
          {examples.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => {
                setValue(ex.prompt);
                handleSubmit(ex.prompt);
              }}
              disabled={isLoading}
              className="group rounded-card border border-border-default bg-white p-[16px] text-left transition-all hover:border-teal hover:bg-teal-bg disabled:opacity-50"
            >
              <div className="flex items-center justify-between gap-[12px]">
                <span className="text-f14 font-semibold text-t1">{ex.label}</span>
                <span className="text-f14 text-teal-text opacity-0 transition-opacity group-hover:opacity-100">
                  Run →
                </span>
              </div>
              <p className="mt-[4px] text-f12 leading-golden text-t2 line-clamp-2">{ex.prompt}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
