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
  thickPlateAliases,
  thickPlateApplications,
  thickPlateBatch,
  thickPlatePath,
  thickPlateReportFiles,
  thickPlateResults,
  thickPlateSizes,
  thickPlateThermalRows,
  thickPlateUpdated,
} from "@/content/data/thickPlate";
import { buildRfqHref } from "@/lib/rfq";
import { buildPageMetadata, buildProductFamilyPageSchema } from "@/lib/seo";

const pageTitle = "Thick Fiberglass Sheet: Solid Pultruded FRP Plate";
const pageDescription =
  "Solid pultruded fiberglass plate, 12.7 mm thick, 500 and 1,220 mm wide, lengths under 13 m, with ASTM D790 and D2344 reports for wall and liner use.";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: thickPlatePath,
  image: `${thickPlatePath}/opengraph-image`,
});

const surfacePhoto = "/images/f1-photos/thick-pultruded-fiberglass-plate-surface.webp";
const couponPhoto = "/images/f1-photos/thick-pultruded-fiberglass-plate-test-coupons.webp";
const machinedPhoto = "/images/f1-photos/thick-pultruded-fiberglass-plate-machined-hole-slot.webp";

const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";

const faqItems = [
  {
    question: "What is a thick pultruded fiberglass plate?",
    answer:
      "It is solid flat laminate pulled continuously through a heated die, with glass reinforcement running along the length and in the cross direction. Here it means 12.7 mm (1/2 in) nominal thickness in 500 mm and 1,220 mm widths. The plate is solid throughout, unlike the hollow and multi-cell panels on the fiberglass plate profiles page.",
  },
  {
    question: "Which widths and lengths can F1 supply?",
    answer:
      "500 mm and 1,220 mm widths, in lengths under 13,000 mm or cut to your size. Only the 500 mm panel has test reports so far; the 1,220 mm width is quoted per order and its mechanical values are confirmed by first-article testing. A 40 ft container is about 12.0 m long inside, so lengths above that need a flat rack or open-top unit.",
  },
  {
    question: "How strong is the 500 mm × 12.7 mm trial plate?",
    answer:
      "In the trial tests, longitudinal flexural strength averaged 662 MPa and transverse flexural strength averaged 161 MPa. Interlaminar shear averaged 34.1 MPa longitudinally and 19.2 MPa transversely. Each figure is the mean of three specimens from one panel, tested to ASTM D790 and ASTM D2344, so treat them as trial results rather than guaranteed minimums.",
  },
  {
    question: "Why is the transverse strength so much lower than the longitudinal strength?",
    answer:
      "Pultruded plate carries most of its glass along the pull direction, so it is far stronger and stiffer lengthwise (662 MPa, 33.6 GPa) than across the width (161 MPa, 14.0 GPa). Orient the plate so the main bending runs along the length, and give the transverse figures to the designer when the plate spans across its width.",
  },
  {
    question: "Can I use it as a wall panel or wall liner?",
    answer:
      "Yes for the finish and wash-down role: the faces are solid and non-porous and the plate does not rot or rust. Before ordering, confirm the support spacing against the wind or impact load, the fixing and sealed edges, and the fire class the room requires. A fire classification depends on the resin and surface system and needs its own test report; there is none for this plate yet.",
  },
  {
    question: "Is a fiberglass plate a thermal insulation board?",
    answer:
      "No. Pultruded FRP conducts heat about 100 to 250 times less than steel but far more than foam. A 12.7 mm plate has a thermal resistance near 0.03 to 0.06 m²·K/W using the reference range of 0.2 to 0.4 W/m·K, against about 1.4 for 50 mm of EPS. It works as a structural thermal break or spacer where a metal path crosses an insulation layer. Ask for guarded hot-plate testing if the heat-flow value is a design requirement.",
  },
  {
    question: "Can the plate be used as an electrical insulating plate?",
    answer:
      "It is non-metallic and is used for barriers and mounting plates in switchgear and substations. Dielectric strength, tracking resistance and flame class are laminate-specific and have not been tested on this plate, so state the voltage and standard in the inquiry and we test or confirm before supply.",
  },
  {
    question: "Which resin does the trial plate use?",
    answer:
      "A bisphenol-A epoxy vinyl ester with a polyester surface veil on both faces, natural colour and a UV inhibitor. Other resin systems, pigments and surfaces are available for review against the chemical, temperature and fire requirement. See the resin selection guide for the trade-offs.",
  },
  {
    question: "Can the plate be drilled, slotted and cut to size?",
    answer:
      "Yes. Figure 3 shows a round hole and a slot machined in the trial plate. Use carbide or diamond tooling, support the back face against breakout, and seal cut edges with resin in wet or chemical service. Hole size, edge distance and tolerance are set on the order drawing.",
  },
  {
    question: "How does this page differ from the fiberglass sheets page?",
    answer:
      "The fiberglass sheets page covers cut-to-size flat stock across the 2 to 25 mm range. This page covers the thick 12.7 mm plate in long lengths and its test evidence. For other thicknesses or small cut parts, use the sheets page; both are the same solid pultruded construction.",
  },
];

