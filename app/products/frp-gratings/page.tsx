import MaterialTerminologyNote from "@/components/sections/MaterialTerminologyNote";
import type { Metadata } from "next";
import GratingLoadDataRequirements from "@/components/sections/GratingLoadDataRequirements";
import Image from "next/image";
import Link from "next/link";
import { gratingManual } from "@/content/data/downloads";
import PageSection from "@/components/layout/PageSection";
import ProductRfq from "@/components/products/ProductRfq";
import GratingBuyingGuide from "@/components/sections/GratingBuyingGuide";
import GratingHero from "@/components/sections/GratingHero";
import GratingProjectPlanner from "@/components/sections/GratingProjectPlanner";
import GratingVisualGuide from "@/components/sections/GratingVisualGuide";
import GratingSelectionCriteria from "@/components/sections/GratingSelectionCriteria";
import KeyFacts from "@/components/sections/KeyFacts";
import { gratingInquiryHref, gratingRequestItems, pultrudedGratingSelection } from "@/lib/gratingInquiry";
import { approximateInches } from "@/lib/productInquiry";
import GratingClipGuide from "@/components/sections/GratingClipGuide";
import RelatedLinks from "@/components/sections/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import { datasetSchema } from "@/lib/datasetFiles";
import CoverLink from "@/components/ui/CoverLink";
import { FAQList } from "@/components/ui/FAQ";
import Figure from "@/components/ui/Figure";
import {
  pultrudedGratingManualImages,
  pultrudedGratingSpecGroups,
} from "@/content/data/pultrudedGratingSpecs";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { authorsBySlug } from "@/lib/authors";
import { productCovers } from "@/lib/covers";
import { buildPageMetadata, buildProductFamilyPageSchema } from "@/lib/seo";

const pagePath = "/products/frp-gratings";
const seoTarget = getSeoQueryTarget(pagePath);
const pageTitle = seoTarget.title;
const pageDescription = seoTarget.description;
const publishedAt = "2026-04-04";
const updatedAt = "2026-09-20";
const author = authorsBySlug["yifan-liu"];
const reviewer = authorsBySlug["haifeng-gong"];

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
  image: "/products/frp-gratings/opengraph-image",
});

const pultrudedConfigurations = [
  {
    name: "Pedestrian T-Bar Grating",
    description:
      "Wide-top T-shaped bearing bars create a comfortable walking surface while retaining open drainage. Dedicated series reduce the dominant opening for pedestrian and accessibility-governed routes.",
    specs: [
      { label: "Bearing-bar form", value: "Pultruded T-bar" },
      { label: "Catalog depths", value: "25 and 38 mm" },
      { label: "Typical uses", value: "Walkways, platforms, mezzanines, public-access routes" },
    ],
  },
  {
    name: "Industrial I-Bar Grating",
    description:
      "Pultruded I-shaped bearing bars concentrate continuous glass reinforcement in the span direction. Select the series from support spacing, deflection limit, open area and project load case.",
    specs: [
      { label: "Bearing-bar form", value: "Pultruded I-bar" },
      { label: "Catalog depths", value: "25, 30 and 38 mm listed below" },
      { label: "Typical uses", value: "Industrial access, chemical plants, offshore walkways, cooling towers" },
    ],
  },
  {
    name: "High-Load & Cooling-Tower Series",
    description:
      "High-load rows use deeper or more closely spaced bearing bars; cooling-tower rows prioritize open area and airflow. Neither label replaces the project-specific load/deflection table.",
    specs: [
      { label: "High-load reference", value: "HI-4720" },
      { label: "High-open reference", value: "SI-8315 · 83% nominal open area" },
      { label: "Release requirement", value: "Approved span, support, load and deflection schedule" },
    ],
  },
] as const;

