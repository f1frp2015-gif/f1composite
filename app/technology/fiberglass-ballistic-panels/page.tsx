import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import KeyFacts from "@/components/sections/KeyFacts";
import RelatedLinks from "@/components/sections/RelatedLinks";
import ArticleCitationBlock from "@/components/sections/ArticleCitationBlock";
import FAQDisclosure from "@/components/ui/FAQDisclosure";
import JsonLd from "@/components/seo/JsonLd";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { BALLISTIC_MATERIAL_MATRIX, ul752Table } from "@/lib/ballisticStandards";
import { citationMetaTags, type CitationInput } from "@/lib/citation";
import { absoluteUrl, buildPageMetadata, orgRef, websiteRef } from "@/lib/seo";

const pagePath = "/technology/fiberglass-ballistic-panels";
const seoTarget = getSeoQueryTarget(pagePath);
const publishedAt = "2026-12-26";
const updatedAt = "2026-12-26";

const citation: CitationInput = {
  title: "Fiberglass ballistic panels: UL 752 levels, weave vs pultrusion and framing rules",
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

const weaveVsPultrusion = [
  {
    property: "Manufacturing process",
    armor: "Press-molded / laminated stacks of woven fiberglass roving under controlled heat and pressure",
    pultruded: "Continuous pultrusion pulling longitudinal rovings and mats through a heated die",
  },
  {
    property: "Fiber orientation",
    armor: "Balanced bidirectional woven roving (0°/90° or multi-axial) engineered to catch projectile energy",
    pultruded: "Heavily unidirectional along the pull axis for beam/plate bending stiffness",
  },
  {
    property: "Interlaminar design",
    armor: "Tuned to delaminate progressively on bullet impact, dispersing energy laterally without brittle shatter",
    pultruded: "Bonded tightly to resist shear splitting under structural bending (EN 13706 / ASTM D2344)",
  },
  {
    property: "Third-party ballistic listing",
    armor: "Tested as a complete assembly under UL 752, NIJ 0108.01 or EN 1522/1523",
    pultruded: "Not ballistically tested or listed; uncertified for life-safety projectile protection",
  },
  {
    property: "Typical uses",
    armor: "Courthouses, guard booths, bank counters, safe rooms, detention & embassy walls",
    pultruded: "Industrial liners, equipment covers, walkways, baffles and structural members",
  },
] as const;

const faqItems = [
  {
    question: "Does F1 Composite manufacture or sell fiberglass ballistic panels?",
    answer:
      "No. F1 Composite manufactures structural pultruded FRP profiles, grating, window frames and rebar—not UL 752, NIJ or EN 1522 listed ballistic armor panels. This guide explains how certified architectural armor panels work so buyers do not mistakenly specify structural pultruded sheet for ballistic protection.",
  },
  {
    question: "Can a thick pultruded FRP sheet stop a bullet?",
    answer:
      "Do not rely on it. Standard pultruded sheet is optimized for structural bending, not high-velocity delamination arrest. Unless a specific panel recipe, layup, thickness and framing assembly holds a current third-party UL 752, NIJ 0108.01 or EN 1522 test report, it must not be used as a bullet-resistant barrier.",
  },
  {
    question: "How thick are UL 752 fiberglass ballistic panels?",
    answer:
      "Manufacturer single-stage pressed fiberglass armor sheets are commonly produced around 4–13 mm (5/32 to 1/2 in) for handgun protection (UL 752 Levels 1–3) and bonded in multiple plies for higher multi-shot or rifle threats (Levels 4–8). Exact thickness and areal density vary by supplier recipe and must be verified on the UL listing sheet.",
  },
  {
    question: "Why does the frame matter as much as the ballistic panel?",
    answer:
      "Architectural UL 752 and EN 1522 ratings apply to the complete installed barrier—panel, joint battens, glazing, door frames, hardware and anchors. Bullets striking an unrated wood/aluminum seam or driving past a poorly overlapping butt joint bypass the rated panel entirely.",
  },
  {
    question: "What does 'no-spall' mean in UL 752 testing?",
    answer:
      "No-spall means no hazardous fragments separate from the protected interior face when struck by the test round(s). Even without complete penetration, flying resin shards or steel fragments inside a guard booth or counter can injure occupants, so UL 752 requires witness-panel checks behind the assembly.",
  },
];

export default function FiberglassBallisticPanelsPage() {
  const ulRows = ul752Table();
  const keyFacts = [
    {
      label: "Supply boundary",
      value:
        "F1 Composite does NOT supply UL 752, NIJ or EN 1522 certified ballistic armor panels. This page is an educational engineering guide clarifying the difference between woven armor laminates and pultruded structural sheets.",
    },
    {
      label: "How they work",
      value:
        "Certified fiberglass ballistic panels press tightly woven roving layers in thermoset resin so high-velocity rounds induce progressive delamination, friction and yarn tension—absorbing energy and trapping the deformed projectile inside the panel.",
    },
    {
      label: "UL 752 scope",
      value:
        "Levels 1–3 cover handgun threats (9 mm, .357 Mag, .44 Mag; 3 shots each, ~515–1,317 J min energy). Levels 4–8 escalate through single- and multi-shot rifle threats up to 5 rounds of 7.62×51 mm NATO (~3,414 J).",
    },
    {
      label: "System rule",
      value:
        "Compliance applies to the complete wall, door or counter assembly—overlapping joint strips, fasteners, frames and anchors—never to a bare panel swatch alone.",
    },
    {
      label: "Non-ballistic alternative",
      value:
        "For structural wall liners, covers and industrial impacts (not firearms), see F1's 12.7 mm solid pultruded FRP plate.",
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
          citation: ["https://www.shopulstandards.com/ProductDetail.aspx?productId=UL752"],
        }}
      />

      <PageHeader
        tag="Architectural armor guide"
        updated={updatedAt}
        title="Fiberglass ballistic panels: UL 752 levels & spec rules"
        description="How woven bullet-resistant fiberglass wall panels differ from standard pultruded FRP sheets, computed kinetic energy across UL 752 Levels 1–8, no-spall criteria, and the framing checks required when specifying from a certified armor supplier."
        facts={[
          { label: "F1 supplies?", value: "No — guide only" },
          { label: "Core standard", value: "UL 752 (L1–L8)" },
          { label: "Energy range", value: "~515–3,495 J min" },
          { label: "Defeat mode", value: "Delamination arrest" },
        ]}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Technology", href: "/technology" },
          { label: "Fiberglass Ballistic Panels" },
        ]}
      />

      <PageNav
        items={[
          { id: "key-facts", label: "Key facts" },
          { id: "ul-752", label: "UL 752 table" },
          { id: "weave-vs-pultrusion", label: "Armor vs pultrusion" },
          { id: "materials", label: "Armor materials" },
          { id: "spec-checklist", label: "Spec checklist" },
          { id: "faq", label: "FAQ" },
        ]}
      />

      <KeyFacts
        title="Fiberglass ballistic panels: key facts"
        tone="muted"
        summary="Fiberglass ballistic panels are press-molded woven-roving thermoset sheets engineered to catch projectiles by controlled delamination rather than ricochet. Standard pultruded FRP plates are structural products only—F1 Composite does not manufacture or certify ballistic armor."
        facts={keyFacts}
      />

      <PageSection
        id="ul-752"
        title="UL 752 Levels 1–8: threats, velocity bands and calculated energy"
        intro="Kinetic energy (KE = ½mv²) and momentum (p = mv) computed directly from the standard mass and minimum-to-+10% velocity band. Zero penetration and no hazardous interior spall are required on the complete tested assembly."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="spec-table w-full min-w-[920px] border-collapse text-left text-f14 tabular-nums">
            <caption className="sr-only">Computed UL 752 Levels 1 through 8 threat table</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Level", "Ammunition", "Mass (gr / g)", "Velocity (ft/s / m/s)", "Shots", "Min KE (J / ft-lb)", "Min p (N·s)"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} whitespace-nowrap font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ulRows.map((row) => (
                <tr key={row.level} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{row.level}</th>
                  <td className={`${cell} text-t2`}>{row.ammunition}</td>
                  <td className={`${cell} text-t2`}>{row.massGrains} / {row.massGrams.toFixed(1)}</td>
                  <td className={`${cell} text-t2`}>{row.minVelocityFps}–{row.maxVelocityFps} / {Math.round(row.minVelocityMs)}–{Math.round(row.maxVelocityMs)}</td>
                  <td className={`${cell} text-t2`}>{row.shots}</td>
                  <td className={`${cell} text-t2`}>{Math.round(row.minEnergyJ).toLocaleString("en-US")} / {Math.round(row.minEnergyFtLb).toLocaleString("en-US")}</td>
                  <td className={`${cell} text-t2`}>{row.minMomentumNs.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[14px] text-f14 leading-golden text-t2">
          Want the physics behind V50, ceramic fracture and European EN 1522 / NIJ 0101.07 cross-walks? Read{" "}
          <Link href="/resources/blog/ballistic-resistance-composites-guide" className={link}>ballistic resistance in composites: physics, V50 and standards</Link>.
        </p>
      </PageSection>

      <PageSection
        id="weave-vs-pultrusion"
        title="Why a woven ballistic panel is NOT a pultruded FRP sheet"
        tone="muted"
        intro="Both products use glass fibers and thermoset resin, which is why procurement teams sometimes confuse them—yet their fiber architecture and failure mechanics point in opposite directions."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Differences between ballistic woven armor laminates and pultruded FRP plates</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Characteristic", "Certified fiberglass ballistic panel", "Standard pultruded FRP sheet/plate"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {weaveVsPultrusion.map((row) => (
                <tr key={row.property} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{row.property}</th>
                  <td className={`${cell} text-t2`}>{row.armor}</td>
                  <td className={`${cell} text-t2`}>{row.pultruded}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[14px] text-f14 leading-golden text-t2">
          Need non-ballistic corrosion-resistant wall liners, covers or structural plates? See F1&apos;s{" "}
          <Link href="/products/thick-pultruded-fiberglass-plate" className={link}>12.7 mm solid pultruded fiberglass plate</Link> (ASTM D790 / D2344 mechanical data only, no ballistic rating).
        </p>
      </PageSection>

      <PageSection
        id="materials"
        title="Comparing fiberglass panels with steel, ceramic, aramid and UHMWPE"
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[880px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Comparison of architectural and protective ballistic panel materials</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Material", "Defeat mechanism", "Multi-hit", "Spall / ricochet", "Mass & fabrication", "Corrosion"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BALLISTIC_MATERIAL_MATRIX.map((row) => (
                <tr key={row.material} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{row.material}</th>
                  <td className={`${cell} text-t2`}>{row.defeatMechanism}</td>
                  <td className={`${cell} text-t2`}>{row.multiHit}</td>
                  <td className={`${cell} text-t2`}>{row.spallRisk}</td>
                  <td className={`${cell} text-t2`}>{row.massAndWorkability}</td>
                  <td className={`${cell} text-t2`}>{row.corrosion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection
        id="spec-checklist"
        title="Procurement checklist when buying certified ballistic panels"
        tone="muted"
      >
        <ol className="grid gap-[12px] md:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "1. Cite standard + level", text: "Require exact UL 752 level (or EN 1522 FB / NIJ 0108.01 type), shot count and no-spall pass requirement." },
            { title: "2. Demand traceable listing", text: "Match supplier name, panel thickness, resin/weave recipe and test-lab report number to the delivered batch." },
            { title: "3. Protect every seam", text: "Specify rated batten backup strips behind vertical/horizontal butt joints, corners and electrical conduit cutouts." },
            { title: "4. Match doors & glazing", text: "An unrated window frame, louver or speaker slot defeats the entire wall—check rated overlap clearances." },
            { title: "5. Check wall & floor loads", text: "Layered rifle-rated composite panels add dead load fast; verify stud spacing and anchor pull-out strength." },
            { title: "6. Plan cut-edge sealing", text: "Use diamond/carbide blades with dust extraction and seal exposed edges against moisture or washdown chemicals." },
          ].map((item) => (
            <li key={item.title} className="rounded-card border border-border-default bg-white p-[18px]">
              <h3 className="text-f16 font-bold text-t1">{item.title}</h3>
              <p className="mt-[6px] text-f14 leading-golden text-t2">{item.text}</p>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection id="faq" title="Fiberglass ballistic panel questions">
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
          { title: "Ballistics & impact", links: [{ href: "/resources/blog/ballistic-resistance-composites-guide", label: "Ballistic resistance physics & V50" }, { href: "/resources/blog/frp-impact-resistance-vs-steel-aluminum", label: "Low-velocity impact test comparison" }, { href: "/resources/blog/frp-windows-hurricane-wind-borne-debris-resistance", label: "Hurricane debris impact guide" }] },
          { title: "Non-ballistic FRP plates", links: [{ href: "/products/thick-pultruded-fiberglass-plate", label: "12.7 mm solid FRP plate" }, { href: "/products/fiberglass-sheets", label: "Cut-to-size fiberglass sheets" }, { href: "/products/fiberglass-plates", label: "Hollow multi-cell FRP plates" }] },
          { title: "Material science", links: [{ href: "/what-is-frp", label: "What is FRP?" }, { href: "/technology/frp-vs-traditional-materials", label: "FRP vs steel, aluminum & timber" }, { href: "/resources/evidence", label: "F1 published test reports" }] },
        ]}
      />
    </>
  );
}
