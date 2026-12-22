import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import ProductRfq from "@/components/products/ProductRfq";
import AnswerBlocks from "@/components/sections/AnswerBlocks";
import { E40EvidenceLink } from "@/components/sections/E40TestEvidence";
import KeyFacts from "@/components/sections/KeyFacts";
import RelatedLinks from "@/components/sections/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import CoverCard from "@/components/ui/CoverCard";
import Figure from "@/components/ui/Figure";
import { supplyTerms } from "@/content/data/company";
import { commercialFacts } from "@/content/data/engineeringEvidence";
import { e40EvidenceHref, e40Reports, e40TestMethod } from "@/content/data/e40Evidence";
import { pageDates } from "@/content/data/pageDates";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { authorsBySlug, reviewerCredit } from "@/lib/authors";
import { sectionRow } from "@/lib/catalog/sectionRows";
import type { ShapeId } from "@/lib/catalog/shapes";
import { buildProducts } from "@/lib/catalog/standardProfiles";
import { productCovers, toolCovers } from "@/lib/covers";
import { buildRfqHref } from "@/lib/rfq";
import { buildPageMetadata, buildProductFamilyPageSchema, absoluteUrl, priceRangeFromWeights } from "@/lib/seo";

const catalog = buildProducts();
const byWeight = [...catalog].sort((a, b) => a.weight - b.weight);
const lightest = byWeight[0];
const heaviest = byWeight[byWeight.length - 1];
const CATALOG_WEIGHT_EXTREMES_KG_PER_M = [lightest.weight, heaviest.weight];
const CATALOG_TOTAL_SKUS = String(catalog.length);
const pagePath = "/products/fiberglass-structural-shapes";
const seoTarget = getSeoQueryTarget(pagePath);
const publishedAt = "2026-04-04";
const updatedAt = pageDates[pagePath];
const author = authorsBySlug["yifan-liu"];
const reviewer = authorsBySlug["haifeng-gong"];

export const metadata: Metadata = buildPageMetadata({
  title: seoTarget.title,
  description: seoTarget.description,
  path: pagePath,
  image: "/products/fiberglass-structural-shapes/opengraph-image",
});

const faqItems = [
  {
    question: "What are FRP structural shapes?",
    answer:
      "FRP structural shapes are fiberglass-reinforced polymer members with a constant cross-section, such as I-beams, wide flange beams, channels, angles, square and round tubes, flat bars and rods. They are made by pultrusion, which gives continuous glass fibers along the length, and are used where corrosion, weight or electrical requirements make steel, aluminum or timber less suitable.",
  },
  {
    question: "Which resin is used for FRP structural shapes?",
    answer:
      "Isophthalic polyester is the usual starting point for general structural shapes. Vinyl ester is considered for chemical exposure, immersion and marine work, and polyurethane for thin walls or parts loaded by fasteners. Fire-retardant versions are separate formulations with their own test evidence. State the chemicals, temperature and fire requirement with the section size.",
  },
  {
    question: "Which FRP structural shape suits columns or beams without bracing?",
    answer:
      "Columns and beams without continuous lateral bracing are usually governed by weak-axis buckling. A wide flange (WF) section, with flanges as wide as the section is deep, has much higher weak-axis stiffness than a narrow-flange I-beam of the same depth; square tubes are the closed-section alternative. Check both axes for the actual unbraced length.",
  },
  {
    question: "What blade should I use to cut FRP structural shapes?",
    answer:
      "Use carbide-tipped or diamond blades with dust extraction, moderate feed pressure and no forcing of the cut; fiberglass is machined rather than melted. Seal exposed cut ends with a compatible resin where the service environment requires it. The machining guide covers drilling, tolerances and inspection.",
  },
  {
    question: "Are FRP structural shapes fire-rated?",
    answer:
      "Fire performance depends on the resin system, additives and the tested configuration, not on the shape. Projects usually ask for ASTM E84 in North America or EN 13501-1 in Europe. State the required test and class in the inquiry so evidence for the offered formulation can be identified.",
  },
  {
    question: "Which FRP profile do I need for my application?",
    answer:
      "Start with the member's task: beams and channels for spanning supports; square or rectangular tubes for posts and frames; round tubes for circular grips and masts; angles for brackets and bracing; flat bars for strips and splice details. Compare the actual section, laminate, load direction, supports and connections before choosing a size. Smooth structural rods are separate from qualified concrete rebar. Send the span, loads and assembly drawing if the family is not yet clear.",
  },
  {
    question: "Are F1 Composite standard profiles certified to EN 13706 and ASTM D3917?",
    answer:
      commercialFacts.compliance,
  },
  {
    question: "Are catalog sections available from stock?",
    answer:
      commercialFacts.availability,
  },
  {
    question: "Can FRP profiles be cut, drilled, and bolted on-site?",
    answer:
      "Pultruded FRP can be fabricated, but agree the cutting, drilling, dust-control and cut-edge treatment procedure for the proposed material. The connection drawing should establish hole positions, edge distances, bearing details and the tightening procedure. Specify which work is included in supply and which remains with the installer; use the design guides as a starting reference for project review.",
  },
  {
    question: "How should I compare quotations for pultruded FRP structural shapes?",
    answer:
      "Compare the same section drawing, laminate, tolerances, finished lengths, quantity and processing scope. Separate tooling, samples, inspection documents, packing and delivery terms. A standard designation or matching outside size is not enough to establish equivalent performance; request evidence that applies to the offered configuration.",
  },
  {
    question: "Is there a China-based alternative to Strongwell, Creative Pultrusions, Fiberline, or Exel?",
    answer:
      "Compare the proposed geometry, material grade, mechanical properties, tolerances and inspection evidence against the original specification. A similar section or standard reference does not establish interchangeability. Send the project requirements for a product-specific comparison.",
  },
];

