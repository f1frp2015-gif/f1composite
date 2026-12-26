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
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { buildRfqHref } from "@/lib/rfq";
import { buildPageMetadata, buildProductFamilyPageSchema } from "@/lib/seo";

const pagePath = "/products/phenolic-frp-grating";
const seoTarget = getSeoQueryTarget(pagePath);
const LAST_UPDATED = "2026-12-26";
const heroImage = "/images/covers/blog/phenolic-vs-polyester-fire-char.webp";
const heroAlt = "Diagram comparing rigid carbonaceous char formation on phenolic FRP against flaming pyrolysis on unmodified polyester";

export const metadata: Metadata = buildPageMetadata({
  title: seoTarget.title,
  description: seoTarget.description,
  path: pagePath,
  image: `${pagePath}/opengraph-image`,
});

const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";
const cell = "px-[12px] py-[10px] align-top";

const resinComparison = [
  {
    matrix: "Phenolic resole FRP grating",
    flameSmoke: "Lowest flame spread, lowest smoke density and minimal toxic gas emission (chars in place, halogen-free)",
    postFireIntegrity: "Designed for ASTM F3059 / USCG Level 2 qualification when furnace-tested as a system",
    chemical: "Good vs mineral acids, hydrocarbons and solvents; poor vs strong alkalis (pH > 9–10)",
    toughnessUv: "More brittle than polyester/vinyl ester; dark amber-brown color; UV coating needed outdoors",
    supply: "Project-specific custom-resin inquiry (not catalog stock; verify test certificates per offer)",
  },
  {
    matrix: "FR epoxy vinyl ester grating",
    flameSmoke: "Meets ASTM E84 Class A (FSI ≤ 25) in FR formulations; higher smoke than phenolic",
    postFireIntegrity: "Not typically rated for hydrocarbon furnace egress endurance",
    chemical: "Best broad acid, alkali, chlorine and hypochlorite resistance",
    toughnessUv: "Good impact toughness; resin-rich corrosion barrier",
    supply: "Standard project-configured option in F1 molded and pultruded catalogs",
  },
  {
    matrix: "FR isophthalic polyester grating",
    flameSmoke: "Typical ASTM E84 Class A / halogen-based FR; denser smoke and acidic combustion gases",
    postFireIntegrity: "Softens rapidly under sustained structural fire exposure",
    chemical: "General industrial, marine splash and mild chemical duty",
    toughnessUv: "Good toughness and UV colorability",
    supply: "Standard industrial option in F1 molded and pultruded catalogs",
  },
  {
    matrix: "Galvanized carbon steel grating",
    flameSmoke: "Non-combustible (zero flame/smoke); conducts heat rapidly to walking surface",
    postFireIntegrity: "Loses roughly half of yield strength near 600 °C; warps under pool fire",
    chemical: "Rusts once zinc depletes in salt spray, splash or acid vapors",
    toughnessUv: "High impact resistance; heavy top-weight on offshore decks",
    supply: "Widely stocked; higher topside mass and recoating cycle",
  },
  {
    matrix: "316L stainless steel grating",
    flameSmoke: "Non-combustible; high thermal conductivity",
    postFireIntegrity: "Retains strength longer than carbon steel",
    chemical: "Good corrosion resistance; susceptible to pitting/SCC in hot chlorides",
    toughnessUv: "Highest durability; highest upfront metal and fabrication cost",
    supply: "Fabricated to order; heaviest non-carbon metallic choice",
  },
] as const;

const standardMatrix = [
  {
    standard: "ASTM E84 / UL 723",
    scope: "Surface burning (Steiner Tunnel): Flame Spread Index (FSI) & Smoke-Developed Index (SDI)",
    note: "IBC Class A ceiling is FSI 0–25 and SDI 0–450. Phenolic formulations are often formulated near zero FSI/SDI, but E84 never proves non-combustibility or structural endurance.",
  },
  {
    standard: "ASTM E662 / ISO 5659-2",
    scope: "Specific optical density of smoke (smoldering and flaming modes)",
    note: "Critical for enclosed tunnels, rail stations and offshore living quarters where blinding smoke prevents egress.",
  },
  {
    standard: "BS 476 Part 6 & Part 7",
    scope: "UK/international fire propagation and surface spread of flame",
    note: "Frequently cited on older marine and Middle East industrial specifications alongside BS EN 13501-1.",
  },
  {
    standard: "ASTM F3059 / USCG PFM 2-98 (L1–L3)",
    scope: "Marine and offshore FRP grating structural fire integrity",
    note: "Level 2 (L2) tests open-deck muster and lifeboat embarkation zones via furnace exposure followed by a post-fire load test. Verify the exact third-party approval certificate per panel series.",
  },
  {
    standard: "IMO FTP Code (2010)",
    scope: "International maritime flame spread, smoke and toxicity tests",
    note: "Required by flag states and class societies (DNV, ABS, Lloyd's) for passenger ships and classed offshore units.",
  },
  {
    standard: "EN 45545-2 / NFPA 130",
    scope: "Rail, metro and fixed-guideway tunnel fire, smoke and toxicity",
    note: "Combines cone calorimeter heat release (ISO 5660-1 / ASTM E1354), smoke density and gas toxicity indices by hazard level (HL1–HL3).",
  },
] as const;

