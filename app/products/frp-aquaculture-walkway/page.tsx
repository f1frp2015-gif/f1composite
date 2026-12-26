import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import ProductRfq from "@/components/products/ProductRfq";
import RelatedLinks from "@/components/sections/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import { FAQList } from "@/components/ui/FAQ";
import Figure from "@/components/ui/Figure";
import {
  aquacultureWalkwayPath,
  aquacultureWalkwayUpdated,
  marineChecks,
  movementRows,
  walkwayAliases,
  walkwaySizes,
  walkwayUses,
} from "@/content/data/aquacultureWalkway";
import { buildRfqHref } from "@/lib/rfq";
import { buildPageMetadata, buildProductFamilyPageSchema } from "@/lib/seo";

const pageTitle = "FRP Aquaculture Walkway Plank for Fish & Oyster Rafts";
const pageDescription =
  "Hollow pultruded fiberglass walkway plank, 360 mm wide by 27 mm thick, up to 16 m long, for fish rafts and oyster rafts, with connection plates cut to order.";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: aquacultureWalkwayPath,
  image: `${aquacultureWalkwayPath}/opengraph-image`,
});

const plankPhoto = "/images/f1-photos/hollow-pultruded-fiberglass-plank-360x27-stack.webp";
const aerialPhoto = "/images/f1-photos/oyster-raft-fiberglass-walkway-grid-aerial.webp";
const gridPhoto = "/images/f1-photos/oyster-raft-fiberglass-walkway-grid-perspective.webp";
const floatPhoto = "/images/f1-photos/oyster-raft-drum-floats-fiberglass-grid-aerial.webp";

const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";

const faqItems = [
  {
    question: "What size is the walkway plank?",
    answer:
      "360 mm wide by 27 mm thick, in lengths up to 16,000 mm by road, longer on request, or cut to size. It is a hollow multi-cell pultruded section with a grooved top face. The section drawing, wall thicknesses and mass per metre are issued with the quotation.",
  },
  {
    question: "How long can one plank be?",
    answer:
      "Pultrusion is continuous, so the length is limited by handling and transport rather than the process. Road transport reaches about 16 m, so planks up to 16 m go by truck; longer lengths can be made and are agreed with the carrier, or supplied in sections. A 40 ft container is about 12.0 m long inside, so planks above that do not fit a container. Ask for the length that suits your boat, crane and float layout.",
  },
  {
    question: "Why FRP rather than timber, bamboo or steel for a raft walkway?",
    answer:
      "FRP does not rot, rust or suffer marine borers, and a hollow plank is light to carry onto a raft. Timber and bamboo decay and need regular replacement, and steel corrodes quickly in splash. FRP still needs a seawater-suitable resin, a UV inhibitor and sealed cut ends. Service life depends on the site and is not stated here.",
  },
  {
    question: "How far can the plank span between floats?",
    answer:
      "That depends on the section stiffness, the load and the deflection limit, none of which is published for this section yet. Send the float spacing, the walker and cart load and the wave allowance, and we return a span check with the quotation. Do not assume the spacing used on a timber or other FRP walkway applies.",
  },
  {
    question: "Does the plank float?",
    answer:
      "Do not count on it. The hollow cells reduce weight, but the plank is a walkway, not a float. Seal cut ends with resin or end caps so water cannot flood the cells, and keep the buoyancy in the drums or floats beneath.",
  },
  {
    question: "Is there test data for this plank?",
    answer:
      "Not yet. No flexural, shear, hardness or glass-transition report has been issued for the 360 × 27 mm section. First-article testing is agreed on the order. The thick solid plate page shows the format of the reports we publish.",
  },
  {
    question: "What are raft connection plates and how are they supplied?",
    answer:
      "They are plates that tie walkway planks to cross members, link raft modules and make corner and joint details. They are cut and drilled from solid thick pultruded plate. State bolt diameter, edge distance and load direction so the thickness and hole pattern can be set.",
  },
  {
    question: "How do I keep the surface safe when wet and fouled?",
    answer:
      "The grooved face gives grip when wet. Algae, shell and slime build up on any marine deck, so plan washdown and scraping, and tell us if oysters or barnacles settle on the walking face so the surface can be reviewed.",
  },
  {
    question: "Does a 16 m plank move with temperature?",
    answer:
      "Yes, a little. Using the reference longitudinal coefficient of 6 to 10 × 10⁻⁶ per °C, a 16 m plank changes length by about 2.9 to 4.8 mm for a 30 °C swing. Slot the fixing holes at one end or fix at the centre and let the ends float.",
  },
];