function Cell({ children, head = false }: { children: React.ReactNode; head?: boolean }) {
  return head ? (
    <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">{children}</th>
  ) : (
    <td className="px-[14px] py-[10px] align-top text-t2">{children}</td>
  );
}

export default function ThickPultrudedFiberglassPlatePage() {
  const quoteHref = buildRfqHref({
    source: "thick-plate-product-header",
    product: "Thick solid pultruded fiberglass plate",
    productPath: thickPlatePath,
    specification: "12.7 mm nominal; 500 mm or 1,220 mm wide; length under 13,000 mm",
  });
  const focus = thickPlateApplications.filter((app) => app.group === "Requested focus");
  const adjacent = thickPlateApplications.filter((app) => app.group === "Adjacent uses");

  return (
    <>
      <JsonLd
        data={buildProductFamilyPageSchema({
          name: "Thick Pultruded Fiberglass Plate (Solid FRP Plate, 12.7 mm)",
          description: pageDescription,
          path: thickPlatePath,
          image: surfacePhoto,
          imageAlt: "Pultruded 12.7 mm solid fiberglass plate, 500 mm wide trial panel",
          category: "Solid pultruded FRP plate",
          productLine: "F1-FORM",
          material: ["E-glass fiber", "Bisphenol-A epoxy vinyl ester resin", "Polyester surface veil"],
          dateModified: thickPlateUpdated,
          additionalProperty: [
            { name: "Nominal thickness", value: "12.7 mm" },
            { name: "Width", value: "500 mm tested; 1,220 mm quoted per order" },
            { name: "Length", value: "Under 13,000 mm or cut to size" },
            { name: "Longitudinal flexural strength", value: "662 MPa average, trial batch HB-XL-004-A-1 (ASTM D790-17)" },
            { name: "Transverse flexural strength", value: "161 MPa average, trial batch HB-XL-004-A-1 (ASTM D790-17)" },
            { name: "Interlaminar shear strength", value: "34.1 MPa longitudinal, 19.2 MPa transverse (ASTM D2344-2023)" },
          ],
        })}
      />

      <PageHeader
        tag="Thick solid plate"
        line={{ name: "F1-FORM", label: "Thick solid plate" }}
        title="Thick fiberglass sheet: solid pultruded FRP plate"
        description="Solid pultruded fiberglass plate at 12.7 mm nominal thickness, 500 mm and 1,220 mm wide, in lengths under 13 m. Published with the flexural and interlaminar-shear reports of the 500 mm trial panel, and mapped to wall-panel, liner and thermal-break uses."
        facts={[
          { label: "Thickness", value: "12.7 mm" },
          { label: "Width", value: "500 · 1,220 mm" },
          { label: "Length", value: "< 13,000 mm" },
          { label: "Test reports", value: "5 files" },
        ]}
        actions={{
          primary: { label: "Request a quote", href: quoteHref },
          secondary: { label: "See the test reports", href: "#performance", variant: "secondary" },
          stickyMobile: true,
        }}
        figure={
          <Figure number={1} title="500 mm trial plate" note="Production photo" caption="Surface of the 500 mm wide, 12.7 mm trial plate, natural colour with a polyester surface veil." bleed>
            <div className="relative aspect-[4/3]">
              <Image
                src={surfacePhoto}
                alt="Pultruded 12.7 mm solid fiberglass plate, 500 mm wide, smooth veiled surface"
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
          { label: "Fiberglass Sheets", href: "/products/fiberglass-sheets" },
          { label: "Thick Plate" },
        ]}
      />

      <PageNav
        items={[
          { id: "sizes", label: "Sizes" },
          { id: "performance", label: "Test reports" },
          { id: "applications", label: "Applications" },
          { id: "thermal", label: "Thermal break" },
          { id: "machining", label: "Machining" },
          { id: "names", label: "Names" },
          { id: "faq", label: "FAQ" },
          { id: "quote", label: "Quote" },
        ]}
      />

      <PageSection
        id="sizes"
        title="Sizes: 12.7 mm thick, 500 and 1,220 mm wide, under 13 m long"
        intro="The table separates what has been built and tested from what is quoted per order. Dimensions and tolerances are fixed on the order drawing."
      >
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-f14">
            <caption className="sr-only">Thick pultruded fiberglass plate sizes and evidence status</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <Cell head>Dimension</Cell>
                <Cell head>Range</Cell>
                <Cell head>Status</Cell>
                <Cell head>Note</Cell>
              </tr>
            </thead>
            <tbody>
              {thickPlateSizes.map((row) => (
                <tr key={`${row.dimension}-${row.range}`} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className="px-[14px] py-[10px] align-top font-semibold text-t1">{row.dimension}</th>
                  <td className="px-[14px] py-[10px] align-top font-semibold text-t1">{row.range}</td>
                  <Cell>{row.status}</Cell>
                  <td className="px-[14px] py-[10px] align-top leading-golden text-t2">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[16px] max-w-[72ch] text-f14 leading-golden text-t2">
          Need thinner or shorter parts? The{" "}
          <Link href="/products/fiberglass-sheets" className={link}>fiberglass sheets page</Link>{" "}
          covers cut-to-size flat stock from 2 to 25 mm. Hollow and multi-cell sections are on the{" "}
          <Link href="/products/fiberglass-plates" className={link}>plate profiles page</Link>.
        </p>
      </PageSection>

      <PageSection
        id="performance"
        title="Performance: reports for the 500 mm × 12.7 mm trial plate"
        tone="muted"
        intro={`Batch ${thickPlateBatch}, one panel, three specimens per property, tested on 5 and 6 December 2026. The results are preliminary, from a single sample location, and the laboratory files are published as issued.`}
      >
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[820px] border-collapse text-left text-f14">
            <caption className="sr-only">Test results for the 500 mm by 12.7 mm trial plate</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <Cell head>Property</Cell>
                <Cell head>Method</Cell>
                <Cell head>Average</Cell>
                <Cell head>Lowest specimen</Cell>
                <Cell head>CV</Cell>
                <Cell head>Note</Cell>
              </tr>
            </thead>
            <tbody>
              {thickPlateResults.map((row) => (
                <tr key={row.property} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className="px-[14px] py-[10px] align-top font-semibold text-t1">{row.property}</th>
                  <Cell>{row.method}</Cell>
                  <td className="whitespace-nowrap px-[14px] py-[10px] align-top font-semibold text-t1">{row.average}</td>
                  <Cell>{row.lowest}</Cell>
                  <Cell>{row.cv}</Cell>
                  <td className="px-[14px] py-[10px] align-top leading-golden text-t2">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-[24px] grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-[48px]">
          <Figure number={2} title="Test coupons cut from the plate" note="Production photo" caption="Longitudinal flexure bars at 1/6, 1/2 and 5/6 of the width, with the transverse and shear coupons cut beside them." bleed>
            <div className="relative aspect-[4/3]">
              <Image
                src={couponPhoto}
                alt="12.7 mm pultruded fiberglass plate with test coupons cut out for flexural and interlaminar shear tests"
                fill
                sizes="(max-width: 1023px) 94vw, 44vw"
                className="object-cover"
              />
            </div>
          </Figure>
          <div>
            <h3 className="text-f16 font-bold text-t1">How to read these numbers</h3>
            <ul className="mt-[10px] list-disc space-y-[8px] pl-[20px] text-f14 leading-golden text-t2">
              <li>The plate is much stronger along its length (662 MPa) than across it (161 MPa). Orient the main span along the pull direction.</li>
              <li>Flexure was run at a 406 mm support span (32:1) and strength is calculated on the measured thickness, which was 13.13 to 13.33 mm.</li>
              <li>Short-beam shear used full-thickness specimens, span 52.9 mm, and every specimen failed in interlaminar shear.</li>
              <li>Three specimens from one location do not set a design minimum. Third-party testing of production first-article panels is arranged on the order.</li>
              <li>These results describe the 500 mm trial plate. The 1,220 mm width has no report yet.</li>
            </ul>
          </div>
        </div>

        <h3 className="mt-[32px] text-f16 font-bold text-t1">Download the original files</h3>
        <ul className="mt-[12px] grid gap-[12px] md:grid-cols-2">
          {thickPlateReportFiles.map((report) => (
            <li key={report.file} className="rounded-card border border-border-default bg-white p-[16px]">
              <a href={report.file} className={link} target="_blank" rel="noopener">{report.title}</a>
              <p className="mt-[6px] text-f14 text-t2">{report.reference}</p>
              <p className="text-f14 text-t3">{report.issuer} · {report.date} · PDF</p>
            </li>
          ))}
        </ul>
        <p className="mt-[12px] max-w-[72ch] text-f14 leading-golden text-t2">
          The Barcol and Tg certificate is an English translation of the Chinese original; the original prevails in case of difference. For other reports and certificates see the{" "}
          <Link href="/resources/evidence" className={link}>evidence library</Link>.
        </p>
      </PageSection>

      <PageSection
        id="applications"
        title="Where thick solid FRP plate earns its place"
        intro="Wall panels, liner plates and thermal breaks are the three jobs this plate is mapped to first. For each, the cards say why the plate fits, what to check before ordering, and what evidence exists for this plate today."
      >
        <h3 className="text-f16 font-bold text-t1">Wall panels, liners and thermal breaks</h3>
        <ul className="mt-[12px] grid gap-[16px] lg:grid-cols-3">
          {focus.map((app) => (
            <li key={app.id} id={app.id} className="flex flex-col rounded-card border border-border-default bg-white p-[21px]">
              <h4 className="text-f16 font-bold text-t1">{app.title}</h4>
              <p className="mt-[10px] text-f14 leading-golden text-t2">{app.why}</p>
              <p className="mt-[10px] text-f14 leading-golden text-t2"><span className="font-semibold text-t1">Check: </span>{app.check}</p>
              <p className="mt-[10px] text-f14 leading-golden text-t2"><span className="font-semibold text-t1">Evidence: </span>{app.evidence}</p>
              {app.link ? <Link href={app.link.href} className={`${link} mt-auto pt-[12px] text-f14`}>{app.link.label}</Link> : null}
            </li>
          ))}
        </ul>

        <h3 className="mt-[32px] text-f16 font-bold text-t1">Adjacent uses worth quoting</h3>
        <ul className="mt-[12px] grid gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {adjacent.map((app) => (
            <li key={app.id} id={app.id} className="flex flex-col rounded-card border border-border-default bg-bg2 p-[21px]">
              <h4 className="text-f16 font-bold text-t1">{app.title}</h4>
              <p className="mt-[10px] text-f14 leading-golden text-t2">{app.why}</p>
              <p className="mt-[10px] text-f14 leading-golden text-t2"><span className="font-semibold text-t1">Check: </span>{app.check}</p>
              <p className="mt-[10px] text-f14 leading-golden text-t2"><span className="font-semibold text-t1">Evidence: </span>{app.evidence}</p>
              {app.link ? <Link href={app.link.href} className={`${link} mt-auto pt-[12px] text-f14`}>{app.link.label}</Link> : null}
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection
        id="thermal"
        title="Thermal break, not insulation board"
        tone="muted"
        intro="Thermal resistance is thickness divided by conductivity. The conductivity values below are reference figures, not measurements of this plate."
      >
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-f14">
            <caption className="sr-only">Calculated thermal resistance of plate and insulation</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <Cell head>Material</Cell>
                <Cell head>Thickness</Cell>
                <Cell head>Conductivity, W/m·K</Cell>
                <Cell head>Resistance, m²·K/W</Cell>
                <Cell head>Reading</Cell>
              </tr>
            </thead>
            <tbody>
              {thickPlateThermalRows.map((row) => (
                <tr key={row.material} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className="px-[14px] py-[10px] align-top font-semibold text-t1">{row.material}</th>
                  <Cell>{row.thickness}</Cell>
                  <Cell>{row.conductivity}</Cell>
                  <td className="whitespace-nowrap px-[14px] py-[10px] align-top font-semibold text-t1">{row.resistance}</td>
                  <td className="px-[14px] py-[10px] align-top leading-golden text-t2">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[16px] max-w-[72ch] text-f14 leading-golden text-t2">
          Use the plate where a metal rail, bracket or frame must cross an insulated wall or roof and still carry load: the spacer breaks the metal path that would carry heat or cold straight through. Put the insulation in the layer beside it. If the project needs a certified heat-flow value, request guarded hot-plate testing on the final laminate. Compare materials on the{" "}
          <Link href="/technology/frp-vs-traditional-materials" className={link}>FRP versus traditional materials page</Link>.
        </p>
      </PageSection>

      <PageSection
        id="machining"
        title="Cutting, drilling and slotting"
        intro="Thick plate is usually supplied as cut parts or sized blanks. Hole size, edge distance and tolerance go on the order drawing."
      >
        <div className="grid grid-cols-1 items-start gap-[24px] lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-[48px]">
          <Figure number={3} title="Machined hole and slot" note="Production photo" caption="A round hole and a slot machined in the 12.7 mm trial plate." bleed>
            <div className="relative aspect-[3/4]">
              <Image
                src={machinedPhoto}
                alt="Round hole and slot machined in a 12.7 mm pultruded fiberglass plate"
                fill
                sizes="(max-width: 1023px) 94vw, 30vw"
                className="object-cover"
              />
            </div>
          </Figure>
          <ul className="list-disc space-y-[8px] pl-[20px] text-f14 leading-golden text-t2">
            <li>Cut with carbide or diamond tooling. Glass dulls ordinary steel blades quickly.</li>
            <li>Support the back face when drilling to limit breakout, and keep edge distance generous at bolt holes.</li>
            <li>Seal cut edges and holes with matching resin in wet, chemical or outdoor service so the glass is not exposed.</li>
            <li>Wear a respirator and use dust extraction. Glass dust irritates skin and lungs.</li>
            <li>Long plates ship and store flat on full-width supports. Lengths above about 12 m need non-container transport.</li>
          </ul>
        </div>
        <p className="mt-[16px] max-w-[72ch] text-f14 leading-golden text-t2">
          More on tolerances and first-article inspection in the{" "}
          <Link href="/technology/frp-profile-machining" className={link}>FRP profile machining guide</Link>.
        </p>
      </PageSection>

      <PageSection
        id="names"
        title="Names for the same product"
        tone="muted"
        intro="Buyers search for this plate under several names. They describe the same solid pultruded laminate, but not every supplier means the same thing by them."
      >
        <dl className="divide-y divide-border-default border-y border-border-default">
          {thickPlateAliases.map((alias) => (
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
            title: "Related flat and panel products",
            links: [
              { href: "/products/fiberglass-sheets", label: "Fiberglass sheets, cut to size (2–25 mm)" },
              { href: "/products/fiberglass-plates", label: "Hollow and multi-cell plate profiles" },
              { href: "/products/frp-aquaculture-walkway", label: "FRP walkway plank for fish and oyster rafts" },
              { href: "/products/frp-facade-panels", label: "FRP facade and cladding panels" },
              { href: "/products/fiberglass-siding-panels", label: "Fiberglass siding panels" },
              { href: "/products/fiberglass-baffles", label: "Fiberglass baffles for clarifiers and contact tanks" },
              { href: "/products/custom-pultruded-profiles", label: "Custom pultrusions" },
            ],
          },
          {
            title: "Specify and buy",
            links: [
              { href: "/technology/pultrusion-resin-systems", label: "Resin system selection" },
              { href: "/technology/frp-profile-machining", label: "FRP profile machining" },
              { href: "/technology/quality-testing", label: "Quality testing" },
              { href: "/resources/frp-pultrusion-fob-ddp-export-guide", label: "DDP, tariffs and HS codes" },
              { href: "/technology/fiberglass-ballistic-panels", label: "Why structural FRP plate differs from ballistic panels" },
            ],
          },
        ]}
      />

      <PageSection id="quote" title="Quote thick fiberglass plate" tone="deep">
        <ProductRfq
          product="thick solid pultruded fiberglass plate"
          productPath={thickPlatePath}
          quoteHref={quoteHref}
          items={[
            { title: "Size and length", text: "State thickness, width (500 or 1,220 mm), length or cut sizes, and quantity. Lengths under 13,000 mm are quoted with the transport method." },
            { title: "Application and load", text: "Wall panel, liner, thermal break or fabricated part; support spacing, load, fixing and orientation of the main span." },
            { title: "Resin, surface and fire", text: "Chemical, temperature, outdoor exposure, colour and the fire classification required, so the resin and veil can be matched." },
            { title: "Evidence", text: "Say if you need first-article testing at 1,220 mm, third-party reports, thermal or dielectric testing, and the delivery destination." },
          ]}
          intro="Send the finished sizes, the duty and the destination."
          links={[
            { label: "Compare resin systems", href: "/technology/pultrusion-resin-systems" },
            { label: "Review supporting documents and scope", href: "/resources/evidence" },
          ]}
          advisorPrompt="I need thick solid pultruded fiberglass plate: thickness [mm], width [500/1220 mm], length [mm], quantity, use [wall panel/liner/thermal break/electrical/fabricated part], support spacing and load, resin or chemical exposure, fire requirement, destination [country/postcode]. What laminate do you recommend and what evidence can you supply?"
        />
      </PageSection>
    </>
  );
}
