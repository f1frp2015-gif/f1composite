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
import { DEFLECTION_RATIO, SCREENING_WIDTHS_FT, screenGirders } from "@/lib/pedestrianBridgeScreening";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";

const pagePath = "/technology/prefabricated-pedestrian-bridge";
const seoTarget = getSeoQueryTarget(pagePath);
const publishedAt = "2026-12-21";
const updatedAt = "2026-12-21";
const heroImage = "/images/industries/frp-infrastructure-pedestrian-bridge.webp";
const forestGuide = "https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm06232824/page03.htm";
const wisdotManual = "https://wisconsindot.gov/dtsdManuals/strct/manuals/bridge/ch37.pdf";
const aashtoDraft = "https://www.dot.state.oh.us/Divisions/Engineering/Structures/News%20Document/LRFD%20Ped%20Bridge%20Transmittal%20Version.doc";
const forestVibration = "https://www.fs.usda.gov/t-d/pubs/htmlpubs/htm06232824/page12.htm";
const citation: CitationInput = {
  title: "Prefabricated pedestrian bridges: materials, spans, loads and delivery",
  path: pagePath,
  authorName: "F1 Composite",
  publishedAt,
};

export const metadata: Metadata = {
  ...buildPageMetadata({ title: seoTarget.title, description: seoTarget.description, path: pagePath, image: `${pagePath}/opengraph-image` }),
  other: citationMetaTags(citation),
};

const girders = screenGirders();
const feet = (meters: number) => Math.floor(meters / 0.3048);
const longest = Math.max(...girders.flatMap((row) => row.spansM));

const materials = [
  { name: "Steel truss", spans: "About 20 to 250 ft (6 to 76 m)", fits: "Long clear spans, vehicles, city and highway crossings", watch: "Heavy lifts; coating or weathering steel has to suit salt and standing moisture" },
  { name: "FRP (fiberglass) truss or beam", spans: "About 10 to 100 ft (3 to 30 m)", fits: "Trails, parks, coastal and wet sites, places a crane cannot reach", watch: "Lower stiffness, so deflection and vibration set the size; check vehicle and snow loads early" },
  { name: "Aluminum truss", spans: "Short to medium; confirm with the supplier", fits: "Marinas, gangways and sites that need a light, rust-free unit", watch: "Weld zones are weaker; isolate it from steel and wet concrete" },
  { name: "Timber (glulam or sawn)", spans: "Short to medium; confirm with the supplier", fits: "Parks and trails where a wood look and a low purchase price matter", watch: "Decay at bearings and joints; deck boards need replacing" },
  { name: "Precast concrete", spans: "Short to medium; confirm with the supplier", fits: "Permanent crossings with truck and crane access", watch: "Weight drives the foundations, transport and crane size" },
];

const delivery = [
  { name: "Fully assembled", text: "One lift onto prepared supports and the shortest time on site. The bridge must fit the road route, and the crane must reach the seat with the full weight." },
  { name: "Two or three modules", text: "Sections are bolted together beside the crossing, then lifted. Splice positions follow the truck length, so agree them before design is finished." },
  { name: "Kit of parts", text: "Trusses or individual members are carried in and bolted together. It suits trails without truck access. The US Forest Service trail bridge guide reports that FRP spans up to 40 ft can usually be built in less than a day by as few as three workers." },
];

const loads = [
  { item: "Pedestrian load", value: "90 psf (4.3 kPa)", note: "Uniform load, placed for the worst effect; no dynamic allowance" },
  { item: "Maintenance vehicle, clear width under 7 ft", value: "None required", note: "Applies unless the owner asks for one" },
  { item: "Maintenance vehicle, 7 to 10 ft", value: "H5 truck, 10,000 lb", note: "Unless fixed barriers keep vehicles off; not combined with the pedestrian load" },
  { item: "Maintenance vehicle, over 10 ft", value: "H10 truck, 20,000 lb", note: "Same conditions" },
  { item: "Vertical natural frequency", value: "Above 3.0 Hz without live load", note: "Otherwise a dynamic study. The Forest Service guide advises 5 Hz for light, flexible bridges" },
  { item: "Lateral natural frequency", value: "Above 1.3 Hz", note: "Matters for narrow, light bridges" },
];

const scope = [
  { item: "Trusses or girders, cross-members, bracing", usual: "Included" },
  { item: "Deck", usual: "Usually included; confirm the material, slip surface and fixings" },
  { item: "Railings", usual: "Usually included; confirm the height, infill and code" },
  { item: "Stamped calculations and drawings", usual: "Varies; name the state or country of registration" },
  { item: "Bearings and anchor bolts", usual: "Varies; the anchors are often installed by others" },
  { item: "Abutments, geotechnical and hydraulic work", usual: "Normally excluded" },
  { item: "Freight, unloading, crane and assembly", usual: "Normally quoted separately" },
];

