import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import KeyFacts from "@/components/sections/KeyFacts";
import RelatedLinks from "@/components/sections/RelatedLinks";
import ProductRfq from "@/components/products/ProductRfq";
import FAQDisclosure from "@/components/ui/FAQDisclosure";
import Figure from "@/components/ui/Figure";
import JsonLd from "@/components/seo/JsonLd";
import { supplyTerms, weeks } from "@/content/data/company";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { STAIR_LAYOUT_BASIS, stairLayoutTable, stairRuleMatrix } from "@/lib/frpStairLayout";
import { buildRfqHref } from "@/lib/rfq";
import { buildPageMetadata, buildProductFamilyPageSchema } from "@/lib/seo";

const pagePath = "/products/frp-stairs";
const seoTarget = getSeoQueryTarget(pagePath);
const LAST_UPDATED = "2026-12-26";
const heroImage = "/images/f1-photos/frp-factory-staircase-structural-view.webp";
const heroAlt = "FRP stair with pultruded I-beam stringers, molded grating treads and orange FRP handrail inside F1 Composite's Chongqing factory";

export const metadata: Metadata = buildPageMetadata({
  title: seoTarget.title,
  description: seoTarget.description,
  path: pagePath,
  image: `${pagePath}/opengraph-image`,
});

const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";
const cell = "px-[12px] py-[10px] align-top";
const IN = 25.4;
const ftIn = (mm: number) => {
  const totalInches = Math.round(mm / IN);
  return `${Math.floor(totalInches / 12)} ft ${totalInches % 12} in`;
};

const stairTypes = [
  {
    title: "Straight industrial stair",
    angle: "30°–50° (OSHA) · 20°–45° (ISO, AS)",
    body: "One flight between two levels: a tank top, a machine deck or a mezzanine. Two stringers, treads, a stair rail on open sides and a handrail.",
    parts: "Channel or I-beam stringers · grating treads · handrail",
  },
  {
    title: "Crossover stair",
    angle: "Same rules as a standard stair",
    body: "A short flight up, a walkway across and a flight down, so people step over pipes, conveyors or trenches instead of climbing over them.",
    parts: "Two short flights · grating walkway · handrails both sides",
  },
  {
    title: "Stair tower",
    angle: "Flights of no more than 3,000 mm rise (EN ISO 14122-3)",
    body: "Several flights stacked around landings where the height or footprint is too large for one flight. The tower frame carries the landings.",
    parts: "Columns · landing beams · flights · stair and guard rails",
  },
  {
    title: "Ship stair",
    angle: "50°–70° (OSHA 1910.25(e))",
    body: "A steep stair with open risers for tight spaces where a standard stair does not fit and a ladder is not wanted. Handrails on both sides.",
    parts: "Steep stringers · open treads · handrails both sides",
  },
  {
    title: "New treads on an old stair",
    angle: "Existing geometry stays",
    body: "Where the stringers are sound and only the walking surface has failed, FRP tread covers or replacement grating treads go onto the existing stair.",
    parts: "Tread covers or grating treads · fixings",
  },
] as const;

const anatomy = [
  {
    element: "Stringers",
    products: [{ label: "Fiberglass channel", href: "/products/fiberglass-structural-shapes/frp-channel" }, { label: "FRP I-beam", href: "/products/fiberglass-structural-shapes/frp-i-beam" }],
    note: "Channel stringers keep a flat outer face and take treads on the web through clip angles. I-beam stringers suit longer flights and heavier treads; the F1 factory stair uses them.",
  },
  {
    element: "Tread supports",
    products: [{ label: "FRP angle", href: "/products/fiberglass-structural-shapes/frp-angle" }],
    note: "Short angle clips bolted to the stringer web carry each tread. Hole positions come from the approved stair drawing.",
  },
  {
    element: "Treads",
    products: [{ label: "FRP stair treads", href: "/products/frp-stair-treads" }, { label: "Molded grating", href: "/products/molded-frp-grating" }, { label: "Pultruded grating", href: "/products/frp-gratings" }],
    note: "Molded grating treads drain in both directions; pultruded T-bar treads span further one way. A visible nosing is specified with the tread.",
  },
  {
    element: "Landings",
    products: [{ label: "Grating", href: "/products/grating" }, { label: "Square tube", href: "/products/fiberglass-structural-shapes/frp-square-tube" }],
    note: "Grating panels on I-beam or channel bearers, clipped down; posts or columns in square tube or wide flange sections.",
  },
  {
    element: "Stair rail and handrail",
    products: [{ label: "Fiberglass handrail systems", href: "/products/frp-handrail-systems" }],
    note: "Round tube handrails within the graspable size range, square or round posts, and a kick plate in flat bar at landings.",
  },
  {
    element: "Connections",
    products: [{ label: "FRP bolts and threaded rod", href: "/products/frp-fasteners-fittings" }],
    note: "Stainless steel or FRP bolts through pre-drilled holes. No welding, so no hot-work permit on site.",
  },
] as const;

