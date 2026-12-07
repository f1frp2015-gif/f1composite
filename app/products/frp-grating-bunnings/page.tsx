import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import KeyFacts from "@/components/sections/KeyFacts";
import ProductRfq from "@/components/products/ProductRfq";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import CoverCard from "@/components/ui/CoverCard";
import Figure from "@/components/ui/Figure";
import { FAQList } from "@/components/ui/FAQ";
import { australiaContact } from "@/content/data/australia";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { productCovers } from "@/lib/covers";
import { gratingRequestItems } from "@/lib/gratingInquiry";
import { buildRfqHref } from "@/lib/rfq";
import { absoluteUrl, buildPageMetadata, orgRef, websiteRef } from "@/lib/seo";

const path = "/products/frp-grating-bunnings";
const seo = getSeoQueryTarget(path);
const LAST_UPDATED = "2026-12-06";
const bunningsUrl = "https://www.bunnings.com.au/matrix-1200-x-400-x-40mm-charcoal-fast-floor-panel_p3042389";
const matrixUrl = "https://jackmatrix.com.au/ground-panels/";
const baseMetadata = buildPageMetadata({ title: seo.title, description: seo.description, path, image: `${path}/opengraph-image` });
export const metadata: Metadata = { ...baseMetadata, openGraph: { ...baseMetadata.openGraph, locale: "en_AU" } };

const inquiryHref = `${buildRfqHref({
  source: "frp-grating-bunnings",
  product: "FRP grating for an Australian project",
  productPath: path,
  message: "Please review and quote FRP grating for my Australian project.\n\nApplication:\nMoulded / pultruded / help with selection:\nPanel sizes or cut plan:\nQuantity (panels or total area):\nClear span, supports and design loads:\nResin, surface and exposure:\nClips, cutouts and required documents:\nDelivery suburb, state and postcode:\nRequired date:\n\nPlease confirm the proposed configuration, applicable load data, minimum order, packing, freight scope and lead time.",
})}&country=Australia`;

const comparisons = [
  ["Material", "Matrix ground panels are described by the supplier as recycled plastic.", "Continuous glass fibre reinforcement in a thermoset resin matrix; choose moulded mesh or pultruded bearing bars."],
  ["Support condition", "The Bunnings Fast Floor listing describes shed, storage and vehicle parking areas laid on a prepared flat surface.", "Engineered to span clear distances between steel, concrete or FRP bearers, held down with 316 stainless steel clips."],
  ["Panel formats", "The linked Fast Floor product is a modular tile listed at 1200 × 400 × 40 mm. Follow its own installation instructions.", "Full structural panels (commonly 1220 × 2440 mm or 1220 × 3660 mm) in 25, 30, 38 or 50 mm depths, or factory-cut to a panel schedule."],
  ["Loads and slip data", "Confirm suitability for your intended installation directly with the retail product supplier.", "Request span-load deflection tables and surface test evidence (such as AS 1657 and AS 4586 scope) matching the offered panel."],
  ["Buying route", "Check the retailer for current unit price, local store stock and same-day collection.", "Request a project quotation covering panels, cut-outs, 316SS clip kits, export crating and delivery to your Australian postcode."],
] as const;

const australianPanelRows = [
  ["Moulded square mesh", "38 × 38 mm", "25, 30, 38, 50 mm", "1220 × 2440 · 1220 × 3660 mm", "Bi-directional span; plant platforms, wash bays, sumps & pipe cut-outs"],
  ["Moulded mini mesh", "19 × 19 / 38 × 38 mm", "30, 38 mm", "1220 × 2440 · 1220 × 3660 mm", "Coastal boardwalks, marinas, public walkways & dropped-tool zones"],
  ["Pultruded I-bar / T-bar", "40–60% open area", "25, 30, 38 mm", "1220 × 2440 · 1220 × 3660 mm", "Long one-way spans along pipe racks, conveyors & rooftop catwalks"],
] as const;

