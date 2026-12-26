import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import KeyFacts from "@/components/sections/KeyFacts";
import RelatedLinks from "@/components/sections/RelatedLinks";
import ProductRfq from "@/components/products/ProductRfq";
import FAQDisclosure from "@/components/ui/FAQDisclosure";
import JsonLd from "@/components/seo/JsonLd";
import { supplyTerms, weeks } from "@/content/data/company";
import { frpDeckPanelSpecs } from "@/content/data/frpDeckPanelSpecs";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { buildRfqHref } from "@/lib/rfq";
import { buildPageMetadata, buildProductFamilyPageSchema } from "@/lib/seo";

const pagePath = "/products/fiberglass-planking";
const seoTarget = getSeoQueryTarget(pagePath);
const LAST_UPDATED = "2026-12-26";
const heroImage = "/images/products/frp-structural-deck-panel-hero.webp";
const heroAlt = "Interlocking hollow multi-cell pultruded fiberglass planking with internal load webs";

export const metadata: Metadata = buildPageMetadata({
  title: seoTarget.title,
  description: seoTarget.description,
  path: pagePath,
  image: `${pagePath}/opengraph-image`,
});

const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";
const cell = "px-[12px] py-[10px] align-top";

const plankVsGratingVsDeck = [
  {
    feature: "Surface type",
    plank: "Solid closed top (grooved or gritted) or narrow-slot draining plank",
    grating: "Open grid mesh or parallel I-bar / T-bar bearing bars (30–84% open)",
    deck: "Wide multi-cell structural deck panel with tongue-and-groove interlock",
  },
  {
    feature: "Typical width",
    plank: "250–610 mm nominal (10–24 in) interlocking plank modules",
    grating: "921–1,788 mm panel widths cut to layout",
    deck: "304.8–609.6 mm section catalog profiles (Profile 01–12)",
  },
  {
    feature: "Primary reason chosen",
    plank: "Blocks tools, slurry, vapor or odors below; hides piping; replaces timber/metal boards",
    grating: "Maximum drainage, washdown flow, airflow and light transmission",
    deck: "Pedestrian bridge decking, heavy platform sheathing and closed enclosures",
  },
  {
    feature: "Cross-cutting & venting",
    plank: "Cut solid edges must be sealed; trap air/water must drain via slope or weep detail",
    grating: "Self-draining across open cells; molded suits irregular cutouts",
    deck: "Closed ends require end-caps or resin sealing to prevent internal water ingress",
  },
  {
    feature: "Dedicated F1 page",
    plank: "This page (overview, selection & material comparison)",
    grating: "Molded and pultruded FRP grating pages",
    deck: "Structural FRP deck panels & 360 × 27 mm aquaculture walkway",
  },
] as const;

const materialComparison = [
  {
    material: "Pultruded fiberglass planking",
    weight: "Low; typically 1/3 to 1/4 of steel for comparable plank depth",
    corrosion: "Does not rust, rot or attract marine borers; vinyl ester for acid/chloride splash",
    electrical: "Non-conductive when clean, dry and resin-sealed",
    thermal: "Low conductivity; moves 6–10 × 10⁻⁶/°C longitudinally (slot long-run clips)",
    caveat: "Lower modulus than steel; never weld; confirm UV veil and end-cap sealing",
  },
  {
    material: "Pressure-treated timber plank",
    weight: "Low–moderate when dry; doubles when waterlogged",
    corrosion: "Rots, warps, checks and splits in wet or salt-spray cycles",
    electrical: "Insulates dry; conducts when wet, dirty or salt-soaked",
    thermal: "Very low movement along grain; swells across grain with moisture",
    caveat: "Heavy ongoing replacement cost on chemical, marina and cooling-tower decks",
  },
  {
    material: "Aluminum walkway plank",
    weight: "Light (2,700 kg/m³); stiff per kg",
    corrosion: "Pits in chlorides, alkaline washdown and galvanic steel contact",
    electrical: "Conductive — restricted near exposed electrical gear",
    thermal: "Expands 23 × 10⁻⁶/°C (about 2–3× longitudinal FRP)",
    caveat: "Dents under dropped tools; higher initial alloy cost than standard polyester FRP",
  },
  {
    material: "Galvanized steel plank",
    weight: "Heavy (7,850 kg/m³); often requires mechanical lifting",
    corrosion: "Sacrificial zinc depletes in coastal C4/C5 and chemical splash zones",
    electrical: "Conductive",
    thermal: "Expands 12 × 10⁻⁶/°C; gets hot in direct sun",
    caveat: "Requires recoating, hot work or replacement once coating breaks down",
  },
] as const;

