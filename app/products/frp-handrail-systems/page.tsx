import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import ProductRfq from "@/components/products/ProductRfq";
import MaterialTerminologyNote from "@/components/sections/MaterialTerminologyNote";
import RelatedLinks from "@/components/sections/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import { FAQList } from "@/components/ui/FAQ";
import Figure from "@/components/ui/Figure";
import {
  frpHandrailCatalogSystems,
  frpHandrailManualImageAssets,
  type HandrailCatalogSystem,
} from "@/content/data/frpHandrailSpecs";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { authorsBySlug, reviewerCredit } from "@/lib/authors";
import { GUARD_LOAD_CASES } from "@/lib/guardrailLoads";
import { buildRfqHref } from "@/lib/rfq";
import { buildPageMetadata, buildProductFamilyPageSchema } from "@/lib/seo";

const pagePath = "/products/frp-handrail-systems";
const seoTarget = getSeoQueryTarget(pagePath);
const publishedAt = "2026-04-04";
const updatedAt = "2026-11-24";
const author = authorsBySlug["yifan-liu"];
const reviewer = authorsBySlug["haifeng-gong"];

export const metadata: Metadata = buildPageMetadata({
  title: seoTarget.title,
  description: seoTarget.description,
  path: pagePath,
  image: "/products/frp-handrail-systems/opengraph-image",
});

const specificationInputs = [
  {
    title: "Layout and terminology",
    body: "Mark straight runs, corners, gates, stair flights, returns and openings. State whether each run functions as a handrail, guardrail or combined stair-rail system under the adopted code.",
  },
  {
    title: "Load basis",
    body: "Provide the governing point load, line load, infill load and deflection criteria. Post spacing, rail section, joints, bases and substrate must be checked together.",
  },
  {
    title: "Base and substrate",
    body: "Identify concrete, steel, FRP framing or side-mount conditions, with slab edge distance and available fixing depth. Catalog anchor sizes are not a universal anchorage design.",
  },
  {
    title: "Exposure and finish",
    body: "List chemicals, concentration, temperature, outdoor UV, washdown and electrical conditions. Resin, color, veil and metal hardware are then selected for the actual service.",
  },
  {
    title: "Kick plate and openings",
    body: "State toe-board requirements, platform edge detail, allowable openings and interfaces with grating, deck panels, ladders and stair treads.",
  },
  {
    title: "Approved release set",
    body: "Agree the layout revision, post schedule, tube system, fittings, splices, bases and BOM before production or field drilling. Identify who designs and supplies anchors, and which acceptance records are included.",
  },
] as const;

// Code rows with published preset values in the handrail load calculator (lib/guardrailLoads.ts).
const codeRows = GUARD_LOAD_CASES.filter((item) => !item.userEntry && ["US", "EU", "UK", "CA"].includes(item.region));
const kn = (value: number | null) => (value == null || value === 0 ? "—" : `${value} kN`);

const faqItems = [
  {
    question: "What is an industrial handrail system?",
    answer:
      "An industrial handrail system is the complete set of posts, top and middle rails, toe boards, fittings, splices and bases that protects platform edges, walkways and stairs in plants. In fiberglass, the system is pultruded FRP tube with molded or fabricated connections, selected and checked as one assembly against the governing code.",
  },
  {
    question: "What height is required for an industrial handrail or guardrail?",
    answer:
      "It depends on the rule. OSHA 1910.29 sets the guardrail top rail at 42 in ± 3 in (991–1143 mm), the IBC uses a 42 in (1067 mm) minimum for guards, and EN ISO 14122-3 uses 1100 mm for machinery access. The table on this page lists the values with their clauses; the adopted local code governs.",
  },
  {
    question: "What is the difference between an FRP handrail and an FRP guardrail?",
    answer:
      "A handrail provides a graspable support along a stair or walking route. A guardrail protects an exposed edge and includes top rail, intermediate protection and sometimes a toe board. One assembly can perform both functions only when its geometry, graspability, loads and mounting satisfy the governing requirements for both.",
  },
  {
    question: "What square-tube fiberglass handrail sizes are listed?",
    answer:
      "The source catalog lists 50 × 50 × 6.4 mm square top and middle rails, a 38 × 38 × 6.4 mm insert splice, 100 × 14 × 3 mm kick plate, 1,500 mm maximum post spacing and 1,220 mm maximum height. These are nominal catalog references, not a blanket load-compliance statement.",
  },
  {
    question: "What round-tube FRP handrail components are listed?",
    answer:
      "The catalog lists 50 × 5 mm round-tube notation for posts, top rails and middle rails, a 101 × 14 × 3 mm kick plate, and molded elbow, tee, cross and foot-base fittings. Final tube interpretation, fitting detail, fastener material and base anchorage are confirmed on the approved BOM and drawing.",
  },
  {
    question: "Do the fiberglass handrail systems comply with OSHA or ISO 14122-3?",
    answer:
      "They can be configured and evaluated against a stated project basis, but the catalog dimensions alone do not prove compliance. OSHA 1910.29, for example, evaluates the completed guardrail under specified forces; ISO 14122-3 has a defined machinery-access scope. Post spacing, rail section, joints, bases, anchors and substrate all affect the result.",
  },
  {
    question: "Should I choose round or square FRP handrail?",
    answer:
      "Choose from the required handrail function, project geometry, fitting strategy, visual preference and approved load check. The round system uses molded tee, elbow and cross fittings; the square system uses internal splices and fabricated corner details. Do not swap components between the two catalog systems without a revised BOM.",
  },
  {
    question: "What information is needed for an industrial FRP handrail quote?",
    answer:
      "Send total run, plan and elevations, stair slopes, height and post-spacing limits, governing load standard, base substrate, kick-plate requirement, exposure, color, gates and delivery destination. State whether you need component supply or a coordinated package. Agree the BOM, layout revision, design responsibility and included acceptance documents in the quotation; a tube catalog does not establish system certification or report availability.",
  },
];

