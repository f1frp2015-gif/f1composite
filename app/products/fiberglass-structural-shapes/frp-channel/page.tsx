import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import ProfileFigure from "@/components/datasheets/ProfileFigure";
import JsonLd from "@/components/seo/JsonLd";
import CalculatorCTA from "@/components/calculators/CalculatorCTA";
import KeyFacts from "@/components/sections/KeyFacts";
import { FAQList } from "@/components/ui/FAQ";
import ApplicationCards from "@/components/products/ApplicationCards";
import FamilySizeTable from "@/components/products/FamilySizeTable";
import HeroPhotos from "@/components/products/HeroPhotos";
import LaminateProperties from "@/components/products/LaminateProperties";
import ProductDocuments from "@/components/products/ProductDocuments";
import ProductPageNav from "@/components/products/ProductPageNav";
import ProductRfq from "@/components/products/ProductRfq";
import ProductSection from "@/components/products/ProductSection";
import RelatedProfiles from "@/components/products/RelatedProfiles";
import UseList from "@/components/products/UseList";
import { supplyTerms, weeks } from "@/content/data/company";
import { commercialFacts } from "@/content/data/engineeringEvidence";
import { E23_MIN } from "@/lib/catalog/en13706";
import { loadFamilySizes } from "@/lib/catalog/familySizes";
import { nearestStandardProfile } from "@/lib/catalog/standardProfiles";
import { familyApplications } from "@/lib/familyApplications";
import { formatMetricRange, profileFamilyFacts } from "@/lib/profileFacts";
import { buildRfqHref } from "@/lib/rfq";
import { buildPageMetadata, buildProductFamilyPageSchema } from "@/lib/seo";

// Size table is DB-driven (catalog admin) with the published seed catalog as
// build-safe fallback; refreshed hourly.
export const revalidate = 3600;

const pageTitle = "Fiberglass Channel — Pultruded FRP C & U Channels";
const pageDescription =
  "Compare fiberglass C and U channel from 38 to 360 mm deep (1.5 to 14 in) with catalog weights. Pultruded FRP channel in 6 m lengths, cut and drilled to order.";
const pagePath = "/products/fiberglass-structural-shapes/frp-channel";

const LAST_UPDATED = "2026-12-26";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
  image: "/products/fiberglass-structural-shapes/frp-channel/opengraph-image",
});

// Inch sizes widely listed by North American channel suppliers (depth × flange ×
// thickness), each matched to the closest catalog section by the shared matcher.
const usSizes = ([
  ["3 × ⅞ × ¼", 3, 0.875, 0.25],
  ["3 × 1 × ¼", 3, 1, 0.25],
  ["3 × 1½ × ¼", 3, 1.5, 0.25],
  ["4 × 1⅛ × ¼", 4, 1.125, 0.25],
  ["6 × 1⅝ × ¼", 6, 1.625, 0.25],
  ["6 × 1¹¹⁄₁₆ × ⅜", 6, 1.6875, 0.375],
  ["8 × 2³⁄₁₆ × ¼", 8, 2.1875, 0.25],
  ["8 × 2³⁄₁₆ × ⅜", 8, 2.1875, 0.375],
  ["12 × 3 × ½", 12, 3, 0.5],
  ["14 × 3½ × ¾", 14, 3.5, 0.75],
] as const).map(([label, h, b, thickness]) => {
  const match = nearestStandardProfile("channel", h * 25.4, b * 25.4, thickness * 25.4)!;
  const { H, B, tw } = match.geometry.dims;
  return { label, millimeters: [h, b, thickness].map((value) => (Math.round(value * 254 + 1e-6) / 10).toFixed(1)).join(" × "), model: match.model, modelInches: [H, B, tw].map((value) => (value / 25.4).toFixed(2)).join(" × ") };
});

const channelTypes = [
  { type: "Structural C or U channel", form: "Plain web and two flanges, no slots", use: "Stringers, ladder rails, secondary beams, frames and edge members", supply: "This page: catalog sizes, cut and drilled to your drawing" },
  { type: "Strut channel", form: "Slotted or lipped section, usually 1⅝ in (41 mm) wide, that takes channel nuts", use: "Pipe, conduit and equipment supports", supply: "Not a catalog section; send the slot geometry and fittings for a custom review" },
  { type: "Cable tray or ladder side rail", form: "Channel rails joined by rungs or a tray base, with splices", use: "Cable routes in corrosive areas", supply: "Specified as a system, with its own load documentation" },
] as const;

