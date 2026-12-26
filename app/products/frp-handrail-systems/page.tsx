import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import ProductRfq from "@/components/products/ProductRfq";
import KeyFacts from "@/components/sections/KeyFacts";
import MaterialTerminologyNote from "@/components/sections/MaterialTerminologyNote";
import RelatedLinks from "@/components/sections/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import { FAQList } from "@/components/ui/FAQ";
import Figure from "@/components/ui/Figure";
import { supplyTerms, weeks } from "@/content/data/company";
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
const updatedAt = "2026-12-26";
const configurationSchematic =
  "/images/products/frp-handrail-systems/frp-industrial-handrail-configurations-mounting.webp";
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
const codeRows = GUARD_LOAD_CASES.filter((item) => !item.userEntry && ["US", "EU", "UK", "CA", "AU"].includes(item.region));
const kn = (value: number | null) => (value == null || value === 0 ? "—" : `${value} kN`);

const applicationConfigurations = [
  {
    zone: "Platform, mezzanine and catwalk guardrails",
    geometry: "2-rail or 3-rail horizontal runs (42 in ± 3 in OSHA; ≥ 1,100 mm EN ISO 14122-3) plus ≥ 100 mm (≥ 3.5 in) kick plate where tools or parts can drop.",
    detailing: "Square 50 × 50 × 6.4 mm or round 50 × 5 mm tubes; side-mount posts to channel or I-beam stringers to preserve clear walkway width, or top-mount foot bases to concrete curbs.",
  },
  {
    zone: "Industrial stair-rail systems and separate grab rails",
    geometry: "Raked flights (30°–50° OSHA 1910.25; 20°–45° EN ISO 14122-3). New OSHA 1910.29(f) stair rails serving as guards need a ≥ 42 in top rail plus a separate handrail at 30–38 in (34–38 in IBC).",
    detailing: "Adjustable 39°–180° square connectors or mitered/molded fittings on raked runs; add a round offset handrail (32–51 mm / 1.25–2.0 in OD) with ≥ 57 mm (2.25 in) finger clearance where circular graspability governs.",
  },
  {
    zone: "Crossovers and pipe-rack service walkways",
    geometry: "Continuous raked-to-horizontal transitions up, across and down over piping, conveyors, cable trays or containment bunds.",
    detailing: "Continuous or elbowed top-rail transitions at landings so operators maintain unbroken hand support; never bolt posts to FRP grating panels alone.",
  },
  {
    zone: "Fixed-ladder walk-through openings and gate bays",
    geometry: "Step-through openings at elevated landings (OSHA 1910.29(b)(13) and EN ISO 14122-4) framed to prevent unprotected fall gaps.",
    detailing: "Reinforced return posts spaced and drilled to accept a self-closing swing gate (with top and midrail protection) or an offset guardrail bay; chains do not replace a required gate.",
  },
  {
    zone: "Public or mixed-occupancy 4-inch-sphere barriers",
    geometry: "Areas governed by IBC §1015.4 public opening limits (no 4 in / 102 mm sphere up to 36 in) rather than the 21 in industrial equipment-platform exception.",
    detailing: "Requires vertical pickets or molded FRP grating infill panels checked for the 50 lb on 1 ft² (0.22 kN) infill load and higher lateral wind/base reactions.",
  },
] as const;

const environmentSelection = [
  {
    service: "Outdoor water treatment, coastal air and general washdown",
    laminate: "EN 13706 E23 isophthalic polyester + UV inhibitor + polyester surfacing veil",
    hardware: "Type 316 stainless steel bolts, rivets and base anchors; safety yellow or gray pigment",
  },
  {
    service: "Acid splash, chlor-alkali, sodium hypochlorite and pickling",
    laminate: "Vinyl ester resin + synthetic surfacing veil; vinyl-ester-sealed shop and field cuts",
    hardware: "Type 316SS, Alloy C-276 or non-metallic fasteners matched to chemical concentration and temperature",
  },
  {
    service: "High-voltage substations, switchgear yards and rail traction",
    laminate: "Electrically non-conductive pultruded E-glass / thermoset tubes",
    hardware: "FRP bolts, nuts and pinned joints where metallic hardware is restricted inside electrical clearances",
  },
  {
    service: "Enclosed process halls, tunnels and fire-regulated corridors",
    laminate: "Project-qualified fire-retardant polyester, FR vinyl ester or phenolic formulation",
    hardware: "316SS fasteners; specimen-specific ASTM E84 or UL 94 test report confirmed per specified formulation on request",
  },
] as const;

