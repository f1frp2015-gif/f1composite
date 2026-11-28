"use client";

import { useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ResultLeadCapture } from "@/components/calculators/leadCapture";
import { trackEvent } from "@/lib/analytics";

const SITE_URL = "https://www.f1composite.com";

const GOVERNS_NAME = {
  d: "deflection",
  b: "bending",
  v: "shear",
} as const;

type GovMark = keyof typeof GOVERNS_NAME;

function formatSpan(spanMm: number): string {
  return (spanMm / 1000).toFixed(1).replace(/\.0$/, "");
}

function buildValueCitation(model: string, spanMm: number, loadText: string, governs: string, anchor: string): string {
  return `Source: F1 Composite FRP Span Table — ${model}, span ${formatSpan(spanMm)} m, allowable UDL ${loadText} kN/m (${governs} governs). Design basis: EN 13706 E23; LRFD per ASCE/SEI 74-23. Available at: ${SITE_URL}/frp-span-tables#${anchor}`;
}

interface PickedRow {
  familyId: string;
  model: string;
  weightKgPerM: string;
  summary: string;
  slotEl: HTMLElement | null;
}

/**
 * Delegated client interaction wrapper around Server-rendered <SpanTablesMarkup>.
 * Avoids shipping the 57 KB span-table dataset or 700+ per-cell React closures to
 * the browser while preserving click/keyboard ASCE/SEI 74-23 citation copy,
 * quote-click analytics, and per-row email lead capture.
 */
export default function SpanTablesContent({ children }: { children: ReactNode }) {
  const [copiedValue, setCopiedValue] = useState<{ key: string; citation: string } | null>(null);
  const [copyError, setCopyError] = useState(false);
  const [picked, setPicked] = useState<PickedRow | null>(null);
  const lastCopiedCellRef = useRef<HTMLElement | null>(null);
  const lastEmailBtnRef = useRef<HTMLButtonElement | null>(null);

  async function activateCitationCell(cell: HTMLElement) {
    const tr = cell.closest<HTMLTableRowElement>("tr[data-model]");
    const model = tr?.dataset.model;
    const spanMm = Number(cell.dataset.span);
    const loadText = cell.textContent?.trim() ?? "";
    const govMark = (cell.dataset.gov ?? "d") as GovMark;
    const governs = GOVERNS_NAME[govMark] ?? "deflection";
    const anchor = cell.id;
    if (!model || !Number.isFinite(spanMm) || !loadText || !anchor) return;

    if (lastCopiedCellRef.current && lastCopiedCellRef.current !== cell) {
      delete lastCopiedCellRef.current.dataset.copied;
    }
    cell.dataset.copied = "true";
    lastCopiedCellRef.current = cell;

    const citation = buildValueCitation(model, spanMm, loadText, governs, anchor);
    try {
      await navigator.clipboard.writeText(citation);
      setCopyError(false);
      setCopiedValue({ key: anchor, citation });
    } catch {
      setCopyError(true);
      setCopiedValue({ key: anchor, citation });
    }
  }

  function closeCitationToast() {
    if (lastCopiedCellRef.current) {
      delete lastCopiedCellRef.current.dataset.copied;
      lastCopiedCellRef.current = null;
    }
    setCopiedValue(null);
  }

  function activateEmailButton(button: HTMLButtonElement) {
    const tr = button.closest<HTMLTableRowElement>("tr[data-model]");
    const familyEl = button.closest<HTMLElement>("[data-family-id]");
    const model = tr?.dataset.model;
    const weightKgPerM = tr?.dataset.weight ?? "";
    const familyId = familyEl?.dataset.familyId;
    const familyTitle = familyEl?.dataset.familyTitle ?? "";
    if (!tr || !familyEl || !model || !familyId) return;

    if (lastEmailBtnRef.current && lastEmailBtnRef.current !== button) {
      lastEmailBtnRef.current.setAttribute("aria-expanded", "false");
    }

    if (picked?.familyId === familyId && picked.model === model) {
      button.setAttribute("aria-expanded", "false");
      lastEmailBtnRef.current = null;
      setPicked(null);
      return;
    }

    button.setAttribute("aria-expanded", "true");
    lastEmailBtnRef.current = button;

    const loads = Array.from(tr.querySelectorAll<HTMLElement>("td[data-span]"))
      .map((td) => {
        const spanMm = Number(td.dataset.span);
        const loadText = td.textContent?.trim();
        return Number.isFinite(spanMm) && loadText ? `${formatSpan(spanMm)} m ${loadText} kN/m` : "";
      })
      .filter(Boolean)
      .join("; ");

    const summary = `Section from the span tables: ${model} (${weightKgPerM} kg/m), ${familyTitle}.\nAllowable uniform load by span: ${loads}.`;
    const slotEl = familyEl.querySelector<HTMLElement>("[data-family-lead]");

    trackEvent("span_table_email_click", { family: familyId });
    setPicked({ familyId, model, weightKgPerM, summary, slotEl });
  }

  function handleClick(event: MouseEvent<HTMLDivElement>) {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const quoteLink = target.closest<HTMLAnchorElement>("a[data-quote-family]");
    if (quoteLink?.dataset.quoteFamily) {
      trackEvent("span_table_quote_click", { family: quoteLink.dataset.quoteFamily });
      return;
    }

    const emailBtn = target.closest<HTMLButtonElement>("button[data-email-row]");
    if (emailBtn) {
      activateEmailButton(emailBtn);
      return;
    }

    const citeCell = target.closest<HTMLElement>("td[data-span]");
    if (citeCell) {
      void activateCitationCell(citeCell);
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Enter" && event.key !== " ") return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const citeCell = target.closest<HTMLElement>("td[data-span]");
    if (!citeCell) return;
    event.preventDefault();
    void activateCitationCell(citeCell);
  }

  const leadCaptureCard = picked ? (
    <div className="mt-[12px] max-w-[620px]">
      <ResultLeadCapture
        key={picked.model}
        source="span-tables"
        inquiryType="Span table quote request"
        summary={picked.summary}
        context={{
          product: `${picked.model} pultruded FRP profile`,
          productPath: "/frp-span-tables",
          specification: `${picked.model}, ${picked.weightKgPerM} kg/m`,
        }}
        heading={`Send ${picked.model} for a quote`}
        hint="The section and its table values attach to your request. Add your email, and the span, load and quantity in the note if you have them."
      />
    </div>
  ) : null;

  return (
    <div onClick={handleClick} onKeyDown={handleKeyDown}>
      {children}

      {leadCaptureCard && picked?.slotEl ? createPortal(leadCaptureCard, picked.slotEl) : leadCaptureCard}

      {copiedValue && (
        <div
          role="status"
          data-page-bottom-bar
          className="fixed bottom-[20px] left-[20px] right-[20px] z-50 rounded-card border border-teal-border bg-white p-[16px] shadow-pop sm:left-auto sm:max-w-[560px]"
        >
          <div className="flex items-start justify-between gap-[12px]">
            <div>
              <p className="text-f14 font-bold text-t1">{copyError ? "Copy this citation manually" : "✓ Citation copied"}</p>
              <p className="mt-[6px] break-words text-f12 leading-relaxed text-t2">{copiedValue.citation}</p>
            </div>
            <button
              type="button"
              onClick={closeCitationToast}
              aria-label="Close citation message"
              className="shrink-0 text-f18 leading-none text-t3 hover:text-t1"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