// What a handrail quotation needs, from the FAQ answer on quoting.
const requestItems = [
  { title: "Layout", text: "Total run, plan and elevations, stair slopes, corners, gates and openings." },
  { title: "Loads and limits", text: "The governing load standard, rail height and any post-spacing limit." },
  { title: "Bases and kick plates", text: "Base substrate and fixing conditions, and whether a kick plate is required." },
  { title: "Exposure and delivery", text: "Chemical, outdoor and electrical exposure, color, quantity and destination." },
];

const handoffDocuments = [
  {
    title: "Marked layout and BOM",
    body: "Identify each run, post, rail, fitting, splice, gate and kick plate with a part mark and quantity. Record the selected square or round system, cut lengths, holes, drawing revision and interfaces with stairs or platforms. Mark anchors and other items supplied by others.",
  },
  {
    title: "Design and release responsibility",
    body: "Name the party approving loads, post spacing, connections, bases and substrate fixings. Agree the fabrication tolerances and inspection points before release. Component supply does not automatically include anchor design, installation or approval of the supporting structure.",
  },
  {
    title: "Acceptance and delivery records",
    body: "List the required material / batch records, dimensional checks, part identification, packing list and installation instructions in the order. Confirm which documents are available and included. Any required load test or certification must match the offered assembly; additional qualification work needs a separate agreement.",
  },
] as const;

const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";

