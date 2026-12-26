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
  frpFixedLadderCatalogSpecs,
  frpLadderCageComponents,
  frpLadderCageLayoutReferences,
  frpLadderManualImageAssets,
  frpLadderRungCoverGroups,
  type CatalogSpecRow,
} from "@/content/data/frpLadderSpecs";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { LADDER_CODES, checkLadder, type LadderCode } from "@/lib/accessGeometry";
import { authorsBySlug, reviewerCredit } from "@/lib/authors";
import { buildRfqHref } from "@/lib/rfq";
import { buildPageMetadata, buildProductFamilyPageSchema } from "@/lib/seo";

const pagePath = "/products/frp-ladders";
const seoTarget = getSeoQueryTarget(pagePath);
const publishedAt = "2026-08-30";
const updatedAt = "2026-12-26";
const author = authorsBySlug["yifan-liu"];
const reviewer = authorsBySlug["haifeng-gong"];

export const metadata: Metadata = buildPageMetadata({
  title: seoTarget.title,
  description: seoTarget.description,
  path: pagePath,
  image: "/products/frp-ladders/opengraph-image",
});

const selectionInputs = [
  {
    title: "Access geometry",
    body: "State vertical rise, lower and upper landing levels, step-across or walk-through exit, available wall stand-off and all nearby obstructions.",
  },
  {
    title: "Governing standard",
    body: "Name the jurisdiction, owner specification and fixed-ladder standard. Cage, ladder-safety and personal-fall-arrest requirements are not interchangeable.",
  },
  {
    title: "Support substrate",
    body: "Identify concrete, steel, masonry or FRP framing, plus edge distances and access behind the support. The substrate controls bracket and anchor design.",
  },
  {
    title: "Environment",
    body: "List chemicals, concentration, temperature, washdown, UV and electrical exposure so the resin, surface and metal hardware can be selected for the service.",
  },
  {
    title: "Fall-protection interface",
    body: "Confirm whether the design needs a cage, vertical ladder-safety system, personal fall-arrest interface, rest platform or a combination under the adopted rules.",
  },
  {
    title: "Release package",
    body: "Approve the elevation, bracket schedule, splice locations, top transition, rung arrangement, anchor schedule and bill of materials before fabrication.",
  },
] as const;

const ladderTypes = [
  { type: "Fixed FRP ladder", what: "Permanently mounted side rails and rungs on brackets", supply: "This page: catalog rails, rungs and brackets, released to an approved elevation" },
  { type: "Caged fixed ladder", what: "Fixed ladder with hoops and vertical cage strips", supply: "This page: optional cage components; the governing rule decides whether a cage is enough" },
  { type: "Ladder with a ladder safety system", what: "Fixed ladder with a vertical rail or cable and a sliding fall arrester", supply: "The ladder from this page; the certified safety system from its own maker" },
  { type: "Walk-through or side-step exit", what: "Top transition onto a platform or roof", supply: "This page: rail extension and landing detail on the drawing, handrail from the handrail page" },
  { type: "FRP cable ladder", what: "Cable tray made of two channel rails and rungs", supply: "Not a climbing ladder: see FRP cable trays and ladders" },
  { type: "Portable fiberglass ladder", what: "Step or extension ladder for electricians and maintenance", supply: "Not supplied by F1" },
] as const;

// Requirement text only; a sample above 24 ft brings out the OSHA fall-protection rule.
const ladderCodes: LadderCode[] = ["osha", "iso14122-4", "as1657"];
const ladderRules = ladderCodes.map((code) => ({
  code,
  name: LADDER_CODES[code],
  rows: checkLadder({ code, rungPitchMm: 300, clearWidthMm: 410, toeClearanceMm: 200, heightMm: 9000, railExtensionMm: 1070, fallProtection: "ladder-safety-system", newInstallation: true }).map((check) => ({ label: check.label, requirement: check.requirement, clause: check.clause })),
}));