const checklist = [
  ["Clear span and bearing length", "Measure support to support, not only the width of the water or gap."],
  ["Clear width", "The 7 ft and 10 ft steps change the vehicle load, and with it the price."],
  ["Users", "Walkers, cycles, horses, mowers, ambulances: list the heaviest axle load."],
  ["Site actions", "Wind, snow, flood level and debris, earthquake zone."],
  ["Deck and railing", "Slip resistance, accessibility, snow clearing, railing height and openings."],
  ["Access", "Largest truck, crane position, and the last stretch if parts are carried in."],
  ["Exposure and life", "Salt, spray, shade, chemicals and the inspection plan."],
  ["Responsibilities", "Who designs the foundations, stamps the drawings and accepts the finished bridge."],
] as const;

const faqs = [
  { question: "What is a prefabricated pedestrian bridge?", answer: "It is a footbridge whose main structure is made in a factory and delivered as one unit, a few modules or a bolted kit. The foundations are built on site beforehand. Steel trusses are the most common type; FRP, aluminum, timber and precast concrete are also used." },
  { question: "How much does a prefabricated pedestrian bridge cost?", answer: "Price depends mainly on span, width, vehicle load, deck and access, so a figure per square foot from another site is a weak guide. The US Forest Service trail bridge guide says FRP bridges cost about as much as equivalent steel bridges and almost twice as much as timber, and that installation can reach 50 to 70 percent of the total at remote sites. Its dollar figures are old. Compare installed quotes for the same scope." },
  { question: "How long can a prefabricated pedestrian bridge span?", answer: "US suppliers publish single spans to about 250 ft for steel trusses and about 100 ft for FRP trusses. Longer crossings use intermediate piers. The practical limit at a site is often the truck route or crane rather than the bridge type." },
  { question: "How long does installation take?", answer: "With finished foundations and good access, setting a complete bridge can take hours to a few days. Design, approvals, fabrication and foundations take most of the schedule. Ask for the time from approved drawings to dispatch, because that is when fabrication starts." },
  { question: "Can a prefabricated footbridge carry vehicles?", answer: "Only if it is designed for them. Under the AASHTO pedestrian guide, bridges 7 to 10 ft wide are checked for a 10,000 lb truck and wider bridges for a 20,000 lb truck, unless fixed barriers keep vehicles off. An owner can ask for a heavier vehicle." },
  { question: "Does F1 Composite supply complete prefabricated bridges?", answer: "We supply the FRP parts: pultruded beams, tubes, deck panels and railing members, cut and drilled to the bridge drawings and marked for assembly. The bridge builder or project engineer provides the stamped design, foundations and installation unless the quotation says otherwise." },
];

const cell = "px-[14px] py-[12px] align-top text-t2";
const head = `${cell} font-semibold text-t1`;
const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";

