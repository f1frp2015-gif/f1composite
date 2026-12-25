import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import ToolSection from "@/components/layout/ToolSection";
import { ToolNextSteps } from "@/components/tools/ToolNextSteps";
import InnerCTA from "@/components/sections/InnerCTA";
import RelatedLinks from "@/components/sections/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import { FAQList } from "@/components/ui/FAQ";
import UnitConverter from "@/components/tools/UnitConverter";
import { absoluteUrl, buildPageMetadata, orgRef, websiteRef } from "@/lib/seo";
import {
  UNIT_CONVERSION_PAGES,
  unitConversionPagesUpdated,
  conversionDescription,
  conversionFactor,
  conversionLabels,
  conversionPage,
  conversionPath,
  conversionTitle,
  convertPair,
  referenceRows,
  tableValue,
  type ConversionQuantityId,
} from "@/lib/unitConversionPages";

interface PageProps {
  params: Promise<{ pair: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return UNIT_CONVERSION_PAGES.map((page) => ({ pair: page.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { pair } = await params;
  const page = conversionPage(pair);
  if (!page) return {};
  return buildPageMetadata({ title: conversionTitle(page), description: conversionDescription(page), path: conversionPath(page.slug) });
}

const th = "px-[14px] py-[8px] font-semibold text-t1";
const td = "px-[14px] py-[8px] tabular-nums text-t1";
const link = "font-semibold text-teal-text hover:underline";

const DERIVATION_NOTES: Record<ConversionQuantityId, string> = {
  modulus:
    "1 Msi is one million pounds per square inch (psi) and 1 ksi is one thousand. With 1 lbf = 4.4482216 N and 1 in = 25.4 mm exactly, 1 psi = 6,894.757 Pa, so 1 Msi = 6.894757 GPa = 6,894.757 MPa.",
  stress:
    "1 ksi is one thousand pounds per square inch (psi). With 1 lbf = 4.4482216 N and 1 in = 25.4 mm exactly, 1 psi = 6,894.757 Pa, so 1 ksi = 6.894757 MPa (N/mm²).",
  "mass-length":
    "With the exact NIST SP 811 definitions 1 lb = 0.45359237 kg and 1 ft = 0.3048 m, 1 kg/m = 0.671969 lb/ft and 1 lb/ft = 1.48816 kg/m.",
  "line-load":
    "With 1 lbf = 4.4482216152605 N (using standard gravity 9.80665 m/s²) and 1 ft = 0.3048 m exactly, 1 kN/m = 68.52177 lbf/ft (plf) and 1 lbf/ft = 0.0145939 kN/m.",
  inertia:
    "Because 1 in = 25.4 mm exactly, 1 in⁴ = 25.4⁴ mm⁴ = 416,231.4 mm⁴ and 1 mm⁴ = 2.40251 × 10⁻⁶ in⁴ (divide mm⁴ by 416,231.4 to obtain in⁴).",
  "u-value":
    "Using the International Table Btu (1,055.05585262 J), 1 ft = 0.3048 m and Δ1 °F = 5/9 K, 1 W/(m²·K) = 0.1761102 Btu/(h·ft²·°F) and 1 Btu/(h·ft²·°F) = 5.678263 W/(m²·K).",
};

const REFERENCE_FAQ_QUESTIONS: Record<ConversionQuantityId, string> = {
  modulus: "What modulus does pultruded FRP have in both units?",
  stress: "What strength does pultruded FRP have in both units?",
  "mass-length": "What linear mass do pultruded FRP profiles have in both units?",
  "line-load": "What guardrail line loads apply in both units?",
  inertia: "What second moment of area do pultruded FRP beams have in both units?",
  "u-value": "What window U-values apply in both units?",
};

const FACTOR_FAQ_ANSWERS: Record<ConversionQuantityId, string> = {
  modulus:
    "The exact definitions 1 in = 25.4 mm and 1 lb = 0.45359237 kg, with standard gravity 9.80665 m/s² for pound-force, as listed in NIST Special Publication 811. The table rounds to four significant figures; use the converter above for full precision.",
  stress:
    "The exact definitions 1 in = 25.4 mm and 1 lb = 0.45359237 kg, with standard gravity 9.80665 m/s² for pound-force, as listed in NIST Special Publication 811. The table rounds to four significant figures; use the converter above for full precision.",
  "mass-length":
    "The exact NIST SP 811 definitions 1 lb = 0.45359237 kg and 1 ft = 0.3048 m. The table rounds to four significant figures; use the converter above for full precision.",
  "line-load":
    "The exact NIST SP 811 definitions 1 lb = 0.45359237 kg, 1 ft = 0.3048 m and standard gravity 9.80665 m/s² for pound-force. The table rounds to four significant figures; use the converter above for full precision.",
  inertia:
    "The exact NIST SP 811 definition 1 in = 25.4 mm raised to the fourth power (1 in⁴ = 416,231.4256 mm⁴). The table rounds to four significant figures; use the converter above for full precision.",
  "u-value":
    "The NIST SP 811 International Table Btu (1,055.05585262 J), 1 ft = 0.3048 m and Δ1 °F = 5/9 K. Converting units does not make an EN ISO 10077-1 Uw interchangeable with an NFRC 100 U-factor.",
};

const NEXT_STEPS_BY_QUANTITY: Record<
  ConversionQuantityId,
  {
    title: string;
    intro: string;
    items: readonly { href: string; title: string; description: string }[];
  }
> = {
  modulus: {
    title: "Select an F1 catalog profile for your stiffness target",
    intro: "Because pultruded FRP modulus (23 GPa / 3.34 Msi for EN 13706 E23) is lower than steel, deflection usually governs section choice before strength.",
    items: [
      {
        href: "/tools/profile-finder",
        title: "Filter 114 catalog profiles by Ix & weight",
        description: "Shortlist standard I-beams, channels, tubes and angles by minimum moment of inertia, depth and linear mass.",
      },
      {
        href: "/frp-profile-calculator",
        title: "Check beam deflection & steel equivalent",
        description: "Run bending, shear and Timoshenko deflection checks on published F1 sections using EN 13706 E23 modulus.",
      },
      {
        href: "/pultruded-frp-profiles",
        title: "Browse standard & custom FRP profiles",
        description: "Compare 7 stock-die structural families or request a custom pultrusion die for your cross-section.",
      },
    ],
  },
  stress: {
    title: "Compare laminate strengths and size an FRP section",
    intro: "Match your converted MPa or ksi design stress against published EN 13706 E23 minimums and check whether deflection or buckling governs the member.",
    items: [
      {
        href: "/resources/technical-data",
        title: "Review F1 E23 laminate mechanical data",
        description: "Compare longitudinal and transverse tensile, flexural, compressive and pin-bearing properties with ASTM / EN test methods.",
      },
      {
        href: "/tools/profile-finder",
        title: "Filter 114 standard FRP profiles",
        description: "Search catalog beams, channels, tubes, angles, rods and flat bars by dimensions, weight and section stiffness.",
      },
      {
        href: "/frp-profile-calculator",
        title: "Check member bending, shear & deflection",
        description: "Verify section utilization under ASCE/SEI 74-23 or CEN/TS 19101 screening factors and send an RFQ snapshot.",
      },
    ],
  },
  "mass-length": {
    title: "Match your target kg/m or lb/ft to F1 catalog sections",
    intro: "Filter published catalog weights across 114 pultruded shapes or estimate project pricing from linear mass and total meterage.",
    items: [
      {
        href: "/tools/profile-finder",
        title: "Filter 114 catalog sizes by max kg/m",
        description: "Set a weight ceiling and minimum stiffness to compare standard FRP sections side by side with DXF downloads.",
      },
      {
        href: "/fiberglass-pultruded-profile-price",
        title: "Estimate budget price per meter",
        description: "Get a planning price range per meter with quantity breaks from section weight and resin family.",
      },
      {
        href: "/frp-density-calculator",
        title: "Calculate kg/m from layup or CAD area",
        description: "Estimate linear mass for custom pultruded cross-sections from roving, mat and resin fractions.",
      },
    ],
  },
  "line-load": {
    title: "Check allowable spans and guardrail loads with your converted line load",
    intro: "Apply your kN/m or lbf/ft distributed load directly to F1's published beam span tables or industrial handrail post checks.",
    items: [
      {
        href: "/frp-span-tables",
        title: "Check FRP beam, channel & tube span tables",
        description: "Compare allowable uniform loads in kN/m over 1–6 m spans with L/180 to L/360 deflection limits.",
      },
      {
        href: "/tools/handrail-load-calculator",
        title: "Verify guardrail post & top-rail loads",
        description: "Screen pultruded square and round guardrail posts against OSHA, IBC, EN ISO 14122-3, BS 6180 and AS 1657.",
      },
      {
        href: "/tools/profile-finder",
        title: "Shortlist F1 structural sections by Ix",
        description: "Filter all 114 standard profiles by stiffness and weight, then request a project quotation.",
      },
    ],
  },
  inertia: {
    title: "Filter F1 catalog profiles by second moment of area (Ix)",
    intro: "Take your converted mm⁴ or in⁴ requirement straight into the catalog filter or beam deflection calculator.",
    items: [
      {
        href: "/tools/profile-finder",
        title: "Filter 114 catalog sections by minimum Ix",
        description: "Find the lightest standard I-beam, channel or tube that meets your required second moment of area.",
      },
      {
        href: "/frp-profile-calculator",
        title: "Run full beam deflection & shear checks",
        description: "Check bending and shear deflection on your selected F1 profile and compare against steel.",
      },
      {
        href: "/frp-span-tables",
        title: "Browse allowable-load span tables",
        description: "Review pre-calculated uniform load tables across 1–6 m spans for standard F1 shapes.",
      },
    ],
  },
  "u-value": {
    title: "Match your converted U-value to an F1 FRP window system",
    intro: "Unit conversion alone does not translate EN ISO 10077-1 Uw to NFRC 100 U-factor; screen real frame and glazing build-ups below.",
    items: [
      {
        href: "/technology/frp-u-value-calculator",
        title: "Calculate whole-window Uw or NFRC U-factor",
        description: "Model F1 65–95 series frames with double or triple low-e glazing against ENERGY STAR, IECC, Part L and PHI targets.",
      },
      {
        href: "/products/frp-window-frames",
        title: "Compare 9 FRP window & door systems",
        description: "Review 50–140 mm pultruded series, PHI 2491wi03 Uw 0.78 certification, and profile vs finished-unit supply routes.",
      },
      {
        href: "/ai/passive-house",
        title: "Open Passive House window selector",
        description: "Shortlist a pultruded frame series by climate zone, opening type and thermal target.",
      },
    ],
  },
};

export default async function UnitConversionPage({ params }: PageProps) {
  const { pair } = await params;
  const page = conversionPage(pair);
  if (!page) notFound();
  const { from, to } = conversionLabels(page);
  const factor = conversionFactor(page);
  const references = referenceRows(page);
  const path = conversionPath(page.slug);
  const reverse = UNIT_CONVERSION_PAGES.find((other) => other.from === page.to && other.to === page.from);
  const others = UNIT_CONVERSION_PAGES.filter((other) => other.slug !== page.slug);
  const derivationNote = DERIVATION_NOTES[page.quantity];

  const faqs = [
    {
      question: `How many ${to} is 1 ${from}?`,
      answer: `1 ${from} = ${factor.forward} ${to}, and 1 ${to} = ${factor.reverse} ${from}. Multiply a value in ${from} by ${factor.forward} to get ${to}.`,
    },
    {
      question: "Which conversion factors are these?",
      answer: FACTOR_FAQ_ANSWERS[page.quantity],
    },
    {
      question: REFERENCE_FAQ_QUESTIONS[page.quantity],
      answer: `${references.map((row) => `${row.label}: ${row.from} ${from} = ${row.to} ${to}`).join("; ")}. Values for F1 profiles are on the technical data page.`,
    },
  ];

  const pageUrl = absoluteUrl(path);
  const webAppId = `${pageUrl}#webapp`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${pageUrl}#webpage`,
              name: conversionTitle(page),
              url: pageUrl,
              description: conversionDescription(page),
              dateModified: unitConversionPagesUpdated,
              isPartOf: websiteRef,
              publisher: orgRef,
              mainEntity: { "@id": webAppId },
              speakable: {
                "@type": "SpeakableSpecification",
                cssSelector: ["h1", "#conversion-summary"],
              },
            },
            {
              "@type": "WebApplication",
              "@id": webAppId,
              name: `${from} to ${to} converter`,
              url: pageUrl,
              description: conversionDescription(page),
              applicationCategory: "EngineeringApplication",
              operatingSystem: "Any",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              isPartOf: { "@id": `${absoluteUrl("/tools/frp-unit-converter")}#webapp` },
              publisher: orgRef,
              dateModified: unitConversionPagesUpdated,
            },
          ],
        }}
      />
      <PageHeader
        updated={unitConversionPagesUpdated}
        tag="Unit conversion"
        title={`${from} to ${to}`}
        description={`${page.context} Multiply ${from} by ${factor.forward} to get ${to}.`}
        facts={[
          { label: `1 ${from}`, value: `${factor.forward} ${to}` },
          { label: `1 ${to}`, value: `${factor.reverse} ${from}` },
          { label: "Factors", value: "Exact / NIST SP 811" },
        ]}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools" },
          { label: "Unit converter", href: "/tools/frp-unit-converter" },
          { label: `${from} to ${to}` },
        ]}
      />

      <PageNav items={[{ id: "tool", label: "Converter" }, { id: "next-steps", label: "Select profiles" }, { id: "table", label: `${from} to ${to} table` }, { id: "frp-values", label: page.quantity === "stress" ? "FRP & steel values" : "FRP values" }, { id: "faq", label: "FAQ" }]} />

      <ToolSection label={`${from} to ${to} converter`}>
        <UnitConverter initialQuantity={page.quantity} initialFrom={page.from} initialValue="1" />
      </ToolSection>

      <ToolNextSteps
        id="next-steps"
        title={NEXT_STEPS_BY_QUANTITY[page.quantity].title}
        intro={NEXT_STEPS_BY_QUANTITY[page.quantity].intro}
        items={NEXT_STEPS_BY_QUANTITY[page.quantity].items}
      />

      <PageSection id="table" title={`${from} to ${to} conversion table`} tone="white">
        <p id="conversion-summary" className="mb-[18px] max-w-[820px] text-f16 leading-golden text-t2">
          <strong className="text-t1">1 {from} equals {factor.forward} {to}</strong> (1 {to} = {factor.reverse} {from}). {derivationNote}
        </p>
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white sm:max-w-[520px]">
          <table className="w-full border-collapse text-left text-f14">
            <caption className="sr-only">{`${from} to ${to} conversion table`}</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className={`${th} text-right`}>{from}</th>
                <th scope="col" className={`${th} text-right`}>{to}</th>
              </tr>
            </thead>
            <tbody>
              {page.values.map((value) => (
                <tr key={value} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${td} text-right font-semibold`}>{tableValue(value)}</th>
                  <td className={`${td} text-right`}>{tableValue(convertPair(page, value))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {reverse && (
          <p className="mt-[16px] text-f16">
            Going the other way? <Link href={conversionPath(reverse.slug)} className={link}>{to} to {from}</Link>.
          </p>
        )}
      </PageSection>

      <PageSection
        id="frp-values"
        title={page.quantity === "stress" ? `FRP, steel and aluminum design strengths in ${from} and ${to}` : `FRP values in ${from} and ${to}`}
        intro={page.quantity === "stress" ? "Published EN 13706 E17/E23 laminate minimums alongside ASTM A36, ASTM A992 / S355 steel and 6061-T6 aluminum yield strengths, converted with the same NIST SP 811 factor." : "Reference values from the converter, converted with the same factors."}
        tone="muted"
      >
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[480px] border-collapse text-left text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className={th}>Value</th>
                <th scope="col" className={`${th} text-right`}>{from}</th>
                <th scope="col" className={`${th} text-right`}>{to}</th>
              </tr>
            </thead>
            <tbody>
              {references.map((row) => (
                <tr key={row.label} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className="px-[14px] py-[8px] font-normal text-t2">{row.label}</th>
                  <td className={`${td} text-right`}>{row.from}</td>
                  <td className={`${td} text-right`}>{row.to}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[16px] max-w-[820px] text-f14 leading-golden text-t2">
          Laminate values for F1 profiles are on the <Link href="/resources/technical-data" className={link}>technical data page</Link>. For
          loads, weights, section properties and thermal values, use the full{" "}
          <Link href="/tools/frp-unit-converter" className={link}>FRP engineering unit converter</Link>.
        </p>
      </PageSection>

      <PageSection id="faq" title="Frequently asked questions" tone="white">
        <FAQList items={faqs} />
      </PageSection>

      <RelatedLinks
        groups={[
          { title: "Other conversions", links: others.map((other) => { const l = conversionLabels(other); return { href: conversionPath(other.slug), label: `${l.from} to ${l.to}` }; }) },
          { title: "Tools", links: [
            { href: "/tools/frp-unit-converter", label: "FRP engineering unit converter" },
            { href: "/frp-profile-calculator", label: "FRP beam and section calculator" },
            { href: "/frp-span-tables", label: "FRP span tables" },
          ] },
        ]}
      />

      <InnerCTA />
    </>
  );
}