const faqItems = [
  {
    question: "What does FRP ladder mean?",
    answer:
      "FRP stands for fiberglass reinforced plastic (or polymer). An FRP ladder, also called a fiberglass or GRP ladder, has rails and rungs made of glass fibers in resin instead of steel, aluminum or timber. In industry the term usually means a fixed access ladder for corrosive or electrical areas; in hardware stores it can also mean a portable fiberglass step or extension ladder.",
  },
  {
    question: "Is this a portable fiberglass ladder or a fixed FRP access ladder?",
    answer:
      "This page covers permanently mounted industrial fixed ladders assembled from FRP side rails, fluted rungs, brackets and optional access-safety components. It does not cover consumer step ladders, extension ladders or FRP cable-ladder trays.",
  },
  {
    question: "What nominal dimensions are listed for the FRP fixed ladder?",
    answer:
      "The source catalog lists 500 mm outside rail-to-rail width, 300 mm rung spacing, 32 mm outside-diameter fluted rungs with 6.4 mm wall, and 50.8 × 50.8 × 6.4 mm square side rails. If the 500 mm is measured over the outside faces of the 50.8 mm rails, the clear width between rails is about 398 mm, just under the 16 in (406 mm) minimum clear width in OSHA 1910.23(b)(4). State the clear width required by the governing standard in the RFQ. These are catalog references; the approved project drawing controls the released geometry.",
  },
  {
    question: "Does a fiberglass ladder cage satisfy the fall-protection requirement?",
    answer:
      "Not automatically. The required system depends on ladder height, installation date, jurisdiction and owner standard. For U.S. general-industry fixed ladders extending more than 24 ft, OSHA 1910.28(b)(9) addresses ladder-safety or personal-fall-arrest systems; a cage may coexist but must not be treated as a universal substitute. Confirm the adopted rule before release.",
  },
  {
    question: "Can the ladder be evaluated to OSHA or ISO 14122-4?",
    answer:
      "It can be evaluated when the RFQ identifies the applicable standard and supplies the full access geometry, support substrate, fall-protection concept and load basis. The catalog dimensions alone are not a compliance certificate, and ISO 14122-4 specifically addresses permanent access to machinery within its stated scope.",
  },
  {
    question: "What are the C-shape and U-shape fiberglass rung products?",
    answer:
      "They are thin gritted covers fitted over existing steel or timber rungs. They are separate from the complete ladder's 32 mm fluted FRP tube rung and do not establish a whole-ladder load rating. Adhesive, substrate preparation and slip-test requirements must be specified for the retrofit.",
  },
  {
    question: "What should an FRP ladder RFQ include?",
    answer:
      "Send the vertical rise, clear width and stand-off, top-exit detail, wall or frame substrate, bracket locations, exposure, governing standard, cage or fall-protection concept, color, quantity and destination. A marked elevation or CAD file is the fastest route to an approved BOM and fabrication drawing.",
  },
];

// What a ladder quotation needs, from the FAQ answer on the RFQ.
const requestItems = [
  { title: "Elevation", text: "Vertical rise, clear width, wall stand-off and the top-exit detail, marked on an elevation or CAD file." },
  { title: "Supports", text: "Wall or frame substrate and the bracket locations." },
  { title: "Standard and fall protection", text: "The governing standard and the cage or ladder-safety concept." },
  { title: "Exposure and delivery", text: "Exposure, color, quantity and destination." },
];

const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";