const faqItems = [
  {
    question: "What is the difference between fiberglass C channel and U channel?",
    answer:
      "For pultruded fiberglass the two names usually describe the same open section: one web and two parallel flanges. C channel is the common name for a structural member with a web deeper than its flanges. U channel is also used for small sections with flanges close to the web depth, such as edge trim. Order by depth, flange width and thickness rather than by the letter.",
  },
  {
    question: "Can fiberglass channel be cut and drilled on site?",
    answer:
      "Yes. Use carbide or diamond tools with dust extraction and eye, skin and respiratory protection, support the flanges while cutting, and seal cut edges and holes with a compatible resin. Keep hole spacing and edge distances to the connection drawing. Channels can also be supplied cut and drilled to that drawing.",
  },
  {
    question: "Is a fiberglass channel the same as a strut channel or cable tray?",
    answer:
      "This page lists plain pultruded C and U sections. A slotted strut requires defined slot geometry, compatible fittings and support loads. A complete cable tray or ladder also needs side rails, rungs or a base, splices and system documentation. State whether your inquiry covers profile lengths, fabricated supports or a complete cable system so the offered scope can be confirmed.",
  },
  {
    question: "What colors are available for FRP channels?",
    answer:
      "State the required color or RAL reference and whether the channel will be used outdoors. Color, surface veil or coating, quantity and delivery are confirmed for the proposed formulation. Agree a sample and surface specification where appearance or UV exposure matters.",
  },
  {
    question: "Can FRP channels be bolted to dissimilar materials?",
    answer:
      "Bolted connections can be evaluated using the channel and mating-part drawings. Specify fastener material, hole pattern, washers, bearing surfaces and exposure conditions. Check the complete connection for load transfer and corrosion of its metallic parts; selecting an FRP channel does not remove those checks.",
  },
];