const expansionRows = [6, 8, 12, 16].map((lenM) => {
  const lowMm = lenM * 1000 * 6e-6 * 30;
  const highMm = lenM * 1000 * 10e-6 * 30;
  return { lenM, lowMm: lowMm.toFixed(1), highMm: highMm.toFixed(1) };
});

const faqItems = [
  {
    question: "What is fiberglass planking?",
    answer:
      "Fiberglass planking (FRP planking) is a hollow, multi-cell pultruded composite board—typically grooved or gritted on top with interlocking side edges—used to replace rotting timber, rusting steel or conductive aluminum walkway boards on docks, cooling towers, washdown platforms, roof catwalks and trenches.",
  },
  {
    question: "How is fiberglass planking different from FRP grating?",
    answer:
      "FRP grating has 30% to 84% open area for drainage, airflow and washdown flow. Fiberglass planking has a closed solid top (or narrow drainage slots) to prevent dropped tools, odors, splash, sunlight or debris from passing underneath, and typically snaps or clips edge-to-edge along interlocking joints.",
  },
  {
    question: "Can fiberglass planking be used as an OSHA scaffold plank?",
    answer:
      "Do not assume a walkway plank is a scaffold plank. OSHA 29 CFR 1926.451 requires scaffold platforms to support at least four times the maximum intended load applied or transmitted to it, verified specifically for scaffold duty. Confirm scaffold-specific engineering tests and employer certification before using any composite board on scaffolding.",
  },
  {
    question: "How much does a long pultruded fiberglass plank expand with heat?",
    answer:
      "Using a typical longitudinal thermal expansion coefficient of 6–10 × 10⁻⁶ per °C, a 6 m plank moves 1.1–1.8 mm over a 30 °C swing, while a 12 m plank moves 2.2–3.6 mm. Long planks should be anchored at the center with slotted holes or sliding hold-down clips at the ends so joints do not bind.",
  },
  {
    question: "What sizes and lengths does F1 Composite supply?",
    answer: `F1 publishes 12 neutral closed-profile deck cross-sections from 304.8 to 609.6 mm wide and 26 to 54.15 mm deep (unit confirmed per drawing) plus a dedicated 360 × 27 mm hollow aquaculture walkway plank up to 16 m by road. Custom dies run up to 600 × 300 mm; standard production lead time is ${weeks(supplyTerms.catalogLeadTimeWeeks)} with a ${supplyTerms.moqMeters.toLocaleString("en-US")} m MOQ for custom runs.`,
  },
  {
    question: "Are closed fiberglass planks waterproof or buoyant?",
    answer:
      "Neither should be assumed automatically. A solid top reduces vertical through-dripping, but joint water-tightness depends on gaskets, sealants and drainage slope. Hollow cells reduce weight but are not flotation drums; seal all cut ends with resin or fitted caps so water cannot collect inside.",
  },
];

