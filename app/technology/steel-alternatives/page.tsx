import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import KeyFacts from "@/components/sections/KeyFacts";
import RelatedLinks from "@/components/sections/RelatedLinks";
import ArticleCitationBlock from "@/components/sections/ArticleCitationBlock";
import InnerCTA from "@/components/sections/InnerCTA";
import FAQDisclosure from "@/components/ui/FAQDisclosure";
import JsonLd from "@/components/seo/JsonLd";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { equalStiffnessResults, materialComparisonContext } from "@/content/data/materialComparison";
import { citationMetaTags, type CitationInput } from "@/lib/citation";
import { absoluteUrl, buildPageMetadata, orgRef, websiteRef } from "@/lib/seo";

const pagePath = "/technology/steel-alternatives";
const seoTarget = getSeoQueryTarget(pagePath);
const publishedAt = "2026-12-26";
const updatedAt = "2026-12-26";

const citation: CitationInput = {
  title: "Steel alternatives: 7 structural materials compared against S355 carbon steel",
  path: pagePath,
  authorName: "F1 Composite",
  publishedAt,
};

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: seoTarget.title,
    description: seoTarget.description,
    path: pagePath,
    image: `${pagePath}/opengraph-image`,
  }),
  other: citationMetaTags(citation),
};

const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";
const cell = "px-[12px] py-[10px] align-top";

const frp = materialComparisonContext.frpReference;

interface AlternativeRow {
  material: string;
  density: number;
  modulusGPa: number;
  strengthMPa: number;
  strengthBasis: string;
  corrosion: string;
  fire: string;
  bestUse: string;
}

const rows: readonly AlternativeRow[] = [
  {
    material: "Carbon steel S355 (baseline)",
    density: 7850,
    modulusGPa: 210,
    strengthMPa: 355,
    strengthBasis: "yield",
    corrosion: "Rusts; needs paint/galvanizing in C3–C5",
    fire: "Non-combustible (A1)",
    bestUse: "Dry indoors, heavy point loads, ultra-long spans",
  },
  {
    material: "Pultruded FRP (EN 13706 E23)",
    density: frp.publishedDensityGPerCm3 * 1000,
    modulusGPa: frp.gradeMinimums.longitudinalTensileModulusGPa,
    strengthMPa: frp.gradeMinimums.longitudinalTensileStrengthMPa,
    strengthBasis: "tensile min",
    corrosion: "No rust; vinyl ester resists acids & chlorides",
    fire: "Combustible; FR resin gives flame class",
    bestUse: "Chemical plants, wastewater, coastal walkways, electrical isolation",
  },
  {
    material: "316L Stainless Steel",
    density: 8000,
    modulusGPa: 200,
    strengthMPa: 205,
    strengthBasis: "0.2% proof typ.",
    corrosion: "Strong; pits/SCC in hot chlorides & low pH",
    fire: "Non-combustible (A1)",
    bestUse: "Hygienic food/pharma, high-heat corrosive pipes",
  },
  {
    material: "Weathering Steel (Corten)",
    density: 7850,
    modulusGPa: 210,
    strengthMPa: 355,
    strengthBasis: "yield",
    corrosion: "Patina forms in dry/wet cycles; fails in salt/constant wet",
    fire: "Non-combustible (A1)",
    bestUse: "Exposed rural/highway bridges with good airflow",
  },
  {
    material: "Aluminum EN AW-6061-T6",
    density: 2700,
    modulusGPa: 70,
    strengthMPa: 240,
    strengthBasis: "0.2% proof",
    corrosion: "Pits in chlorides, mortar & steel galvanic contact",
    fire: "Non-combustible (A1); melts ~580 °C",
    bestUse: "Light frames, vehicles, non-coastal facades & ladders",
  },
  {
    material: "Engineered Timber (C24 ref.)",
    density: 420,
    modulusGPa: 11,
    strengthMPa: 24,
    strengthBasis: "bending char.",
    corrosion: "Rots/insects when wet unless treated",
    fire: "Combustible; ~0.65 mm/min char",
    bestUse: "Low-carbon buildings, dry long-span roofs",
  },
  {
    material: "Concrete (C30/37 ref.)",
    density: 2400,
    modulusGPa: 33,
    strengthMPa: 30,
    strengthBasis: "compr. char.",
    corrosion: "Rebar rusts if chlorides reach cover",
    fire: "Non-combustible (A1)",
    bestUse: "Foundations, retaining walls, fire-rated slabs",
  },
  {
    material: "HDPE / Structural PP",
    density: 950,
    modulusGPa: 1.0,
    strengthMPa: 25,
    strengthBasis: "yield typ.",
    corrosion: "Excellent vs many acids/alkalis; creeps under load",
    fire: "Combustible",
    bestUse: "Non-structural tanks, liners, drainage pipes",
  },
];