const faqItems = [
  {
    question: "What is phenolic FRP grating?",
    answer:
      "Phenolic FRP grating uses a phenol-formaldehyde resole thermoset matrix instead of polyester or vinyl ester. When exposed to flame, phenolic chars rigidly in place (roughly 45–60% char yield) instead of releasing dense black styrene smoke, making it the primary composite grating shortlisted for offshore escape routes, oil rigs, tunnels and transit stations.",
  },
  {
    question: "Does F1 Composite stock USCG Level 2 certified phenolic grating?",
    answer:
      "No. F1 Composite's published grating catalog runs isophthalic polyester and vinyl ester resin systems, and F1 holds no blanket USCG Level 2, DNV or ABS certificate for phenolic grating. Phenolic inquiries are reviewed on a project-by-project basis against the exact resin, mold/die configuration, quantity and third-party fire qualification required.",
  },
  {
    question: "Why is phenolic grating not used everywhere in chemical plants?",
    answer:
      "Phenolic costs more to manufacture, is naturally dark brown/amber (limited color choice), is slightly more brittle than vinyl ester, and breaks down rapidly in strong alkalis (above roughly pH 9–10, such as caustic soda or bleach). Where fire-smoke-toxicity limits do not govern, FR vinyl ester or polyester is typically tougher and more chemical-versatile.",
  },
  {
    question: "Why is phenolic grating harder to pultrude than molded?",
    answer:
      "Phenolic resoles cure by condensation and release water vapor inside the heated die. Once the outer skin gels, trapped steam can form micro-voids unless pull speed and temperature zones are tightly controlled, and acid catalysts attack standard tool steels. Confirm porosity, Barcol/cure checks and corrosion-resistant clips on every phenolic specification.",
  },
  {
    question: "Can steel clips be used with phenolic grating?",
    answer:
      "Yes. Type 316 stainless steel (or higher-nickel alloys like Monel/Alloy 400 in severe marine/acid zones) M, C, J or T hold-down clips are typically specified so the fasteners preserve fire endurance and prevent panel uplift under blast or evacuation loads. Non-metallic plastic clips should never be used on fire-rated escape routes.",
  },
];