function Th({ children }: { children: React.ReactNode }) {
  return <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">{children}</th>;
}

export default function AquacultureWalkwayPage() {
  const quoteHref = buildRfqHref({
    source: "aquaculture-walkway-header",
    product: "FRP aquaculture walkway plank 360 x 27 mm",
    productPath: aquacultureWalkwayPath,
    specification: "360 mm wide x 27 mm thick, length up to 16,000 mm, hollow multi-cell pultruded plank",
  });

  return (
    <>
      <JsonLd
        data={buildProductFamilyPageSchema({
          name: "FRP Aquaculture Walkway Plank (360 × 27 mm Hollow Pultruded Section)",
          description: pageDescription,
          path: aquacultureWalkwayPath,
          image: plankPhoto,
          imageAlt: "Stack of long hollow multi-cell pultruded fiberglass walkway planks with a grooved face",
          category: "Pultruded FRP walkway plank for floating aquaculture rafts",
          productLine: "F1-STRUX",
          material: ["E-glass fiber", "Vinyl ester or isophthalic polyester resin"],
          dateModified: aquacultureWalkwayUpdated,
          additionalProperty: [
            { name: "Width", value: "360 mm nominal" },
            { name: "Thickness", value: "27 mm nominal" },
            { name: "Length", value: "Up to 16,000 mm by road, longer on request" },
            { name: "Section", value: "Hollow multi-cell pultrusion, grooved anti-slip face" },
            { name: "Release basis", value: "Section drawing and order-specific laminate; first-article testing on the order" },
          ],
        })}
      />

      <PageHeader
        tag="Marine fishery"
        line={{ name: "F1-STRUX", label: "Marine walkway plank" }}
        title="FRP walkway plank for fish rafts and oyster rafts"
        description="Hollow multi-cell pultruded fiberglass plank, 360 mm wide and 27 mm thick, in lengths up to 16 m by road. Built as the working walkway on floating fish and oyster rafts, with connection plates cut from solid thick plate."
        facts={[
          { label: "Width", value: "360 mm" },
          { label: "Thickness", value: "27 mm" },
          { label: "Length", value: "≤ 16 m" },
          { label: "Section", value: "Hollow multi-cell" },
        ]}
        actions={{
          primary: { label: "Request a quote", href: quoteHref },
          secondary: { label: "See sizes and checks", href: "#sizes", variant: "secondary" },
          stickyMobile: true,
        }}
        figure={
          <Figure number={1} title="360 × 27 mm plank" note="Production photo" caption="Long hollow multi-cell planks stacked in the plant, with the grooved walking face." bleed>
            <div className="relative aspect-[4/5]">
              <Image
                src={plankPhoto}
                alt="Stack of long hollow multi-cell pultruded fiberglass planks, 360 mm wide and 27 mm thick, with a grooved face"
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
          { label: "Aquaculture Walkway" },
        ]}
      />

      <PageNav
        items={[
          { id: "sizes", label: "Sizes" },
          { id: "uses", label: "Rafts" },
          { id: "marine", label: "Marine checks" },
          { id: "movement", label: "16 m movement" },
          { id: "connection", label: "Connection plates" },
          { id: "faq", label: "FAQ" },
          { id: "quote", label: "Quote" },
        ]}
      />

      <PageSection
        id="sizes"
        title="Sizes and what is confirmed"
        intro="The size is fixed. The section properties and test reports are not yet issued, and the table says so."
      >
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-f14">
            <caption className="sr-only">Walkway plank size and evidence status</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <Th>Item</Th>
                <Th>Value</Th>
                <Th>Status</Th>
                <Th>Note</Th>
              </tr>
            </thead>
            <tbody>
              {walkwaySizes.map((row) => (
                <tr key={row.item} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className="px-[14px] py-[10px] align-top font-semibold text-t1">{row.item}</th>
                  <td className="px-[14px] py-[10px] align-top font-semibold text-t1">{row.value}</td>
                  <td className="px-[14px] py-[10px] align-top text-t2">{row.status}</td>
                  <td className="px-[14px] py-[10px] align-top leading-golden text-t2">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[16px] max-w-[72ch] text-f14 leading-golden text-t2">
          With the quotation you receive the section drawing, mass per metre, a span and deflection check for your float spacing and loads, and the first-article test plan. For the solid thick plate used in connection plates, see the{" "}
          <Link href="/products/thick-pultruded-fiberglass-plate" className={link}>thick fiberglass plate page</Link>; other hollow sections are on the{" "}
          <Link href="/products/fiberglass-plates" className={link}>plate profiles page</Link>.
        </p>
      </PageSection>

      <PageSection
        id="uses"
        title="Where the plank is used on a raft"
        tone="muted"
        intro="Fish rafts and oyster rafts share the same need: a long, grippy, rust-free walking surface over floats. The checks differ by job."
      >
        <ul className="grid gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {walkwayUses.map((use) => (
            <li key={use.id} id={use.id} className="flex flex-col rounded-card border border-border-default bg-white p-[21px]">
              <h3 className="text-f16 font-bold text-t1">{use.title}</h3>
              <p className="mt-[10px] text-f14 leading-golden text-t2">{use.text}</p>
              <p className="mt-[10px] text-f14 leading-golden text-t2"><span className="font-semibold text-t1">Check: </span>{use.check}</p>
            </li>
          ))}
        </ul>

        <div className="mt-[32px] grid grid-cols-1 gap-[24px] lg:grid-cols-2">
          <Figure number={2} title="Floating oyster raft" note="Project photo" caption="A large floating raft framed with fiberglass walkway members on plastic drum floats. Project and member sections are not stated." bleed>
            <div className="relative aspect-[16/9]">
              <Image src={aerialPhoto} alt="Aerial view of a large floating oyster raft with fiberglass walkway members on blue drum floats" fill sizes="(max-width: 1023px) 94vw, 46vw" className="object-cover" />
            </div>
          </Figure>
          <Figure number={3} title="Walkway grid on drum floats" note="Project photo" caption="Walkway members tied to blue drum floats beside a work boat. Float spacing sets the plank span." bleed>
            <div className="relative aspect-[4/3]">
              <Image src={gridPhoto} alt="Perspective view along a fiberglass walkway grid on blue drum floats beside a work boat" fill sizes="(max-width: 1023px) 94vw, 46vw" className="object-cover" />
            </div>
          </Figure>
        </div>
      </PageSection>

      <PageSection
        id="marine"
        title="Seawater checks before you order"
        intro="Six points decide whether a walkway plank works over salt water. Each one is confirmed on the quotation for your site."
      >
        <ul className="grid gap-[16px] md:grid-cols-2 lg:grid-cols-3">
          {marineChecks.map((item) => (
            <li key={item.title} className="rounded-card border border-border-default bg-bg2 p-[21px]">
              <h3 className="text-f16 font-bold text-t1">{item.title}</h3>
              <p className="mt-[10px] text-f14 leading-golden text-t2">{item.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-[24px] max-w-[560px]">
          <Figure number={4} title="Drum floats under the walkway" note="Project photo" caption="Plastic drum floats carry the walkway grid. The plank rides on them like a continuous beam." bleed>
            <div className="relative aspect-[18/7]">
              <Image src={floatPhoto} alt="Close aerial view of blue drum floats under a gridded fiberglass walkway on a culture raft" fill sizes="(max-width: 1023px) 94vw, 560px" className="object-cover" />
            </div>
          </Figure>
        </div>
      </PageSection>

      <PageSection
        id="movement"
        title="How much a 16 m plank moves with temperature"
        tone="muted"
        intro="Length change is length × expansion coefficient × temperature swing. The 6 to 10 × 10⁻⁶ per °C coefficient is a reference range for pultruded FRP along the fibres, not a measurement of this section."
      >
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[480px] border-collapse text-left text-f14">
            <caption className="sr-only">Calculated length change of a 16 m plank</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <Th>Case</Th>
                <Th>Length change, 16 m plank</Th>
              </tr>
            </thead>
            <tbody>
              {movementRows.map((row) => (
                <tr key={row.span} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className="px-[14px] py-[10px] font-semibold text-t1">{row.span}</th>
                  <td className="px-[14px] py-[10px] text-t1">{row.low.toFixed(1)} to {row.high.toFixed(1)} mm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[16px] max-w-[72ch] text-f14 leading-golden text-t2">
          A few millimetres is easy to accommodate with slotted holes at one end, or by fixing at the centre and letting both ends float. Fixing every float position rigidly on a 16 m run is what to avoid. The{" "}
          <Link href="/tools/thermal-expansion-calculator" className={link}>thermal expansion calculator</Link>{" "}
          takes your own length and temperature range.
        </p>
      </PageSection>

      <PageSection
        id="connection"
        title="Connection plates and raft joints"
        intro="Planks are tied to cross members and to each other with plates cut from solid thick pultruded plate. Thickness, hole pattern and edge distance follow the bolt and load."
      >
        <ul className="list-disc space-y-[8px] pl-[20px] text-f14 leading-golden text-t2">
          <li>Send the bolt diameter, the load direction and whether the plate carries tension or only locates the plank.</li>
          <li>Keep generous edge distance at bolt holes and seal drilled edges with resin in seawater.</li>
          <li>The 12.7 mm solid plate on the{" "}<Link href="/products/thick-pultruded-fiberglass-plate" className={link}>thick fiberglass plate page</Link>{" "}has flexural and interlaminar-shear reports for its 500 mm trial panel; other thicknesses are quoted per order.</li>
          <li>Cutting, drilling and slotting guidance is in the{" "}<Link href="/technology/frp-profile-machining" className={link}>FRP profile machining guide</Link>.</li>
        </ul>
      </PageSection>

      <PageSection
        id="names"
        title="Names for the same walkway"
        tone="muted"
        intro="Buyers search for this product under several names."
      >
        <dl className="divide-y divide-border-default border-y border-border-default">
          {walkwayAliases.map((alias) => (
            <div key={alias.term} className="grid gap-[4px] py-[14px] sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] sm:gap-[24px]">
              <dt className="text-f16 font-bold text-t1">{alias.term}</dt>
              <dd className="text-f14 leading-golden text-t2">{alias.meaning}</dd>
            </div>
          ))}
        </dl>
      </PageSection>

      <PageSection id="faq" title="Questions buyers ask">
        <FAQList items={faqItems} />
      </PageSection>

      <RelatedLinks
        background="bg2"
        groups={[
          {
            title: "Related products",
            links: [
              { href: "/products/thick-pultruded-fiberglass-plate", label: "Thick solid fiberglass plate (connection plates)" },
              { href: "/products/fiberglass-plates", label: "Hollow and multi-cell plate profiles" },
              { href: "/products/frp-deck-panels", label: "Structural FRP deck panels" },
              { href: "/products/fiberglass-planking", label: "Fiberglass planking" },
              { href: "/products/frp-handrail-systems", label: "FRP handrail systems" },
              { href: "/products/frp-fasteners-fittings", label: "FRP fasteners and fittings" },
            ],
          },
          {
            title: "Marine and specification",
            links: [
              { href: "/industries/marine", label: "FRP for marine docks, walkways and platforms" },
              { href: "/technology/pultrusion-resin-systems", label: "Resin system selection" },
              { href: "/technology/frp-profile-machining", label: "FRP profile machining" },
              { href: "/resources/frp-pultrusion-fob-ddp-export-guide", label: "DDP, tariffs and HS codes" },
            ],
          },
        ]}
      />

      <PageSection id="quote" title="Quote FRP aquaculture walkway" tone="deep">
        <ProductRfq
          product="FRP aquaculture walkway plank"
          productPath={aquacultureWalkwayPath}
          quoteHref={quoteHref}
          items={[
            { title: "Plank size", text: "360 × 27 mm, the length or lengths you need up to 16,000 mm, and the number of planks or rafts." },
            { title: "Raft layout", text: "Float type and spacing, walkway width and run length, where cross members and connection plates fall." },
            { title: "Loads and site", text: "Walker, cart or hoist loads, wave exposure, water temperature and whether oysters or barnacles settle on the deck." },
            { title: "Delivery", text: "Destination port, container or flat-rack preference, and whether connection plates and fixings are included." },
          ]}
          intro="Send the raft layout, loads and destination, and we return the section drawing and a span check."
          links={[
            { label: "Compare resin systems", href: "/technology/pultrusion-resin-systems" },
            { label: "Marine industry page", href: "/industries/marine" },
          ]}
          advisorPrompt="I need FRP walkway planks 360 x 27 mm, length [mm] up to 16 m, for a [fish/oyster] raft: float type and spacing [mm], walker and cart load, wave exposure, destination port. Do you also supply connection plates? What span and fixing do you recommend?"
        />
      </PageSection>
    </>
  );
}