const whenToKeepSteel = [
  { title: "Dry indoor factories (ISO 9223 C1–C2)", text: "Without chemical splash or coastal chlorides, painted or galvanized carbon steel usually wins upfront AND over a 25–30 year life cycle." },
  { title: "Long deflection-governed spans", text: `E23 FRP requires about ${equalStiffnessResults.inertiaRatio.toFixed(1)}× the moment of inertia (I) of a 200 GPa steel beam to match bending stiffness (EI). Where depth clearance is tight, steel stays smaller.` },
  { title: "Non-combustible A1 fire barriers", text: "Structural fire walls, furnace platforms and code-mandated A1 non-combustible frames remain steel or concrete; FR resin never turns FRP into A1." },
  { title: "Severe local impact / hot welding repairs", text: "Forklift crash rails, slag-drop zones and heavy rigging points favor ductile steel that dents visibly instead of cracking resin." },
] as const;

const faqItems = [
  {
    question: "What are the best alternatives to structural steel in corrosive environments?",
    answer:
      "The main structural alternatives are pultruded FRP (no rust, light, electrically insulating), 316L stainless steel (non-combustible, strong, higher metal cost), aluminum 6061-T6 (light, good away from chlorides/alkalis), reinforced concrete (heavy, durable with GFRP rebar), and engineering plastics like HDPE for non-load-bearing liners and tanks.",
  },
  {
    question: "Is FRP always better than steel?",
    answer:
      "No. Per kilogram, EN 13706 E23 FRP carries about 2.8× the tensile strength of S355 steel, but its modulus is 23 GPa versus 210 GPa—so equal deflection needs ~8.7–9.1× the second moment of area (I). In dry C2/C3 environments or where A1 non-combustibility is mandatory, steel is typically the better engineering choice.",
  },
  {
    question: "Which steel alternative is the lightest for platforms and bridges?",
    answer:
      "For corrosion-exposed decks and access walkways, pultruded FRP (~1,900 kg/m³) and aluminum (~2,700 kg/m³) are the lightest structural metal/composite options. Engineered timber is lighter still (~420 kg/m³ mean C24) but loses durability rapidly under constant wet chemical splash.",
  },
  {
    question: "How do I choose between stainless steel, aluminum and FRP?",
    answer:
      "Start with four filters: (1) temperature and fire code (keep stainless/steel if > 100–120 °C continuous or A1 required), (2) chlorides/hypochlorite/acid pH (favor vinyl ester FRP over aluminum and standard 316SS pitting), (3) electrical isolation (FRP wins when clean and dry), and (4) total installed life-cycle cost including shutdowns and recoating.",
  },
];