// The seven families in menu order, each with its catalog size range.
const profileTypes = [
  { slug: "frp-i-beam", name: "I-beams", sizes: "76×38 to 305×305 mm", brief: "I-beam and wide flange spanning members for walkways, bridges and platforms." },
  { slug: "frp-channel", name: "Channels", sizes: "38×13 to 360×108 mm", brief: "Open-section framing for cable supports and modular assemblies." },
  { slug: "frp-angle", name: "Angles", sizes: "25×25 to 152×152 mm", brief: "Equal-leg catalog angles for bracing and ledgers; unequal legs reviewed as custom sections." },
  { slug: "frp-square-tube", name: "Square and rectangular tubes", sizes: "25×25 to 240×240 mm", brief: "Closed sections with flat mounting faces for columns, trusses and frames." },
  { slug: "frp-tube", name: "Round tubes", sizes: "25 to 150 mm OD", brief: "For handrails, guardrails and structural tubing." },
  { slug: "frp-rod", name: "Solid rods", sizes: "Ø6 to Ø50 mm", brief: "Smooth solid sections for stakes, spacers and component blanks; specify end connections separately." },
  { slug: "frp-flat-bar", name: "Flat bars", sizes: "12×3 to 305×25 mm", brief: "Stiffeners, splice plates, wear strips and spacers." },
] as const;

// Quotable facts for the top of the page. Every value restates data or vetted
// wording already on this page (profileTypes, supplyTerms, commercialFacts,
// the E40 evidence records); keep them in step when those change.
const textLink = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";
const keyFacts = [
  { label: "Section families", value: "I-beams and wide flanges, channels, angles, square and rectangular tubes, round tubes, flat bars and solid rods." },
  { label: "Catalog sizes", value: `${CATALOG_TOTAL_SKUS} sizes, from a Ø6 mm rod and a 12 × 3 mm flat bar up to 305 × 305 mm I-beams and 360 × 108 mm channels. Each family page lists dimensions, weights and section drawings.` },
  { label: "Weight per meter", value: `${CATALOG_WEIGHT_EXTREMES_KG_PER_M[0]} kg/m for the Ø6 mm rod up to ${CATALOG_WEIGHT_EXTREMES_KG_PER_M[1]} kg/m for the ${heaviest.model.replace(/^I /, "").replaceAll("×", " × ")} mm wide flange section.` },
  { label: "Supply forms", value: `${supplyTerms.standardLengthM} m standard lengths, a cut list, or processed parts with drawing-controlled cutting, holes and end details. A section the catalog does not cover is developed from your drawing, up to 600 × 300 mm.` },
  { label: "Material", value: "E-glass reinforcement in polyester, vinyl ester or polyurethane resin. Chemical resistance depends on the resin and the exposure, so confirm compatibility for the service conditions." },
  { label: "Specification references", value: "EN 13706 grades E17 and E23, and ASTM D3917. They are specification references, not proof of blanket certification; confirm the report and scope that apply to the offered section." },
  {
    label: "Full-section test evidence",
    value: (
      <>
        For the 40 GPa-class (E40) tier, two SGS reports record full-section averages of {e40Reports.map((report) => report.average).join(" and ")} GPa to {e40TestMethod}. They are measured sample results, not design values for every catalog section.{" "}
        <Link href={e40EvidenceHref} className={textLink}>Review the reports and their scope</Link>.
      </>
    ),
  },
  { label: "Availability", value: commercialFacts.availability },
];