const selectionChecks = [
  {
    title: "Confirm bearing-bar direction",
    body: "Pultruded grating is a one-way spanning product. Mark the span direction on the panel-layout drawing and support every cut bearing-bar end.",
  },
  {
    title: "Check service and deflection",
    body: "Select resin, bar depth and spacing against the chemical environment, temperature, support spacing, concentrated load and governing deflection limit.",
  },
  {
    title: "Choose the walking surface",
    body: "Match open area and slot direction to drainage, airflow, accessibility and dropped-object requirements; then confirm a profiled surface or a fine-grit or coarse-grit treatment for the selected series.",
  },
  {
    title: "Issue the clip layout",
    body: "Choose M, J or series-specific T hold-downs from the bearing-bar profile and support access. The approved drawing controls quantity, spacing and complete fastener assembly.",
  },
] as const;

const antiSlipGrades = [
  {
    grade: "Profiled Surface",
    description:
      "Confirm the bearing-bar surface profile and whether added grit is required for the selected series. Specify the slip-test method and service conditions; a profiled finish is different from a molded concave surface.",
  },
  {
    grade: "Fine Grit",
    description:
      "A bonded fine-grit surface for outdoor platforms, wet areas and routine industrial access. Confirm the project slip-test method and acceptance value in the order specification.",
  },
  {
    grade: "Coarse Grit",
    description:
      "A more aggressive surface for offshore, process-water, oily or chemical-splash duty. Cleaning method and footwear exposure should be reviewed with slip performance.",
  },
] as const;

const faqItems = [
  {
    question: "What is pultruded FRP grating?",
    answer:
      "Pultruded FRP grating is assembled from continuous-fiber I-bars or T-bars connected by cross-rods. Most reinforcement runs along the bearing bars, producing high stiffness and strength in the designed span direction. It must be oriented and supported as a one-way spanning panel.",
  },
  {
    question: "Are pultruded fiberglass grating and pultruded FRP grating the same product?",
    answer:
      "For F1's glass-reinforced products, yes. Both terms refer here to open, one-way GFRP panels assembled from pultruded I-bar or T-bar bearing members and cross-rods. FRP is a broader material term, so the project specification should still define the glass reinforcement, resin system, series, surface and load/deflection requirements. Molded FRP grating and closed structural FRP deck panels are separate product families.",
  },
  {
    question: "How is pultruded grating different from molded grating?",
    answer:
      "Pultruded grating is selected for longer one-way spans and higher directional stiffness. Molded grating is cured as a bidirectional mesh panel and is generally more forgiving when a layout needs many irregular cutouts. Molded mesh sizes, nominal panel weights and M/C/J clips are documented on the separate molded FRP grating page, and the molded vs pultruded grating guide compares both families side by side.",
  },
  {
    question: "How is pultruded grating different from a structural FRP deck panel?",
    answer:
      "Pultruded grating is an open-drainage assembly of one-way I-bar or T-bar bearing members and cross-rods. A structural deck panel has a continuous top surface, internal webs and profile-specific edge geometry. Deck sections, joints and A/B/t values are documented on the separate FRP deck-panels page.",
  },
  {
    question: "Which pultruded grating series are suitable for pedestrian routes?",
    answer:
      "Start with the dedicated T-bar pedestrian rows or the I-4010 row shown in the specification table, then verify the actual clear opening and direction of travel against the accessibility code adopted by the project. A series label or a pedestrian badge does not replace the project authority's opening and surface review.",
  },
  {
    question: "Can pultruded FRP grating be cut on site?",
    answer:
      "Yes, using carbide- or diamond-tipped tools with dust extraction and suitable PPE. Keep the bearing bars in the designed span direction, provide support under cut bearing-bar ends, seal cut surfaces with compatible resin and re-check the hold-down arrangement.",
  },
  {
    question: "Which clips are used with pultruded grating?",
    answer:
      "F1 uses compatible M saddle hold-downs, J support-hook assemblies and series-specific T hold-downs. Clip letters are not universal across manufacturers, so order by F1 SKU, bearing-bar series and approved drawing rather than by the letter alone.",
  },
  {
    question: "Are the M, J and T clips supplied in 316 stainless steel?",
    answer:
      "Yes. The F1 pultruded-grating clip kits listed on this page are specified in 316 stainless steel. Final geometry, bolt length, complete fastener assembly, quantity, spacing and tightening requirements are issued for the selected panel and support detail.",
  },
  {
    question: "Where can I get a pultruded grating load table?",
    answer:
      "Send the series, clear span, support width, uniform and concentrated loads, load footprint and deflection limit. F1 will return the applicable project load/deflection table and panel-layout assumptions. Do not substitute a generic load-class label for the selected bearing-bar row.",
  },
];