function DataTable({ caption, headings, body, minWidth }: { caption: string; headings: readonly string[]; body: readonly (readonly string[])[]; minWidth: string }) {
  return (
    <div className="overflow-x-auto rounded-card border border-border-default bg-white">
      <table className={`w-full ${minWidth} border-collapse text-left text-f14 leading-golden`}>
        <caption className="sr-only">{caption}</caption>
        <thead><tr className="border-b border-border-default bg-bg2">{headings.map((label) => <th key={label} scope="col" className={head}>{label}</th>)}</tr></thead>
        <tbody>{body.map(([first, ...rest]) => <tr key={first} className="border-b border-border-default last:border-b-0"><th scope="row" className={head}>{first}</th>{rest.map((value, index) => <td key={headings[index + 1]} className={cell}>{value}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function PrefabricatedPedestrianBridgePage() {
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "TechArticle", headline: seoTarget.title, description: seoTarget.description, datePublished: publishedAt, dateModified: updatedAt, url: absoluteUrl(pagePath), image: absoluteUrl(heroImage), author: { "@id": "https://www.f1composite.com/#organization" }, publisher: { "@id": "https://www.f1composite.com/#organization" }, about: ["Prefabricated pedestrian bridge", "Footbridge", "FRP pedestrian bridge"], citation: [wisdotManual, aashtoDraft, forestGuide] }} />
    <PageHeader
      updated={updatedAt}
      tag="Bridge planning"
      title="Prefabricated pedestrian bridges: materials, spans and delivery"
      description="Compare steel, FRP, aluminum, timber and concrete footbridges by span, site access and upkeep. Then check the design loads, what a quote normally leaves out, and how far FRP beams reach before a truss is needed."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Technology", href: "/technology" }, { label: "Prefabricated pedestrian bridges" }]}
      figure={
        <Figure number={1} title="Beam-type footbridge" note="Concept image" caption="Factory-made girders with bolted splices, deck and railing, set on concrete abutments. The image does not show a completed F1 project." bleed>
          <div className="relative aspect-[4/3]">
            <Image src={heroImage} alt="Prefabricated pedestrian bridge with gray girders, bolted splices and yellow railing posts spanning a river" fill sizes="(max-width: 1023px) 94vw, 44vw" className="object-cover object-[35%_50%]" preload />
          </div>
        </Figure>
      }
    />
    <PageNav items={[{ id: "key-facts", label: "Short answer" }, { id: "materials", label: "Materials" }, { id: "spans", label: "FRP spans" }, { id: "delivery", label: "Delivery" }, { id: "loads", label: "Design loads" }, { id: "quote-scope", label: "Quote scope" }, { id: "checklist", label: "Checklist" }, { id: "faq", label: "FAQ" }]} />
    <KeyFacts
      title="Which prefabricated pedestrian bridge should you choose?"
      summary="Choose a steel truss for long spans or vehicles, FRP where corrosion or poor access drives the decision, and timber where a low purchase price matters more than upkeep. In every case the factory-made part is only the superstructure: foundations, approvals and lifting still have to be planned."
      facts={[
        { label: "What it is", value: "A footbridge built in a factory and delivered whole, in modules or as a bolted kit, then set on foundations made on site." },
        { label: "Published spans", value: "Up to about 250 ft (76 m) for steel trusses and about 100 ft (30 m) for FRP trusses from US suppliers." },
        { label: "Basic load", value: "90 psf (4.3 kPa) of pedestrians under the AASHTO guide, plus a truck check from 7 ft of clear width." },
        { label: "FRP beam limit", value: `Two catalog FRP I-beams reach about ${longest.toFixed(1)} m (${feet(longest)} ft) at 4 ft of deck width. Beyond that, use a truss, more girders or a deeper custom section.` },
        { label: "Usually extra", value: "Foundations, geotechnical work, freight, crane and assembly." },
      ]}
    />
    <PageSection id="materials" title="Prefabricated footbridge materials compared" tone="muted">
      <DataTable caption="Prefabricated pedestrian bridge materials compared" minWidth="min-w-[820px]" headings={["Type", "Typical single span", "Where it fits", "What to watch"]} body={materials.map((row) => [row.name, row.spans, row.fits, row.watch])} />
      <p className="mt-[16px] max-w-[900px] text-f16 leading-golden text-t2">Steel and FRP ranges are what US bridge suppliers published in December 2026, not limits of the material. FRP has about a quarter of the density of steel, but it is also less stiff and needs larger sections, so compare the total lifting weight in each quote. The Forest Service gives a <a href={forestGuide} target="_blank" rel="noopener noreferrer" className={link}>cost comparison of FRP, steel and timber trail bridges</a>. For FRP trusses, joints and vibration, see the <Link href="/applications/frp-pedestrian-bridge-superstructures" className={link}>FRP pedestrian bridge specification guide</Link>.</p>
    </PageSection>
    <PageSection id="spans" title="How far can FRP beams span before you need a truss?" intro={`Longest simple span for two catalog I-beams sharing a 90 psf pedestrian load, with deflection kept to span/${DEFLECTION_RATIO}.`}>
      <DataTable caption="Longest span of a two-girder FRP footbridge by girder and deck width" minWidth="min-w-[560px]" headings={["Two girders, mm", ...SCREENING_WIDTHS_FT.map((width) => `${width} ft (${(width * 0.3048).toFixed(1)} m) deck`)]} body={girders.map((row) => [row.model, ...row.spansM.map((span) => `${span.toFixed(1)} m (${feet(span)} ft)`)])} />
      <div className="mt-[16px] max-w-[900px] space-y-[12px] text-f16 leading-golden text-t2">
        <p><strong className="text-t1">Stiffness is the limit.</strong> Deflection stops every row before bending or shear strength does. That is why longer FRP footbridges use trusses as deep as the railing: depth adds stiffness with little material.</p>
        <p><strong className="text-t1">Method.</strong> Simply supported girders, EN 13706 E23 minimum stiffness, shear deflection included, live-load factor 1.75 on strength. Dead load, vehicles, vibration, lateral stability and connections are not included, so the usable span can be shorter. Treat it as a first screen, not a design.</p>
        <p>Try another section or limit in the <Link href="/frp-profile-calculator" className={link}>FRP profile calculator</Link>. For load paths and vibration, see the <Link href="/case-studies/beam-bridge" className={link}>beam bridge design guide</Link>.</p>
      </div>
    </PageSection>
    <PageSection id="delivery" title="Three ways a prefabricated bridge arrives" tone="muted">
      <ul className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
        {delivery.map((item) => <li key={item.name} className="rounded-card border border-border-default bg-white p-[20px]"><h3 className="text-f16 font-bold text-t1">{item.name}</h3><p className="mt-[8px] text-f14 leading-golden text-t2">{item.text}</p></li>)}
      </ul>
      <p className="mt-[16px] max-w-[900px] text-f16 leading-golden text-t2">A real example of the module approach is the all-FRP truss footbridge in Pengshui, China, which was made in three sections and assembled on site. Read the <Link href="/resources/blog/china-first-all-composite-truss-bridge-pengshui" className={link}>Pengshui bridge account</Link>.</p>
    </PageSection>
    <PageSection id="loads" title="Design loads for a prefabricated pedestrian bridge" intro="US starting values from the AASHTO LRFD Guide Specifications for the Design of Pedestrian Bridges. The owner's adopted edition and local rules govern.">
      <DataTable caption="AASHTO pedestrian bridge loads and frequency limits" minWidth="min-w-[720px]" headings={["Item", "Value", "Note"]} body={loads.map((row) => [row.item, row.value, row.note])} />
      <p className="mt-[16px] max-w-[900px] text-f14 leading-golden text-t2">Sources: loads and vehicles, <a href={wisdotManual} target="_blank" rel="noopener noreferrer" className={link}>WisDOT Bridge Manual, chapter 37</a>; 3.0 and 1.3 Hz limits, the <a href={aashtoDraft} target="_blank" rel="noopener noreferrer" className={link}>2009 AASHTO guide draft posted by Ohio DOT</a>; 5 Hz advice, the <a href={forestVibration} target="_blank" rel="noopener noreferrer" className={link}>US Forest Service guide to FRP trail bridges</a>. The deflection limit differs between editions and owners, so state it in the inquiry; L/500 is used in the span table above. Wind, snow, flood and earthquake loads depend on the site.</p>
    </PageSection>
    <PageSection id="quote-scope" title="What a prefabricated bridge quote includes" tone="muted" intro="Scopes differ between suppliers. Settle these lines before comparing prices.">
      <DataTable caption="Usual scope of a prefabricated pedestrian bridge quotation" minWidth="min-w-[560px]" headings={["Item", "Usual position"]} body={scope.map((row) => [row.item, row.usual])} />
      <p className="mt-[16px] max-w-[900px] text-f16 leading-golden text-t2">F1 Composite works at the component level. We supply <Link href="/products/fiberglass-structural-shapes" className={link}>FRP structural shapes</Link>, <Link href="/products/frp-deck-panels" className={link}>deck panels</Link> and <Link href="/products/frp-handrail-systems" className={link}>railing members</Link> to bridge builders, cut and drilled to their drawings.</p>
    </PageSection>
    <PageSection id="checklist" title="Checklist before you ask for prices">
      <ol className="grid grid-cols-1 gap-x-[32px] md:grid-cols-2">
        {checklist.map(([name, text]) => <li key={name} className="border-b border-border-default py-[14px]"><h3 className="text-f16 font-bold text-t1">{name}</h3><p className="mt-[4px] text-f14 leading-golden text-t2">{text}</p></li>)}
      </ol>
    </PageSection>
    <PageSection id="faq" title="Frequently asked questions" tone="muted"><FAQList items={faqs} /></PageSection>
    <ArticleCitationBlock variant="standalone" {...citation} />
    <RelatedLinks background="white" groups={[
      { title: "FRP bridges", links: [{ href: "/applications/frp-pedestrian-bridge-superstructures", label: "FRP pedestrian bridges" }, { href: "/applications/frp-bridge-deck-panels", label: "FRP bridge deck panels" }, { href: "/case-studies/beam-bridge", label: "Beam bridge design guide" }] },
      { title: "Components", links: [{ href: "/products/fiberglass-structural-shapes/frp-i-beam", label: "FRP I-beams" }, { href: "/products/fiberglass-structural-shapes/frp-square-tube", label: "Fiberglass square tube" }, { href: "/products/frp-deck-panels", label: "FRP deck panels" }] },
      { title: "Material choice", links: [{ href: "/technology/frp-vs-traditional-materials", label: "FRP vs steel, aluminum and concrete" }, { href: "/technology/industrial-handrail-systems", label: "Industrial handrail systems compared" }, { href: "/frp-span-tables", label: "FRP span tables" }] },
    ]} />
    <InnerCTA title="Need FRP members for a footbridge design?" text="Send the span, width, loads, drawings and destination. We quote the members, deck and railing parts." />
  </>;
}