// Representative catalog sizes for the chart: small, middle and large in each
// family. Dimensions and masses come from the catalog; Ix from the same section
// engine as the family size tables.
const LB_PER_FT_PER_KG_PER_M = 0.671969;
const chartFamilies = [
  { slug: "frp-i-beam", name: "I-beam", models: ["I 76×38×6.4", "I 152×76×6.4", "I 200×100×10", "I 300×150×15"] },
  { slug: "frp-wide-flange-beam", name: "Wide flange", models: ["I 305×305×12.7"] },
  { slug: "frp-channel", name: "Channel", models: ["U 76×25×6.4", "U 152×43×6.4", "U 254×76×9.5", "U 360×108×18"] },
  { slug: "frp-angle", name: "Angle", models: ["L 50×50×6", "L 76×76×6.4", "L 102×102×9.5", "L 152×152×12.7"] },
  { slug: "frp-square-tube", name: "Square and rectangular tube", models: ["SHS 50×50×5", "SHS 100×100×6", "RHS 120×60×5", "SHS 152×152×9.5", "SHS 240×240×12"] },
  { slug: "frp-tube", name: "Round tube", models: ["CHS 25×3", "CHS 50×5", "CHS 100×6", "CHS 150×8"] },
  { slug: "frp-flat-bar", name: "Flat bar", models: ["FB 50×6", "FB 100×10", "FB 305×25"] },
  { slug: "frp-rod", name: "Solid rod", models: ["Rod Ø12", "Rod Ø25", "Rod Ø50"] },
] as const;
const sizeChart = chartFamilies.map((family) => ({
  ...family,
  rows: family.models.map((model) => {
    const product = catalog.find((item) => item.model === model);
    const row = product && sectionRow(model, product.geometry.shape as ShapeId, product.geometry.dims, product.weight);
    if (!product || !row) throw new Error(`Size chart row ${model} is not in the catalog`);
    const mm = [row.d, row.b, row.t].filter((value): value is number => value != null);
    const prefix = mm.length === 1 ? "Ø" : "";
    return {
      model,
      mm: prefix + mm.join(" × "),
      inches: prefix + mm.map((value) => (value / 25.4).toFixed(2)).join(" × "),
      kgPerM: product.weight.toFixed(2),
      lbPerFt: (product.weight * LB_PER_FT_PER_KG_PER_M).toFixed(2),
      ix: row.Ix >= 100 ? Math.round(row.Ix).toLocaleString("en-US") : row.Ix >= 1 ? row.Ix.toFixed(1) : row.Ix.toFixed(2),
    };
  }),
}));

const quoteHref = buildRfqHref({
  source: "standard-profiles-hub",
  product: "FRP standard structural profiles",
  productPath: pagePath,
  message: "Please review my FRP structural profile requirements.\nMember task / application:\nSection or drawing reference (with units):\nSpan, loads and connection details:\nLengths and quantities:\nPlain lengths / processed parts / custom cross-section:\nMaterial, environment and evidence requirements:\nDestination and target date:",
});

