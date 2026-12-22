import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Figure from "@/components/ui/Figure";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import InnerCTA from "@/components/sections/InnerCTA";
import KeyFacts from "@/components/sections/KeyFacts";
import RelatedLinks from "@/components/sections/RelatedLinks";
import ArticleCitationBlock from "@/components/sections/ArticleCitationBlock";
import { FAQList } from "@/components/ui/FAQ";
import JsonLd from "@/components/seo/JsonLd";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { citationMetaTags, type CitationInput } from "@/lib/citation";
import { COMPARISON_SPACING_MM, compareHandrailOptions } from "@/lib/handrailMaterialComparison";
import { GALVANIZING_THICKNESS, galvanizingLife } from "@/lib/lifeCycleCost";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";

const pagePath = "/technology/industrial-handrail-systems";
const seoTarget = getSeoQueryTarget(pagePath);
const publishedAt = "2026-12-21";
const updatedAt = "2026-12-21";
const citation: CitationInput = {
  title: "Industrial handrail systems: steel, aluminum and FRP compared",
  path: pagePath,
  authorName: "F1 Composite",
  publishedAt,
};

export const metadata: Metadata = {
  ...buildPageMetadata({ title: seoTarget.title, description: seoTarget.description, path: pagePath, image: `${pagePath}/opengraph-image` }),
  other: citationMetaTags(citation),
};

const rows = compareHandrailOptions();
const [steel, aluminum, frpSquare, frpRound] = rows;
const spacing = COMPARISON_SPACING_MM.toLocaleString("en-US");
const zincMicrons = GALVANIZING_THICKNESS.find((item) => item.id === "3to6")!.microns;
const zincYears = (category: string) => {
  const life = galvanizingLife(category, zincMicrons);
  return `${Math.round(life.shortYears)}–${Math.round(life.longYears)} years`;
};

const systemTypes = [
  { type: "Welded steel pipe or tube", build: "Posts and rails welded into panels, then painted, powder coated or hot-dip galvanized.", fits: "Dry indoor plants, warehouses and edges exposed to vehicle knocks.", watch: "Field welds and cut ends need the coating repaired. Replacement in a live process area may need a hot-work permit." },
  { type: "Modular steel with clamp fittings", build: "Galvanized pipe joined by set-screw fittings or bolted sleeves.", fits: "Mezzanines, loading docks, roof edges and layouts that change.", watch: "Set screws need periodic checks, and the fittings must carry the same guard load as the pipe." },
  { type: "Steel pipe with a plastic sleeve", build: "Steel core inside a polyethylene cover, usually bright yellow.", fits: "Pedestrian routes indoors where repainting is the main cost.", watch: "The steel still carries the load, so water that gets under the sleeve is hidden from inspection." },
  { type: "Aluminum pipe or extrusion", build: "Mill-finish, anodized or powder-coated rails, welded or mechanically joined.", fits: "Outdoor walkways, ramps and washdown areas without strong alkalis or chlorides.", watch: "Welding lowers the strength of 6061-T6 beside the weld. Isolate it from steel supports in wet areas." },
  { type: "FRP (fiberglass) square or round tube", build: "Pultruded posts and rails with internal splices or molded fittings, cut and drilled cold.", fits: "Chemical plants, water and wastewater, coastal sites and areas near live electrical equipment.", watch: "Less stiff than steel, so post spacing and tube size are often set by deflection. Seal every cut and drilled edge." },
];

const environmentRows = [
  { situation: "Dry indoor plant, forklift traffic nearby", choice: "Steel", why: "Highest stiffness and it dents rather than cracks. A handrail is still not a vehicle barrier: separate the two." },
  { situation: "Acid, chloride or wastewater exposure", choice: "FRP", why: "No rust and no coating to repair. The resin is matched to the chemical, its concentration and temperature." },
  { situation: "Coastal or offshore walkway", choice: "FRP", why: `A 70 µm galvanized coating lasts about ${zincYears("C5")} in ISO 9223 category C5 by arithmetic; FRP has no zinc to lose.` },
  { situation: "Near switchgear, busbars or rail traction power", choice: "FRP", why: "The tube does not conduct. Metal fasteners and bases still need checking in the electrical design." },
  { situation: "Architectural or public-facing walkway", choice: "Aluminum", why: "Clean finishes and a wide choice of extruded shapes, at about one third of the weight of steel." },
  { situation: "Continuous heat above the resin limit, or a fire-rated route", choice: "Steel", why: "FRP strength and stiffness fall as temperature rises. Ask for resin data before using it on hot equipment." },
  { situation: "Roof or tank top with no crane or welding access", choice: "FRP or aluminum", why: "Lengths can be carried by hand and joined with hand tools." },
];