export default function PhenolicGratingPage() {
  const quoteHref = buildRfqHref({
    source: "phenolic-grating-header",
    product: "Custom phenolic FRP grating inquiry",
    productPath: pagePath,
  });

  const keyFacts = [
    {
      label: "What it is",
      value:
        "Glass-reinforced grating bound with a thermoset phenolic resole resin (not polyester or vinyl ester), engineered for ultra-low flame spread, minimal smoke optical density and low toxic fumes in offshore, tunnel and rail fire zones.",
    },
    {
      label: "Supply honesty",
      value:
        "F1 Composite does NOT stock phenolic grating or hold blanket USCG L2 / DNV / ABS approvals. Phenolic inquiries are scoped project-by-project, with any required fire testing quoted separately.",
    },
    {
      label: "Key standards",
      value:
        "ASTM E84 (surface burning), ASTM E662 / ISO 5659-2 (smoke), ASTM F3059 / USCG PFM 2-98 Levels 1–3 (post-fire load integrity), BS 476 Part 6/7, IMO FTP Code, EN 45545-2 and NFPA 130.",
    },
    {
      label: "Chemical warning",
      value:
        "Strong resistance to hydrocarbons and many mineral acids, but avoid pure phenolic matrices in strong alkalis above pH 9–10 (caustic soda, strong hypochlorite washdown); evaluate FR vinyl ester there instead.",
    },
    {
      label: "Fasteners",
      value:
        "Always specify metallic fire-capable hold-downs (typically 316SS or Monel M/C/J/T clips) so escape-route panels stay anchored during a fire event.",
    },
  ];

  return (
    <>
      <JsonLd
        data={buildProductFamilyPageSchema({
          name: "Phenolic Grating: Fire, Smoke, Toxicity & Offshore Standards",
          description: seoTarget.description,
          path: pagePath,
          image: heroImage,
          imageAlt: heroAlt,
          category: "Phenolic FRP grating specification guide",
          material: ["E-glass fiber", "Phenolic resole thermoset resin"],
          productLine: "F1-GRID",
          datePublished: LAST_UPDATED,
          dateModified: LAST_UPDATED,
        })}
      />

      <PageHeader
        tag="Fire-smoke-toxicity grating"
        line={{ name: "F1-GRID", label: "Custom-resin guide" }}
        updated={LAST_UPDATED}
        title="Phenolic grating: fire, smoke & offshore standards"
        description="When specifications require near-zero smoke and post-fire egress integrity rather than standard Class A polyester grating. Compare phenolic vs FR vinyl ester, steel and 316SS across ASTM F3059, USCG L2, E84, E662, BS 476, IMO FTP and EN 45545-2."
        facts={[
          { label: "Char yield", value: "45–60% typical" },
          { label: "Core tests", value: "E84 · E662 · F3059" },
          { label: "pH limit", value: "Avoid pH > 9–10" },
          { label: "Availability", value: "Custom project review" },
        ]}
        actions={{
          primary: { label: "Review custom-resin inquiry", href: quoteHref },
          secondary: { label: "Standards matrix", href: "#standards", variant: "secondary" },
          stickyMobile: true,
        }}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products/grating" },
          { label: "Phenolic FRP Grating" },
        ]}
      />

      <PageNav
        items={[
          { id: "key-facts", label: "Key facts" },
          { id: "compare", label: "Resin & steel matrix" },
          { id: "standards", label: "Fire standards" },
          { id: "spec-checklist", label: "Offshore checklist" },
          { id: "faq", label: "FAQ" },
          { id: "quote", label: "Quote" },
        ]}
      />

      <KeyFacts
        title="Phenolic FRP grating: key facts"
        tone="muted"
        summary="Phenolic FRP grating is a specialist composite walking surface made with a halogen-free phenol-formaldehyde resole resin that chars rather than producing dense styrene smoke. F1's standard catalog covers polyester and vinyl ester; phenolic grating is handled only as a custom-resin project review with specimen-specific test scope."
        facts={keyFacts}
      />

      <PageSection
        id="compare"
        title="Phenolic vs FR vinyl ester, FR polyester, galvanized steel and 316SS"
        intro="Pick phenolic only when smoke, toxicity or post-fire egress rules genuinely govern—otherwise FR vinyl ester or polyester gives better toughness, alkali resistance and lead time."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[920px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Comparison of phenolic FRP grating against other resin systems and metallic gratings</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Grating matrix", "Flame & smoke", "Post-fire structural role", "Chemical resistance", "Toughness & UV", "Supply reality"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {resinComparison.map((row) => (
                <tr key={row.matrix} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{row.matrix}</th>
                  <td className={`${cell} text-t2`}>{row.flameSmoke}</td>
                  <td className={`${cell} text-t2`}>{row.postFireIntegrity}</td>
                  <td className={`${cell} text-t2`}>{row.chemical}</td>
                  <td className={`${cell} text-t2`}>{row.toughnessUv}</td>
                  <td className={`${cell} text-t2`}>{row.supply}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[14px] text-f14 leading-golden text-t2">
          For the underlying resole vs novolac chemistry and condensation-void physics during pultrusion, read{" "}
          <Link href="/resources/blog/phenolic-resin" className={link}>phenolic resin in FRP: chemistry, cure and fire standards</Link>. For non-phenolic industrial corrosion decks, see{" "}
          <Link href="/products/molded-frp-grating" className={link}>molded FRP grating</Link> and{" "}
          <Link href="/products/frp-gratings" className={link}>pultruded FRP grating</Link>.
        </p>
      </PageSection>

      <PageSection
        id="standards"
        title="Fire, smoke, toxicity and offshore standards matrix"
        tone="muted"
        intro="A 'phenolic' label alone never qualifies a grating panel. Every standard below measures a different failure mechanism and requires a matching test report."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Fire and structural fire integrity standards referenced for phenolic FRP grating</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Standard", "What it tests", "Specification note"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {standardMatrix.map((row) => (
                <tr key={row.standard} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} whitespace-nowrap font-semibold text-t1`}>{row.standard}</th>
                  <td className={`${cell} text-t2`}>{row.scope}</td>
                  <td className={`${cell} text-t2`}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[14px] text-f14 leading-golden text-t2">
          Understand why ASTM E84 Class A does not mean non-combustible in{" "}
          <Link href="/resources/blog/frp-fire-resistance-ratings-guide" className={link}>FRP fire resistance ratings guide</Link>.
        </p>
      </PageSection>

      <PageSection
        id="spec-checklist"
        title="Offshore, marine and tunnel specification checklist"
      >
        <ol className="grid gap-[12px] md:grid-cols-2 lg:grid-cols-3">
          {[
            { title: "1. Exact fire-integrity level", text: "Name the level (e.g., ASTM F3059 L1/L2/L3, IMO FTP part, or EN 45545-2 HL2/HL3), not just 'low smoke phenolic'." },
            { title: "2. Molded vs pultruded path", text: "Molded suits complex deck cutouts around risers; pultruded T-bar/I-bar carries longer one-way offshore pipe-rack spans." },
            { title: "3. pH and washdown audit", text: "Check cleaning chemicals, drilling muds and caustic neutralization streams; phenolic fails quickly above pH 9–10." },
            { title: "4. Non-combustible hold-downs", text: "Specify 316SS or Monel clips so grating stays attached to steel beams during emergency thermal expansion and firefighting." },
            { title: "5. UV & grit top finish", text: "Dark phenolic surfaces chalk under tropical sun; specify UV-resistant grit topcoat and confirm wet slip test (e.g., AS 4586 / ANSI B101.3)." },
            { title: "6. Certificate & batch match", text: "Require the third-party certificate to list exact depth, mesh/bar spacing, resin code, thickness and issuing class society." },
          ].map((item) => (
            <li key={item.title} className="rounded-card border border-border-default bg-bg2 p-[18px]">
              <h3 className="text-f16 font-bold text-t1">{item.title}</h3>
              <p className="mt-[6px] text-f14 leading-golden text-t2">{item.text}</p>
            </li>
          ))}
        </ol>
      </PageSection>

      <PageSection id="faq" title="Phenolic grating questions" tone="muted">
        <div className="grid items-start gap-[12px] md:grid-cols-2">
          {faqItems.map((item) => (
            <FAQDisclosure key={item.question} question={item.question} answer={item.answer} />
          ))}
        </div>
      </PageSection>

      <PageSection id="quote" title="Discuss a fire-retardant or custom phenolic grating requirement" tone="deep">
        <ProductRfq
          product="Custom phenolic / FR FRP grating review"
          productPath={pagePath}
          items={[
            { title: "Fire standard", text: "Exact standard, edition and level (E84, E662, F3059 L2, IMO FTP, EN 45545-2 or NFPA 130)." },
            { title: "Panel geometry", text: "Molded vs pultruded preference, depth, mesh/bar series, clear spans and total area (m²)." },
            { title: "Chemical & pH", text: "Hydrocarbons, acids, alkalis/washdown pH, temperature and outdoor UV exposure." },
            { title: "Witness & certs", text: "Class-society or third-party laboratory report requirements and project schedule." },
          ]}
          intro="Send your fire specification, area and chemical exposure. We will confirm honestly whether FR vinyl ester/polyester meets your project or whether a custom phenolic run and qualification test scope are required."
        />
      </PageSection>

      <RelatedLinks
        background="white"
        groups={[
          { title: "Grating options", links: [{ href: "/products/grating", label: "Fiberglass grating overview" }, { href: "/products/molded-frp-grating", label: "Molded FRP grating" }, { href: "/products/frp-gratings", label: "Pultruded FRP grating" }] },
          { title: "Fire & resin guides", links: [{ href: "/resources/blog/phenolic-resin", label: "Phenolic resin chemistry guide" }, { href: "/resources/blog/frp-fire-resistance-ratings-guide", label: "FRP fire resistance ratings" }, { href: "/technology/pultrusion-resin-systems", label: "Pultrusion resin systems" }] },
          { title: "Fasteners & compare", links: [{ href: "/products/frp-grating-clips", label: "316SS fiberglass grating clips" }, { href: "/technology/frp-vs-steel-gratings", label: "FRP grating vs steel grating" }, { href: "/resources/evidence", label: "Published test reports" }] },
        ]}
      />
    </>
  );
}