const options = [
  { href: "/products/molded-frp-grating", title: "Moulded FRP grating", label: "Mesh panels", text: "Start here for platforms with frequent cutouts or layouts requiring support in both directions. Compare square mesh and mini mesh against the opening and access requirements.", facts: ["Square & mini mesh", "Cut plans & fixing clips"] },
  { href: "/products/frp-gratings", title: "Pultruded FRP grating", label: "Bearing-bar panels", text: "Start here when the main span direction is defined. Compare I-bar and T-bar configurations, and align the bearing bars with the designed span before checking load data.", facts: ["I-bar & T-bar configurations", "Directional load path"] },
] as const;

const specifications = [
  { title: "Panel dimensions & openings", text: "Supply panel length, width, clear openings and any cutouts. Mesh designation and bar centres are not the clear opening." },
  { title: "Span, load & deflection", text: "Include support spacing and width, distributed or point loads, load footprint and allowable deflection. Thickness alone does not establish capacity." },
  { title: "Resin & exposure", text: "State chemicals, concentration, temperature, salt spray and sunlight exposure. Match the resin and surface protection to the service environment." },
  { title: "Walking surface & fixings", text: "Identify wet use, footwear, grit or other finish, clip kits and supporting frame material. Request test evidence for the proposed configuration." },
];

const faqs = [
  { question: "Does Bunnings sell FRP grating?", answer: "The Bunnings product linked here is Matrix Fast Floor; the Matrix supplier describes its ground panels as recycled plastic. That listing does not establish availability of glass-reinforced FRP grating across the retailer's range. Check the exact product material, your local store and current availability directly with Bunnings." },
  { question: "Is Matrix Fast Floor the same as fibreglass grating?", answer: "The linked Matrix ground-panel range is described as recycled plastic and is designed to sit on a prepared flat surface. F1's FRP or GRP grating uses glass fibre reinforcement and thermoset resin in a moulded grid or pultruded bar assembly engineered to span between bearers. Compare the specific products and their installation data before choosing; a similar open-grid appearance does not establish equivalent spanning strength." },
  { question: "What about retail plastic stormwater drain grates vs FRP trench grating?", answer: "Hardware stores commonly stock polymer strip-drain channels for domestic driveways and patios. Industrial wash bays, chemical bunds and plant floor trenches usually sit in concrete rebates spanning wider clear openings and exposed to hot washdown, acids or forklifts. Specify moulded FRP grating (typically 38 mm or 50 mm deep in vinyl ester or isophthalic resin) against the clear trench width and wheel or foot load." },
  { question: "What standard FRP grating panel sizes are supplied to Australia?", answer: "Standard master sheet sizes are 1220 × 2440 mm (nominal 4 × 8 ft) and 1220 × 3660 mm (nominal 4 × 12 ft) in 25, 30, 38 and 50 mm depths. Panels can be shipped as full stock sheets for site trimming or factory-cut to your dimensioned panel schedule with cut-edges sealed." },
  { question: "Is FRP grating cheaper than Bunnings flooring?", answer: "There is no useful price comparison without matching the application and scope. Compare total usable area, required supports, cutting waste, fixing kits, freight and installation. Ask F1 for a written project quotation and check the current retailer price separately." },
  { question: "Can I use FRP grating for a shed floor or vehicle parking?", answer: "Describe the base and whether the panel will span between supports. Vehicle wheels create concentrated loads; a pedestrian grating selection is not a vehicle rating. The selected panel and supporting structure need applicable load data and design review before use." },
  { question: "Can I order cut-to-size panels or a small quantity?", answer: "Send the dimensions, cutouts and number of panels, even for a small requirement. Cutting scope, minimum quantity, sample arrangements and delivery cost are confirmed in the quotation. For an immediate retail purchase, check local availability with the retailer." },
  { question: "Do you supply Australian projects?", answer: `Yes. Submit your delivery suburb, state and postcode with the panel schedule. ${australiaContact.name} is F1 Composite's Australian contact in ${australiaContact.city}. Supply is through F1's China production network; freight terms and delivery timing are confirmed per order.` },
  { question: "Does F1 grating automatically meet AS 1657 or AS 4586 requirements?", answer: "No generic material label establishes compliance. On Australian walkways and platforms, engineers typically check geometry and floor actions to AS 1657 and wet slip classification to AS 4586. Provide your project's structural, slip, fire and access criteria and request evidence matching the proposed panel, resin, gritted surface and installation so your project designer can verify suitability." },
  { question: "Is F1 Composite affiliated with Bunnings or Matrix?", answer: "No. F1 Composite is an independent FRP supplier. Bunnings and Matrix names identify the retail products discussed in this buying guide; they do not imply affiliation, approval or a distribution relationship." },
];

