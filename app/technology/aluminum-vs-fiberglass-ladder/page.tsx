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
import { citationMetaTags, type CitationInput } from "@/lib/citation";
import { E23_ISO_PUBLISHED, E23_MIN } from "@/lib/catalog/en13706";
import { absoluteUrl, buildPageMetadata, orgRef, websiteRef } from "@/lib/seo";

const pagePath = "/technology/aluminum-vs-fiberglass-ladder";
const seoTarget = getSeoQueryTarget(pagePath);
const publishedAt = "2026-12-26";
const updatedAt = "2026-12-26";

const citation: CitationInput = {
  title: "Aluminum vs fiberglass ladder: electrical safety, weight, duty ratings and codes",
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

const headToHead = [
  {
    factor: "Electrical conductivity",
    fiberglass: "Non-conductive side rails when clean, dry and free of damage (ANSI A14.5 material test: 25,000 V minimum dielectric breakdown)",
    aluminum: "Highly conductive electrical path; strictly prohibited where energized contact is possible (OSHA 1926.1053(b)(12))",
  },
  {
    factor: "Governing US portable standard",
    fiberglass: "ANSI/ALI A14.5 (Reinforced Plastic Ladders)",
    aluminum: "ANSI/ALI A14.2 (Portable Metal Ladders)",
  },
  {
    factor: "European standard",
    fiberglass: "EN 131-7 (insulating ladders) & EN 50528 (low-voltage electrical work)",
    aluminum: "EN 131-1 / EN 131-2 (general portable ladders)",
  },
  {
    factor: "Rail material modulus & density",
    fiberglass: `E23 reference: ${E23_MIN.e_l_gpa} GPa modulus, ~${E23_ISO_PUBLISHED.density_g_cm3} g/cm³`,
    aluminum: "6061-T6 reference: ~70 GPa modulus, ~2.70 g/cm³ (stiffer per section, denser per volume)",
  },
  {
    factor: "Carry weight (same height & duty)",
    fiberglass: "Typically 15–30% heavier in portable step/extension ladders because lower modulus needs thicker rail walls",
    aluminum: "Lightest portable option for frequent vehicle loading and non-electrical indoor work",
  },
  {
    factor: "Corrosion & chemical exposure",
    fiberglass: "Does not rust or pit in coastal air, brine, fertilizer or mild chemical washdown (vinyl ester for severe acid/caustic)",
    aluminum: "Forms oxide skin indoors, but pits in chlorides, strong alkalis, wet mortar and galvanic contact with steel",
  },
  {
    factor: "Impact & denting",
    fiberglass: "Springs back from moderate side bumps; severe drop cracks resin/fibers (inspect for delamination before climb)",
    aluminum: "Dents, twists or permanently bends on drop—often stays visibly crooked",
  },
  {
    factor: "UV, weather & aging",
    fiberglass: "Requires UV veil/coating; prolonged outdoor sun causes surface fiber bloom (chalky itchy fibers)—coat periodically",
    aluminum: "Unaffected by UV rays; ideal for permanent sunny dry-air storage without recoating",
  },
  {
    factor: "Cold & heat transfer",
    fiberglass: "Thermal conductivity ~0.3 W/(m·K) — comfortable to grip in freezing weather or hot sun",
    aluminum: "Thermal conductivity ~160 W/(m·K) — painfully cold in winter, scalding in summer sun",
  },
  {
    factor: "Upfront purchase price",
    fiberglass: "Higher upfront price (typically 20–50% more than matched aluminum duty rating)",
    aluminum: "Lower upfront price; best ROI where zero electrical or corrosive hazard exists",
  },
] as const;

const dutyRatings = [
  { type: "Type IAA", rating: "375 lb (170 kg)", use: "Extra heavy-duty industrial / construction crews with heavy tools" },
  { type: "Type IA", rating: "300 lb (136 kg)", use: "Extra heavy-duty industrial, utilities, plant maintenance" },
  { type: "Type I", rating: "250 lb (113 kg)", use: "Heavy-duty commercial and service technicians" },
  { type: "Type II", rating: "225 lb (102 kg)", use: "Medium-duty commercial / light maintenance" },
  { type: "Type III", rating: "200 lb (91 kg)", use: "Light household duty (aluminum or light fiberglass; uncommon on industrial sites)" },
] as const;

const scenarios = [
  {
    job: "Electrical panels, switchgear, overhead lines, telecom, solar PV",
    pick: "Fiberglass (mandatory)",
    why: "OSHA 1926.1053(b)(12) bars metal rails near energized conductors. Keep rails clean, dry and free of fiber bloom.",
  },
  {
    job: "Chemical plants, wastewater, coastal docks, swimming pools",
    pick: "Fiberglass",
    why: "Aluminum pits in chlorides, chlorine fumes and caustic washdown; FRP resists splash without galvanic corrosion.",
  },
  {
    job: "Outdoor winter roof/cold-storage work or scorching sun",
    pick: "Fiberglass",
    why: "Low thermal conductivity keeps rails graspable; aluminum conducts extreme heat and cold immediately.",
  },
  {
    job: "Dry indoor warehouse, painting, siding, frequent truck carry (no electrical risk)",
    pick: "Aluminum",
    why: "Lighter to hoist onto vans, UV-immune, lower upfront cost and stiff feel at long extension lengths.",
  },
  {
    job: "Permanent vertical access on tanks, silos, clarifiers or towers",
    pick: "Fixed FRP ladder (or 316SS)",
    why: "Portable ladders are temporary tools. Specify fixed access rails to OSHA 1910.23, EN ISO 14122-4 or AS 1657.",
  },
] as const;

const faqItems = [
  {
    question: "Is a fiberglass ladder safer than an aluminum ladder?",
    answer:
      "Near electricity, chemicals, chlorides or extreme temperatures, yes: fiberglass rails do not conduct electricity when clean and dry, do not pit in corrosive air, and resist heat/cold transfer. Away from those hazards, both aluminum (ANSI A14.2) and fiberglass (ANSI A14.5) meet identical load and stability duty ratings when used properly.",
  },
  {
    question: "Are fiberglass ladders heavier than aluminum ladders?",
    answer:
      "Usually yes, roughly 15% to 30% heavier at the same height and duty rating, because pultruded E-glass (23 GPa modulus) needs thicker rail walls than 6061-T6 aluminum (70 GPa) to achieve matching bending stiffness.",
  },
  {
    question: "What does the 25,000-volt rating on a fiberglass ladder mean?",
    answer:
      "Under ANSI A14.5 material testing (referencing ASTM D149), clean, dry rail sections must withstand at least 25,000 volts dielectric breakdown strength. It does NOT certify the ladder as a live-line 'hot stick' tool: dirt, wet mud, metal shavings or exposed fiber bloom allow surface current tracking.",
  },
  {
    question: "Can an aluminum ladder pass OSHA electrical rules?",
    answer:
      "No. OSHA 29 CFR 1926.1053(b)(12) explicitly requires nonconductive side rails wherever the employee or ladder could contact exposed energized electrical equipment. Anodizing or painting an aluminum ladder does not make it nonconductive.",
  },
  {
    question: "Does fiberglass weaken outdoors in sunlight?",
    answer:
      "Prolonged UV exposure gradually erodes the thin surface resin film, leaving pale, fuzzy glass fibers (fiber bloom) that trap moisture and irritate skin. Industrial ladders use UV-stabilized resin or surfacing veils; store them out of direct sun when possible and recoat exposed rails with manufacturer-approved exterior coating.",
  },
  {
    question: "Does F1 Composite sell portable fiberglass step or extension ladders?",
    answer:
      "No. F1 Composite supplies permanently mounted industrial fixed FRP access ladders (square side rails, fluted rungs, brackets and optional cage components) and custom pultruded ladder-rail profiles to OEM ladder makers, not retail consumer step or extension ladders.",
  },
];

export default function AluminumVsFiberglassLadderPage() {
  const keyFacts = [
    {
      label: "Core rule",
      value:
        "Choose fiberglass whenever energized electrical equipment, wet concrete/chlorides, chemicals or extreme temperatures are present; choose aluminum only for dry, non-electrical, UV-exposed portable tasks where lighter carry weight governs.",
    },
    {
      label: "OSHA rule",
      value:
        "OSHA 29 CFR 1926.1053(b)(12) requires portable ladders to have nonconductive side rails where the ladder or worker could contact exposed energized electrical equipment.",
    },
    {
      label: "Standards",
      value:
        "ANSI/ALI A14.5 covers portable reinforced plastic (FRP) ladders (25,000 V material dielectric check when clean & dry); ANSI/ALI A14.2 covers portable metal ladders. European equivalents: EN 131-7 / EN 50528 vs EN 131-1/2.",
    },
    {
      label: "Stiffness vs mass",
      value:
        "Aluminum 6061-T6 (~70 GPa) is about 3× stiffer than E23 pultruded FRP (23 GPa), so aluminum portable ladders are typically 15–30% lighter at equal duty rating.",
    },
    {
      label: "Not a hot stick",
      value:
        "ANSI A14.5 dielectric testing never certifies a ladder for direct contact with energized high-voltage lines; dirt, water or fiber bloom turns the surface conductive.",
    },
    {
      label: "F1 scope",
      value:
        "F1 supplies permanent fixed industrial FRP access ladders and OEM pultruded rail/rung profiles—not retail portable step or extension ladders.",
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
          citation: [
            "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1053",
            "https://www.ansi.org/",
          ],
        }}
      />

      <PageHeader
        tag="Ladder comparison"
        updated={updatedAt}
        title="Aluminum vs fiberglass ladder: safety, weight & codes"
        description="Compare portable fiberglass (ANSI A14.5) and aluminum (ANSI A14.2) ladders across OSHA electrical rules, 25,000 V dielectric limits, carry weight, duty ratings, UV fiber bloom and chemical corrosion—plus when to move up to a fixed FRP access ladder."
        facts={[
          { label: "OSHA rule", value: "1926.1053(b)(12)" },
          { label: "US standards", value: "A14.5 vs A14.2" },
          { label: "Rail stiffness", value: "23 vs ~70 GPa" },
          { label: "Duty range", value: "200–375 lb" },
        ]}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Technology", href: "/technology" },
          { label: "Aluminum vs Fiberglass Ladder" },
        ]}
      />

      <PageNav
        items={[
          { id: "key-facts", label: "Key facts" },
          { id: "head-to-head", label: "Head-to-head" },
          { id: "duty-ratings", label: "Duty ratings" },
          { id: "scenarios", label: "Which to pick" },
          { id: "faq", label: "FAQ" },
        ]}
      />

      <KeyFacts
        title="Aluminum vs fiberglass ladder: key facts"
        tone="muted"
        summary="Aluminum ladders win on lower carry weight, UV immunity and upfront cost for dry, non-electrical work. Fiberglass ladders win—and are legally required under OSHA 1926.1053(b)(12)—near electrical hazards, and outlast aluminum in corrosive chemical, coastal and extreme-temperature service."
        facts={keyFacts}
      />

      <PageSection
        id="head-to-head"
        title="Fiberglass vs aluminum ladder: engineering & safety comparison"
        intro="Comparing matching duty ratings side by side reveals the real stiffness, mass, corrosion and electrical trade-offs."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Side-by-side comparison of fiberglass and aluminum ladders</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Criterion", "Fiberglass (FRP) ladder", "Aluminum ladder"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {headToHead.map((row) => (
                <tr key={row.factor} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{row.factor}</th>
                  <td className={`${cell} text-t2`}>{row.fiberglass}</td>
                  <td className={`${cell} text-t2`}>{row.aluminum}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[14px] rounded-card border border-warn-border bg-warn-bg px-[16px] py-[12px] text-f14 leading-golden text-t2">
          <strong className="text-t1">Contamination warning:</strong> A fiberglass ladder is non-conductive only when the rails are clean, dry and undamaged. Wet concrete slurry, carbon dust, road salt or chalky UV fiber bloom creates conductive tracking paths along the surface. Inspect and wipe down rails before electrical work.
        </p>
      </PageSection>

      <PageSection
        id="duty-ratings"
        title="ANSI duty ratings apply equally to both materials"
        tone="muted"
        intro="Duty rating measures user plus tools, clothes and carried gear (not just body weight) and applies identically to ANSI A14.2 (metal) and ANSI A14.5 (fiberglass)."
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="spec-table w-full min-w-[620px] border-collapse text-left text-f14">
            <caption className="sr-only">ANSI A14.2 and A14.5 ladder duty ratings</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className={`${cell} font-semibold text-t1`}>ANSI Type</th>
                <th scope="col" className={`${cell} font-semibold text-t1`}>Working load rating</th>
                <th scope="col" className={`${cell} font-semibold text-t1`}>Typical duty</th>
              </tr>
            </thead>
            <tbody>
              {dutyRatings.map((row) => (
                <tr key={row.type} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{row.type}</th>
                  <td className={`${cell} text-t2`}>{row.rating}</td>
                  <td className={`${cell} text-t2`}>{row.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection
        id="scenarios"
        title="Decision matrix: which ladder fits each job?"
      >
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[740px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Scenario-based recommendation for aluminum vs fiberglass vs fixed FRP ladders</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Environment / work task", "Recommended ladder", "Reason"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scenarios.map((row) => (
                <tr key={row.job} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{row.job}</th>
                  <td className={`${cell} font-semibold text-teal-text`}>{row.pick}</td>
                  <td className={`${cell} text-t2`}>{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[14px] text-f14 leading-golden text-t2">
          Need a permanent industrial climbing ladder instead of a portable tool? Review{" "}
          <Link href="/products/frp-ladders" className={link}>FRP fixed access ladders</Link> and our clause-by-clause guide to{" "}
          <Link href="/resources/blog/fixed-ladder-requirements-osha-iso-14122-4" className={link}>fixed ladder requirements (OSHA & EN ISO 14122-4)</Link>.
          OEM ladder makers sourcing pultruded rail tubes can check{" "}
          <Link href="/products/fiberglass-structural-shapes/frp-square-tube" className={link}>fiberglass square tubes</Link> or{" "}
          <Link href="/products/custom-pultruded-profiles" className={link}>custom pultrusions</Link>.
        </p>
      </PageSection>

      <PageSection id="faq" title="Aluminum vs fiberglass ladder questions" tone="muted">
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
          { title: "Access systems", links: [{ href: "/products/frp-ladders", label: "FRP fixed access ladders" }, { href: "/products/frp-stairs", label: "FRP stairs and towers" }, { href: "/tools/access-geometry-checker", label: "Access geometry checker" }] },
          { title: "Codes & comparisons", links: [{ href: "/resources/blog/fixed-ladder-requirements-osha-iso-14122-4", label: "Fixed ladder codes (OSHA / ISO 14122-4)" }, { href: "/technology/frp-vs-traditional-materials", label: "FRP vs steel, aluminum & wood" }, { href: "/resources/blog/wood-vs-fiberglass-shovel", label: "Wood vs fiberglass tool handles" }] },
          { title: "OEM rail profiles", links: [{ href: "/products/fiberglass-structural-shapes/frp-square-tube", label: "Fiberglass square tubes" }, { href: "/products/custom-pultruded-profiles", label: "Custom pultrusions" }, { href: "/products/frp-access-platforms-stairs", label: "Access platforms & crossovers" }] },
        ]}
      />

      <InnerCTA title="Specifying permanent FRP ladders or OEM pultruded rail profiles?" />
    </>
  );
}