const memberTasks = [
  { task: "Span between supports", family: "I-beams", href: "/products/fiberglass-structural-shapes/frp-i-beam", alternative: { family: "Channels", href: "/products/fiberglass-structural-shapes/frp-channel" }, check: "Span, load direction, lateral restraint, deflection and bearing at supports." },
  { task: "Carry a column or an unbraced beam", family: "Wide flange beams", href: "/products/fiberglass-structural-shapes/frp-wide-flange-beam", alternative: { family: "Square tubes", href: "/products/fiberglass-structural-shapes/frp-square-tube" }, check: "Unbraced length about both axes, flange local buckling, base and splice connections." },
  { task: "Form a post or frame", family: "Square or rectangular tubes", href: "/products/fiberglass-structural-shapes/frp-square-tube", check: "Installed orientation, unsupported length, bracing and access for connections." },
  { task: "Provide a circular grip or mast", family: "Round tubes", href: "/products/fiberglass-structural-shapes/frp-tube", check: "Outside diameter, bore fit, wall, fittings and complete assembly loads." },
  { task: "Connect, brace or support an edge", family: "Angles", href: "/products/fiberglass-structural-shapes/frp-angle", alternative: { family: "Channels", href: "/products/fiberglass-structural-shapes/frp-channel" }, check: "Leg or flange dimensions, eccentric loads, fastener layout and bearing." },
  { task: "Make a strip, spacer or splice detail", family: "Flat bars", href: "/products/fiberglass-structural-shapes/frp-flat-bar", check: "Width, thickness, hole pattern and load transfer through the joint." },
  { task: "Use a smooth solid round section", family: "Solid rods", href: "/products/fiberglass-structural-shapes/frp-rod", check: "Diameter, straightness, finished length and end attachment; not a rebar substitution." },
] as const;

const tools = [
  { href: "/tools/profile-finder", title: "Profile finder", text: "Filter the standard sizes by shape, size, mass and stiffness, and compare up to four." },
  { href: "/frp-profile-calculator", title: "Profile calculator", text: "Bending, shear and deflection for a section, span and load, with the steel equivalent." },
  { href: "/tools/frp-column-calculator", title: "Column buckling", text: "Global and local buckling and crushing of I-beams and tubes, with the lightest sizes that pass." },
  { href: "/frp-span-tables", title: "Span tables", text: "Allowable uniform loads for the published I-beams, channels and tubes over 1 to 6 m spans." },
  { href: "/tools/frp-cut-list-optimizer", title: "Cut list optimizer", text: "Nest piece lengths into 6 m or 12 m bars and see the bars to order, waste and weight." },
  { href: "/tools/frp-unit-converter", title: "Unit converter", text: "Metric and US units, and inch profile sizes matched to the closest catalog size." },
  { href: "/fiberglass-pultruded-profile-price", title: "Price estimator", text: "Planning prices per meter by section, resin, finish and volume." },
  { href: "/tools/frp-life-cycle-cost-calculator", title: "Life-cycle cost", text: "FRP against galvanized or painted steel over the life of the project, as present values." },
] as const;