function SystemSpecification({ system }: { system: HandrailCatalogSystem }) {
  return (
    <article className="overflow-hidden rounded-card border border-border-default bg-white">
      <div className="border-b border-border-default px-[20px] py-[16px] sm:px-[24px]">
        <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">{system.shortName} system</p>
        <h3 className="mt-[4px] text-f20 font-bold text-t1">{system.name}</h3>
        <p className="mt-[6px] text-f14 leading-golden text-t2">{system.description}</p>
      </div>
      <div className="relative overflow-x-auto">
        <table className="w-full border-collapse text-left text-f14">
          <thead>
            <tr className="border-b border-border-default bg-bg2">
              <th scope="col" className="px-[16px] py-[8px] font-semibold text-t1">Component</th>
              <th scope="col" className="px-[16px] py-[8px] font-semibold text-t1">Nominal catalog value</th>
            </tr>
          </thead>
          <tbody>
            {system.rows.map((row) => (
              <tr key={row.item} className="border-b border-border-default last:border-b-0">
                <th scope="row" className="px-[16px] py-[10px] font-semibold text-t1">{row.item}</th>
                <td className="px-[16px] py-[10px] text-t2">{row.nominalValue}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-warn-border bg-warn-bg px-[16px] py-[12px] text-f14 leading-golden text-t2">
        <strong className="text-t1">Release note:</strong> {system.releaseNote}
      </p>
    </article>
  );
}

export default function HandrailSystemsPage() {
  const quoteHref = buildRfqHref({ source: "handrail-product-header", product: "FRP handrail and guardrail system", productPath: pagePath });
  return (
    <>
      <JsonLd
        data={buildProductFamilyPageSchema({
          name: "Fiberglass Handrail and Industrial FRP Guardrail Systems",
          description: seoTarget.description,
          path: pagePath,
          image: frpHandrailManualImageAssets.hero,
          category: "Fiberglass handrail and guardrail systems",
          productLine: "F1-STRUX Access Systems",
          schemaType: "CollectionPage",
          datePublished: publishedAt,
          dateModified: updatedAt,
          author: { name: author.fullName, jobTitle: author.jobTitle, path: `/about/authors/${author.slug}` },
          reviewedBy: { name: reviewer.fullName, jobTitle: reviewer.jobTitle, path: `/about/authors/${reviewer.slug}` },
          material: ["Pultruded fiberglass reinforced polymer", "Molded composite fittings"],
        })}
      />

      <PageHeader
        updated={updatedAt}
        reviewer={reviewerCredit(reviewer)}
        tag="Handrail systems"
        line={{ name: "F1-STRUX", label: "Handrail systems" }}
        title="Fiberglass handrail and guardrail systems"
        description="Industrial FRP handrail systems in square- and round-tube configurations, with posts, top and middle rails, kick plates, splices, molded fittings and base options. Manual-verified nominal specifications are separated from the project load, connection and anchor design."
        facts={[
          { label: "Systems", value: "Square and round tube" },
          { label: "Parts", value: "Posts, rails, fittings, bases" },
          { label: "Catalog spacing", value: "Up to 1,500 mm" },
          { label: "Release", value: "Approved BOM" },
        ]}
        actions={{
          primary: { label: "Request a quote", href: quoteHref },
          secondary: { label: "See the specifications", href: "#specifications", variant: "secondary" },
          stickyMobile: true,
        }}
        figure={
          <Figure number={1} title="Handrails at an industrial platform" note="Reference photo" caption="Manual-derived application reference, cropped to remove all source branding. It demonstrates system context and is not presented as an F1 project case study." bleed>
            <div className="relative aspect-[16/10]">
              <Image
                src={frpHandrailManualImageAssets.hero}
                alt="Yellow fiberglass handrail and guardrail systems installed around industrial platforms and stairs"
                fill
                sizes="(max-width: 1023px) 94vw, 44vw"
                className="object-cover"
                preload
              />
            </div>
          </Figure>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/pultruded-frp-profiles" },
          { label: "FRP Handrail Systems" },
        ]}
      />

      <PageNav
        items={[
          { id: "overview", label: "Overview" },
          { id: "specifications", label: "Specifications" },
          { id: "components", label: "Components" },
          { id: "inputs", label: "Inputs" },
          { id: "code-requirements", label: "Code values" },
          { id: "handoff", label: "Order documents" },
          { id: "faq", label: "FAQ" },
          { id: "related", label: "Related" },
          { id: "quote", label: "Quote" },
        ]}
      />

      <PageSection id="overview" title="Specify the rail, post, fitting, kick plate and base as one system">
        <div className="grid grid-cols-1 items-start gap-[28px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[48px]">
          <div className="space-y-[14px] text-f16 leading-golden text-t2">
            <p className="text-f18 text-t1">
              A fiberglass railing is not qualified by a tube size alone. The finished assembly transfers top-rail and intermediate-member loads through posts, splices, corner fittings, bases, anchors and the supporting substrate. F1 therefore keeps the catalog geometry visible while making the project load basis and release drawing explicit.
            </p>
            <p>
              For vertical access, use the separate{" "}
              <Link href="/products/frp-ladders" className={link}>
                fiberglass fixed ladder systems
              </Link>{" "}
              page; for raw profile stock, use the round- and square-tube pages. Still choosing a material? See{" "}
              <Link href="/technology/industrial-handrail-systems" className={link}>
                industrial handrail systems in steel, aluminum and FRP
              </Link>
              .
            </p>
            <MaterialTerminologyNote title="Specifying GRP handrails or guardrails?">
              These glass-reinforced systems are also called GRP handrails. A graspable handrail and an edge-protection guardrail serve different functions: confirm the layout, loading and connections before ordering. A material name alone does not establish system compliance.
            </MaterialTerminologyNote>
          </div>
          <aside className="rounded-card border border-border-default bg-bg2 p-[20px] sm:p-[28px]">
            <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">What the catalog establishes</p>
            <dl className="mt-[12px] divide-y divide-border-default border-y border-border-default">
              {[
                ["Two systems", "Square-tube and round-tube configurations"],
                ["Layout references", "1,500 mm maximum post spacing; 1,220 mm maximum height"],
                ["Still project-specific", "Loads, anchors, resin, fastener material, joints and substrate"],
              ].map(([term, detail]) => (
                <div key={term} className="py-[10px]">
                  <dt className="text-f14 font-bold text-t1">{term}</dt>
                  <dd className="mt-[2px] text-f14 leading-golden text-t2">{detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </PageSection>

      <PageSection
        id="specifications"
        title="Square and round FRP handrail system specifications"
        tone="muted"
        intro="The source tables are rebuilt below as accessible, supplier-neutral HTML. Suspect or internally conflicting fields are not silently corrected; they are withheld or carried into a release note until an approved BOM resolves them."
      >
        <div className="grid grid-cols-1 gap-[16px] xl:grid-cols-2 xl:items-start">
          {frpHandrailCatalogSystems.map((system) => <SystemSpecification key={system.shortName} system={system} />)}
        </div>
      </PageSection>

      <PageSection id="components" title="Connections and components">
        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-2">
          <Figure
            number={2}
            title="Square system: splices, corners, kick plate"
            note="Manual drawing"
            caption="Manual-derived connection concept. Because one illustrated middle-rail detail conflicts with the source table, the approved BOM—not this image—controls the released geometry."
          >
            <div className="relative aspect-[71/53] bg-white">
              <Image src={frpHandrailManualImageAssets.squareSystem} alt="Square fiberglass handrail system connection concept with splices, corner details, kick plate and optional base" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" />
            </div>
          </Figure>
          <Figure
            number={3}
            title="Round system: tube, tee, elbow, cross, foot base"
            note="Manual drawing"
            caption="Manual-derived round-system component reference. Diagram numbers identify component types only; they are not public SKUs."
          >
            <div className="relative aspect-[292/207] bg-white">
              <Image src={frpHandrailManualImageAssets.roundSystem} alt="Round fiberglass handrail assembly with numbered tube, tee, elbow, cross, foot-base and kick-plate components" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" />
            </div>
          </Figure>
        </div>
      </PageSection>

      <PageSection id="inputs" title="Six inputs for a coordinated industrial handrail system" tone="muted">
        <ol className="grid grid-cols-1 gap-[12px] md:grid-cols-2 lg:grid-cols-3">
          {specificationInputs.map((input, index) => (
            <li key={input.title} className="rounded-card border border-border-default bg-white p-[20px]">
              <span className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Input {index + 1}</span>
              <h3 className="mt-[4px] text-f16 font-bold text-t1">{input.title}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{input.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-[16px] rounded-card border border-warn-border bg-warn-bg px-[16px] py-[12px] text-f14 leading-golden text-t2">
          <strong className="text-t1">Load-basis checkpoint.</strong>{" "}
          <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.29" target="_blank" rel="noopener noreferrer" className={link}>OSHA 1910.29</a>{" "}
          applies criteria to completed guardrail systems, while{" "}
          <a href="https://www.iso.org/standard/61282.html" target="_blank" rel="noopener noreferrer" className={link}>ISO 14122-3:2016</a>{" "}
          covers stairs, stepladders and guardrails within its machinery-access scope. Neither standard can be claimed from catalog tube sizes or post spacing alone.
        </p>
      </PageSection>

      <PageSection
        id="code-requirements"
        title="Industrial handrail system loads and heights by code"
        intro="Values the handrail load calculator uses for each rule. They show what the completed system is checked against; they are not a rating of any catalog component."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Guardrail and handrail load and height requirements by code</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Rule", "Clause", "Line load", "Point load", "Top rail height", "Post spacing"].map((heading) => (
                  <th key={heading} scope="col" className="whitespace-nowrap px-[12px] py-[10px] font-semibold text-t1">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {codeRows.map((row) => (
                <tr key={row.id} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className="px-[12px] py-[10px] font-semibold text-t1">{row.label}</th>
                  <td className="px-[12px] py-[10px] text-t2">{row.clause}</td>
                  <td className="whitespace-nowrap px-[12px] py-[10px] text-t2">{row.lineKnPerM ? `${row.lineKnPerM} kN/m` : "—"}</td>
                  <td className="whitespace-nowrap px-[12px] py-[10px] text-t2">{row.pointPerSpacingKnPerM ? `${row.pointPerSpacingKnPerM} kN per m of post spacing` : kn(row.pointKn)}</td>
                  <td className="whitespace-nowrap px-[12px] py-[10px] text-t2">{row.heightMinMm ? (row.heightMaxMm ? `${row.heightMinMm}–${row.heightMaxMm} mm` : `≥ ${row.heightMinMm} mm`) : "See clause"}</td>
                  <td className="whitespace-nowrap px-[12px] py-[10px] text-t2">{row.maxPostSpacingMm ? `≤ ${row.maxPostSpacingMm} mm` : "By design"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[14px] max-w-[900px] text-f14 leading-golden text-t2">
          Check posts, rails and anchor reactions for a chosen rule with the{" "}
          <Link href="/tools/handrail-load-calculator" className={link}>FRP handrail load calculator</Link>, and read the clause-by-clause notes in{" "}
          <Link href="/resources/blog/frp-handrail-guardrail-requirements-osha-ibc-iso-14122" className={link}>FRP handrail and guardrail requirements under OSHA, IBC and ISO 14122</Link>.
          Platforms and walkways with these rails usually combine{" "}
          <Link href="/products/frp-gratings" className={link}>pultruded grating</Link>, <Link href="/products/frp-grating-clips" className={link}>grating clips</Link> and{" "}
          <Link href="/products/fiberglass-structural-shapes/frp-wide-flange-beam" className={link}>wide flange columns</Link>; complete structures are on <Link href="/products/frp-access-platforms-stairs" className={link}>FRP access platforms and stairs</Link>.
        </p>
      </PageSection>

      <PageSection
        id="handoff"
        title="Agree the documents before releasing a handrail order"
        intro="Keep the layout, component list and acceptance requirements on the same revision. The quotation identifies which components, engineering tasks and documents are included."
      >
        <ol className="grid grid-cols-1 gap-[16px] lg:grid-cols-3">
          {handoffDocuments.map((document, index) => (
            <li key={document.title} className="rounded-card border border-border-default bg-bg2 p-[20px]">
              <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Handoff {index + 1}</p>
              <h3 className="mt-[4px] text-f18 font-bold text-t1">{document.title}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{document.body}</p>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection id="faq" title="Questions buyers ask">
        <FAQList items={faqItems} />
      </PageSection>

      <RelatedLinks
        groups={[
          {
            title: "Complete the access package",
            links: [
              { href: "/products/frp-ladders", label: "Fiberglass fixed ladders for vertical access" },
              { href: "/products/frp-stair-treads", label: "FRP stair treads and covers" },
              { href: "/products/molded-frp-grating", label: "Molded FRP platform grating" },
              { href: "/products/frp-deck-panels", label: "Structural FRP deck panels" },
            ],
          },
          {
            title: "System components",
            links: [
              { href: "/products/frp-fasteners-fittings", label: "FRP fasteners and molded fittings" },
              { href: "/products/fiberglass-structural-shapes/frp-tube", label: "Fiberglass round tubes" },
              { href: "/products/fiberglass-structural-shapes/frp-square-tube", label: "Fiberglass square tubes" },
              { href: "/products/fiberglass-structural-shapes/frp-flat-bar", label: "FRP flat bars and kick plates" },
              { href: "/applications/frp-chemical-plant-platforms", label: "Chemical plant platform systems" },
            ],
          },
          {
            title: "Code and installation guides",
            links: [
              { href: "/resources/blog/frp-handrail-guardrail-requirements-osha-ibc-iso-14122", label: "Guardrail requirements: OSHA, IBC and ISO 14122-3" },
              { href: "/resources/blog/how-to-install-frp-handrail", label: "How to install FRP handrail" },
              { href: "/resources/blog/fixed-ladder-requirements-osha-iso-14122-4", label: "Fixed ladder requirements: OSHA and ISO 14122-4" },
              { href: "/resources/blog/how-to-install-frp-grating", label: "How to install FRP grating" },
              { href: "/tools/handrail-load-calculator", label: "Handrail and guardrail load check" },
              { href: "/tools/thermal-expansion-calculator", label: "Thermal expansion of long rail runs" },
              { href: "/tools/frp-life-cycle-cost-calculator", label: "Life-cycle cost vs galvanized steel" },
            ],
          },
        ]}
      />

      <PageSection id="quote" title="Quote a handrail system" tone="deep">
        <ProductRfq
          product="FRP handrail and guardrail systems"
          productPath={pagePath}
          quoteHref={quoteHref}
          items={requestItems}
          intro="Send the platform or stair layout, load basis, bases and destination. Identify component-only or coordinated supply and any required acceptance documents."
          links={[{ label: "Check a handrail load first", href: "/tools/handrail-load-calculator" }]}
          advisorPrompt="I need an industrial fiberglass handrail / guardrail system: total run and layout [attach plan/elevation], straight/stair/corner/gate conditions, governing load standard, target height and post-spacing limit, base substrate, kick-plate requirement, environment, color and destination. Compare square and round systems and list the drawing/BOM checks required before release. Confirm component-only or coordinated supply, anchor and design responsibility, and the acceptance documents available for the offered configuration."
        />
      </PageSection>
    </>
  );
}
