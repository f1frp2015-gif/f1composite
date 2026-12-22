import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import ProfileFigure from "@/components/datasheets/ProfileFigure";
import JsonLd from "@/components/seo/JsonLd";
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
import { familyApplications } from "@/lib/familyApplications";
import { formatMetricRange, profileFamilyFacts } from "@/lib/profileFacts";
import { buildRfqHref } from "@/lib/rfq";
import { buildPageMetadata, buildProductFamilyPageSchema } from "@/lib/seo";

// Size table is DB-driven (catalog admin) with the published seed catalog as
// build-safe fallback; refreshed hourly.
export const revalidate = 3600;

const pageTitle = "Fiberglass Rod — Pultruded Solid FRP Round Rod Ø6–50 mm";
const pageDescription =
  "Compare solid fiberglass rod sizes and catalog weights. Specify cut lengths, tolerances and machining, with separate routes for rebar and electrical parts.";
const pagePath = "/products/fiberglass-structural-shapes/frp-rod";

const LAST_UPDATED = "2026-11-25";

const faqItems = [
  {
    question: "Do these fiberglass rod specifications also apply to carbon fiber rods?",
    answer:
      "No. The catalog sizes, weights and glass-fiber material reference on this page describe fiberglass rods. Carbon fiber rods use a different reinforcement and need their own diameter, resin, tolerance and property confirmation. Use the carbon fiber rod page to specify a solid CFRP rod, including a 3/8-inch (9.525 mm) diameter inquiry.",
  },
  {
    question: "Should I use a solid fiberglass rod or a hollow round tube?",
    answer:
      "Use a solid rod where the part is small in diameter, is machined, threaded or pinned through, or must resist crushing at clamps and fittings. Use a round tube where bending stiffness per kilogram matters, because moving material away from the center raises the moment of inertia for the same mass. Compare A, Ix and mass per meter for both in the profile finder, then confirm the finished part's loads and fittings.",
  },
  {
    question: "Which solid fiberglass sections are available besides round rod?",
    answer:
      "Solid fiberglass stock is pultruded in four forms: round rod from 6 to 50 mm diameter on this page, square rod, flat bar and strips from 12 × 3 mm to 305 × 25 mm, and flat sheet from 2 to 25 mm thick. Each is a fully solid section with continuous glass fiber along its length. Hollow sections are listed separately as round tube and square tube.",
  },
  {
    question: "What are pultruded FRP round rods used for?",
    answer:
      "This page covers solid round profile lengths and blanks for further fabrication. Specify the diameter, cut length, fit, end details and service conditions for your part. Plant stakes, concrete reinforcement, rock bolts and electrical components have their own purchasing and qualification requirements; use the linked product routes for those inquiries.",
  },
  {
    question: "How far can a fiberglass rod bend?",
    answer:
      "The bend radius scales with diameter. Surface stress in a bent rod is E × d / (2R), so with the E23 reference (modulus 23 GPa, flexural strength 240 MPa) a rod reaches its minimum flexural strength at a radius of about 48 times its diameter. A working radius has to be several times larger than that. The rod springs back when released; fiberglass does not hold a bent shape.",
  },
  {
    question: "Which material properties should I request for an FRP rod?",
    answer:
      "Request properties for the proposed rod, reinforcement and resin formulation, including the test direction and specimen conditions. The E23-ISO table on this page is a material reference, not measured performance for every catalog diameter. Agree the relevant strength, stiffness and acceptance evidence before using values for final design.",
  },
  {
    question: "Can a standard rod be ordered as an electrical insulation core?",
    answer:
      "An insulation core or live-line tool component requires its own material, surface, end-fitting and test requirements. A catalog diameter or a generic non-conductive material description does not establish suitability. Send the component drawing and qualification basis through the relevant electrical product route.",
  },
  {
    question: "Can FRP round rods be used as rebar in concrete?",
    answer:
      "Concrete reinforcement should be specified through the FRP rebar route. Rebar requires an identified reinforcement product, bond surface, mechanical properties and acceptance basis. Adding a coating or winding to an ordinary rod does not by itself qualify it as rebar. Rock bolts likewise need an agreed anchoring assembly and project requirements.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
  image: "/products/fiberglass-structural-shapes/frp-rod/opengraph-image",
});