export default async function ChannelPage() {
  const sizes = await loadFamilySizes("channel");
  const depthRange = formatMetricRange(sizes.map((size) => size.d));
  const flangeRange = formatMetricRange(sizes.map((size) => size.b));
  const massRange = formatMetricRange(sizes.map((size) => size.mass));
  const keyFacts = [
    { label: "Catalog range", value: `${sizes.length} plain C and U channel sizes from ${depthRange} mm deep and ${flangeRange} mm flange width.` },
    { label: "Published mass", value: `${massRange} kg/m nominal catalog mass, with calculated Ix and Wx listed per section for preliminary sizing.` },
    { label: "Laminate reference", value: `EN 13706 E23 minimum ${E23_MIN.e_l_gpa} GPa longitudinal tensile modulus and ${E23_MIN.tensile_l_mpa} MPa tensile strength.` },
    { label: "Fabrication scope", value: "Plain profile lengths; cut lengths, hole or slot patterns, RAL color and mating hardware are defined on the order drawing." },
    { label: "Lengths & lead time", value: `${supplyTerms.standardLengthM} m standard lengths or cut to order; ${weeks(supplyTerms.catalogLeadTimeWeeks)} catalog production, ${supplyTerms.moqMeters.toLocaleString("en-US")} m MOQ per section.` },
  ];
  return (
    <>
      <JsonLd
        data={buildProductFamilyPageSchema({
          name: "FRP Channel Profiles",
          description: pageDescription,
          path: pagePath,
          image: "/images/products/channel/frp-channel-profile-200x60x12mm.webp",
          category: "Pultruded FRP Structural Profiles",
          material: ["Glass-fiber-reinforced thermoset"],
          productLine: "F1-STRUX",
          dateModified: LAST_UPDATED,
        })}
      />
      <PageHeader
        tag="Channel"
        line={{ name: "F1-STRUX", label: "Channel" }}
        updated={LAST_UPDATED}
        title="Fiberglass channel (FRP) profiles"
        description="Pultruded fiberglass C and U sections for secondary framing and fabricated supports. Compare dimensions and catalog weights, then define cut lengths, holes, connections and the required material."
        facts={[
          ...profileFamilyFacts({ count: sizes.length, rangeLabel: "Depth", values: sizes.map((size) => size.d), weights: sizes.map((size) => size.mass ?? NaN) }),
          { label: "Section", value: "Open C / U" },
        ]}
        actions={{
          primary: { label: "Request a quote", href: buildRfqHref({ source: "product-header", product: "FRP channels", productPath: pagePath }) },
          secondary: { label: "Find a size", href: "#sizes", variant: "secondary" },
          stickyMobile: true,
        }}
        figure={
          <>
            <ProfileFigure model="U 152×43×6.4" />
            <HeroPhotos
              photos={[
                { src: "/images/products/channel/frp-channel-profile-200x60x12mm.webp", alt: "Pultruded FRP channel", caption: "U 200×60×12" },
                { src: "/images/f1-photos/f1-composite-pultrusion-plant-floor.webp", alt: "F1 Composite pultrusion plant floor with finished profiles on inspection tables", caption: "Pultrusion plant floor" },
              ]}
            />
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/pultruded-frp-profiles" },
          { label: "FRP Structural Shapes", href: "/products/fiberglass-structural-shapes" },
          { label: "Channel" },
        ]}
      />

      <ProductPageNav
        items={[
          { id: "overview", label: "Overview" },
          { id: "sizes", label: "Sizes", count: sizes.length },
          { id: "us-sizes", label: "Inch sizes" },
          { id: "properties", label: "Properties" },
          { id: "applications", label: "Applications" },
          { id: "documents", label: "Documents" },
          { id: "faq", label: "FAQ" },
          { id: "quote", label: "Quote" },
        ]}
      />

      <KeyFacts
        title="FRP channel: key facts"
        tone="muted"
        summary={`Pultruded fiberglass (FRP) C and U channels are open structural sections for secondary framing, platform stringers and fabricated supports. F1 Composite lists ${sizes.length} catalog sizes from ${depthRange} mm deep (${massRange} kg/m), supplied in ${supplyTerms.standardLengthM} m standard lengths or cut and drilled to drawing with an EN 13706 E23 laminate reference (${E23_MIN.e_l_gpa} GPa longitudinal modulus).`}
        facts={keyFacts}
      />

      <ProductSection id="overview" title="Overview">
        <div className="grid grid-cols-1 gap-[28px] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-[48px]">
          <div className="space-y-[14px] text-f16 leading-relaxed text-t2">
            <p>
              A plain pultruded channel is a profile length that can be specified for framing or fabricated into a support. Define the bearing faces, unsupported length, load direction and connection details before selecting a section from the table.
            </p>
            <p>
              For a slotted strut, include the slot pattern and mating hardware. For cable routes, distinguish a support bracket from the tray or ladder it carries. The cable-system guide sets out the components and documentation needed to review a complete package.
            </p>
            <p>
              Fiberglass channel is also the usual stringer for light industrial stairs and the side rail of many access structures: treads bolt to the web through clip angles and the flat back face takes the handrail posts. Stair layouts by rise and the full parts list are on{" "}
              <Link href="/products/frp-stairs" className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">FRP stairs</Link>.
            </p>
            <ul className="flex flex-wrap gap-[8px] pt-[4px]">
              {["Plain C and U sections", "Specify holes and fittings", "Color and surface by agreement", `${supplyTerms.standardLengthM} m lengths or cut to size`].map((chip) => (
                <li key={chip} className="rounded-tag border border-border-default bg-bg2 px-[10px] py-[4px] text-f14 text-t2">
                  {chip}
                </li>
              ))}
            </ul>
          </div>
          <UseList
            items={[
              { label: "Cable trays, ladders and support scope", href: "/applications/frp-cable-tray-supports" },
              { label: "Industrial platform framing", href: "/applications/frp-chemical-plant-platforms" },
              { label: "Stair stringers", href: "/products/frp-stairs" },
              { label: "Construction framing", href: "/industries/construction" },
              { label: "Infrastructure stringers", href: "/industries/infrastructure" },
            ]}
          />
        </div>
      </ProductSection>

      <ProductSection id="types" title="Structural channel, strut channel or cable tray?">
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-f14">
            <caption className="sr-only">Types of fiberglass channel compared</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Type", "Form", "Typical use", "Supply"].map((heading) => <th key={heading} scope="col" className="px-[14px] py-[10px] font-semibold text-t1">{heading}</th>)}
              </tr>
            </thead>
            <tbody>
              {channelTypes.map((row) => (
                <tr key={row.type} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className="px-[14px] py-[12px] font-semibold text-t1">{row.type}</th>
                  <td className="px-[14px] py-[12px] text-t2">{row.form}</td>
                  <td className="px-[14px] py-[12px] text-t2">{row.use}</td>
                  <td className="px-[14px] py-[12px] text-t2">{row.supply}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ProductSection>

      <ProductSection
        id="sizes"
        title="Sizes"
        count={`${sizes.length} catalog sizes`}
        tone="muted"
        intro="Dimensions in mm with approximate inches, mass in kg/m. Ix and Wx are calculated from the nominal section, for preliminary sizing."
        aside={
          <Link href="/tools/profile-finder?shape=channel" className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">
            Filter and compare in the profile finder
          </Link>
        }
      >
        <FamilySizeTable
          rows={sizes}
          caption="FRP channel catalog sizes with nominal section properties"
          product="FRP channel"
          productPath={pagePath}
          columns={[
            { key: "d", label: "H", unit: "mm", inches: true },
            { key: "b", label: "B", unit: "mm", inches: true },
            { key: "t", label: "t", unit: "mm", inches: true },
            { key: "mass", label: "Mass", unit: "kg/m" },
            { key: "Ix", label: "Ix", unit: "cm⁴" },
            { key: "Wx", label: "Wx", unit: "cm³" },
          ]}
        />
        <p className="mt-[14px] max-w-[900px] text-f14 leading-golden text-t3">{commercialFacts.availability}</p>
        <p className="mt-[10px] flex flex-wrap gap-x-[24px] gap-y-[8px] text-f14 font-semibold text-teal-text">
          <Link href="/frp-span-tables#channel" className="underline underline-offset-4 hover:text-teal">
            Allowable loads by span
          </Link>
          <Link href="/products/custom-pultruded-profiles" className="underline underline-offset-4 hover:text-teal">
            A size not listed: custom pultrusion
          </Link>
        </p>
      </ProductSection>

      <ProductSection id="us-sizes" title="Fiberglass channel sizes in inches" intro="Common North American channel sizes, written depth × flange × thickness, with the closest F1 catalog section.">
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[600px] border-collapse text-left text-f14">
            <caption className="sr-only">Common inch sizes of fiberglass channel and the closest catalog section</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Inch size", "In mm", "Closest catalog size, mm", "Catalog size, in"].map((heading) => <th key={heading} scope="col" className="px-[14px] py-[10px] font-semibold text-t1">{heading}</th>)}
              </tr>
            </thead>
            <tbody>
              {usSizes.map((row) => (
                <tr key={row.label} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className="whitespace-nowrap px-[14px] py-[10px] font-semibold text-t1">{row.label}</th>
                  <td className="whitespace-nowrap px-[14px] py-[10px] text-t2">{row.millimeters}</td>
                  <td className="whitespace-nowrap px-[14px] py-[10px] font-semibold text-t1">{row.model}</td>
                  <td className="whitespace-nowrap px-[14px] py-[10px] text-t2">{row.modelInches}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[14px] max-w-[900px] text-f14 leading-golden text-t2">Closest means nearest in depth, then flange, then thickness. It is not an equal-strength substitution: compare flange width, wall and section properties, and check fittings, before replacing an existing channel.</p>
      </ProductSection>

      <ProductSection id="properties" title="Properties">
        <LaminateProperties note="Specify the channel formulation and surface finish with the support drawing. Confirm applicable material evidence and connection checks for the proposed section." />
        <div className="mt-[24px] max-w-[640px]">
          <CalculatorCTA
            href="/frp-profile-calculator#shape=channel"
            eyebrow="Free tool · channel preset"
            title="Size an FRP channel: bending, shear and deflection"
            sub="Enter your span and loads for a preliminary member check. Connection details and complete tray or strut-system performance require their own review."
          />
        </div>
      </ProductSection>

      <ProductSection id="applications" title="Applications" tone="muted">
        <ApplicationCards cards={familyApplications("channel")} />
      </ProductSection>

      <ProductSection id="documents" title="Documents">
        <ProductDocuments productPaths={[pagePath, "/products/fiberglass-structural-shapes"]} family={{ label: "Channel", datasheetsHref: "/datasheets#channel" }} sizes={sizes} />
      </ProductSection>

      <ProductSection id="faq" title="Questions buyers ask" tone="muted">
        <FAQList items={faqItems} />
        <p className="mt-[18px] flex flex-wrap gap-x-[24px] gap-y-[8px] text-f14 font-semibold text-teal-text">
          <Link href="/technology/frp-vs-traditional-materials" className="underline underline-offset-4 hover:text-teal">
            FRP vs steel comparison
          </Link>
          <Link href="/resources/design-guides" className="underline underline-offset-4 hover:text-teal">
            Design guides
          </Link>
          <Link href="/what-is-frp" className="underline underline-offset-4 hover:text-teal">
            What is FRP?
          </Link>
        </p>
      </ProductSection>

      <ProductSection id="related" title="Other standard profiles">
        <RelatedProfiles current={pagePath} />
      </ProductSection>

      <ProductSection id="quote" title="Quote FRP channels" tone="deep">
        <ProductRfq
          product="FRP channels"
          productPath={pagePath}
          intro="Send the channel size, lengths and quantities. Identify whether you need plain sections, fabricated supports or a cable-system package."
          items={[
            { title: "Section and lengths", text: "Catalog model or drawing, cut lengths and quantities." },
            { title: "Holes and fittings", text: "Hole or slot layout, mating hardware and fabrication scope." },
            { title: "Support requirements", text: "Load direction, spacing, connection details and service environment." },
            { title: "Material and delivery", text: "Resin, surface finish, required records and destination." },
          ]}
          links={[{ label: "Estimate a price first", href: "/fiberglass-pultruded-profile-price" }]}
        />
      </ProductSection>
    </>
  );
}