const supplyScopes = [
  {
    tag: "Scope A",
    title: `${supplyTerms.standardLengthM} m stock lengths and fittings`,
    body: `Pultruded square or round tubes in ${supplyTerms.standardLengthM} m lengths, kick plates, internal splices and molded BMC elbows, tees, crosses and foot bases for fabricators and plant maintenance crews cutting on site.`,
  },
  {
    tag: "Scope B",
    title: "Cut-and-drilled marked bolted kits",
    body: "Rails, posts and kick plates pre-cut and pre-drilled to an approved layout drawing, part-marked against the BOM for cold hand-tool assembly on site without welding or hot-work permits.",
  },
  {
    tag: "Scope C",
    title: "Coordinated platform and stair package",
    body: "Handrail kits consolidated on one export shipment and drawing revision with F1-STRUX framing beams, F1-GRID molded or pultruded grating, 316SS clips, stair treads and fixed ladders.",
  },
] as const;

const faqItems = [
  {
    question: "What are fiberglass handrails?",
    answer:
      "Fiberglass handrails (also called FRP or GRP handrails) are non-conductive, corrosion-resistant railing assemblies made from pultruded glass-fiber tubes, molded composite fittings, splices, kick plates and stainless or FRP fasteners. They bolt together without welding for industrial walkways, chemical platforms, wastewater basins, stair towers and coastal access routes.",
  },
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
    question: "Can a 50 × 50 mm square guardrail top rail serve as a stair handrail?",
    answer:
      "On horizontal platforms a 50 × 50 mm square tube functions as an edge-protection guardrail top rail, not a stair grab rail. Under OSHA 1910.29(f) for stair-rail systems installed on or after January 17, 2017, an open stair side needs a ≥ 42 in stair rail plus a separate graspable handrail at 30–38 in (34–38 in under IBC §1014.2). Circular handrails use 1.25–2.0 in (32–51 mm) outside diameter with at least 2.25 in (57 mm) finger clearance; non-circular Type I handrails under IBC §1014.3.1 are limited to a 4–6.25 in (102–160 mm) perimeter, which a 50 × 50 mm square tube (200 mm / 7.87 in perimeter) exceeds unless a separate round grab rail is bracketed inside.",
  },
  {
    question: "Can FRP handrails be ordered as pre-cut bolted kits instead of 6 m stock lengths?",
    answer:
      "Yes. F1 supplies either 6 m stock tubes with loose splices and molded fittings for field cutting, or pre-cut, pre-drilled and part-marked bolted run kits built to an approved layout drawing and BOM. Catalog profile runs are produced to order in 4–8 weeks, assemble cold with standard hand tools and bonding adhesive without hot-work permits, and require every field cut or drilled hole to be sealed with compatible resin.",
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
          { id: "key-facts", label: "Key facts" },
          { id: "overview", label: "Overview" },
          { id: "specifications", label: "Specifications" },
          { id: "components", label: "Components" },
          { id: "configurations", label: "Configurations & kits" },
          { id: "inputs", label: "Inputs" },
          { id: "code-requirements", label: "Code values" },
          { id: "handoff", label: "Order documents" },
          { id: "faq", label: "FAQ" },
          { id: "related", label: "Related" },
          { id: "quote", label: "Quote" },
        ]}
      />

      <KeyFacts
        title="Fiberglass handrail and guardrail systems: key facts"
        tone="muted"
        summary={`Fiberglass handrail and guardrail systems combine pultruded square or round FRP tubes, kick plates, splices, molded fittings and bases into bolted industrial edge protection. F1 Composite supplies ${supplyTerms.standardLengthM} m stock lengths or cut-and-drilled marked kits against an approved layout drawing and BOM, produced in ${weeks(supplyTerms.catalogLeadTimeWeeks)}.`}
        facts={[
          {
            label: "Two catalog systems",
            value: "Square-tube (50 × 50 × 6.4 mm rails with 38 × 38 × 6.4 mm internal splices) and round-tube (50 × 5 mm catalog notation with molded BMC elbows, tees, crosses and foot bases), both with 1,500 mm maximum catalog post spacing.",
          },
          {
            label: "Plant configurations",
            value: "Configured for horizontal platform, mezzanine and catwalk guardrails, raked stair-rail systems with separate round grab rails, crossover transitions, fixed-ladder landing gate bays and infill-protected walkways.",
          },
          {
            label: "Bolted, no hot work",
            value: "Thermoset FRP assemblies connect with mechanical fasteners and structural adhesive using standard hand tools, eliminating field welding, hot-work permits and post-weld coating touch-up.",
          },
          {
            label: "Resin and hardware",
            value: "EN 13706 E23 isophthalic polyester with UV inhibitor and surfacing veil for general outdoor service, vinyl ester for acid and chlorine splash, non-metallic fasteners for electrical clearances, and project-qualified FR grades on request.",
          },
          {
            label: "Whole-assembly code check",
            value: "Evaluated as a complete post, rail, fitting, base and anchor assembly against OSHA 29 CFR 1910.29, IBC / ASCE 7-22, EN ISO 14122-3:2016, BS 6180, NBC 4.1.5.14 or AS 1657:2018.",
          },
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

      <PageSection
        id="configurations"
        title="FRP industrial handrail configurations, mounting and supply modes"
        tone="muted"
        intro="Break the railing takeoff down by functional zone, post mounting condition, service exposure and delivery format before locking the BOM."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">FRP industrial handrail and guardrail configurations by plant zone</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Plant zone and function", "Code geometry to confirm", "FRP profile and connection detailing"].map((heading) => (
                  <th key={heading} scope="col" className="px-[14px] py-[10px] font-semibold text-t1">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {applicationConfigurations.map((row) => (
                <tr key={row.zone} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className="w-[24%] px-[14px] py-[10px] font-semibold text-t1">{row.zone}</th>
                  <td className="w-[38%] px-[14px] py-[10px] text-t2">{row.geometry}</td>
                  <td className="px-[14px] py-[10px] text-t2">{row.detailing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-[24px]">
          <Figure
            number={4}
            title="FRP joint architecture, post mounting options and export kit scopes"
            note="Schematic · not to scale"
            caption="Square internal-splice versus round molded-BMC joints, top-mounted foot base versus side-mounted stringer fixing, and F1's three export supply scopes. Final sections, bolts and anchorage follow the approved project drawing."
          >
            <div className="relative aspect-[16/10] bg-white">
              <Image
                src={configurationSchematic}
                alt="Technical schematic comparing square internal-splice and round molded-fitting FRP handrails, top-mount foot base versus side-mount stringer connection, and three export kit supply scopes"
                fill
                sizes="(max-width: 1024px) 96vw, 1100px"
                className="object-contain"
              />
            </div>
          </Figure>
        </div>

        <div className="mt-[24px] grid grid-cols-1 gap-[16px] lg:grid-cols-3">
          {supplyScopes.map((scope) => (
            <article key={scope.tag} className="rounded-card border border-border-default bg-bg2 p-[20px]">
              <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">{scope.tag}</p>
              <h3 className="mt-[4px] text-f18 font-bold text-t1">{scope.title}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{scope.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-[24px] overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">FRP handrail resin matrix and fastener selection by industrial environment</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Industrial exposure", "Resin matrix and surface protection", "Fasteners and verification note"].map((heading) => (
                  <th key={heading} scope="col" className="px-[14px] py-[10px] font-semibold text-t1">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {environmentSelection.map((row) => (
                <tr key={row.service} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className="w-[28%] px-[14px] py-[10px] font-semibold text-t1">{row.service}</th>
                  <td className="w-[36%] px-[14px] py-[10px] text-t2">{row.laminate}</td>
                  <td className="px-[14px] py-[10px] text-t2">{row.hardware}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-[24px] overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Square versus round fiberglass handrail selection and field-assembly checklist</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Check item", "Square-tube fiberglass handrail", "Round-tube fiberglass handrail"].map((heading) => (
                  <th key={heading} scope="col" className="px-[14px] py-[10px] font-semibold text-t1">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Stair grab-rail perimeter", "50 × 50 mm tube = 200 mm (7.87 in) perimeter: exceeds IBC §1014.3.1 (102–160 mm) unless paired with an offset round grab rail", "50 mm OD nominal fits the circular 32–51 mm (1.25–2.0 in) grab-rail range when mounted with ≥ 57 mm finger clearance"],
                ["Joint hardware", "Internal 38 × 38 × 6.4 mm splice + fabricated corners; flush outer profile", "Molded BMC elbow, tee, cross and foot-base fittings for fast socket fit-up"],
                ["Cut-end & hole sealing", "Coat every saw cut and drilled hole with compatible resin before bolting/riveting", "Same requirement; deburr socket entries before applying structural adhesive"],
                ["Field assembly verification", "Verify adhesive cure time and bolt torque before applying guardrail design loads; zero hot-work permits required", "Verify post plumb, socket engagement depth and anchor pull-out into concrete or framing substrate"],
              ].map(([item, sq, rd]) => (
                <tr key={item} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className="w-[24%] px-[14px] py-[10px] font-semibold text-t1">{item}</th>
                  <td className="w-[38%] px-[14px] py-[10px] text-t2">{sq}</td>
                  <td className="px-[14px] py-[10px] text-t2">{rd}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection id="inputs" title="Six inputs for a coordinated industrial handrail system">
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
        tone="muted"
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
        <p className="mt-[16px] max-w-[900px] text-f14 leading-golden text-t2">
          Preparing a project manual? Download the editable three-part{" "}
          <a href="/downloads/f1-frp-handrail-guide-specification.txt" className={link}>
            Section 06 82 14 FRP handrail and guardrail guide specification (TXT)
          </a>{" "}
          and fill in the bracketed load, resin, mounting and submittal fields for your engineer of record.
        </p>
      </PageSection>

      <PageSection id="faq" title="Questions buyers ask" tone="muted">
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