const mountings = [
  { name: "Top-mounted base plate", text: "The post stands on the deck and is bolted through a plate or molded foot. It is the easiest to install, but it takes walkway width and the anchors sit near the slab edge." },
  { name: "Side-mounted (fascia)", text: "The post is fixed to the edge beam or stringer. It keeps the full deck width clear and gives a longer bolt lever arm; the edge member has to resist the twist." },
  { name: "Socket or removable post", text: "The post drops into a fixed sleeve so a section can be lifted out for maintenance. The opening needs a chain, gate or other protection while the rail is out." },
  { name: "Wall-mounted handrail", text: "A single rail on brackets along a stair or corridor wall. OSHA asks for at least 2.25 in (57 mm) of finger clearance." },
];

// OSHA text checked 2026-12-21 at osha.gov, 29 CFR 1910.29(b), (f) and (k).
const oshaRows = [
  { part: "Guardrail top rail", dimension: "42 in ± 3 in (1,067 ± 76 mm) above the walking surface", load: "200 lb (890 N), outward or downward", clause: "1910.29(b)(1), (3)" },
  { part: "Midrail", dimension: "Midway between the top rail and the walking surface", load: "150 lb (667 N)", clause: "1910.29(b)(2), (5)" },
  { part: "Stair handrail", dimension: "30–38 in (760–970 mm) above the tread nosing; 2.25 in finger clearance", load: "200 lb (890 N)", clause: "1910.29(f)(1), (2), (7)" },
  { part: "Stair rail system", dimension: "At least 42 in (1,067 mm) above the nosing if installed on or after January 17, 2017; openings 19 in or less", load: "200 lb (890 N) on the top rail", clause: "1910.29(f)(1), (4), (7)" },
  { part: "Toe board", dimension: "At least 3.5 in (90 mm) high; gap below 0.25 in or less", load: "50 lb (222 N)", clause: "1910.29(k)(1)" },
];

const faqs = [
  { question: "What are the different types of industrial handrail systems?", answer: "By material, the common types are welded steel, modular steel pipe with clamp fittings, steel pipe with a plastic sleeve, aluminum, and FRP (fiberglass). By mounting, they are top-mounted, side-mounted, socketed or wall-mounted. Material is normally chosen from the exposure, and mounting from the deck edge and the clear width." },
  { question: "What are the OSHA requirements for industrial stair handrails?", answer: "Under 29 CFR 1910.29(f), a stair handrail is 30 to 38 in above the leading edge of the tread, has at least 2.25 in of finger clearance and withstands 200 lb. A stair rail system installed on or after January 17, 2017 is at least 42 in high, so new stairs with an open side usually need a 42 in stair rail plus a separate handrail at 30 to 38 in." },
  { question: "Which standards apply to industrial handrails?", answer: "In the United States, OSHA 1910.28 and 1910.29 cover general industry, and the IBC with ASCE 7 covers buildings. EN ISO 14122-3 covers permanent access to machinery in Europe and the UK. Canada uses the National Building Code Article 4.1.5.14 and Australia uses AS 1657. The authority for the site decides which one governs." },
  { question: "Is FRP handrail as strong as steel handrail?", answer: `In the comparison on this page, a 50 × 50 × 6.4 mm FRP post reaches ${frpSquare.strengthRatio.toFixed(1)} times the 200 lb OSHA load at its base before the characteristic strength, against ${steel.strengthRatio.toFixed(1)} for 1½ in Schedule 40 steel pipe at yield. It moves more: about ${Math.round(frpSquare.oshaDeflectionMm)} mm against ${Math.round(steel.oshaDeflectionMm)} mm. FRP also breaks without yielding, so designers keep a larger margin.` },
  { question: "How far apart should industrial handrail posts be?", answer: "OSHA 1910.29 sets no maximum post spacing; the rail has to carry the load at the spacing used. EN ISO 14122-3 limits it to 1,500 mm. The F1 catalog FRP systems also list 1,500 mm as the maximum. Closer spacing reduces rail deflection but does not reduce the moment from a point load at one post." },
  { question: "Which industrial handrail material costs least?", answer: "Painted steel usually has the lowest purchase price, but quotes should be compared as installed cost plus coating repairs, access and shutdowns over the service period. In dry indoor areas steel often stays cheapest. In corrosive or hard-to-reach areas the repainting cost can reverse the order. Use your own quotes in a life-cycle calculation." },
];

