import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import KeyFacts from "@/components/sections/KeyFacts";
import RelatedLinks from "@/components/sections/RelatedLinks";
import ArticleCitationBlock from "@/components/sections/ArticleCitationBlock";
import InnerCTA from "@/components/sections/InnerCTA";
import FAQDisclosure from "@/components/ui/FAQDisclosure";
import JsonLd from "@/components/seo/JsonLd";
import { supplyTerms, weeks } from "@/content/data/company";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { citationMetaTags, type CitationInput } from "@/lib/citation";
import { absoluteUrl, buildPageMetadata, orgRef, websiteRef } from "@/lib/seo";

const pagePath = "/technology/prefabricated-frp-structures";
const seoTarget = getSeoQueryTarget(pagePath);
const publishedAt = "2026-12-26";
const updatedAt = "2026-12-26";

const citation: CitationInput = {
  title: "Prefabricated FRP structures: materials, delivery scopes, shipping & assembly",
  path: pagePath,
  authorName: "F1 Composite",
  publishedAt,
};

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: seoTarget.title,
    description: seoTarget.description,
    path: pagePath,
    image: `${pagePath}/opengraph-image`,
  }),
  other: citationMetaTags(citation),
};

const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";
const cell = "px-[12px] py-[10px] align-top";

const materialMatrix = [
  {
    material: "Pultruded FRP bolted kit",
    mass: "Lightest structural corrosion-resistant option (~1/4 density of steel)",
    hotWork: "None — cold bolted assembly with hand tools",
    corrosion: "Excellent in marine, chemical, wastewater & cooling towers (vinyl ester for harsh acids)",
    fireLimit: "Combustible; FR resin achieves surface flame class, not A1 non-combustibility",
    stiffnessNote: "Lower modulus (23 GPa E23); design for deflection and bolted joint bearing",
  },
  {
    material: "Welded / bolted carbon steel",
    mass: "Heavy (7,850 kg/m³); crane required for most frames",
    hotWork: "Field welding common unless shop-welded & bolted",
    corrosion: "Needs galvanizing/paint + recoating cycle in C4/C5 or chemical zones",
    fireLimit: "Non-combustible (A1); loses ~half yield strength at 600 °C",
    stiffnessNote: "Highest stiffness-per-dollar (~210 GPa); beats FRP in dry indoor C2/C3 bays",
  },
  {
    material: "Modular aluminum frame",
    mass: "Light (2,700 kg/m³); easy hand handling",
    hotWork: "Usually bolted or T-slot; welding needs skilled TIG/MIG",
    corrosion: "Pits in chlorides, strong alkalis and galvanic steel contact",
    fireLimit: "Non-combustible (A1); melts near 580 °C",
    stiffnessNote: "3× stiffer than E23 FRP (~70 GPa); higher material cost in large structural spans",
  },
  {
    material: "Precast reinforced concrete",
    mass: "Heaviest; heavy crane and specialized trucking",
    hotWork: "None; grouted joints and lifting inserts",
    corrosion: "Durable if dense & low-chloride; rebar corrodes once chlorides penetrate cover",
    fireLimit: "Non-combustible (A1); highest fire endurance",
    stiffnessNote: "Best for ground-level utility vaults, heavy foundations and long-life piers",
  },
  {
    material: "Engineered timber / glulam",
    mass: "Light–moderate; easy field cuts",
    hotWork: "None — mechanical fasteners and steel brackets",
    corrosion: "Rots, warps and degrades under continuous wet/chemical splash unless treated",
    fireLimit: "Combustible; predictable char rate (~0.65 mm/min softwood)",
    stiffnessNote: "Strong architectural aesthetics; poor fit for harsh wet industrial chemicals",
  },
] as const;

