import Link from "next/link";
import PageSection from "@/components/layout/PageSection";
import { SPANS_MM, type SpanFamily } from "@/lib/spanTables";
import { buildRfqHref } from "@/lib/rfq";

const GOVERNS_MARK = { deflection: "d", bending: "b", shear: "v" } as const;

function formatLoad(w: number): string {
  if (w < 0.05) return "—";
  if (w < 1) return w.toFixed(2);
  return w.toFixed(1);
}

function formatSpan(spanMm: number): string {
  return (spanMm / 1000).toFixed(1).replace(/\.0$/, "");
}

function valueAnchor(model: string, spanMm: number): string {
  const modelSlug = model
    .toLowerCase()
    .replaceAll("×", "x")
    .replaceAll(".", "-")
    .replace(/[^a-z0-9-]/g, "");
  return `${modelSlug}-span-${spanMm}`;
}

export default function SpanTablesMarkup({
  families,
  datasheetHrefs = {},
  variant = "embed",
}: {
  families: SpanFamily[];
  /** "page" renders each family as a section of the template page; "embed" keeps the compact iframe layout. */
  variant?: "page" | "embed";
  /** Model → datasheet URL, built on the server so the catalog stays out of the client bundle. */
  datasheetHrefs?: Record<string, string>;
}) {
  return (
    <>
      {families.map((family, index) => {
        const table = (
          <div data-family-id={family.id} data-family-title={family.title}>
            <p className="mb-[8px] text-f12 text-t3">
              Select any load value to copy its ASCE/SEI 74-23 citation.
            </p>
            <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
              <table className="w-full min-w-[1040px] border-collapse text-left text-f14">
                <thead>
                  <tr className="border-b border-border-default bg-bg2">
                    <th scope="col" className="whitespace-nowrap px-[12px] py-[8px] font-semibold text-t1">Section (mm)</th>
                    <th scope="col" className="whitespace-nowrap px-[12px] py-[8px] font-semibold text-t1">kg/m</th>
                    <th scope="col" className="whitespace-nowrap px-[12px] py-[8px] font-semibold text-t1">Ix ×10⁶ mm⁴</th>
                    {SPANS_MM.map((L) => (
                      <th scope="col" key={L} className="whitespace-nowrap px-[12px] py-[8px] text-right font-semibold text-t1">
                        {formatSpan(L)} m
                      </th>
                    ))}
                    <th scope="col" className="px-[12px] py-[8px]"><span className="sr-only">Calculator and quotation</span></th>
                  </tr>
                </thead>
                <tbody>
                  {family.rows.map((row) => (
                    <tr
                      key={row.model}
                      data-model={row.model}
                      data-weight={String(row.weightKgPerM)}
                      className="border-b border-border-default text-t2 last:border-b-0"
                    >
                      <th scope="row" className="whitespace-nowrap px-[12px] py-[8px] font-semibold text-t1">
                        {datasheetHrefs[row.model] ? (
                          <Link href={datasheetHrefs[row.model]} prefetch={false} className="text-teal-text underline decoration-teal-border underline-offset-4 hover:text-teal">
                            {row.model}
                          </Link>
                        ) : (
                          row.model
                        )}
                      </th>
                      <td className="whitespace-nowrap px-[12px] py-[8px] tabular-nums">{row.weightKgPerM}</td>
                      <td className="whitespace-nowrap px-[12px] py-[8px] tabular-nums">{(row.IxMm4 / 1e6).toFixed(2)}</td>
                      {row.cells.map((cell, i) => {
                        const span = SPANS_MM[i];
                        const anchor = valueAnchor(row.model, span);
                        if (cell.w < 0.05) {
                          return (
                            <td id={anchor} key={span} className="span-cell">
                              —
                            </td>
                          );
                        }
                        const loadText = formatLoad(cell.w);
                        return (
                          <td
                            id={anchor}
                            key={span}
                            tabIndex={0}
                            role="button"
                            data-span={span}
                            data-gov={GOVERNS_MARK[cell.governs]}
                            title="Cite this value (ASCE/SEI 74-23 design basis)"
                            aria-label={`Copy citation for ${row.model} at ${formatSpan(span)} meter span, ${loadText} kN/m, ${cell.governs} governs, ASCE/SEI 74-23 design basis`}
                            className="span-cell span-cite-cell"
                          >
                            {loadText}
                          </td>
                        );
                      })}
                      <td className="whitespace-nowrap px-[12px] py-[8px] text-right">
                        <Link href={row.calculatorHref} target="_blank" rel="noopener" className="font-semibold text-teal-text hover:underline">
                          Check →
                        </Link>
                        <Link
                          href={buildRfqHref({
                            source: "tool-span-tables",
                            product: `${row.model} pultruded FRP profile`,
                            productPath: "/frp-span-tables",
                            specification: `${row.model}, ${row.weightKgPerM} kg/m`,
                            message: `Section from the span tables: ${row.model} (${row.weightKgPerM} kg/m).\nSpan, support condition and load (please add): ____\nQuantity, cut lengths and destination (please add): ____`,
                          })}
                          target="_blank"
                          rel="noopener"
                          data-quote-family={family.id}
                          aria-label={`Request a quotation for ${row.model}`}
                          className="ml-[12px] font-semibold text-teal-text hover:underline"
                        >
                          Quote
                        </Link>
                        <button
                          type="button"
                          data-email-row
                          aria-label={`Send ${row.model} to the F1 team by email`}
                          aria-expanded="false"
                          className="ml-[12px] font-semibold text-teal-text hover:underline"
                        >
                          Email
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div data-family-lead={family.id} />
          </div>
        );

        return variant === "page" ? (
          <PageSection key={family.id} id={family.id} title={family.title} intro={family.intro} tone={index % 2 === 0 ? "muted" : "white"}>
            {table}
          </PageSection>
        ) : (
          <section key={family.id} id={family.id} className="bg-white py-[32px]">
            <div className="site-container">
              <h2 className="text-f24 font-bold text-t1">{family.title}</h2>
              <p className="mt-[8px] max-w-[800px] text-f16 leading-golden text-t2">{family.intro}</p>
              <div className="mt-[20px]">{table}</div>
            </div>
          </section>
        );
      })}
    </>
  );
}