const cell = "px-[14px] py-[12px] align-top text-t2";
const head = `${cell} font-semibold text-t1`;
const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";
const wrap = "overflow-x-auto rounded-card border border-border-default bg-white";

function DataTable({ caption, headings, body, minWidth }: { caption: string; headings: readonly string[]; body: readonly (readonly string[])[]; minWidth: string }) {
  return (
    <div className={wrap}>
      <table className={`w-full ${minWidth} border-collapse text-left text-f14 leading-golden`}>
        <caption className="sr-only">{caption}</caption>
        <thead><tr className="border-b border-border-default bg-bg2">{headings.map((label) => <th key={label} scope="col" className={head}>{label}</th>)}</tr></thead>
        <tbody>{body.map(([first, ...rest]) => <tr key={first} className="border-b border-border-default last:border-b-0"><th scope="row" className={head}>{first}</th>{rest.map((value, index) => <td key={headings[index + 1]} className={cell}>{value}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function IndustrialHandrailSystemsPage() {
  const comparisonBody = [
    ["Post and rail tube", ...rows.map((row) => row.tube)],
    ["Material basis", ...rows.map((row) => row.basis)],
    ["Tube weight", ...rows.map((row) => `${row.kgPerM.toFixed(2)} kg/m`)],
    ["Weight per meter of run", ...rows.map((row) => `${row.runKgPerM.toFixed(1)} kg`)],
    ["Post stress, OSHA 200 lb", ...rows.map((row) => `${Math.round(row.oshaStressMPa)} MPa`)],
    ["Strength ÷ stress", ...rows.map((row) => row.strengthRatio.toFixed(1))],
    ["Deflection, OSHA 200 lb", ...rows.map((row) => `${Math.round(row.oshaDeflectionMm)} mm`)],
    ["Deflection, EN ISO 14122-3 (limit 30 mm)", ...rows.map((row) => `${Math.round(row.isoDeflectionMm)} mm${row.isoDeflectionMm > 30 ? ", over the limit" : ""}`)],
  ];
  const keyFacts = [
    { label: "What it is", value: "An industrial handrail system is the posts, top rail, midrail, toe board, fittings and bases that protect people on platforms, walkways, mezzanines and stairs in a plant." },
    { label: "Steel", value: "Stiffest and usually cheapest to buy. Choose it for dry indoor areas and places exposed to knocks; plan for coating repairs elsewhere." },
    { label: "Aluminum", value: `The same pipe size weighs about one third as much as steel (${aluminum.kgPerM.toFixed(2)} against ${steel.kgPerM.toFixed(2)} kg/m) but deflects about three times as far.` },
    { label: "FRP (fiberglass)", value: `Does not rust or conduct electricity. A 50 mm square-tube system weighs about ${frpSquare.runKgPerM.toFixed(1)} kg per meter of run, against ${steel.runKgPerM.toFixed(1)} kg for steel pipe.` },
    { label: "OSHA basics", value: "Guardrail top rail at 42 in ± 3 in with a 200 lb load; stair handrail at 30–38 in; toe board at least 3.5 in high (29 CFR 1910.29)." },
  ];

  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "TechArticle", headline: seoTarget.title, description: seoTarget.description, datePublished: publishedAt, dateModified: updatedAt, url: absoluteUrl(pagePath), image: absoluteUrl("/images/f1-photos/frp-factory-access-staircase-hero.webp"), author: { "@id": "https://www.f1composite.com/#organization" }, publisher: { "@id": "https://www.f1composite.com/#organization" }, about: ["Industrial handrail systems", "Industrial guardrails", "FRP handrail"], citation: ["https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.29", "https://www.iso.org/standard/61282.html"] }} />
    <PageHeader
      updated={updatedAt}
      tag="Handrail selection"
      title="Industrial handrail systems: steel, aluminum and FRP compared"
      description="Choose an industrial handrail by exposure, stiffness, weight and mounting. The comparison puts four common post-and-rail tubes under the same guard load, then lists the OSHA dimensions the finished system has to meet."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Technology", href: "/technology" }, { label: "Industrial handrail systems" }]}
      figure={
        <Figure number={1} title="FRP handrail on a factory stair and platform" note="Project photo" caption="Square-tube posts, top rail and midrail, side-mounted to the stringers and platform beams in the F1 plant in Chongqing." bleed>
          <div className="relative aspect-[4/3]">
            <Image src="/images/f1-photos/frp-factory-access-staircase-hero.webp" alt="Industrial handrail system in orange square FRP tube along a factory access stair and raised platform" fill sizes="(max-width: 1023px) 94vw, 44vw" className="object-cover object-[50%_48%]" preload />
          </div>
        </Figure>
      }
    />
    <PageNav items={[{ id: "key-facts", label: "Short answer" }, { id: "types", label: "Types" }, { id: "comparison", label: "Comparison" }, { id: "by-environment", label: "By environment" }, { id: "mounting", label: "Mounting" }, { id: "osha", label: "OSHA dimensions" }, { id: "faq", label: "FAQ" }]} />
    <KeyFacts
      title="Which industrial handrail system should you choose?"
      summary="Use steel where the area is dry and knocks are likely, aluminum where low weight and appearance matter, and FRP where corrosion, electrical hazard or repainting access drives the decision. All of them must meet the same height and load rules as a complete system, including posts, fittings, bases and anchors."
      facts={keyFacts}
    />
    <PageSection id="types" title="Types of industrial handrail systems" tone="muted">
      <DataTable caption="Types of industrial handrail systems by material" minWidth="min-w-[860px]" headings={["System", "How it is built", "Where it fits", "What to watch"]} body={systemTypes.map((row) => [row.type, row.build, row.fits, row.watch])} />
      <p className="mt-[16px] max-w-[900px] text-f16 leading-golden text-t2">F1 Composite supplies the FRP type only. Tube sizes, fittings and kick plates are on the <Link href="/products/frp-handrail-systems" className={link}>fiberglass handrail systems</Link> page.</p>
    </PageSection>
    <PageSection id="comparison" title="Steel, aluminum and FRP handrail under the same load" intro={`Each system uses the same tube for posts, top rail and midrail, with posts at ${spacing} mm. The OSHA case is 200 lb (890 N) at a 1,067 mm rail; the EN ISO 14122-3 case is 300 N per meter of post spacing at 1,100 mm.`}>
      <DataTable caption="Calculated weight, stress and deflection of steel, aluminum and FRP handrail" minWidth="min-w-[860px]" headings={["Property", ...rows.map((row) => row.label)]} body={comparisonBody} />
      <div className="mt-[16px] max-w-[900px] space-y-[12px] text-f16 leading-golden text-t2">
        <p><strong className="text-t1">Stiffness decides more often than strength.</strong> Every option carries the 200 lb load below its characteristic strength, but deflection runs from {Math.round(steel.oshaDeflectionMm)} mm for steel to {Math.round(frpRound.oshaDeflectionMm)} mm for the FRP round tube. Under EN ISO 14122-3 the 50 × 5 mm FRP round tube exceeds the 30 mm limit at this spacing, so machinery access to that standard calls for the square tube, a larger round tube or test evidence.</p>
        <p><strong className="text-t1">Method.</strong> Posts are cantilevers fixed at the base and the top rail spans simply between them. Base plates, anchors and fittings add movement that is not included. &ldquo;Strength ÷ stress&rdquo; uses yield for metals and the EN 13706 E23 minimum for FRP; it is a comparison, not a design check with load and resistance factors. Welded aluminum has a lower value beside the weld. Weights are calculated from the nominal section and material density (1.9 g/cm³ for FRP), so they can differ from catalog weights. Weight per meter covers tube only, one post and two rails.</p>
        <p>Run your own height, spacing and tube in the <Link href="/tools/handrail-load-calculator" className={link}>FRP handrail load calculator</Link>, which applies the design factors and returns the anchor reactions.</p>
      </div>
    </PageSection>
    <PageSection id="by-environment" title="Choose the handrail material by environment" tone="muted">
      <DataTable caption="Industrial handrail material by environment" minWidth="min-w-[680px]" headings={["Situation", "Usually", "Why"]} body={environmentRows.map((row) => [row.situation, row.choice, row.why])} />
      <p className="mt-[16px] max-w-[900px] text-f14 leading-golden text-t2">Galvanizing estimate: {zincMicrons} µm ISO 1461 minimum mean coating for steel over 3 mm up to 6 mm thick, divided by the ISO 9223 first-year zinc rate. The same coating gives about {zincYears("C4")} in category C4. It is a screening figure, not a guaranteed life. Compare whole-life cost with your own quotes in the <Link href="/tools/frp-life-cycle-cost-calculator" className={link}>FRP vs steel life-cycle cost calculator</Link>.</p>
    </PageSection>
    <PageSection id="mounting" title="Four ways to mount an industrial handrail">
      <ul className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        {mountings.map((item) => <li key={item.name} className="rounded-card border border-border-default bg-white p-[20px]"><h3 className="text-f16 font-bold text-t1">{item.name}</h3><p className="mt-[8px] text-f14 leading-golden text-t2">{item.text}</p></li>)}
      </ul>
      <p className="mt-[16px] max-w-[900px] text-f16 leading-golden text-t2">Whichever is used, the base has to pass the full post moment into the structure: 890 N at 1,067 mm is about 0.95 kN·m before any load factor. For FRP, see <Link href="/resources/blog/how-to-install-frp-handrail" className={link}>how to install FRP handrail</Link>.</p>
    </PageSection>
    <PageSection id="osha" title="OSHA handrail and guardrail dimensions for industrial sites" tone="muted" intro="General industry values from 29 CFR 1910.29. They apply to the finished system in any material.">
      <DataTable caption="OSHA 1910.29 guardrail, handrail, stair rail and toe board requirements" minWidth="min-w-[760px]" headings={["Part", "Dimension", "Load without failure", "Clause"]} body={oshaRows.map((row) => [row.part, row.dimension, row.load, row.clause])} />
      <p className="mt-[16px] max-w-[900px] text-f14 leading-golden text-t2">Source: <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.29" target="_blank" rel="noopener noreferrer" className={link}>OSHA 1910.29</a>. For IBC, EN ISO 14122-3, UK and Canadian values see the <Link href="/products/frp-handrail-systems#code-requirements" className={link}>handrail loads and heights by code</Link>, or the clause notes in <Link href="/resources/blog/frp-handrail-guardrail-requirements-osha-ibc-iso-14122" className={link}>guardrail requirements under OSHA, IBC and ISO 14122-3</Link>.</p>
    </PageSection>
    <PageSection id="faq" title="Frequently asked questions"><FAQList items={faqs} /></PageSection>
    <ArticleCitationBlock variant="standalone" {...citation} />
    <RelatedLinks background="white" groups={[
      { title: "FRP handrail", links: [{ href: "/products/frp-handrail-systems", label: "Fiberglass handrail systems" }, { href: "/tools/handrail-load-calculator", label: "Handrail load calculator" }, { href: "/resources/blog/how-to-install-frp-handrail", label: "FRP handrail installation" }] },
      { title: "Complete access", links: [{ href: "/products/frp-access-platforms-stairs", label: "FRP access platforms and stairs" }, { href: "/products/frp-ladders", label: "Fiberglass fixed ladders" }, { href: "/products/frp-stair-treads", label: "FRP stair treads" }] },
      { title: "Material choice", links: [{ href: "/technology/frp-vs-traditional-materials", label: "FRP vs steel, aluminum and concrete" }, { href: "/technology/frp-vs-steel-gratings", label: "FRP vs steel grating" }, { href: "/applications/frp-chemical-plant-platforms", label: "Chemical plant platforms" }] },
    ]} />
    <InnerCTA title="Compare an FRP handrail with your steel or aluminum design" text="Send the layout, rail height, governing standard, exposure and destination." />
  </>;
}