const keyFacts = [
  { label: "Construction", value: "One-way spanning pultruded I-bar and T-bar bearing bars joined by transverse cross-rods at 152.40 mm centers." },
  { label: "Listed range", value: "36 configurations from 25 to 76 mm deep, 8.5 to 73.6 kg/m² nominal weight, and 12% to 83% nominal open area." },
  { label: "Series families", value: "Pedestrian T-bar (25 and 38 mm), industrial I-bar (25, 30 and 38 mm), high-load (HI/HL) and high-open (SI-8315, 83% open)." },
  { label: "Fixing hardware", value: "Compatible M saddle hold-downs, J support-hook assemblies and series-specific T clips in 316 stainless steel." },
  { label: "Walking surfaces", value: "Profiled bearing-bar surface, bonded fine grit or coarse grit confirmed with the project slip-test requirement." },
  { label: "Load & engineering data", value: "Listed weights and open areas are nominal selection references; project load and deflection tables are issued against span, load footprint and deflection limit." },
] as const;

const th = "px-[14px] py-[8px] font-semibold text-t1";

export default function PultrudedGratingsPage() {
  return (
    <>
      <JsonLd data={datasetSchema("pultruded-grating")} />
      <JsonLd
        data={buildProductFamilyPageSchema({
          name: "Pultruded FRP Grating",
          description: pageDescription,
          path: pagePath,
          image: pultrudedGratingManualImages.hero,
          category: "Pultruded fiberglass I-bar and T-bar grating",
          productLine: "F1-GRID-P",
          schemaType: "CollectionPage",
          datePublished: publishedAt,
          dateModified: updatedAt,
          author: { name: author.fullName, jobTitle: author.jobTitle, path: `/about/authors/${author.slug}` },
          reviewedBy: { name: reviewer.fullName, jobTitle: reviewer.jobTitle, path: `/about/authors/${reviewer.slug}` },
          material: ["Glass fiber", "Polyester resin", "Vinyl ester resin", "Polyurethane resin"],
          additionalProperty: [
            { name: "Bearing-bar forms", value: "Pultruded I-bar and T-bar" },
            { name: "Series", value: "Pedestrian T-bar, industrial I-bar, high-load HI/HL, high-open SI" },
            { name: "Compatible F1 clips", value: "M, J and T clip kits in 316 stainless steel" },
          ],
        })}
      />

      <GratingHero family="pultruded" title="Pultruded FRP grating: T-bar and I-bar"
        description="Select pultruded fiberglass grating for one-way spans, industrial platforms and walkways. Compare 36 T-bar, I-bar and specialty configurations with matched M/J/T clips."
        image={pultrudedGratingManualImages.closeup} imageAlt="Yellow pultruded fiberglass bearing bars and transverse cross-rods"
        caption="Product construction reference. Confirm resin, surface and final geometry for the selected configuration."
        facts={[{ label: "Depth range", value: "25–76 mm" }, { label: "Listed configurations", value: "36 bearing-bar rows" }, { label: "Load direction", value: "Along bearing bars" }, { label: "Fixing hardware", value: "M/J/T · 316SS" }]} />
      <GratingProjectPlanner family="pultruded" />

      <KeyFacts
        title="Pultruded FRP grating: key facts"
        tone="muted"
        summary="Pultruded FRP grating is an open, one-way spanning glass-fiber panel assembled from continuous pultruded I-bar or T-bar bearing bars joined by cross-rods at 152.40 mm centers. F1 Composite lists 36 configurations from 25 to 76 mm deep (8.5–73.6 kg/m², 12–83% nominal open area) with matched 316 stainless steel M, J and T clips."
        facts={keyFacts}
        updated={updatedAt}
      />

      <PageSection id="overview" title="Pultruded bearing bars for open, span-driven grating layouts">
        <div className="grid grid-cols-1 items-start gap-[28px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[48px]">
          <div className="space-y-[14px]">
            <p className="text-f18 leading-golden text-t1">
              For F1&apos;s glass-reinforced products, pultruded fiberglass grating means an open, one-way glass-fiber-reinforced polymer (GFRP) panel assembled from pultruded I-bar or T-bar bearing members and cross-rods. Project specifications often call the same product pultruded FRP grating; the quoted series, resin system, surface and load/deflection table still control.
            </p>
            <p className="text-f16 leading-golden text-t2">
              Every selection starts with the clear span and bearing-bar direction. Match the series to load, deflection, resin, fire, slip and opening requirements; then issue the panel cut plan and M/J/T hold-down arrangement on the approved project drawing.
            </p>
            <MaterialTerminologyNote title="Specifying pultruded GRP grating?">
        These glass-reinforced FRP panels are also known as pultruded GRP grating. Continuous bearing bars carry load in one direction; specify bar depth, clear span, load and resin. For a bidirectional mesh panel, see the separate molded grating range.
      </MaterialTerminologyNote>
            <p className="text-f14 leading-golden text-t2">
              Still choosing between the two? <Link href="/technology/molded-vs-pultruded-frp-grating" className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">Molded vs pultruded FRP grating</Link> compares construction, spans, open area, weight and clips side by side. Walkway rows and catwalk rules: <Link href="/products/fiberglass-catwalk-grating" className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">fiberglass catwalk grating</Link>. Small openings for accessible routes: <Link href="/products/ada-frp-grating" className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">ADA fiberglass grating</Link>.
            </p>
          </div>
          <Figure number={2} title="Rooftop walking surface" note="Catalog photo" caption="Open pultruded grating as a rooftop walkway. The photograph does not establish a specific series, resin or slip rating." bleed>
            <div className="relative aspect-[16/9]">
              <Image
                src={pultrudedGratingManualImages.hero}
                alt="Open pultruded FRP grating installed as a rooftop walking surface"
                fill
                sizes="(max-width: 1024px) 94vw, 46vw"
                className="object-cover"
              />
            </div>
          </Figure>
        </div>
        <aside aria-label="Other surface families" className="mt-[24px] grid grid-cols-1 gap-[10px] md:grid-cols-2">
          <CoverLink href="/products/molded-frp-grating" cover={productCovers["/products/molded-frp-grating"]} title="Need bidirectional molded mesh?" text="View molded FRP grating: square and mini mesh with two-way reinforcement." />
          <CoverLink href="/products/frp-deck-panels" cover={productCovers["/products/frp-deck-panels"]} title="Need a continuous closed-profile surface?" text="View structural FRP deck panels: closed sections with interlocking edges." />
        </aside>
      </PageSection>

      <PageSection id="configurations" title="T-bar, I-bar, high-load and high-open systems" tone="muted">
        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-2">
          {pultrudedConfigurations.map((configuration) => (
            <article key={configuration.name} className="rounded-card border border-border-default bg-white p-[20px] sm:p-[28px]">
              <h3 className="text-f18 font-bold text-t1">{configuration.name}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{configuration.description}</p>
              <dl className="mt-[16px] border-b border-border-default">
                {configuration.specs.map((spec) => (
                  <div key={spec.label} className="grid gap-[4px] border-t border-border-default py-[8px] sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-[12px]">
                    <dt className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">{spec.label}</dt>
                    <dd className="text-f14 leading-golden text-t1">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection
        id="pultruded-grating-specifications"
        title="Common I-bar and T-bar production configurations"
        count={`${pultrudedGratingSpecGroups.reduce((sum, group) => sum + group.rows.length, 0)} configurations`}
        intro="Compare all 36 bearing-bar configurations below. Dimensions are millimeters; weight is nominal kg/m². Approximate inch depths are for reference. Choose a row to prefill your quotation request. Confirm resin, dimensions, tolerances and project load/deflection data before release."
      >
        <div className="space-y-[12px]">
          {pultrudedGratingSpecGroups.map((group, index) => (
            <details key={group.name} open={index < 2} className="group rounded-card border border-border-default bg-white">
              <summary className="cursor-pointer list-none px-[20px] py-[14px] sm:px-[24px]">
                <div className="flex items-center justify-between gap-[12px]">
                  <div>
                    <h3 className="text-f18 font-bold text-t1">{group.name}</h3>
                    <p className="mt-[2px] text-f14 leading-golden text-t3">{group.description}</p>
                  </div>
                  <span aria-hidden="true" className="text-f18 font-bold text-teal-text transition-transform group-open:rotate-45">+</span>
                </div>
              </summary>
              <div className="border-t border-border-default">
                <div className="overflow-x-auto" role="region" aria-label="Pultruded specifications, scroll horizontally" tabIndex={0}>
                  <table className="w-full min-w-[760px] border-collapse text-left text-f14 tabular-nums">
                    <caption className="sr-only">Pultruded grating nominal selection specifications</caption>
                    <thead>
                      <tr className="border-b border-border-default bg-bg2">
                        <th scope="col" className={th}>Type</th>
                        <th scope="col" className={th}>Depth (mm)</th>
                        <th scope="col" className={th}>Bearing-bar center (mm)</th>
                        <th scope="col" className={th}>Cross-bar center (mm)</th>
                        <th scope="col" className={th}>Open area</th>
                        <th scope="col" className={th}>Weight (kg/m²)</th>
                        <th scope="col" className={th}><span className="sr-only">Quotation</span></th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.rows.map((row) => (
                        <tr key={row.type} className="border-b border-border-default last:border-b-0">
                          <th scope="row" className="px-[14px] py-[8px] font-semibold text-t1">{row.type}</th>
                          <td className="px-[14px] py-[8px] text-t1">{row.depth}<span className="block whitespace-nowrap text-f12 text-t3">≈ {approximateInches(parseFloat(row.depth))} in</span></td>
                          <td className="px-[14px] py-[8px] text-t2">{row.bearingBarCenter}</td>
                          <td className="px-[14px] py-[8px] text-t2">{row.crossBarCenter}</td>
                          <td className="px-[14px] py-[8px] text-t2">{row.openArea}</td>
                          <td className="px-[14px] py-[8px] text-t2">{row.weight}</td>
                          <td className="px-[14px] py-[8px] text-right"><Link href={gratingInquiryHref("pultruded", pultrudedGratingSelection(row), "grating-spec-row")} className="relative inline-flex min-h-[44px] items-center whitespace-nowrap text-f14 font-bold text-teal-text underline underline-offset-4">Quote this spec<span className="sr-only">: { row.type }</span></Link></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </details>
          ))}
        </div>
        <p className="mt-[12px] max-w-[960px] text-f14 leading-golden text-t3">Cross-bar center is listed as 152.40 mm throughout the overview table. Accessibility, maximum panel size, stock status, resin, surface and load capacity require separate order confirmation. The same table, with resin systems, surfaces, stair treads and clips, is in the <a href={gratingManual.file} className="font-semibold text-teal-text underline underline-offset-4">FRP grating product manual (PDF)</a>.</p>
      </PageSection>

      <PageSection id="checks" title="Four checks before releasing a pultruded grating layout" tone="muted">
        <ol className="grid grid-cols-1 gap-[12px] md:grid-cols-2 lg:grid-cols-4">
          {selectionChecks.map((item, index) => (
            <li key={item.title} className="rounded-card border border-border-default bg-white p-[20px] sm:p-[24px]">
              <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Check {index + 1}</p>
              <h3 className="mt-[6px] text-f18 font-bold text-t1">{item.title}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{item.body}</p>
            </li>
          ))}
        </ol>
      </PageSection>

      <GratingVisualGuide firstFigure={3} tone="white" />
      <GratingSelectionCriteria figure={5} tone="muted" />
      <GratingClipGuide family="pultruded" tone="white" />

      <PageSection id="surfaces" title="Profiled, fine-grit and coarse-grit pultruded surfaces" tone="muted">
        <div className="grid grid-cols-1 gap-[12px] lg:grid-cols-3">
          {antiSlipGrades.map((grade) => (
            <article key={grade.grade} className="rounded-card border border-border-default bg-white p-[20px] sm:p-[24px]">
              <h3 className="text-f18 font-bold text-t1">{grade.grade}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{grade.description}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <GratingBuyingGuide family="pultruded" tones={["white", "muted"]} />

      <GratingLoadDataRequirements family="pultruded" />

      <PageSection id="grating-faq" title="Pultruded FRP grating questions">
        <FAQList items={faqItems} />
      </PageSection>

      <RelatedLinks groups={[
        { title: "Related FRP products", links: [
          { href: "/products/frp-deck-panels", label: "Structural FRP deck panels, closed-profile surface" },
          { href: "/products/molded-frp-grating", label: "Molded FRP grating, square and mini mesh" },
          { href: "/pultruded-frp-profiles", label: "All pultruded FRP profiles" },
          { href: "/products/frp-stair-treads", label: "Pultruded T-bar stair treads" },
          { href: "/products/frp-handrail-systems", label: "Fiberglass handrail systems" },
          { href: "/products/fiberglass-structural-shapes/frp-i-beam", label: "FRP I-beam supports" },
          { href: "/products/frp-fasteners-fittings", label: "FRP fasteners and fittings" },
        ]},
        { title: "Applications", links: [
          { href: "/applications/frp-pedestrian-bridge-superstructures", label: "Pedestrian bridge superstructures" },
          { href: "/industries/marine", label: "Marine and offshore gratings" },
          { href: "/industries/industrial", label: "Industrial access platforms" },
          { href: "/case-studies/coastal-marina-walkway", label: "Coastal marina walkway" },
        ]},
        { title: "Technical resources", links: [
          { href: "/products/grating", label: "Molded vs pultruded grating" },
          { href: "/technology/frp-vs-steel-gratings", label: "FRP grating vs steel" },
          { href: "/tools/frp-grating-selector", label: "Grating selector: depth, open area and weight" },
          { href: "/tools/access-geometry-checker", label: "Walkway, stair and ladder checker" },
          { href: "/tools/frp-life-cycle-cost-calculator", label: "Life-cycle cost vs galvanized steel" },
          { href: "/resources/blog/how-to-read-frp-grating-load-table", label: "How to read a grating load table" },
          { href: "/resources/blog/frp-grating-specification-guide", label: "FRP grating specification guide" },
          { href: "/resources/blog/how-to-install-frp-grating", label: "How to install FRP grating" },
        ]},
      ]} />

      <PageSection id="quote" title="Need pultruded I-bar or T-bar grating with matched 316SS clip kits?" tone="deep">
        <ProductRfq
          product="Pultruded FRP grating"
          productPath={pagePath}
          quoteHref={gratingInquiryHref("pultruded", undefined, "grating-footer")}
          items={gratingRequestItems}
          links={[{ label: "Build a panel schedule", href: "#grating-quote" }]}
          intro="Choose a row in the specification table or send a drawing. Quantities, cutting, clip kits and delivery scope are confirmed with the quotation."
          advisorPrompt="I need pultruded FRP grating for [application]. Candidate I-bar/T-bar series [or unsure], clear span [mm], support width [mm], uniform and point loads [details], deflection limit [L/...], opening/accessibility requirement [details], resin/chemical exposure [details], support flange and underside access [details]. Please select the panel series, M/J/T 316SS clips and required load-table/approval documents."
        />
      </PageSection>
    </>
  );
}