export default async function RodPage() {
  const sizes = await loadFamilySizes("rod");
  const diameterRange = formatMetricRange(sizes.map((size) => size.d));
  const massRange = formatMetricRange(sizes.map((size) => size.mass));
  const keyFacts = [
    { label: "Catalog range", value: `${sizes.length} solid round fiberglass rod diameters from Ø${diameterRange} mm with nominal area A and Ix.` },
    { label: "Published mass", value: `${massRange} kg/m nominal catalog mass across the standard E-glass pultruded rod range.` },
    { label: "Laminate reference", value: `EN 13706 E23 minimum ${E23_MIN.e_l_gpa} GPa longitudinal modulus and ${E23_MIN.flexural_l_mpa} MPa flexural strength; bend limit scales with diameter (surface stress E × d / 2R).` },
    { label: "Dedicated routes", value: "Concrete rebar, rock bolts, plant stakes, live-line cores and carbon fiber rods follow their own specification routes rather than plain rod stock." },
    { label: "Lengths & lead time", value: `${supplyTerms.standardLengthM} m standard lengths or cut and machined blanks; ${weeks(supplyTerms.catalogLeadTimeWeeks)} catalog production, ${supplyTerms.moqMeters.toLocaleString("en-US")} m MOQ per section.` },
  ];
  return (
    <>
      <JsonLd
        data={buildProductFamilyPageSchema({
          name: "FRP Round Rods",
          description: pageDescription,
          path: pagePath,
          image: "/products/fiberglass-structural-shapes/frp-rod/opengraph-image",
          category: "Pultruded FRP Structural Profiles",
          material: ["Glass-fiber-reinforced thermoset"],
          productLine: "F1-STRUX",
          dateModified: LAST_UPDATED,
        })}
      />
      <PageHeader
        tag="Round Rod"
        line={{ name: "F1-STRUX", label: "Round rod" }}
        updated={LAST_UPDATED}
        title="Fiberglass rods (solid FRP)"
        description="Solid pultruded fiberglass round rods for cut lengths and fabricated blanks. Compare catalog diameters and weights, then specify the fit, end machining, material and service conditions for your part."
        facts={[
          ...profileFamilyFacts({ count: sizes.length, rangeLabel: "Diameter", values: sizes.map((size) => size.d), prefix: "Ø", weights: sizes.map((size) => size.mass ?? NaN) }),
          { label: "Section", value: "Solid round" },
        ]}
        actions={{
          primary: { label: "Request a quote", href: buildRfqHref({ source: "product-header", product: "FRP round rods", productPath: pagePath }) },
          secondary: { label: "Find a size", href: "#sizes", variant: "secondary" },
          stickyMobile: true,
        }}
        figure={
          <>
            <ProfileFigure model="Rod Ø25" />
            <HeroPhotos
              photos={[
                { src: "/images/f1-photos/f1-composite-pultrusion-hall-krauss-maffei-lines.webp", alt: "F1 Composite pultrusion hall with rows of pultrusion lines", caption: "Pultrusion hall" },
                { src: "/images/f1-photos/f1-composite-pultrusion-plant-floor.webp", alt: "F1 Composite pultrusion plant floor with finished profiles on inspection tables", caption: "Pultrusion plant floor" },
              ]}
            />
          </>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/pultruded-frp-profiles" },
          { label: "FRP Structural Shapes", href: "/products/fiberglass-structural-shapes" },
          { label: "Round Rod" },
        ]}
      />

      <ProductPageNav
        items={[
          { id: "overview", label: "Overview" },
          { id: "sizes", label: "Sizes", count: sizes.length },
          { id: "properties", label: "Properties" },
          { id: "applications", label: "Applications" },
          { id: "documents", label: "Documents" },
          { id: "faq", label: "FAQ" },
          { id: "quote", label: "Quote" },
        ]}
      />

      <KeyFacts
        title="FRP round rod: key facts"
        tone="muted"
        summary={`Pultruded fiberglass (FRP) round rods are solid continuous-fiber sections supplied as cut lengths and blanks for machined or pinned parts. F1 Composite lists ${sizes.length} catalog diameters from Ø${diameterRange} mm (${massRange} kg/m) in ${supplyTerms.standardLengthM} m lengths, referencing EN 13706 E23 (${E23_MIN.e_l_gpa} GPa modulus, ${E23_MIN.flexural_l_mpa} MPa flexural strength); concrete rebar and electrical cores have dedicated routes.`}
        facts={keyFacts}
      />

      <ProductSection id="overview" title="Overview">
        <div className="mb-[28px] rounded-card border border-border-default bg-bg2 p-[20px] md:p-[24px]">
          <h3 className="font-display text-f20 font-semibold text-t1">Choose a rod material or section</h3>
          <p className="mt-[10px] max-w-[960px] text-f16 leading-relaxed text-t2">
            Need carbon reinforcement? Explore{" "}
            <Link href="/products/fiberglass-structural-shapes/frp-rod/carbon-fiber-rod" className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">
              solid pultruded carbon fiber rods, including 3/8-inch diameter inquiries
            </Link>
            . Carbon rod specifications are reviewed separately from the fiberglass catalog below. For a solid section with flat locating faces, see{" "}
            <Link href="/products/fiberglass-square-rods" className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">
              fiberglass square rods
            </Link>
            . For threaded rod with matching nuts and washers, see{" "}
            <Link href="/products/frp-fasteners-fittings#thread-sizes" className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">
              FRP threaded rod sizes (UNC and metric)
            </Link>
            . Other solid fiberglass sections:{" "}
            <Link href="/products/fiberglass-structural-shapes/frp-flat-bar" className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">
              flat bar and strips
            </Link>{" "}
            and{" "}
            <Link href="/products/fiberglass-sheets" className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">
              solid flat sheet
            </Link>
            .
          </p>
        </div>
        <div className="grid grid-cols-1 gap-[28px] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-[48px]">
          <div className="space-y-[14px] text-f16 leading-relaxed text-t2">
            <p>
              A solid round rod provides a constant-section blank for a fabricated part. Start with its diameter and cut length, then identify the surfaces that control fit, any drilled or machined ends, and the loads and environment it will see.
            </p>
            <p>
              State whether you need a plain length or a finished component. Use the purpose-specific routes alongside this page for stakes, reinforcement, anchoring and electrical parts, where the surface, fittings and acceptance requirements form part of the product specification.
            </p>
            <ul className="flex flex-wrap gap-[8px] pt-[4px]">
              {["Solid round section", "Specify diameter and fit", "Machining to agreed drawing", `${supplyTerms.standardLengthM} m lengths or cut to size`].map((chip) => (
                <li key={chip} className="rounded-tag border border-border-default bg-bg2 px-[10px] py-[4px] text-f14 text-t2">
                  {chip}
                </li>
              ))}
            </ul>
          </div>
          <UseList
            title="Purpose-specific rod inquiries"
            items={[
              { label: "Fiberglass tree stakes and plant supports", href: "/products/fiberglass-stakes" },
              { label: "Fiberglass driveway markers and snow stakes", href: "/products/fiberglass-snow-markers" },
              { label: "Bendable rods: bend radius by diameter", href: "/resources/blog/bendable-fiberglass-rods" },
              { label: "FRP rebar for concrete", href: "/products/frp-rebar" },
              { label: "FRP rock bolts and anchoring", href: "/products/frp-rock-bolts" },
              { label: "Live-line tool rods and tubes", href: "/products/fiberglass-live-line-tool-tubes-rods" },
              { label: "Switchgear insulating components", href: "/products/frp-switchgear-insulating-profiles" },
              { label: "Composite conductor core development", href: "/products/composite-conductor-core-rods" },
            ]}
          />
        </div>
      </ProductSection>

      <ProductSection
        id="sizes"
        title="Solid fiberglass rod sizes"
        count={`${sizes.length} catalog sizes`}
        tone="muted"
        intro="Diameter in mm, published catalog mass in kg/m. A and Ix are calculated from the nominal section. Confirm the proposed material, finished diameter, tolerances and surface condition in the quotation."
        aside={
          <Link href="/tools/profile-finder?shape=rod" className="font-semibold text-teal-text underline underline-offset-4 hover:text-teal">
            Filter and compare in the profile finder
          </Link>
        }
      >
        <FamilySizeTable
          rows={sizes}
          caption="FRP solid rod catalog sizes with nominal section properties"
          product="FRP round rod"
          productPath={pagePath}
          columns={[
            { key: "d", label: "D", unit: "mm" },
            { key: "mass", label: "Mass", unit: "kg/m" },
            { key: "A", label: "A", unit: "mm²" },
            { key: "Ix", label: "Ix", unit: "cm⁴" },
          ]}
        />
        <p className="mt-[14px] max-w-[900px] text-f14 leading-golden text-t3">{commercialFacts.availability}</p>
        <p className="mt-[10px] flex flex-wrap gap-x-[24px] gap-y-[8px] text-f14 font-semibold text-teal-text">
          <Link href="/products/custom-pultruded-profiles" className="underline underline-offset-4 hover:text-teal">
            A diameter not listed: custom pultrusion
          </Link>
          <Link href="/products/fiberglass-structural-shapes/frp-tube" className="underline underline-offset-4 hover:text-teal">
            Need a hollow section: fiberglass round tube
          </Link>
        </p>
      </ProductSection>

      <ProductSection id="properties" title="Properties">
        <LaminateProperties note="For a rod inquiry, identify the diameter, reinforcement, resin and surface condition together. Request the data and acceptance criteria that apply to that configuration and the finished part." />
      </ProductSection>

      <ProductSection id="applications" title="Applications" tone="muted">
        <ApplicationCards cards={familyApplications("rod")} />
      </ProductSection>

      <ProductSection id="documents" title="Documents">
        <ProductDocuments productPaths={[pagePath, "/products/fiberglass-structural-shapes"]} family={{ label: "Rod", datasheetsHref: "/datasheets#rod" }} sizes={sizes} />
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

      <ProductSection id="quote" title="Quote FRP round rods" tone="deep">
        <ProductRfq
          product="FRP round rods"
          productPath={pagePath}
          intro="Send the rod diameter, cut lengths, quantities and part drawing, with the intended service and delivery destination."
          items={[
            { title: "Diameter and fit", text: "Nominal diameter, tolerance, straightness and mating-part requirements." },
            { title: "Cut length and machining", text: "Lengths, end details, holes and responsibility for further fabrication." },
            { title: "Material and acceptance", text: "Loads, environment and the properties or inspections required for the part." },
            { title: "Quantity and destination", text: "Quantity by length, repeat demand and delivery location." },
          ]}
        />
      </ProductSection>
    </>
  );
}