export default function SteelAlternativesPage() {
  const keyFacts = [
    {
      label: "Seven alternatives",
      value:
        "Pultruded FRP (E23), 316L stainless steel, weathering steel (Corten), aluminum 6061-T6, engineered timber (C24), concrete (C30/37) and HDPE/PP—each evaluated against S355 carbon steel.",
    },
    {
      label: "Specific ratios",
      value:
        "E23 FRP reaches ~126 MPa/(t/m³) strength per kg (~2.8× S355 steel at 45), while stiffness per kg is ~12 MN·m/kg vs ~27 for steel and ~26 for aluminum 6061-T6.",
    },
    {
      label: "Stiffness gap",
      value: `Matching bending stiffness (EI) against a 200 GPa steel section needs ${equalStiffnessResults.inertiaRatio.toFixed(2)}× the moment of inertia (I) in E23 FRP.`,
    },
    {
      label: "Keep steel when…",
      value:
        "Indoor C1–C2 dry bays, tight-depth long spans, non-combustible A1 fire ratings, high continuous heat (> 100 °C) or heavy localized vehicle impacts.",
    },
    {
      label: "Deep dive",
      value:
        "For detailed S355 vs E23 vs 6061-T6 worked beam examples and EN standards, see FRP vs traditional materials; test project economics in the life-cycle cost calculator.",
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: seoTarget.title,
          description: seoTarget.description,
          url: absoluteUrl(pagePath),
          datePublished: publishedAt,
          dateModified: updatedAt,
          author: orgRef,
          publisher: orgRef,
          isPartOf: websiteRef,
        }}
      />

      <PageHeader
        tag="Material selection"
        updated={updatedAt}
        title="Steel alternatives: 7 structural materials compared"
        description="Compare pultruded FRP, 316L stainless, weathering steel, aluminum, engineered timber, concrete and HDPE against S355 carbon steel using computed specific strength (σ/ρ), specific stiffness (E/ρ), corrosion limits and fire classes."
        facts={[
          { label: "Alternatives", value: "7 materials vs S355" },
          { label: "FRP σ/ρ ratio", value: "~2.8× S355 steel" },
          { label: "Equal-EI I ratio", value: `~${equalStiffnessResults.inertiaRatio.toFixed(1)}× (200 vs 23 GPa)` },
          { label: "LCC check", value: "ISO 15686-5 tool" },
        ]}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Technology", href: "/technology" },
          { label: "Steel Alternatives" },
        ]}
      />

      <PageNav
        items={[
          { id: "key-facts", label: "Key facts" },
          { id: "matrix", label: "7 alternatives table" },
          { id: "keep-steel", label: "When to keep steel" },
          { id: "by-product", label: "Swap by product" },
          { id: "faq", label: "FAQ" },
        ]}
      />

      <KeyFacts
        title="Steel alternatives: key facts"
        tone="muted"
        summary="There is no universal drop-in replacement for steel. Pick an alternative by matching the governing constraint—corrosion, weight, electrical isolation, thermal bridging, fire class or deflection—and verify the total installed cost over your service period."
        facts={keyFacts}
      />

      <PageSection
        id="matrix"
        title="Seven alternatives to S355 carbon steel (computed ratios)"
        intro="Specific stiffness (E/ρ) and specific strength (σ/ρ) are computed directly from the density, modulus and reference strength in each row. Reference values are for screening only; design members to their governing code."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="spec-table w-full min-w-[980px] border-collapse text-left text-f14 tabular-nums">
            <caption className="sr-only">Comparison of seven structural alternatives to S355 carbon steel with computed specific ratios</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Material", "Density (kg/m³)", "E (GPa)", "Strength (MPa)", "E/ρ (MN·m/kg)", "σ/ρ (MPa per t/m³)", "Corrosion & fire", "Best fit"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const tPerM3 = row.density / 1000;
                const eOverRho = Math.round(row.modulusGPa / tPerM3);
                const sigOverRho = Math.round(row.strengthMPa / tPerM3);
                return (
                  <tr key={row.material} className="border-b border-border-default last:border-b-0">
                    <th scope="row" className={`${cell} font-semibold text-t1`}>{row.material}</th>
                    <td className={`${cell} text-t2`}>{row.density.toLocaleString("en-US")}</td>
                    <td className={`${cell} text-t2`}>{row.modulusGPa}</td>
                    <td className={`${cell} text-t2`}>{row.strengthMPa} ({row.strengthBasis})</td>
                    <td className={`${cell} text-t2`}>{eOverRho}</td>
                    <td className={`${cell} text-t2`}>{sigOverRho}</td>
                    <td className={`${cell} text-t2`}>{row.corrosion}; {row.fire}</td>
                    <td className={`${cell} text-t2`}>{row.bestUse}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-[14px] text-f14 leading-golden text-t2">
          Worked beam deflection calculation and standard references:{" "}
          <Link href="/technology/frp-vs-traditional-materials" className={link}>FRP vs steel, aluminum, timber and concrete</Link>. Compare 25-year present value across ISO 9223 corrosivity classes C1–C5 in the{" "}
          <Link href="/tools/frp-life-cycle-cost-calculator" className={link}>FRP vs steel life-cycle cost calculator</Link>.
        </p>
      </PageSection>

      <PageSection
        id="keep-steel"
        title="Four situations where you should KEEP steel"
        tone="muted"
        intro="Honest material engineering starts by naming where alternatives lose."
      >
        <div className="grid gap-[12px] md:grid-cols-2">
          {whenToKeepSteel.map((item) => (
            <article key={item.title} className="rounded-card border border-border-default bg-white p-[20px]">
              <h3 className="text-f16 font-bold text-t1">{item.title}</h3>
              <p className="mt-[6px] text-f14 leading-golden text-t2">{item.text}</p>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection
        id="by-product"
        title="Compare steel directly by structural application"
      >
        <ul className="grid gap-[12px] md:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/products/fiberglass-structural-shapes", label: "Structural beams & shapes", text: "114 catalog pultruded I-beams, channels, angles and tubes." },
            { href: "/technology/frp-vs-steel-gratings", label: "FRP vs steel grating", text: "Corrosion, slip resistance, weight and hold-down clips." },
            { href: "/technology/fiberglass-rebar-vs-steel", label: "GFRP rebar vs steel", text: "ASTM D7957 / ACI 440.11 design tradeoffs and lab data." },
            { href: "/technology/industrial-handrail-systems", label: "Steel vs FRP handrails", text: "Post spacing, stiffness tuning and OSHA/IBC load rules." },
          ].map((item) => (
            <li key={item.href} className="rounded-card border border-border-default bg-bg2 p-[16px]">
              <h3 className="text-f16 font-bold text-t1">
                <Link href={item.href} className={link}>{item.label}</Link>
              </h3>
              <p className="mt-[6px] text-f14 leading-golden text-t2">{item.text}</p>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection id="faq" title="Steel alternatives questions" tone="muted">
        <div className="grid items-start gap-[12px] md:grid-cols-2">
          {faqItems.map((item) => (
            <FAQDisclosure key={item.question} question={item.question} answer={item.answer} />
          ))}
        </div>
      </PageSection>

      <ArticleCitationBlock variant="standalone" {...citation} />

      <RelatedLinks
        background="white"
        groups={[
          { title: "Direct comparisons", links: [{ href: "/technology/frp-vs-traditional-materials", label: "FRP vs steel vs aluminum" }, { href: "/technology/frp-vs-steel-gratings", label: "FRP grating vs steel" }, { href: "/technology/fiberglass-rebar-vs-steel", label: "Fiberglass rebar vs steel" }] },
          { title: "Engineering tools", links: [{ href: "/tools/frp-life-cycle-cost-calculator", label: "Life-cycle cost calculator" }, { href: "/frp-profile-calculator", label: "FRP profile calculator" }, { href: "/frp-span-tables", label: "FRP span tables" }] },
          { title: "Explore FRP", links: [{ href: "/pultruded-frp-profiles", label: "Pultruded FRP profiles" }, { href: "/products/fiberglass-planking", label: "Fiberglass planking" }, { href: "/technology/prefabricated-frp-structures", label: "Prefabricated FRP structures" }] },
        ]}
      />

      <InnerCTA title="Send your steel member list and exposure for an apples-to-apples FRP review" />
    </>
  );
}