const faqItems = [
  {
    question: "What are FRP stairs?",
    answer: "FRP stairs are industrial stairs built from fiberglass reinforced plastic: pultruded channel or I-beam stringers, grating treads, landings and a fiberglass handrail, bolted together. They are used where steel stairs corrode, where a non-conductive stair is wanted near electrical equipment, or where welding is not allowed on site.",
  },
  {
    question: "Are fiberglass stairs OSHA compliant?",
    answer: "A material or a catalog part is not compliant on its own. A finished stair can be designed to OSHA 1910.25 for geometry and strength, with stair rails and handrails to 1910.28(b)(11) and 1910.29(f). The project engineer checks the geometry, members, connections and anchors under the rule that applies to the site.",
  },
  {
    question: "How steep can an FRP stair be?",
    answer: "That is set by the stair rule, not by the material. OSHA standard stairs run from 30° to 50°, OSHA ship stairs from 50° to 70°, and EN ISO 14122-3 and AS 1657 stairs from 20° to 45° with 30° to 38° preferred. The layouts on this page land between 33° and 40°, inside all three industrial rules at once.",
  },
  {
    question: "Channel or I-beam stringers?",
    answer: "Both work. Channel gives a flat outer face and a simple clip-angle connection for treads; an I-beam is stiffer for the same depth and suits longer flights. FRP is about one ninth as stiff as steel (23 GPa against about 200 GPa), so stringer depth is usually set by deflection. The project engineer sizes it from the span tables and section data.",
  },
  {
    question: "Can F1 supply a complete stair tower?",
    answer: `F1 supplies the stringers, columns, beams, treads, grating, handrails and fasteners, cut and drilled to the approved drawing and marked against a bill of materials. Catalog profiles are produced in ${weeks(supplyTerms.catalogLeadTimeWeeks)}. Structural design, anchors and the supporting foundation stay with the project unless an engineering scope is agreed in the quotation.`,
  },
  {
    question: "Are FRP stairs suitable outdoors?",
    answer: "Yes, with a resin and surface chosen for the exposure. Outdoor stairs use a UV-stabilized resin or surface veil, a gritted tread surface and stainless steel or FRP fasteners. Chemical splash zones usually call for vinyl ester, as in the F1 factory stair above the resin impregnation area.",
  },
];