export default function FiberglassPlankingPage() {
  const quoteHref = buildRfqHref({
    source: "fiberglass-planking-header",
    product: "Fiberglass interlocking planking",
    productPath: pagePath,
  });

  const keyFacts = [
    {
      label: "What it is",
      value:
        "Interlocking hollow multi-cell pultruded FRP planks with solid (grooved/gritted) or narrow-slot walking faces, used to replace timber, aluminum and steel boards on walkways, docks, roofs, cooling towers and trenches.",
    },
    {
      label: "Catalog basis",
      value: `F1 publishes ${frpDeckPanelSpecs.length} closed-profile section geometries (304.8–609.6 mm wide; 26–54.15 mm nominal depth, units verified on drawing) plus a 360 × 27 mm grooved raft walkway plank up to 16 m by road.`,
    },
    {
      label: "Plank vs grating",
      value:
        "Choose planking to stop falling objects, chemical drips, vapor or odors below; choose open molded or pultruded grating when washdown drainage or airflow governs.",
    },
    {
      label: "Scaffold caveat",
      value:
        "Walkway and dock planks are not automatically OSHA 1926.451 scaffold planks. Scaffold use requires load testing specific to scaffold spans and 4:1 load factors.",
    },
    {
      label: "Expansion & sealing",
      value:
        "Long planks move roughly 1.1–4.8 mm per 30 °C change across 6–16 m lengths: slot outer hold-downs and seal cut ends against water ingress and UV fiber exposure.",
    },
    {
      label: "Supply scope",
      value: `Produced to approved drawing in ${weeks(supplyTerms.catalogLeadTimeWeeks)} (no unverified stock claim); custom dies up to 600 × 300 mm.`,
    },
  ];

  return (
    <>
      <JsonLd
        data={buildProductFamilyPageSchema({
          name: "Fiberglass Planking: Interlocking Pultruded FRP Walkways & Decking",
          description: seoTarget.description,
          path: pagePath,
          image: heroImage,
          imageAlt: heroAlt,
          category: "Pultruded fiberglass interlocking planking",
          material: ["E-glass fiber", "Isophthalic polyester resin", "Vinyl ester resin"],
          productLine: "F1-STRUX",
          datePublished: LAST_UPDATED,
          dateModified: LAST_UPDATED,
          additionalProperty: [
            { name: "Construction", value: "Hollow multi-cell pultruded interlocking plank" },
            { name: "Published deck sections", value: "12 neutral cross-sections (304.8–609.6 mm nominal A)" },
            { name: "Aquaculture walkway plank", value: "360 × 27 mm grooved hollow plank, up to 16 m by road" },
          ],
        })}
      />

      <PageHeader
        tag="Fiberglass planking"
        line={{ name: "F1-STRUX", label: "Interlocking planks" }}
        updated={LAST_UPDATED}
        title="Fiberglass planking: solid & grooved FRP walkways"
        description="Interlocking pultruded FRP planking built to replace rotting wood, rusting steel and conductive aluminum boards. Compare solid planking vs open grating, thermal movement over long runs, container limits and the scaffold-plank boundary."
        facts={[
          { label: "Top face", value: "Closed / grooved / grit" },
          { label: "Deck sections", value: "12 cross-sections" },
          { label: "Max road length", value: "Up to 16 m" },
          { label: "Lead time", value: weeks(supplyTerms.catalogLeadTimeWeeks) },
        ]}
        actions={{
          primary: { label: "Quote FRP planking", href: quoteHref },
          secondary: { label: "Compare vs grating", href: "#comparison", variant: "secondary" },
          stickyMobile: true,
        }}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/pultruded-frp-profiles" },
          { label: "Fiberglass Planking" },
        ]}
      />

      <PageNav
        items={[
          { id: "key-facts", label: "Key facts" },
          { id: "comparison", label: "Plank vs grating" },
          { id: "materials", label: "vs wood/metal" },
          { id: "thermal", label: "Length & expansion" },
          { id: "faq", label: "FAQ" },
          { id: "quote", label: "Quote" },
        ]}
      />

      <KeyFacts
        title="Fiberglass planking: key facts"
        tone="muted"
        summary="Fiberglass planking is a hollow multi-cell pultruded FRP board with interlocking edges that creates a closed walking deck over water, process piping, trenches or cooling-tower basins. Unlike open FRP grating, planking shields what lies below and installs without welding or rot-prone fasteners."
        facts={keyFacts}
      />

      <PageSection
        id="comparison"
        title="Fiberglass planking vs open grating vs bridge deck panels"
        intro="Pick the right panel architecture before requesting a span table or die quotation."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Comparison of fiberglass planking, FRP grating and closed deck panels</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Selection factor", "Interlocking FRP planking", "Open FRP grating", "Structural FRP deck panels"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plankVsGratingVsDeck.map((row) => (
                <tr key={row.feature} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{row.feature}</th>
                  <td className={`${cell} text-t2`}>{row.plank}</td>
                  <td className={`${cell} text-t2`}>{row.grating}</td>
                  <td className={`${cell} text-t2`}>{row.deck}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[14px] text-f14 leading-golden text-t2">
          Browse the 12 neutral closed-section drawings on{" "}
          <Link href="/products/frp-deck-panels" className={link}>structural FRP deck panels</Link>, the grooved 360 × 27 mm marine board on{" "}
          <Link href="/products/frp-aquaculture-walkway" className={link}>FRP aquaculture walkway plank</Link>, or open panels on{" "}
          <Link href="/products/grating" className={link}>fiberglass grating</Link>.
        </p>
      </PageSection>

      <PageSection
        id="materials"
        title="Fiberglass planking vs timber, aluminum and steel boards"
        tone="muted"
        intro="Compare identical installed spans and exposure classes rather than price per linear foot."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[820px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Material comparison for industrial walkway planking</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Plank material", "Weight", "Corrosion & rot", "Electrical", "Thermal movement", "Design caveat"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {materialComparison.map((row) => (
                <tr key={row.material} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{row.material}</th>
                  <td className={`${cell} text-t2`}>{row.weight}</td>
                  <td className={`${cell} text-t2`}>{row.corrosion}</td>
                  <td className={`${cell} text-t2`}>{row.electrical}</td>
                  <td className={`${cell} text-t2`}>{row.thermal}</td>
                  <td className={`${cell} text-t2`}>{row.caveat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[14px] rounded-card border border-warn-border bg-warn-bg px-[16px] py-[12px] text-f14 leading-golden text-t2">
          <strong className="text-t1">Scaffold plank boundary:</strong> Heavy-duty interlocking planks for catwalks, docks and cooling towers are not automatically certified as OSHA 29 CFR 1926.451 scaffold planks. Confirm scaffold-specific rated load tests, cleat details and inspection limits before elevating workers on any composite plank.
        </p>
      </PageSection>

      <PageSection
        id="thermal"
        title="Transport lengths, thermal expansion and detailing checklist"
        intro="Pultrusion is continuous, so shipping container limits and thermal slip joints govern practical plank lengths."
      >
        <div className="grid gap-[20px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="overflow-x-auto rounded-card border border-border-default bg-white">
            <table className="spec-table w-full border-collapse text-left text-f14 tabular-nums">
              <caption className="sr-only">Calculated thermal expansion for pultruded fiberglass planking over a 30 degree C swing</caption>
              <thead>
                <tr className="border-b border-border-default bg-bg2">
                  <th scope="col" className={`${cell} font-semibold text-t1`}>Plank length</th>
                  <th scope="col" className={`${cell} font-semibold text-t1`}>ΔL at ΔT = 30 °C</th>
                  <th scope="col" className={`${cell} font-semibold text-t1`}>Shipping route</th>
                </tr>
              </thead>
              <tbody>
                {expansionRows.map((row) => (
                  <tr key={row.lenM} className="border-b border-border-default last:border-b-0">
                    <th scope="row" className={`${cell} font-semibold text-t1`}>{row.lenM} m</th>
                    <td className={`${cell} text-t2`}>{row.lowMm}–{row.highMm} mm</td>
                    <td className={`${cell} text-t2`}>{row.lenM <= 12 ? "Fits 40 ft HC container (≤ 12.0 m)" : "Road / flat-rack / open-top"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ol className="grid gap-[10px] sm:grid-cols-2">
            {[
              { title: "1. Bearing support width", text: "Provide full flange bearing under every plank end and mid-support; do not leave interlocking lips cantilevered." },
              { title: "2. Slotted hold-downs", text: "Fix one mid-span anchor point and use slotted holes or sliding 316SS clips at outer supports on runs over 6 m." },
              { title: "3. End caps & cut sealing", text: "Seal saw-cut edges with compatible vinyl ester or polyester resin, and cap hollow cells where washdown or freeze-thaw occurs." },
              { title: "4. Drainage & slip finish", text: "Pitch closed decks gently toward drains and specify grit or grooved surface finishes matched to oily, wet or marine biofilm service." },
            ].map((item) => (
              <li key={item.title} className="rounded-card border border-border-default bg-bg2 p-[16px]">
                <h3 className="text-f14 font-bold text-t1">{item.title}</h3>
                <p className="mt-[6px] text-f14 leading-golden text-t2">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-[14px] text-f14 leading-golden text-t2">
          Check exact expansion for your project delta-T in the{" "}
          <Link href="/tools/thermal-expansion-calculator" className={link}>FRP thermal expansion calculator</Link>. For a full pre-cut walkway kit, see{" "}
          <Link href="/technology/prefabricated-frp-structures" className={link}>prefabricated FRP structures</Link>.
        </p>
      </PageSection>

      <PageSection id="faq" title="Fiberglass planking questions" tone="muted">
        <div className="grid items-start gap-[12px] md:grid-cols-2">
          {faqItems.map((item) => (
            <FAQDisclosure key={item.question} question={item.question} answer={item.answer} />
          ))}
        </div>
      </PageSection>

      <PageSection id="quote" title="Quote fiberglass planking" tone="deep">
        <ProductRfq
          product="Fiberglass interlocking planking"
          productPath={pagePath}
          items={[
            { title: "Layout & spans", text: "Clear support spacing, plank length, deck width and uniform or concentrated loads." },
            { title: "Surface & closure", text: "Closed grooved, gritted or narrow-slot top; end caps or gasketed seam requirements." },
            { title: "Exposure", text: "Marine splash, chemical type, temperature swing, UV and fire-retardant spec." },
            { title: "Delivery", text: "Cut-to-length schedule, quantity, destination port and container or road limit." },
          ]}
          intro="Send the clear span, load, surface finish, exposure and length schedule. We match your duty to an existing closed-deck section, the 360 × 27 mm hollow plank or a custom die review."
        />
      </PageSection>

      <RelatedLinks
        background="white"
        groups={[
          { title: "Related panels", links: [{ href: "/products/frp-deck-panels", label: "Structural FRP deck panels" }, { href: "/products/frp-aquaculture-walkway", label: "FRP aquaculture walkway plank" }, { href: "/products/thick-pultruded-fiberglass-plate", label: "12.7 mm solid FRP plate" }] },
          { title: "Open walkways", links: [{ href: "/products/grating", label: "Fiberglass grating overview" }, { href: "/products/molded-frp-grating", label: "Molded FRP grating" }, { href: "/products/frp-gratings", label: "Pultruded FRP grating" }] },
          { title: "Engineering", links: [{ href: "/tools/thermal-expansion-calculator", label: "Thermal expansion calculator" }, { href: "/technology/prefabricated-frp-structures", label: "Prefabricated FRP structures" }, { href: "/resources/blog/ipe-alternatives-decking-comparison", label: "Ipe alternatives decking comparison" }] },
        ]}
      />
    </>
  );
}