const deliveryLevels = [
  {
    level: "Level 1 · Stock lengths",
    what: `Standard ${supplyTerms.standardLengthM} m pultruded profiles, panel grating and loose hardware shipped bulk.`,
    fit: "Distributors and local fabricators with in-house cutting, drilling and drawing teams.",
    f1Role: "Supplied directly by F1 Composite",
  },
  {
    level: "Level 2 · Cut-and-drilled marked kit",
    what: "Members pre-cut, pre-drilled and tagged against the approved BOM and assembly drawing; ships flat-packed in containers.",
    fit: "Export projects, chemical plants and live shutdowns wanting fast cold assembly with low freight volume.",
    f1Role: "Core F1 export scope (produced to approved drawing)",
  },
  {
    level: "Level 3 · Shop sub-assemblies",
    what: "Trial-fitted stair flights, handrail bays or small frames shipped partially bolted on skids or flat-racks.",
    fit: "Domestic or short-haul sites minimizing crane/rigging window where freight volume is secondary.",
    f1Role: "By project agreement (freight & container-envelope checked first)",
  },
  {
    level: "Level 4 · Turnkey crane-set building",
    what: "Stamped PE structural design, foundations, site erection, anchors, electrical fit-out and commissioning.",
    fit: "Owners buying a single-source local EPC contract.",
    f1Role: "Outside standard F1 export scope; handled by local EPC / engineer of record",
  },
] as const;

const archetypes = [
  { title: "Work platforms & mezzanines", href: "/products/frp-access-platforms-stairs", note: "Raised grating decks, framing, handrails and crossovers around pumps, tanks and valves." },
  { title: "Industrial stairs & towers", href: "/products/frp-stairs", note: "Channel or I-beam stringers, treads and multi-flight landings checked across OSHA, ISO and AS codes." },
  { title: "Fixed vertical ladders", href: "/products/frp-ladders", note: "Side rails, fluted rungs, brackets and optional cage components for tanks and roofs." },
  { title: "Industrial handrail runs", href: "/products/frp-handrail-systems", note: "Square and round pultruded guardrail kits assembled without welding." },
  { title: "Pedestrian footbridges", href: "/technology/prefabricated-pedestrian-bridge", note: "Cross-material bridge comparison, deck sections and screening spans." },
  { title: "Cooling-tower framing", href: "/applications/frp-cooling-tower-profiles", note: "Wet/chlorinated column, brace, deck and louver support profiles." },
] as const;

const faqItems = [
  {
    question: "What is a prefab structure in industrial construction?",
    answer:
      "A prefab (prefabricated) structure is engineered and fabricated off-site—cut, drilled, part-marked or sub-assembled—so site crews bolt or crane it into place rapidly instead of welding and painting from raw stock. In corrosive plants, modular bolted FRP kits also eliminate hot-work permits during live turnarounds.",
  },
  {
    question: "Are prefabricated FRP kits cheaper than welded steel?",
    answer:
      "Not on raw material price alone. FRP usually costs more per meter than carbon steel, so total installed savings depend on eliminating crane lifts, hot-work permits, live-plant shutdowns, field painting and future recoating in corrosive environments (ISO 9223 C4/C5). In dry indoor factories, galvanized or painted steel is often cheaper.",
  },
  {
    question: "How large can a prefab FRP structure kit ship in a standard container?",
    answer:
      "A 20 ft container takes pieces up to roughly 5.85 m long; a 40 ft high-cube container takes roughly 12.0 m long (2.34 m wide, 2.69 m door height). Flat-packed bolted kits pack densely into containers and cut ocean freight sharply compared with hauling welded 3D steel frames on flat-racks.",
  },
  {
    question: "Does F1 Composite provide PE-stamped design and on-site installation?",
    answer:
      `No by default. F1 supplies catalog and custom pultruded profiles, grating, treads, handrails, ladders and fasteners cut and drilled to the approved drawing in ${weeks(supplyTerms.catalogLeadTimeWeeks)}, with section and laminate data for engineering checks. Structural stamps, foundations, concrete anchors and local erection stay with the project team unless separately contracted.`,
  },
];