function SpecTable({ rows, caption }: { rows: readonly CatalogSpecRow[]; caption: string }) {
  return (
    <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
      <table className="w-full border-collapse text-left text-f14">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-border-default bg-bg2">
            <th scope="col" className="px-[16px] py-[8px] font-semibold text-t1">Component / parameter</th>
            <th scope="col" className="px-[16px] py-[8px] font-semibold text-t1">Nominal catalog value</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.item} className="border-b border-border-default last:border-b-0">
              <th scope="row" className="px-[16px] py-[10px] font-semibold text-t1">{row.item}</th>
              <td className="px-[16px] py-[10px] text-t2">{row.nominalValue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function FrpLaddersPage() {
  const quoteHref = buildRfqHref({ source: "ladder-product-header", product: "FRP fixed ladder", productPath: pagePath });
  return (
    <>
      <JsonLd
        data={buildProductFamilyPageSchema({
          name: "Fiberglass Fixed Ladders and Industrial FRP Access Systems",
          description: seoTarget.description,
          path: pagePath,
          image: frpLadderManualImageAssets.hero,
          category: "Fiberglass fixed ladder systems",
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
        tag="Fixed ladders"
        line={{ name: "F1-STRUX", label: "Fixed ladders" }}
        title="Fiberglass fixed ladders and FRP access systems"
        description="Industrial fixed FRP / GRP ladder assemblies with pultruded side rails, fluted rungs, mounting brackets, optional cage components and separate C/U rung-cover retrofits. Nominal catalog dimensions are shown below; the approved project drawing controls fabrication and fall-protection interfaces."
        facts={[
          { label: "Side rails", value: "50.8 mm square tube" },
          { label: "Rungs", value: "32 mm fluted tube" },
          { label: "Rung spacing", value: "300 mm" },
          { label: "Release", value: "Approved drawing" },
        ]}
        actions={{
          primary: { label: "Request a quote", href: quoteHref },
          secondary: { label: "See the dimensions", href: "#specifications", variant: "secondary" },
          stickyMobile: true,
        }}
        figure={
          <Figure number={1} title="Fixed ladder with cage" note="Reference photo" caption="Manual-derived product reference, cropped to remove all source branding. It illustrates a fixed ladder and cage arrangement, not an F1 project case study or a compliance certificate." bleed>
            <div className="relative aspect-[16/10]">
              <Image
                src={frpLadderManualImageAssets.hero}
                alt="Yellow fiberglass fixed ladder with circular cage hoops and vertical cage strips"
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
          { label: "FRP Fixed Ladders" },
        ]}
      />

      <PageNav
        items={[
          { id: "overview", label: "Overview" },
          { id: "types", label: "Ladder types" },
          { id: "specifications", label: "Dimensions" },
          { id: "cage", label: "Cage" },
          { id: "rung-covers", label: "Rung covers" },
          { id: "codes", label: "Ladder rules" },
          { id: "inputs", label: "Inputs" },
          { id: "faq", label: "FAQ" },
          { id: "quote", label: "Quote" },
        ]}
      />

      <PageSection id="overview" title="A complete FRP fixed ladder is a project assembly, not a loose profile">
        <div className="grid grid-cols-1 items-start gap-[28px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[48px]">
          <div className="space-y-[14px] text-f16 leading-golden text-t2">
            <p className="text-f18 text-t1">
              The assembly combines square pultruded side rails, fluted round rungs, rung gaskets, splice bars and project-specific wall or floor brackets. Optional hoops and cage strips form one access-safety arrangement; a vertical ladder-safety or personal-fall-arrest interface may still govern under the adopted standard.
            </p>
            <p>
              This product page owns the fixed industrial ladder intent. For platform-edge protection, use the separate{" "}
              <Link href="/products/frp-handrail-systems" className={link}>
                fiberglass handrail and guardrail systems
              </Link>{" "}
              page; for walking surfaces, use FRP stair treads or grating.
            </p>
            <MaterialTerminologyNote title="GRP ladders for permanent access">
              GRP ladders and fiberglass fixed ladders describe the glass-reinforced access assemblies shown here. This range is for permanent industrial access; portable stepladders and extension ladders require different specifications. Confirm the installation geometry and fall-protection interfaces.
            </MaterialTerminologyNote>
          </div>
          <aside className="rounded-card border border-border-default bg-bg2 p-[20px] sm:p-[28px]">
            <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Catalog boundary</p>
            <h3 className="mt-[6px] text-f18 font-bold text-t1">Nominal dimensions, then an approved drawing</h3>
            <p className="mt-[8px] text-f14 leading-golden text-t2">
              The manual gives geometry but no whole-ladder rated load, rung proof load, anchor capacity, resin grade, fire rating or slip-test value. F1 therefore releases each ladder only after the elevation, support, fall-protection concept, BOM and connection schedule are reviewed.
            </p>
          </aside>
        </div>
      </PageSection>

      <PageSection
        id="types"
        title="Which FRP ladder do you need?"
        tone="muted"
        intro="“FRP ladder” covers several different products. This page supplies the permanent industrial kind."
      >
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Types of FRP ladder and what F1 supplies for each</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Type", "What it is", "Supply"].map((heading) => <th key={heading} scope="col" className="px-[16px] py-[8px] font-semibold text-t1">{heading}</th>)}
              </tr>
            </thead>
            <tbody>
              {ladderTypes.map((row) => (
                <tr key={row.type} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className="px-[16px] py-[10px] font-semibold text-t1">{row.type}</th>
                  <td className="px-[16px] py-[10px] text-t2">{row.what}</td>
                  <td className="px-[16px] py-[10px] text-t2">{row.supply}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[16px] text-f14 leading-golden text-t2">
          Cable ladders are on{" "}
          <Link href="/applications/frp-cable-tray-supports" className={link}>FRP cable trays and ladders</Link>. If people climb the route every day or carry tools and parts, a stair is usually the better choice: see{" "}
          <Link href="/products/frp-stairs" className={link}>FRP stairs</Link> for layouts by rise, or{" "}
          <Link href="/products/frp-access-platforms-stairs" className={link}>FRP platforms and crossovers</Link> for the deck the ladder serves.
        </p>
      </PageSection>

      <PageSection
        id="specifications"
        title="Manual-verified nominal ladder dimensions"
        intro="Values are transcribed from the product manual and rebuilt as accessible HTML. They are useful for early layout and RFQ comparison, but they are not a substitute for the approved ladder elevation, load verification or anchor design."
      >
        <SpecTable rows={frpFixedLadderCatalogSpecs} caption="Nominal FRP fixed ladder dimensions from the product manual" />
      </PageSection>

      <PageSection id="cage" title="Hoops, cage strips and mounting references" tone="muted">
        <div className="grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[48px]">
          <Figure number={2} title="Typical cage arrangement" note="Manual drawing" caption="Manual-derived typical arrangement. The catalog dimensions shown here are not current legal requirements; the project standard and approved drawing control.">
            <div className="relative aspect-[37/26] bg-white">
              <Image
                src={frpLadderManualImageAssets.cageLayout}
                alt="Typical FRP fixed ladder cage arrangement with hoops, strips, brackets, walk-through and catalog dimensions"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain"
              />
            </div>
          </Figure>
          <div className="space-y-[16px]">
            <SpecTable rows={frpLadderCageComponents} caption="Optional ladder cage components" />
            <SpecTable rows={frpLadderCageLayoutReferences} caption="Ladder cage layout references" />
          </div>
        </div>
      </PageSection>

      <PageSection
        id="rung-covers"
        title="C-shape and U-shape fiberglass ladder rung covers"
        intro="These gritted covers fit over existing steel or timber rungs. They are a retrofit accessory—not the complete ladder's 32 mm fluted FRP tube rung—and require a substrate, adhesive, preparation and slip-performance specification."
      >
        <div className="grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-[48px]">
          <Figure number={3} title="C- and U-shape rung covers" note="Manual photo" caption="Manual-derived, supplier-neutral product crop. The source does not publish a slip coefficient, wear test or adhesive system.">
            <div className="relative aspect-[137/65] bg-white">
              <Image
                src={frpLadderManualImageAssets.rungCovers}
                alt="C-shape and U-shape gritted fiberglass covers for existing ladder rungs"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-contain"
              />
            </div>
          </Figure>
          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-1">
            {frpLadderRungCoverGroups.map((group) => (
              <article key={group.shape} className="rounded-card border border-border-default bg-white p-[20px]">
                <h3 className="text-f18 font-bold text-t1">{group.shape} cover</h3>
                <p className="mt-[4px] font-mono text-f12 uppercase tracking-[0.06em] text-t3">Reference: {group.fitReference}</p>
                <ul className="mt-[12px] flex flex-wrap gap-[6px]">
                  {group.sizes.map((size) => (
                    <li key={size} className="rounded-tag border border-border-default bg-bg2 px-[8px] py-[3px] text-f14 text-t1">{size}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </PageSection>

      <PageSection id="codes" title="Fixed ladder rules by code" tone="muted" intro="Requirement text from the access geometry checker. Compare it with the catalog dimensions above before release; the rule adopted for the site governs.">
        <div className="grid gap-[16px] lg:grid-cols-3">
          {ladderRules.map((rule) => (
            <div key={rule.code} className="overflow-hidden rounded-card border border-border-default bg-white">
              <h3 className="border-b border-border-default bg-bg2 px-[16px] py-[12px] text-f16 font-bold text-t1">{rule.name}</h3>
              <table className="w-full border-collapse text-left text-f14 leading-golden">
                <caption className="sr-only">{rule.name} fixed ladder requirements</caption>
                <tbody>
                  {rule.rows.map((row) => (
                    <tr key={row.label} className="border-b border-border-default align-top last:border-b-0">
                      <th scope="row" className="w-[36%] px-[14px] py-[10px] font-semibold text-t1">{row.label}</th>
                      <td className="px-[14px] py-[10px] text-t2">{row.requirement} <span className="text-t3">({row.clause})</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
        <p className="mt-[16px] text-f14 leading-golden text-t2">
          Check a proposed ladder with the <Link href="/tools/access-geometry-checker" className={link}>access geometry checker</Link>. The catalog 500 mm outside width gives about 398 mm between 50.8 mm rails, so state the clear width your rule needs in the RFQ.
        </p>
      </PageSection>

      <PageSection id="inputs" title="Six inputs that turn a catalog ladder into a releasable system">
        <ol className="grid grid-cols-1 gap-[12px] md:grid-cols-2 lg:grid-cols-3">
          {selectionInputs.map((input, index) => (
            <li key={input.title} className="rounded-card border border-border-default bg-white p-[20px]">
              <span className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Input {index + 1}</span>
              <h3 className="mt-[4px] text-f16 font-bold text-t1">{input.title}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{input.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-[16px] rounded-card border border-warn-border bg-warn-bg px-[16px] py-[12px] text-f14 leading-golden text-t2">
          <strong className="text-t1">Safety-standard checkpoint.</strong>{" "}
          For U.S. general industry, review{" "}
          <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.23" target="_blank" rel="noopener noreferrer" className={link}>OSHA 1910.23</a>{" "}
          and{" "}
          <a href="https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.28" target="_blank" rel="noopener noreferrer" className={link}>OSHA 1910.28</a>.
          For permanent access to machinery, confirm whether{" "}
          <a href="https://www.iso.org/standard/61283.html" target="_blank" rel="noopener noreferrer" className={link}>ISO 14122-4:2016</a>{" "}
          is within scope. Catalog cage dimensions do not themselves establish compliance.
        </p>
      </PageSection>

      <PageSection id="faq" title="Questions buyers ask" tone="muted">
        <FAQList items={faqItems} />
      </PageSection>

      <RelatedLinks
        background="white"
        groups={[
          {
            title: "Complete the access system",
            links: [
              { href: "/products/frp-handrail-systems", label: "FRP handrails for ladder landings" },
              { href: "/products/frp-stair-treads", label: "Fiberglass stair treads" },
              { href: "/products/molded-frp-grating", label: "Molded FRP platform grating" },
              { href: "/products/frp-gratings", label: "Pultruded FRP walkway grating" },
            ],
          },
          {
            title: "Profiles and engineering",
            links: [
              { href: "/products/frp-fasteners-fittings", label: "FRP fasteners and connection fittings" },
              { href: "/products/fiberglass-structural-shapes/frp-square-tube", label: "Fiberglass square tubes" },
              { href: "/products/fiberglass-structural-shapes/frp-tube", label: "Fiberglass round tubes" },
              { href: "/applications/frp-chemical-plant-platforms", label: "Chemical plant access platforms" },
              { href: "/technology/quality-testing", label: "Quality and testing" },
            ],
          },
          {
            title: "Code guides",
            links: [
              { href: "/resources/blog/fixed-ladder-requirements-osha-iso-14122-4", label: "Fixed ladder requirements: OSHA and ISO 14122-4" },
              { href: "/resources/blog/frp-handrail-guardrail-requirements-osha-ibc-iso-14122", label: "Guardrail requirements: OSHA, IBC and ISO 14122-3" },
              { href: "/tools/access-geometry-checker", label: "Ladder, stair and walkway checker" },
              { href: "/technology/aluminum-vs-fiberglass-ladder", label: "Aluminum vs fiberglass ladder comparison" },
            ],
          },
        ]}
      />

      <PageSection id="quote" title="Quote a fixed ladder" tone="deep">
        <ProductRfq
          product="FRP fixed ladders"
          productPath={pagePath}
          quoteHref={quoteHref}
          items={requestItems}
          intro="Send the ladder elevation, the supports, the governing standard and the destination."
          links={[{ label: "Check the ladder geometry first", href: "/tools/access-geometry-checker" }]}
          advisorPrompt="I need an industrial fiberglass fixed ladder: vertical rise [mm], lower/upper landing and top-exit geometry [describe or attach drawing], support substrate [concrete/steel/FRP], wall stand-off [mm], environment [chemical/coastal/electrical], governing standard [OSHA/ISO/local], and fall-protection concept [cage/ladder-safety system]. Build the RFQ checklist and flag what needs engineering approval."
        />
      </PageSection>
    </>
  );
}