const linkClass = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";

export default function FrpGratingBunningsPage() {
  const keyFacts = [
    { label: "Retail vs project", value: "Matrix Fast Floor at Bunnings is a 1200 × 400 × 40 mm recycled plastic ground tile for flat bases; structural FRP grating is glass-reinforced thermoset mesh built to span supports." },
    { label: "FRP sheet blanks", value: "1220 × 2440 mm and 1220 × 3660 mm moulded or pultruded panels in 25, 30, 38 and 50 mm depths, or cut to layout." },
    { label: "Span & hold-downs", value: "Sized from clear-span load and deflection tables, anchored with 316 stainless steel M, C or J clips (minimum 38 mm bearer seating)." },
    { label: "Australian checks", value: "Walkway width, loads and gritted anti-slip finishes reviewed against project AS 1657 and AS 4586 criteria per offered panel." },
    { label: "Australian contact", value: `${australiaContact.name}, ${australiaContact.city} QLD; factory-direct supply quoted to your Australian postcode.` },
  ];

  return <div lang="en-AU">
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "WebPage",
      "@id": `${absoluteUrl(path)}#webpage`, url: absoluteUrl(path),
      name: seo.title, description: seo.description, inLanguage: "en-AU",
      dateModified: LAST_UPDATED,
      isPartOf: websiteRef,
      publisher: orgRef,
      about: { "@type": "Thing", name: "FRP grating and retail floor panel selection" },
      citation: [bunningsUrl, matrixUrl],
    }} />
    <PageHeader
      tag="Australian buying guide"
      updated={LAST_UPDATED}
      title="FRP grating Bunnings: compare your options"
      description="Searching for FRP grating at Bunnings? Compare retail floor panels with fibreglass grating for walkways, platforms and project supply. Choose the material, support layout and buying route that fit your job."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products/product-lines" }, { label: "FRP grating", href: "/products/grating" }, { label: "Bunnings comparison" }]}
      actions={{ primary: { label: "Get an Australian project quote", href: inquiryHref }, secondary: { label: "Compare the options", href: "#comparison" }, note: "F1 Composite is independent of Bunnings and Matrix.", stickyMobile: true }}
      facts={[{ label: "Choose", value: "Moulded or pultruded" }, { label: "Panels", value: "1220 × 2440 / 3660 mm" }, { label: "Deliver", value: "Quote by postcode" }]}
      figure={<Figure number={1} title="Moulded and pultruded FRP grating" note="Catalog photo" bleed caption="Two glass-reinforced constructions. Select the panel around its bearer spacing, loads and chemical or coastal exposure.">
        <div className="relative aspect-[4/3]">
          <Image src="/images/products/grating/grating-panel-comparison.webp" alt="Green moulded square-mesh and yellow pultruded FRP grating samples" fill sizes="(max-width: 1023px) 94vw, 44vw" className="object-cover" preload />
        </div>
      </Figure>}
    />
    <PageNav items={[
      { id: "key-facts", label: "Quick summary" },
      { id: "comparison", label: "Retail vs FRP" },
      { id: "options", label: "Grating options" },
      { id: "australian-standards", label: "Sizes & AS checks" },
      { id: "specification", label: "What to specify" },
      { id: "price", label: "Price & delivery" },
      { id: "faq", label: "FAQ" },
      { id: "quote", label: "Project quote" },
    ]} />

    <KeyFacts
      title="FRP grating Bunnings: quick buying summary"
      tone="muted"
      summary="Australians searching Bunnings for FRP grating usually find modular recycled-plastic ground tiles made to sit on a flat slab or gravel pad. If your walkway, trench cover or platform spans open space between bearers, specify glass-reinforced moulded or pultruded fibreglass grating sized to your clear span and Australian site conditions."
      facts={keyFacts}
    />

    <PageSection id="comparison" title="First, check what the panel is made from" intro="An open grid can be made from different materials. Match the product and its support condition to the job before comparing unit prices." tone="white">
      <div className="grid gap-[24px] lg:grid-cols-[1.35fr_1fr]">
        <div className="border-l-[3px] border-teal pl-[20px] text-f16 leading-relaxed text-t2">
          <p>The <a href={bunningsUrl} className={linkClass}>Matrix Fast Floor listing at Bunnings</a> is a retail floor-panel option. <a href={matrixUrl} className={linkClass}>Matrix describes its ground panels as recycled plastic</a>. F1 supplies glass-reinforced grating, with the construction and resin selected for the project.</p>
          <p className="mt-[12px]">Use this comparison to decide which product information to request. A ground-supported utility tile is laid over a continuous base, whereas structural FRP grating carries bending and shear across an open clear span.</p>
        </div>
        <aside className="rounded-card bg-bg2 p-[24px]">
          <h3 className="text-f18 font-bold text-t1">Need a panel today, or a project package?</h3>
          <p className="mt-[8px] text-f14 leading-relaxed text-t2">For local collection on a flat shed or garage base, check the retailer. For an elevated walkway, trench or platform with bearer spans and fabrication requirements, send F1 your drawings.</p>
          <Link href={inquiryHref} className={`mt-[12px] inline-block text-f14 ${linkClass}`}>Discuss a project requirement →</Link>
        </aside>
      </div>

      <Figure
        number={2}
        title="Ground-supported utility floor tile vs clear-span structural FRP grating"
        note="Diagram · not to scale"
        bleed
        className="mt-[28px]"
        caption="Check whether the grid rests continuously on a slab or spans open space between bearers before selecting material and thickness."
      >
        <div className="relative aspect-[8/5] bg-white">
          <Image
            src="/images/products/grating/bunnings-floor-tile-vs-spanning-frp-grating.webp"
            alt="Diagram contrasting a ground-supported 1200 by 400 mm modular plastic floor panel on a concrete base with a clear-span structural FRP grating panel fixed to bearers with 316SS clips"
            fill
            sizes="(max-width: 1023px) 94vw, 90vw"
            className="object-contain"
          />
        </div>
      </Figure>

      <div role="region" aria-label="Retail floor panels and FRP grating comparison" tabIndex={0} className="mt-[28px] overflow-x-auto rounded-card border border-border-default">
        <table className="w-full min-w-[700px] border-collapse text-left text-f14">
          <caption className="sr-only">Matrix Fast Floor at Bunnings compared with F1 project-specified FRP grating</caption>
          <thead className="bg-deep text-white"><tr>{["Compare", "Matrix Fast Floor / retail route", "F1 FRP grating / project route"].map(heading => <th key={heading} scope="col" className="px-[20px] py-[18px] font-semibold">{heading}</th>)}</tr></thead>
          <tbody>{comparisons.map(([label, retail, frp]) => <tr key={label} className="border-t border-border-default align-top">
            <th scope="row" className="w-[18%] bg-bg2 px-[20px] py-[18px] font-semibold text-t1">{label}</th>
            <td className="w-[41%] px-[20px] py-[18px] leading-relaxed text-t2">{retail}</td>
            <td className="w-[41%] bg-bg2/50 px-[20px] py-[18px] leading-relaxed text-t2">{frp}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className="mt-[12px] text-f12 leading-relaxed text-t3">Retail references checked 25 October 2026. This comparison concerns the linked products, not the full Bunnings range. Check current specifications, stock and pricing with the retailer.</p>
    </PageSection>

    <PageSection id="options" title="Choose your FRP grating construction" intro="Once your job calls for glass-reinforced grating, use the product pages for current configurations and selection data." tone="muted">
      <div className="grid gap-[24px] md:grid-cols-2">{options.map(option => <CoverCard key={option.href} {...option} facts={[...option.facts]} cover={productCovers[option.href]} action="Compare panel specifications" sizes="(max-width: 767px) 94vw, 46vw" />)}</div>
      <p className="mt-[20px] text-f14 leading-relaxed text-t2">Planning a complete access system? Review <Link href="/products/fiberglass-catwalk-grating" className={linkClass}>catwalk grating</Link>, <Link href="/products/frp-stair-treads" className={linkClass}>stair treads</Link>, <Link href="/products/frp-handrail-systems" className={linkClass}>handrails</Link>, <Link href="/products/frp-grating-clips" className={linkClass}>316SS grating clips</Link> and the <Link href="/products/grating" className={linkClass}>grating selection guide</Link> together with the support frame.</p>
    </PageSection>

    <PageSection id="australian-standards" title="Standard FRP panel formats and Australian walkway checks" intro="Australian civil, mining, water and marine specifications typically size fibreglass grating from full master panels and verify walkway geometry and wet slip performance before fabrication." tone="white">
      <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
        <table className="w-full min-w-[760px] border-collapse text-left text-f14">
          <caption className="sr-only">FRP grating panel series and master sheet sizes supplied for Australian projects</caption>
          <thead>
            <tr className="border-b border-border-default bg-bg2">
              {["FRP family", "Mesh or open area", "Depths", "Master panel sizes", "Typical Australian duty"].map((heading) => (
                <th key={heading} scope="col" className="px-[14px] py-[10px] font-semibold text-t1">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {australianPanelRows.map(([family, mesh, depths, sizes, duty]) => (
              <tr key={family} className="border-b border-border-default align-top last:border-b-0">
                <th scope="row" className="px-[14px] py-[12px] font-semibold text-t1">{family}</th>
                <td className="px-[14px] py-[12px] text-t2">{mesh}</td>
                <td className="px-[14px] py-[12px] text-t2">{depths}</td>
                <td className="px-[14px] py-[12px] text-t2">{sizes}</td>
                <td className="px-[14px] py-[12px] text-t2">{duty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-[20px] grid gap-[16px] md:grid-cols-3">
        <article className="rounded-card border border-border-default bg-bg2 p-[20px]">
          <h3 className="text-f16 font-bold text-t1">Walkway geometry (AS 1657)</h3>
          <p className="mt-[8px] text-f14 leading-relaxed text-t2">
            Australian fixed walkways and platforms commonly reference AS 1657:2018 (minimum 600 mm clear width, uniform and concentrated floor actions, toe-board and guardrail clearances). Screen your layout in the <Link href="/tools/access-geometry-checker" className={linkClass}>access geometry checker</Link> and have your project engineer verify final member spans.
          </p>
        </article>
        <article className="rounded-card border border-border-default bg-bg2 p-[20px]">
          <h3 className="text-f16 font-bold text-t1">Wet slip finishes (AS 4586)</h3>
          <p className="mt-[8px] text-f14 leading-relaxed text-t2">
            Outdoor jetties, wash bays and chemical bunds get wet or oily. Specify an embedded quartz-grit or concave meniscus top surface and state any required AS 4586 wet-pendulum (P-class) or oil-wet ramp (R-class) target at RFQ stage so matching test evidence can be reviewed.
          </p>
        </article>
        <article className="rounded-card border border-border-default bg-bg2 p-[20px]">
          <h3 className="text-f16 font-bold text-t1">Small openings & clip kits</h3>
          <p className="mt-[8px] text-f14 leading-relaxed text-t2">
            Public boardwalks, wheelchair routes and high platforms above workspaces often call for 19 mm mini mesh or 13 mm micro openings; see <Link href="/products/ada-frp-grating" className={linkClass}>small-opening FRP grating</Link>. Filter candidate depths in the <Link href="/tools/frp-grating-selector" className={linkClass}>FRP grating selector</Link>.
          </p>
        </article>
      </div>
    </PageSection>

    <PageSection id="specification" title="Four details that make the quote useful" intro="For a wet walkway, a coastal access platform or a maintenance area, start with the site conditions and a dimensioned layout." tone="muted">
      <div className="grid gap-px overflow-hidden rounded-card border border-border-default bg-border-default md:grid-cols-2">{specifications.map((item, index) => <div key={item.title} className="bg-white p-[24px] md:p-[28px]">
        <span className="font-mono text-f12 text-teal-text">0{index + 1}</span>
        <h3 className="mt-[10px] text-f20 font-bold text-t1">{item.title}</h3>
        <p className="mt-[10px] text-f16 leading-relaxed text-t2">{item.text}</p>
      </div>)}</div>
      <div className="mt-[24px] flex flex-wrap items-center justify-between gap-[16px] rounded-card bg-white p-[20px] border border-border-default">
        <p className="max-w-[760px] text-f14 leading-relaxed text-t2">Need help turning your layout into a panel schedule? Use the grating planner, then request the applicable load tables and supporting documents.</p>
        <Button href="/products/grating#grating-quote" variant="secondary">Build a panel schedule</Button>
      </div>
    </PageSection>

    <PageSection id="price" title="FRP grating price: compare the complete supply scope" intro="A retail panel price and an export quotation cover different things. Compare the cost of the finished area with the same installation assumptions." tone="white">
      <div className="grid gap-[32px] lg:grid-cols-[1.2fr_1fr]">
        <div>
          <dl className="space-y-[20px]">
            {[
              ["Panels & fabrication", "Construction, resin, depth, surface, order quantity, cutting, cutouts and edge treatment."],
              ["Fixings & supporting work", "Clip kits, support-frame requirements, installation access and the usable area after cutting waste."],
              ["Packing & delivery", "Packed dimensions, freight scope, destination charges, applicable taxes and unloading arrangements."],
            ].map(([title, text]) => <div key={title} className="border-b border-border-default pb-[20px]"><dt className="text-f18 font-bold text-t1">{title}</dt><dd className="mt-[6px] text-f16 leading-relaxed text-t2">{text}</dd></div>)}
          </dl>
          <p className="mt-[20px] text-f14 leading-relaxed text-t2">Minimum order, production timing and freight are confirmed for your requirement. A small urgent order may be better served by an available local retail product, subject to its suitability.</p>
        </div>
        <aside className="rounded-card border border-border-default bg-bg2 p-[28px]">
          <p className="font-mono text-f12 uppercase tracking-wide text-teal-text">Australian project enquiries</p>
          <h3 className="mt-[12px] text-f24 font-bold text-t1">From panel schedule to delivery quote</h3>
          <ol className="mt-[20px] list-decimal space-y-[16px] pl-[20px] text-f16 leading-relaxed text-t2">
            <li>Send dimensions, quantity, application and delivery postcode.</li>
            <li>Review the proposed panel, fabrication scope and applicable product evidence.</li>
            <li>Confirm price, freight terms and lead time in the written quotation.</li>
          </ol>
          <p className="mt-[24px] text-f14 leading-relaxed text-t2">Australian contact: {australiaContact.name}, {australiaContact.city}. Products are supplied through F1&apos;s China production network.</p>
          <Link href={australiaContact.path} className={`mt-[12px] inline-block text-f14 ${linkClass}`}>Australian supply and contact details →</Link>
        </aside>
      </div>
    </PageSection>

    <PageSection id="faq" title="FRP grating Bunnings: buying questions" tone="muted"><FAQList items={faqs} /></PageSection>
    <PageSection id="quote" title="Turn your grating search into a project quote" tone="deep">
      <ProductRfq product="FRP grating for Australian projects" productPath={path} quoteHref={inquiryHref} quoteLabel="Request my grating quote" items={gratingRequestItems} intro="Send your panel schedule or a sketch, the service conditions and an Australian delivery postcode." links={[{ label: "Compare all FRP grating options", href: "/products/grating" }, { label: "Read the grating specification guide", href: "/resources/blog/frp-grating-specification-guide" }]} />
    </PageSection>
  </div>;
}