export default function FrpStairsPage() {
  const layouts = stairLayoutTable();
  const rules = stairRuleMatrix();
  const angles = layouts.map((row) => row.angleDeg);
  const risers = layouts.map((row) => row.riserMm);
  const keyFacts = [
    { label: "What they are", value: "FRP stairs are bolted fiberglass stairs: pultruded channel or I-beam stringers, grating treads, grating landings and a fiberglass stair rail and handrail." },
    { label: "Stair geometry", value: `Layouts below run from ${Math.min(...angles).toFixed(0)}° to ${Math.max(...angles).toFixed(0)}° with risers of ${Math.round(Math.min(...risers))}–${Math.round(Math.max(...risers))} mm, inside OSHA 1910.25(c), EN ISO 14122-3 and AS 1657 at the same time.` },
    { label: "Flights and landings", value: "EN ISO 14122-3 limits one flight to 3,000 mm of rise and AS 1657 to 18 risers, so taller stairs become towers with landings." },
    { label: "Assembly", value: "Bolted with stainless steel or FRP fasteners, no welding or hot work. F1's own factory stair was assembled by four people with hand tools in a 3-day shutdown." },
    { label: "Weight", value: "The factory stair weighs about 68% less than the galvanized steel stair it replaced, so the existing concrete pad was reused." },
    { label: "Design responsibility", value: "The project engineer sizes stringers, connections and anchors; F1 supplies section and laminate data and cuts and drills parts to the approved drawing." },
  ];

  return (
    <>
      <JsonLd
        data={buildProductFamilyPageSchema({
          name: "FRP stairs and fiberglass stair systems",
          description: seoTarget.description,
          path: pagePath,
          image: heroImage,
          imageAlt: heroAlt,
          category: "Fiberglass stair systems",
          material: ["Glass-fiber-reinforced thermoset"],
          productLine: "F1-STRUX",
          datePublished: LAST_UPDATED,
          dateModified: LAST_UPDATED,
        })}
      />
      <PageHeader
        tag="Access structures"
        updated={LAST_UPDATED}
        title="FRP stairs and fiberglass stair systems"
        description="Industrial stairs, crossovers, stair towers and ship stairs bolted from pultruded stringers, grating treads and fiberglass handrails. Start from your floor-to-floor rise, check the layout against OSHA, ISO and AS rules, then send it for a cut-and-drilled kit."
        facts={[
          { label: "Stringers", value: "Channel or I-beam" },
          { label: "Treads", value: "Molded or pultruded grating" },
          { label: "Stair rules", value: "OSHA · ISO · AS · IBC" },
          { label: "Joints", value: "Bolted, no hot work" },
        ]}
        actions={{
          primary: { label: "Send a stair layout", href: buildRfqHref({ source: "product-header", product: "FRP stairs", productPath: pagePath }) },
          secondary: { label: "See stair layouts", href: "#layouts", variant: "secondary" },
          stickyMobile: true,
        }}
        figure={
          <Figure number={1} title="Bolted FRP stair, F1 factory" note="Project photo" bleed>
            <div className="relative aspect-[16/10]">
              <Image src={heroImage} alt={heroAlt} fill sizes="(max-width: 1023px) 94vw, 44vw" className="object-cover" preload />
            </div>
          </Figure>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/pultruded-frp-profiles" },
          { label: "Access Platforms & Stairs", href: "/products/frp-access-platforms-stairs" },
          { label: "FRP Stairs" },
        ]}
      />
      <PageNav
        items={[
          { id: "key-facts", label: "Key facts" },
          { id: "types", label: "Stair types" },
          { id: "layouts", label: "Layouts by rise" },
          { id: "anatomy", label: "Parts" },
          { id: "rules", label: "Stair rules" },
          { id: "material", label: "FRP or steel" },
          { id: "faq", label: "FAQ" },
          { id: "quote", label: "Quote" },
        ]}
      />

      <KeyFacts
        title="FRP stairs: key facts"
        tone="muted"
        summary="FRP stairs are industrial stairs bolted together from fiberglass reinforced plastic parts: pultruded channel or I-beam stringers, molded or pultruded grating treads, grating landings and a fiberglass handrail. F1 Composite supplies the parts cut and drilled to an approved drawing, with stair layouts that satisfy OSHA 1910.25, EN ISO 14122-3 and AS 1657 together."
        facts={keyFacts}
      />

      <PageSection id="types" title="Five kinds of FRP stair" intro="Choose the stair type from the height, the footprint and what people carry. Each one uses the same catalog parts.">
        <ul className="grid gap-[12px] md:grid-cols-2 lg:grid-cols-3">
          {stairTypes.map((item) => (
            <li key={item.title} className="flex flex-col rounded-card border border-border-default bg-bg2 p-[20px]">
              <h3 className="text-f18 font-bold text-t1">{item.title}</h3>
              <p className="mt-[4px] text-f14 font-semibold text-teal-text">{item.angle}</p>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{item.body}</p>
              <p className="mt-auto pt-[12px] font-mono text-f12 uppercase tracking-[0.04em] text-t3">{item.parts}</p>
            </li>
          ))}
        </ul>
        <p className="mt-[16px] text-f14 leading-golden text-t2">
          Where there is no room for a stair at all, use a{" "}
          <Link href="/products/frp-ladders" className={link}>fiberglass fixed ladder</Link>. Where the stair leads to a working deck, the deck, columns and guardrail are covered on{" "}
          <Link href="/products/frp-access-platforms-stairs" className={link}>FRP platforms and crossovers</Link>. Replacing only worn treads:{" "}
          <Link href="/products/frp-stair-treads" className={link}>FRP stair treads and tread covers</Link>.
        </p>
      </PageSection>

      <PageSection
        id="layouts"
        title="FRP stair layouts by floor-to-floor rise"
        tone="muted"
        intro={`Each row uses one riser height and one going that pass OSHA 1910.25(c), EN ISO 14122-3 and AS 1657 at the same time, with the going closest to g + 2h = ${STAIR_LAYOUT_BASIS.stepFormulaMm} mm. Flights are split so none rises more than ${STAIR_LAYOUT_BASIS.maxFlightRiseMm.toLocaleString("en-US")} mm.`}
      >
        <div className="grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
            <table className="w-full min-w-[760px] border-collapse text-left text-f14 tabular-nums">
              <caption className="sr-only">FRP stair layouts by floor-to-floor rise, checked against OSHA, EN ISO 14122-3 and AS 1657</caption>
              <thead>
                <tr className="border-b border-border-default bg-bg2">
                  {["Rise", "Risers", "Riser h", "Going g", "Angle", "Flights", "Run", "Stringer length per flight"].map((heading) => (
                    <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {layouts.map((row) => (
                  <tr key={row.riseMm} className="border-b border-border-default last:border-b-0">
                    <th scope="row" className={`${cell} whitespace-nowrap font-semibold text-t1`}>
                      {row.riseMm.toLocaleString("en-US")} mm
                      <span className="block text-f12 font-normal text-t3">{ftIn(row.riseMm)}</span>
                    </th>
                    <td className={`${cell} text-right text-t1`}>{row.risers}</td>
                    <td className={`${cell} whitespace-nowrap text-right text-t1`}>{row.riserMm.toFixed(1)} mm<span className="block text-f12 text-t3">{(row.riserMm / IN).toFixed(2)} in</span></td>
                    <td className={`${cell} whitespace-nowrap text-right text-t1`}>{row.goingMm} mm<span className="block text-f12 text-t3">{(row.goingMm / IN).toFixed(2)} in</span></td>
                    <td className={`${cell} text-right text-t1`}>{row.angleDeg.toFixed(1)}°</td>
                    <td className={`${cell} text-right text-t1`}>{row.flights.length}</td>
                    <td className={`${cell} whitespace-nowrap text-right text-t1`}>{Math.round(row.totalRunMm).toLocaleString("en-US")} mm</td>
                    <td className={`${cell} text-t2`}>{row.flights.map((flight) => `${Math.round(flight.slopeLengthMm).toLocaleString("en-US")} mm (${flight.treads} treads)`).join(" + ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Figure number={2} title="Stair layout terms" note="Schematic · not to scale">
            <svg viewBox="0 0 420 280" role="img" aria-labelledby="frp-stair-terms-title frp-stair-terms-desc" className="h-auto w-full bg-white">
              <title id="frp-stair-terms-title">FRP stair layout terms</title>
              <desc id="frp-stair-terms-desc">Side view of a stair flight showing riser height h, going g, the stair angle, the total rise, the horizontal run and the stringer along the nosing line.</desc>
              <path d="M40 240 H100 V205 H150 V170 H200 V135 H250 V100 H300 V65 H380" fill="none" stroke="#0f8a83" strokeWidth="4" />
              <line x1="70" y1="248" x2="330" y2="58" stroke="#5b6b79" strokeWidth="10" strokeOpacity="0.25" />
              <line x1="100" y1="240" x2="300" y2="240" stroke="#5b6b79" strokeDasharray="4 4" />
              <text x="200" y="262" textAnchor="middle" fontSize="13" fill="#24323f">Run = treads × g</text>
              <line x1="395" y1="65" x2="395" y2="240" stroke="#5b6b79" strokeDasharray="4 4" />
              <text x="402" y="160" fontSize="13" fill="#24323f" transform="rotate(90 402 160)">Rise</text>
              <text x="160" y="190" fontSize="13" fill="#24323f">h</text>
              <text x="168" y="162" fontSize="13" fill="#24323f">g</text>
              <text x="210" y="118" fontSize="13" fill="#24323f" transform="rotate(-36 210 118)">Stringer</text>
              <path d="M130 240 A30 30 0 0 0 124 222" fill="none" stroke="#24323f" />
              <text x="136" y="232" fontSize="13" fill="#24323f">angle</text>
            </svg>
          </Figure>
        </div>
        <p className="mt-[16px] max-w-[900px] text-f14 leading-golden text-t2">
          Treads per flight are one fewer than risers because the landing or deck is the top step. Stringer length is measured along the nosing line, before end cuts and connection allowances; landings are not included in the run. IBC building stairs need shallower geometry (risers of 7 in or less, treads of 11 in or more), so they are not covered by these rows. Check your own riser, going, width and headroom in the{" "}
          <Link href="/tools/access-geometry-checker" className={link}>access geometry checker</Link>, and size stringers with the{" "}
          <Link href="/frp-span-tables#channel" className={link}>FRP span tables</Link>.
        </p>
      </PageSection>

      <PageSection id="anatomy" title="Parts of a bolted FRP stair">
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">FRP stair elements, the F1 products used for them and selection notes</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Element", "F1 product", "Notes"].map((heading) => <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>)}
              </tr>
            </thead>
            <tbody>
              {anatomy.map((row) => (
                <tr key={row.element} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} whitespace-nowrap font-semibold text-t1`}>{row.element}</th>
                  <td className={`${cell} text-t2`}>
                    {row.products.map((product, index) => (
                      <span key={product.href}>
                        {index > 0 ? " · " : ""}
                        <Link href={product.href} className={link}>{product.label}</Link>
                      </span>
                    ))}
                  </td>
                  <td className={`${cell} text-t2`}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-[24px] grid gap-[12px] md:grid-cols-2">
          {[
            { src: "/images/f1-photos/frp-factory-staircase-platform-handrail.webp", title: "Flight from below", alt: "Underside of an FRP stair flight: pultruded I-beam stringers carrying the treads, with the orange FRP handrail alongside" },
            { src: "/images/f1-photos/frp-factory-staircase-grating-treads.webp", title: "Bolted beam-to-post joint", alt: "Bolted connection between FRP landing beams and a post, all pultruded profiles with stainless steel bolts" },
          ].map((photo, index) => (
            <Figure key={photo.src} number={index + 3} title={photo.title} note="Project photo">
              <div className="relative aspect-[4/3]">
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 767px) 94vw, 45vw" className="object-cover" />
              </div>
            </Figure>
          ))}
        </div>
        <p className="mt-[14px] text-f14 leading-golden text-t2">
          From the <Link href="/case-studies/factory-access-staircase" className={link}>F1 factory access staircase</Link>: I-beam stringers and landing beams in vinyl ester, molded grating landings, and round tube handrails with flat bar kick plates in UV-stabilized polyester, joined with 316L stainless steel bolts.
        </p>
      </PageSection>

      <PageSection id="rules" title="Stair rules side by side" tone="muted" intro="Requirement text from the access geometry checker for the five stair rules it applies. The rule adopted for the site governs.">
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[980px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Stair geometry requirements under OSHA standard stairs, OSHA ship stairs, EN ISO 14122-3, AS 1657 and IBC</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["", "OSHA standard stairs", "OSHA ship stairs", "EN ISO 14122-3", "AS 1657", "IBC 2024"].map((heading, index) => (
                  <th key={heading || index} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rules.map((row) => (
                <tr key={row.label} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} whitespace-nowrap font-semibold text-t1`}>{row.label}</th>
                  {row.cells.map((item) => <td key={item.code} className={`${cell} text-t2`}>{item.text}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[16px] max-w-[900px] text-f14 leading-golden text-t2">
          Rails: OSHA 1910.28(b)(11) asks for handrails and stair rail systems on stairways with four or more risers, and 1910.29(f) sets their heights. Heights, loads and graspable sizes for FRP rails are on the{" "}
          <Link href="/products/frp-handrail-systems" className={link}>fiberglass handrail systems</Link> page and in the{" "}
          <Link href="/resources/blog/frp-handrail-guardrail-requirements-osha-ibc-iso-14122" className={link}>guardrail requirements guide</Link>.
        </p>
      </PageSection>

      <PageSection id="material" title="When an FRP stair is the right choice">
        <div className="grid gap-[16px] md:grid-cols-2">
          <div className="rounded-card border border-border-default bg-bg2 p-[20px]">
            <h3 className="text-f18 font-bold text-t1">FRP fits</h3>
            <ul className="mt-[8px] list-disc space-y-[6px] pl-[20px] text-f14 leading-golden text-t2">
              <li>Wet, salty or chemical areas where galvanized steel stairs need recoating</li>
              <li>Stairs near live electrical equipment, where a non-conductive structure helps</li>
              <li>Sites without hot-work permits: every joint is bolted</li>
              <li>Places a crane cannot reach: parts are light enough to carry by hand</li>
            </ul>
          </div>
          <div className="rounded-card border border-border-default bg-bg2 p-[20px]">
            <h3 className="text-f18 font-bold text-t1">Steel may still win</h3>
            <ul className="mt-[8px] list-disc space-y-[6px] pl-[20px] text-f14 leading-golden text-t2">
              <li>Long, lightly supported flights where stiffness governs and depth is limited</li>
              <li>High service temperatures above the resin&apos;s limit</li>
              <li>Fire requirements that no available resin system has been tested to</li>
              <li>Dry indoor stairs where corrosion is not a cost</li>
            </ul>
          </div>
        </div>
        <p className="mt-[16px] text-f14 leading-golden text-t2">
          Compare complete stairs designed for the same loads: <Link href="/technology/frp-vs-traditional-materials" className={link}>FRP vs steel, aluminum and timber</Link> and the{" "}
          <Link href="/tools/frp-life-cycle-cost-calculator" className={link}>life-cycle cost calculator</Link>.
        </p>
      </PageSection>

      <PageSection id="faq" title="FRP stair questions" tone="muted">
        <div className="grid items-start gap-[12px] md:grid-cols-2">
          {faqItems.map((item) => (
            <FAQDisclosure key={item.question} question={item.question} answer={item.answer} />
          ))}
        </div>
      </PageSection>

      <PageSection id="quote" title="Quote FRP stairs" tone="deep">
        <ProductRfq
          product="FRP stairs"
          productPath={pagePath}
          intro="Send the floor-to-floor rise, the space available for the run, the stair rule the site uses and the exposure. A sketch with start and landing points is enough to begin."
          items={[
            { title: "Geometry", text: "Floor-to-floor rise, available run, clear width, landing positions and headroom." },
            { title: "Rule and loads", text: "OSHA, EN ISO 14122-3, AS 1657 or another rule, plus any equipment or maintenance loads." },
            { title: "Scope", text: "Treads only, stringers and treads, a full stair kit, or a stair tower with landings and rails." },
            { title: "Site", text: "Chemicals, outdoor exposure, fire requirements, supporting structure and delivery destination." },
          ]}
        />
      </PageSection>

      <RelatedLinks
        background="white"
        groups={[
          { title: "Stair parts", links: [{ href: "/products/fiberglass-structural-shapes/frp-channel", label: "Fiberglass channel" }, { href: "/products/fiberglass-structural-shapes/frp-angle", label: "FRP angle" }, { href: "/products/frp-stair-treads", label: "FRP stair treads" }, { href: "/products/frp-handrail-systems", label: "Fiberglass handrail systems" }] },
          { title: "Access systems", links: [{ href: "/products/frp-access-platforms-stairs", label: "FRP platforms and crossovers" }, { href: "/technology/prefabricated-frp-structures", label: "Prefabricated FRP structures" }, { href: "/products/frp-ladders", label: "FRP ladders" }, { href: "/products/fiberglass-catwalk-grating", label: "Catwalk grating" }] },
          { title: "Tools and projects", links: [{ href: "/tools/access-geometry-checker", label: "Access geometry checker" }, { href: "/tools/handrail-load-calculator", label: "Handrail load calculator" }, { href: "/case-studies/factory-access-staircase", label: "Factory access staircase" }] },
        ]}
      />
    </>
  );
}