export default function PrefabricatedFrpStructuresPage() {
  const keyFacts = [
    {
      label: "Definition",
      value:
        "A prefabricated industrial structure shifts cutting, drilling, part-marking or sub-assembly into a controlled shop so site crews install faster with minimal disruption and no field welding.",
    },
    {
      label: "FRP advantage",
      value:
        "Cold bolted assembly eliminates hot-work permits; F1's own Chongqing factory stair kit was ~68% lighter than galvanized steel and assembled by 4 people with hand tools during a 3-day shutdown.",
    },
    {
      label: "Export shipping",
      value:
        "Flat-packed Level 2 bolted kits fit 20 ft (≤ 5.85 m) and 40 ft HC (≤ 12.0 m) ocean containers cleanly—avoiding oversized flat-rack surcharges required by welded 3D frames.",
    },
    {
      label: "Four supply levels",
      value:
        "Stock lengths → cut-and-drilled marked bolted kit (core F1 export scope) → shop sub-assemblies → turnkey PE-stamped EPC structure (local contractor scope).",
    },
    {
      label: "Design check",
      value:
        "Lower modulus (23 GPa E23 vs 210 GPa steel) means member depth and joint bearing govern; run preliminary checks in the FRP profile and column calculators before freezing the BOM.",
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: seoTarget.title,
          description: seoTarget.description,
          url: absoluteUrl(pagePath),
          datePublished: publishedAt,
          dateModified: updatedAt,
          author: orgRef,
          publisher: orgRef,
          isPartOf: websiteRef,
        }}
      />

      <PageHeader
        tag="Modular structures"
        updated={updatedAt}
        title="Prefabricated FRP structures: materials, kits & shipping"
        description="Compare prefabricated industrial structures across FRP, steel, aluminum, concrete and timber. Understand the four delivery levels from stock lengths to turnkey EPC, flat-pack container limits and hot-work-free assembly."
        facts={[
          { label: "Delivery levels", value: "4 scopes clearly split" },
          { label: "Hot work", value: "Zero (bolted FRP)" },
          { label: "40 ft HC limit", value: "≤ 12.0 m length" },
          { label: "Production", value: weeks(supplyTerms.catalogLeadTimeWeeks) },
        ]}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Technology", href: "/technology" },
          { label: "Prefabricated FRP Structures" },
        ]}
      />

      <PageNav
        items={[
          { id: "key-facts", label: "Key facts" },
          { id: "materials", label: "5 materials" },
          { id: "delivery-levels", label: "Delivery levels" },
          { id: "archetypes", label: "Structure types" },
          { id: "shipping", label: "Container limits" },
          { id: "faq", label: "FAQ" },
        ]}
      />

      <KeyFacts
        title="Prefabricated FRP structures: key facts"
        tone="muted"
        summary="Prefabricated FRP structures arrive as pre-cut, pre-drilled and part-marked bolted kits rather than welded 3D frames. They excel on chemical, marine, wastewater and live-shutdown projects where crane access, hot-work permits or rust maintenance dominate total installed cost."
        facts={keyFacts}
      />

      <PageSection
        id="materials"
        title="Prefabricated structure material comparison"
        intro="Evaluate mass, hot-work permits, corrosion exposure, fire limits and deflection together before locking a prefab material."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[880px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Comparison of five materials for prefabricated industrial structures</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Material", "Mass & handling", "Hot work on site", "Corrosion", "Fire limit", "Structural note"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {materialMatrix.map((row) => (
                <tr key={row.material} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{row.material}</th>
                  <td className={`${cell} text-t2`}>{row.mass}</td>
                  <td className={`${cell} text-t2`}>{row.hotWork}</td>
                  <td className={`${cell} text-t2`}>{row.corrosion}</td>
                  <td className={`${cell} text-t2`}>{row.fireLimit}</td>
                  <td className={`${cell} text-t2`}>{row.stiffnessNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection
        id="delivery-levels"
        title="Four prefab delivery levels (and where F1 sits)"
        tone="muted"
        intro="Suppliers use 'prefabricated' to mean very different scopes. Separate material supply, CNC kitting, shop bolting and PE-stamped site work inside every RFQ."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Four prefabricated structure delivery levels and supply boundaries</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Delivery level", "What arrives on site", "Best fit", "F1 Composite role"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {deliveryLevels.map((row) => (
                <tr key={row.level} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} whitespace-nowrap font-semibold text-t1`}>{row.level}</th>
                  <td className={`${cell} text-t2`}>{row.what}</td>
                  <td className={`${cell} text-t2`}>{row.fit}</td>
                  <td className={`${cell} font-semibold text-t1`}>{row.f1Role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection
        id="archetypes"
        title="Six modular FRP structure types and their owner pages"
      >
        <ul className="grid gap-[12px] md:grid-cols-2 lg:grid-cols-3">
          {archetypes.map((item) => (
            <li key={item.href} className="rounded-card border border-border-default bg-bg2 p-[18px]">
              <h3 className="text-f16 font-bold text-t1">
                <Link href={item.href} className={link}>{item.title}</Link>
              </h3>
              <p className="mt-[6px] text-f14 leading-golden text-t2">{item.note}</p>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection
        id="shipping"
        title="Ocean-container limits & shutdown evidence"
        tone="muted"
      >
        <div className="grid gap-[20px] lg:grid-cols-2">
          <div className="overflow-x-auto rounded-card border border-border-default bg-white">
            <table className="spec-table w-full border-collapse text-left text-f14 tabular-nums">
              <caption className="sr-only">Internal cargo container length limits for prefab FRP structure kits</caption>
              <thead>
                <tr className="border-b border-border-default bg-bg2">
                  <th scope="col" className={`${cell} font-semibold text-t1`}>Shipping mode</th>
                  <th scope="col" className={`${cell} font-semibold text-t1`}>Practical max length</th>
                  <th scope="col" className={`${cell} font-semibold text-t1`}>Best cargo format</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["20 ft GP container", "~5.85 m", "Short stair stringers, ladders, grating, flat kits"],
                  ["40 ft HC container", "~12.0 m", "Long beams, handrails, full flat-packed access towers"],
                  ["Open-top / flat-rack", "12–16 m (carrier check)", "Shop-bolted frames or oversized bridge girders"],
                  ["Truck / road freight", "Up to ~16 m typical", "Long hollow planks & regional sub-assemblies"],
                ].map(([mode, len, best]) => (
                  <tr key={mode} className="border-b border-border-default last:border-b-0">
                    <th scope="row" className={`${cell} font-semibold text-t1`}>{mode}</th>
                    <td className={`${cell} text-t2`}>{len}</td>
                    <td className={`${cell} text-t2`}>{best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-card border border-border-default bg-white p-[20px]">
            <h3 className="text-f18 font-bold text-t1">Real plant benchmark: Chongqing factory stair</h3>
            <p className="mt-[8px] text-f14 leading-golden text-t2">
              F1 replaced a corroded galvanized steel staircase above its own resin-impregnation area with a bolted FRP stair kit using pultruded I-beam stringers, molded grating treads and vinyl ester resin. The kit weighed roughly <strong>68% less</strong> than the steel stair it replaced, reused the existing concrete pad and was assembled by <strong>four people with hand tools during a 3-day shutdown</strong>.
            </p>
            <p className="mt-[10px] text-f14 leading-golden text-t2">
              See full photos and bill-of-materials breakdown in the{" "}
              <Link href="/case-studies/factory-access-staircase" className={link}>factory access staircase case study</Link>, or compare total cost over time in the{" "}
              <Link href="/tools/frp-life-cycle-cost-calculator" className={link}>life-cycle cost calculator</Link>.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection id="faq" title="Prefab structure questions">
        <div className="grid items-start gap-[12px] md:grid-cols-2">
          {faqItems.map((item) => (
            <FAQDisclosure key={item.question} question={item.question} answer={item.answer} />
          ))}
        </div>
      </PageSection>

      <ArticleCitationBlock variant="standalone" {...citation} />

      <RelatedLinks
        background="white"
        groups={[
          { title: "Access kits", links: [{ href: "/products/frp-access-platforms-stairs", label: "FRP platforms & crossovers" }, { href: "/products/frp-stairs", label: "FRP stairs & towers" }, { href: "/technology/prefabricated-pedestrian-bridge", label: "Prefab pedestrian bridges" }] },
          { title: "Engineering tools", links: [{ href: "/tools/frp-cut-list-optimizer", label: "Stock-length cut list optimizer" }, { href: "/tools/frp-column-calculator", label: "FRP column buckling calculator" }, { href: "/tools/frp-life-cycle-cost-calculator", label: "Life-cycle cost calculator" }] },
          { title: "Machining & RFQ", links: [{ href: "/technology/frp-profile-machining", label: "FRP cutting, drilling & tolerances" }, { href: "/products/frp-fasteners-fittings", label: "FRP bolts & threaded rod" }, { href: "/products/custom-pultruded-profiles", label: "Custom pultrusions" }] },
        ]}
      />

      <InnerCTA title="Planning a flat-packed, hot-work-free FRP access kit?" />
    </>
  );
}