export default function StandardProfilesPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Standard FRP Structural Profiles",
    itemListElement: profileTypes.map((profile, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(`/products/fiberglass-structural-shapes/${profile.slug}`),
      name: profile.name,
    })),
  };

  return (
    <>
      <JsonLd data={itemListSchema} />
      <JsonLd
        data={buildProductFamilyPageSchema({
          name: "Pultruded FRP Standard Structural Profiles",
          description:
            "Compare standard pultruded FRP structural shapes by member task, section dimensions and supply scope: I-beams, channels, angles, square and rectangular tubes, round tubes, flat bars and rods.",
          path: "/products/fiberglass-structural-shapes",
          image: "/images/products/i-beam/frp-i-beam-cover.jpg",
          category: "Pultruded FRP Structural Profiles",
          productLine: "F1-STRUX",
          schemaType: "CollectionPage",
          datePublished: publishedAt,
          dateModified: updatedAt,
          author: {
            name: author.fullName,
            jobTitle: author.jobTitle,
            path: `/about/authors/${author.slug}`,
          },
          reviewedBy: {
            name: reviewer.fullName,
            jobTitle: reviewer.jobTitle,
            path: `/about/authors/${reviewer.slug}`,
          },
          material: ["E-glass fiber", "Polyester resin", "Vinyl ester resin", "Polyurethane resin"],
          priceRange: (() => {
            const r = priceRangeFromWeights(CATALOG_WEIGHT_EXTREMES_KG_PER_M, 2.2, 4.5);
            return r ? { ...r, offerCount: CATALOG_TOTAL_SKUS } : undefined;
          })(),
          additionalProperty: [
            { name: "Profile Types", value: "I-beam, channel, angle, square tube, round tube, flat bar, round rod" },
            { name: "Size Range", value: "Ø6 mm rod and 12×3 mm flat bar up to I 305×305 mm and U 360×108 mm" },
            { name: "Standard Length", value: "6 m (custom lengths on request)" },
            { name: "Production timing", value: "Confirm in quotation" },
          ],
        })}
      />
      <PageHeader
        updated={updatedAt}
        reviewer={reviewerCredit(reviewer)}
        tag="Standard profiles"
        line={{ name: "F1-STRUX", label: "Standard profiles" }}
        title="Fiberglass structural shapes & sizes"
        description="Compare pultruded fiberglass I-beams, channels, angles, square and rectangular tubes, round tubes, flat bars and rods. Choose a family for the member's task, then compare dimensions, weights, drawings and material evidence. Catalog sections can be quoted as standard lengths or processed parts; a new cross-section starts from your drawing. Confirm the laminate, tolerances, quantity and production timing for the order."
        facts={[
          { label: "Families", value: String(profileTypes.length) },
          { label: "Catalog sizes", value: CATALOG_TOTAL_SKUS },
          { label: "Standard length", value: `${supplyTerms.standardLengthM} m` },
          { label: "Grade references", value: "EN 13706 E17 / E23" },
        ]}
        actions={{
          primary: { label: "Request a quote", href: quoteHref },
          secondary: { label: "Find a size", href: "/tools/profile-finder", variant: "secondary" },
          stickyMobile: true,
        }}
        figure={
          <Figure number={1} title="Standard sections" caption="I-beam, channel, square tube and angle from the standard range. Every family has its own size table and section drawings." bleed>
            <Image src={productCovers["/products/fiberglass-structural-shapes"].src} alt="Pultruded fiberglass I-beam, channel, square tube and angle" width={1200} height={750} preload sizes="(max-width: 1023px) 94vw, 44vw" className="h-auto w-full" />
          </Figure>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products/product-lines" },
          { label: "Pultruded FRP Profiles", href: "/pultruded-frp-profiles" },
          { label: "FRP Structural Shapes" },
        ]}
      />
      <PageNav
        items={[
          { id: "key-facts", label: "Key facts" },
          { id: "families", label: "Families" },
          { id: "size-chart", label: "Size chart" },
          { id: "selection", label: "Choose a family" },
          { id: "supply", label: "Supply options" },
          { id: "tools", label: "Tools" },
          { id: "faq", label: "FAQ" },
          { id: "quote", label: "Quote" },
        ]}
      />

      <KeyFacts
        title="Fiberglass structural shapes: key facts"
        tone="muted"
        summary={`Fiberglass structural shapes are constant cross-section FRP members made by pultrusion, which pulls resin-wet glass reinforcement through a heated steel die. F1 Composite supplies them in ${profileTypes.length} section families and ${CATALOG_TOTAL_SKUS} catalog sizes, made in FengDu New Material's pultrusion network in China.`}
        facts={keyFacts}
      />

      <PageSection id="families" title="Browse fiberglass structural shapes by section family" count={`${profileTypes.length} families · ${CATALOG_TOTAL_SKUS} sizes`}>
        <ul className="grid grid-cols-2 gap-[10px] sm:gap-[12px] lg:grid-cols-4">
          {profileTypes.map((profile, index) => {
            const href = `/products/fiberglass-structural-shapes/${profile.slug}`;
            return (
              <li key={profile.slug}>
                <CoverCard href={href} cover={productCovers[href as keyof typeof productCovers]} title={profile.name} text={profile.brief} facts={[profile.sizes]} action="View all sizes" priority={index < 4} compact sizes="(max-width: 1024px) 50vw, 300px" />
              </li>
            );
          })}
          <li>
            <CoverCard href="/products/custom-pultruded-profiles" cover={productCovers["/products/custom-pultruded-profiles"]} title="Custom profiles" text="A section the catalog does not cover, developed from your drawing." facts={["Up to 600 × 300 mm"]} action="Start a custom profile" compact sizes="(max-width: 1024px) 50vw, 300px" />
          </li>
        </ul>
      </PageSection>

      <PageSection id="size-chart" title="FRP structural shapes size and weight chart" intro="Representative sizes from each family in millimeters and inches, with published nominal weight and the second moment of area Ix of the nominal section.">
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[720px] text-left text-f14 leading-golden">
            <caption className="sr-only">FRP structural shapes: representative sizes, weights and section stiffness by family</caption>
            <thead className="bg-bg2 text-t1">
              <tr>
                {["Shape", "Size, mm", "Size, in", "Weight, kg/m", "Weight, lb/ft", "Ix, cm⁴"].map((heading) => (
                  <th key={heading} scope="col" className="px-[18px] py-[12px]">{heading}</th>
                ))}
              </tr>
            </thead>
            {sizeChart.map((family) => (
              <tbody key={family.slug} className="border-t border-border-default">
                {family.rows.map((row, index) => (
                  <tr key={row.model} className={index ? "border-t border-border-default" : undefined}>
                    {index === 0 ? (
                      <th scope="rowgroup" rowSpan={family.rows.length} className="px-[18px] py-[10px] align-top font-semibold">
                        <Link href={`/products/fiberglass-structural-shapes/${family.slug}`} className={textLink}>{family.name}</Link>
                      </th>
                    ) : null}
                    {[row.mm, row.inches, row.kgPerM, row.lbPerFt, row.ix].map((value, cell) => (
                      <td key={cell} className="whitespace-nowrap px-[18px] py-[10px] text-t2">{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
        <p className="mt-[16px] max-w-[900px] text-f14 leading-golden text-t2">
          Inch values are conversions of the millimeter sizes. Depth, width and thickness are nominal. The family pages list every size with drawings; the <Link href="/tools/profile-finder" className={textLink}>profile finder</Link> filters all {CATALOG_TOTAL_SKUS}, and <Link href="/frp-span-tables" className={textLink}>FRP span tables</Link> give allowable uniform loads for beams, channels and tubes.
        </p>
      </PageSection>

      <PageSection id="selection" title="Choose the family by the member's task" tone="muted" intro="These are starting points for selection. Capacity depends on the actual section, laminate, supports and connections; the family name does not establish a load rating.">
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[640px] text-left text-f14 leading-golden">
            <caption className="sr-only">Structural member tasks, starting profile families and information needed for selection</caption>
            <thead className="bg-bg2 text-t1">
              <tr>
                <th scope="col" className="px-[18px] py-[14px]">Member task</th>
                <th scope="col" className="px-[18px] py-[14px]">Start with</th>
                <th scope="col" className="px-[18px] py-[14px]">Bring to the design review</th>
              </tr>
            </thead>
            <tbody>
              {memberTasks.map((item) => (
                <tr key={item.task} className="border-t border-border-default">
                  <th scope="row" className="px-[18px] py-[14px] font-semibold text-t1">{item.task}</th>
                  <td className="px-[18px] py-[14px]">
                    <Link href={item.href} className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">{item.family}</Link>
                    {"alternative" in item ? <>{" / "}<Link href={item.alternative.href} className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">{item.alternative.family}</Link></> : null}
                  </td>
                  <td className="px-[18px] py-[14px] text-t2">{item.check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection id="supply" title="Define what arrives at your site">
        <div className="grid gap-[16px] md:grid-cols-3">
          {[
            { title: "Standard cross-section", text: `Select a catalog row and specify the resin, finish and quantity. Request ${supplyTerms.standardLengthM} m standard lengths or a cut list. The quotation confirms tooling, material, tolerances and production timing; a listed size is not a stock commitment.` },
            { title: "Processed parts", text: "Keep the catalog cross-section and add drawing-controlled cutting, holes, end details or assembly interfaces. Confirm processing feasibility, inspection requirements and which fittings or installation work are included." },
            { title: "Custom cross-section", text: "Send a section drawing, mating-part envelope and performance requirements. Review tooling, laminate, samples and acceptance criteria before production. Treat sample approval and repeat-order supply as separate stages." },
          ].map((item) => (
            <div key={item.title} className="rounded-card border border-border-default bg-bg2 px-[18px] py-[18px]">
              <h3 className="text-f16 font-bold text-t1">{item.title}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-[16px] flex flex-wrap gap-x-[24px] gap-y-[8px] text-f14 font-semibold text-teal-text">
          <Link href="/products/custom-pultruded-profiles" className="underline underline-offset-4 hover:text-teal">Start a custom section</Link>
          <Link href="/resources/evidence#structural-design" className="underline underline-offset-4 hover:text-teal">Check report scope before specifying a grade</Link>
          <Link href="/applications/frp-cooling-tower-profiles" className="underline underline-offset-4 hover:text-teal">Specify members for a cooling tower</Link>
        </p>
      </PageSection>

      <PageSection id="tools" title="Check a section before you order" tone="muted" intro="Filter the catalog, screen a beam or column, and plan the cut list and cost. Check each tool's stated data and assumptions against the offered section; preliminary results still need project review.">
        <ul className="grid grid-cols-2 gap-[10px] sm:gap-[12px] lg:grid-cols-4">
          {tools.map((item) => (
            <li key={item.href}>
              <CoverCard href={item.href} cover={toolCovers[item.href]} title={item.title} text={item.text} action="Open the tool" compact sizes="(max-width: 1024px) 50vw, 300px" />
            </li>
          ))}
        </ul>
        <div className="mt-[16px]">
          <E40EvidenceLink />
        </div>
      </PageSection>

      <AnswerBlocks
        title="Standard FRP profiles — frequently asked questions"
        description="Quick answers for engineers and procurement teams comparing pultruded fiberglass structural shapes against steel and aluminum options."
        items={faqItems}
      />

      <RelatedLinks
        groups={[
          {
            title: "Product range",
            links: [
              { href: "/products/frp-fasteners-fittings", label: "FRP threaded rods, nuts and fittings for bolted joints" },
              { href: "/products/frp-rebar", label: "FRP rebar for concrete reinforcement" },
              { href: "/products/fiberglass-sheets", label: "Fiberglass sheets (solid flat stock)" },
              { href: "/products/fiberglass-plates", label: "Fiberglass plate profiles (hollow and multi-cell)" },
              { href: "/products/product-lines", label: "F1-STRUX, GRID, THERM and FORM product lines" },
              { href: "/pultruded-frp-profiles", label: "All pultruded FRP profiles" },
            ],
          },
          {
            title: "Industries and projects",
            links: [
              { href: "/industries/construction", label: "Construction and building envelopes" },
              { href: "/industries/infrastructure", label: "Infrastructure and bridges" },
              { href: "/industries/energy", label: "Energy, solar and transmission" },
              { href: "/industries/marine", label: "Marine and coastal structures" },
              { href: "/industries/industrial", label: "Industrial platforms and plants" },
              { href: "/industries/vehicle", label: "Vehicle and rail" },
              { href: "/regions/frp-cable-tray-uae-oil-gas", label: "FRP cable tray, UAE oil and gas" },
              { href: "/regions/pultruded-frp-solar-mounting-australia", label: "Solar mounting profiles, Australia" },
              { href: "/case-studies/european-bridge-deck", label: "Case: Netherlands bridge deck" },
              { href: "/case-studies/chongqing-rooftop-pv-frp-rail", label: "Case: Chongqing rooftop PV rail" },
              { href: "/case-studies/factory-access-staircase", label: "Case: FRP access staircase" },
              { href: "/applications/frp-pedestrian-bridge-superstructures", label: "FRP pedestrian bridge superstructures" },
            ],
          },
          {
            title: "Technology and resources",
            links: [
              { href: "/technology/frp-vs-traditional-materials", label: "FRP vs steel, aluminum and concrete" },
              { href: "/technology/china-alternative-to-strongwell-fiberline-exel", label: "China alternative to Strongwell and Exel" },
              { href: "/technology/pultrusion-process", label: "Pultrusion process explained" },
              { href: "/technology/quality-testing", label: "Quality testing (EN 13706)" },
              { href: "/resources/technical-data", label: "Material properties and data sheets" },
              { href: "/resources/design-guides", label: "Design guides" },
              { href: "/what-is-frp", label: "What is FRP? Complete guide" },
            ],
          },
        ]}
      />

      <PageSection id="quote" title="Need engineering data or a quotation for standard profiles?" tone="deep">
        <ProductRfq
          product="FRP standard structural profiles"
          productPath={pagePath}
          quoteHref={quoteHref}
          intro="Send the member's task and section drawing, then identify whether you need plain lengths, processed parts or a custom cross-section."
          items={[
            { title: "Section and member task", text: "Include a catalog reference or drawing, units, span, loads, support conditions and connections." },
            { title: "Delivery scope", text: "List finished lengths, quantities, holes and end details. Identify supplied fittings and any fabrication or installation left to others." },
            { title: "Material and acceptance", text: "Describe service exposure, required grade and tolerances. Agree which reports, sample checks and inspection documents apply to the offered product." },
            { title: "Order and destination", text: "Give trial and repeat quantities, destination and target date. Confirm tooling, sampling, packing, production and shipping in the quotation." },
          ]}
          advisorPrompt="I'm specifying FRP standard profiles (I-beams, channels, angles, tubes). What size do I need for a [span / load / environment] application, and how does it compare to equivalent steel section?"
        />
      </PageSection>
    </>
  );
}
