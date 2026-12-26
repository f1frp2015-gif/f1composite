import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageSection from "@/components/layout/PageSection";
import PageNav from "@/components/layout/PageNav";
import FrpProcessShowcase from "@/components/sections/FrpProcessShowcase";
import { GuideDownloadGate } from "@/components/sections/GuideDownloadGate";
import InnerCTA from "@/components/sections/InnerCTA";
import RelatedLinks from "@/components/sections/RelatedLinks";
import CoverCard from "@/components/ui/CoverCard";
import { FAQList } from "@/components/ui/FAQ";
import JsonLd from "@/components/seo/JsonLd";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { buildPageMetadata, absoluteUrl } from "@/lib/seo";
import { citationMetaTags, type CitationInput } from "@/lib/citation";
import ArticleCitationBlock from "@/components/sections/ArticleCitationBlock";
import { coverFor, industryCovers } from "@/lib/covers";
import { prefillForWhatIsFRP } from "@/lib/aiPrefill";
import { supplyTerms, weeks } from "@/content/data/company";

// Last content review; shown in the page header and used as dateModified.
const updatedAt = "2026-11-08";

const pagePath = "/what-is-frp";
const seoTarget = getSeoQueryTarget(pagePath);
const pageTitle = seoTarget.title;
const pageDescription = seoTarget.description;

const citation: CitationInput = {
  title: "What is FRP? Definition, materials, properties, and uses",
  path: pagePath,
  authorName: "F1 Composite",
  publishedAt: "2026-04-14",
};

export const metadata: Metadata = {
  ...buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
}),
  other: citationMetaTags(citation),
};

const toc = [
  { id: "definition", label: "Definition" },
  { id: "frp-vs-fiberglass", label: "FRP vs fiberglass" },
  { id: "terminology", label: "Terminology" },
  { id: "components", label: "Composition" },
  { id: "pultrusion", label: "Manufacturing" },
  { id: "properties", label: "Properties" },
  { id: "advantages", label: "Advantages" },
  { id: "limitations", label: "Limitations" },
  { id: "engineering", label: "Engineering" },
  { id: "standards", label: "Standards" },
  { id: "applications", label: "Applications" },
  { id: "faq", label: "FAQ" },
];

const faqItems = [
  {
    question: "What does FRP stand for?",
    answer:
      "FRP stands for fiber-reinforced polymer, also written fiber-reinforced plastic or, in British English, fibre-reinforced plastic. It names a composite of strong fibers (usually glass, sometimes carbon, aramid or basalt) held in a polymer resin. In construction and industrial buying, FRP usually means glass-fiber products such as pultruded profiles, grating and panels.",
  },
  {
    question: "What is glass fiber reinforced plastic (GFRP)?",
    answer:
      "Glass fiber reinforced plastic (GFRP) is a composite made by combining glass fibers with a polymer resin. It is the glass-reinforced subset of FRP and is also called glass fiber reinforced polymer, fiberglass reinforced plastic, GRP, or simply fiberglass. Pultruded GFRP profiles use continuous fibers aligned through a constant cross-section.",
  },
  {
    question: "What is the difference between FRP and GRP?",
    answer:
      "GRP (glass reinforced plastic) is FRP made with glass fibers, so every GRP product is an FRP product, but FRP also covers carbon, aramid and basalt reinforcement. For grating, cable tray and structural profiles the two names usually describe the same glass-and-resin product: GRP is the common term in the UK and Europe, FRP or fiberglass in North America. Compare resin, reinforcement, dimensions and test evidence, not the label.",
  },
  {
    question: "Is FRP the same as fiberglass?",
    answer:
      "Fiberglass can mean glass fibers or a finished glass-reinforced composite. FRP is the broader family of fiber-reinforced polymers and can use glass, carbon or other fibers. Glass-reinforced FRP is called GFRP or GRP. For a structural fiberglass tube or sheet, compare the resin, reinforcement, dimensions and supporting data rather than assuming the names define a material grade.",
  },
  {
    question: "Are FRP composites considered advanced composites?",
    answer:
      "Often, in the broad sense of the term. Pultruded FRP profiles use engineered fiber architectures (unidirectional roving, continuous strand mat, woven fabric) and high, controlled glass contents, typically 60–70% by weight (roughly 45–55% by volume). That sets them apart from short-fiber or filled plastics, which lack tailored directional properties and structural-grade mechanical performance. In aerospace usage, \"advanced composites\" usually means carbon or aramid fiber systems.",
  },
  {
    question: "Is FRP stronger than steel?",
    answer:
      "Pultruded FRP has a longitudinal tensile strength of 240–400 MPa, in the range of A36 structural steel (250 MPa minimum yield, 400–550 MPa ultimate), at about one quarter of the weight. Per kilogram, FRP is significantly stronger than steel. However, the elastic modulus of FRP (17–28 GPa) is roughly 1/10 that of steel (200 GPa), so stiffness and deflection usually govern design rather than strength.",
  },
  {
    question: "Does FRP rust or corrode?",
    answer:
      "FRP does not rust, pit, or suffer galvanic corrosion. The polymer matrix resists many acids, salts and chlorinated environments, but resistance depends on the resin, chemical, concentration and temperature, so check the resin supplier's chemical-resistance data for the service. Vinyl ester resin is specified for aggressive chemical or marine environments.",
  },
  {
    question: "Is FRP flammable?",
    answer:
      "Glass fibers themselves are noncombustible, but the polymer resin in FRP can burn. Flame-retardant formulations may improve specified fire-test results without making a profile noncombustible or establishing structural fire resistance. Match the report to the formulation, thickness, surface treatment and installation being supplied; a resin-family name alone establishes no fire rating.",
  },
  {
    question: "How long do FRP composites last?",
    answer:
      "Service life depends on the resin, UV protection, loading, connections, exposure and inspection plan, so it is set per project rather than as a generic figure. FRP does not rust and needs no galvanizing or anti-corrosion recoating; outdoor surfaces rely on a surfacing veil and UV-stable resin. Pultruded FRP has been used in chemical plants, cooling towers and marine structures for decades.",
  },
  {
    question: "Can FRP be recycled?",
    answer:
      "Thermoset FRP cannot be melted and re-formed like metals. Current end-of-life options include mechanical grinding to filler for cement or concrete, co-processing in cement kilns (energy recovery, with the glass contributing mineral input), and emerging solvolysis/pyrolysis fiber-recovery routes. Landfill rules vary by country, and some European countries restrict landfilling of composite waste, so check local waste regulations.",
  },
];

const toolingLeadTime = [
  { step: "Cross-section design & approval", duration: "1–2 weeks" },
  { step: "Steel die manufacturing", duration: weeks(supplyTerms.dieManufactureWeeks) },
  { step: "Trial run & sample approval", duration: "1 week" },
  { step: "First production batch", duration: "1–2 weeks" },
];

const decisionPaths = [
  {
    title: "Choose a standard structural shape",
    description:
      "Compare 114 cataloged I-beams, channels, angles, tubes, rods, and flat bars with dimensions, weights, and section data.",
    href: "/products/fiberglass-structural-shapes",
    label: "Browse standard FRP profiles",
  },
  {
    title: "Develop a custom pultrusion",
    description:
      "Take a project-specific cross-section from geometry and resin selection through tooling, sample approval, and repeat production.",
    href: "/products/custom-pultruded-profiles",
    label: "Explore custom pultrusion",
  },
  {
    title: "Price a defined requirement",
    description:
      "Send the section, quantity, service environment, and destination for an engineering review and a scoped export quotation.",
    href: "/contact?source=what-is-frp-decision-path&inquiry_type=rfq",
    label: "Request a project quote",
    cover: { src: "/images/f1-photos/f1-composite-pultrusion-plant-floor.webp", alt: "Finished pultruded profiles on inspection tables in an F1 Composite plant", note: "Production photo" },
  },
] as const;

// Product owners that rank on page two or three; linked from the definition traffic.
const productShortcuts = [
  { href: "/products/grating", label: "FRP grating" },
  { href: "/products/frp-stair-treads", label: "FRP stair treads" },
  { href: "/products/frp-handrail-systems", label: "FRP handrails" },
  { href: "/products/frp-access-platforms-stairs", label: "FRP access platforms and stairs" },
  { href: "/products/frp-stairs", label: "FRP stairs" },
  { href: "/products/frp-ladders", label: "FRP ladders" },
  { href: "/applications/frp-cable-tray-supports", label: "FRP cable tray supports" },
  { href: "/products/fiberglass-structural-shapes/frp-i-beam", label: "FRP I-beams" },
  { href: "/products/fiberglass-structural-shapes/frp-channel", label: "FRP channels" },
  { href: "/products/fiberglass-structural-shapes/frp-square-tube", label: "FRP square tubes" },
  { href: "/products/thick-pultruded-fiberglass-plate", label: "Thick fiberglass plate" },
  { href: "/products/frp-aquaculture-walkway", label: "FRP aquaculture walkway" },
  { href: "/products/frp-fasteners-fittings", label: "FRP bolts and threaded rod" },
  { href: "/products/frp-rebar", label: "GFRP rebar" },
  { href: "/products/product-lines", label: "All FRP products" },
] as const;

const applicationGroups = [
  { href: "/industries/infrastructure", title: "Infrastructure and transport", examples: "Pedestrian bridges and deck panels, rail platform canopies, cable trays and pipe supports in utility corridors, and highway noise barriers.", products: [{ href: "/applications/frp-cable-tray-supports", label: "FRP cable tray supports" }, { href: "/products/frp-sound-barrier-wall", label: "FRP noise barriers" }] },
  { href: "/industries/energy", title: "Energy and utilities", examples: "Overhead distribution crossarms and substation equipment, solar mounting frames, wind-turbine secondary structures, and oil and gas access platforms.", products: [{ href: "/products/frp-solar-mounting-systems", label: "FRP solar profiles" }, { href: "/applications/frp-utility-crossarms", label: "Crossarm application guide" }] },
  { href: "/industries/industrial", title: "Chemical and marine", examples: "Chemical plant walkways and handrails, cooling tower structures, wastewater and desalination gratings, and offshore platforms and floating docks.", products: [{ href: "/products/frp-gratings", label: "Pultruded grating" }, { href: "/products/molded-frp-grating", label: "Molded grating" }, { href: "/products/frp-stair-treads", label: "Stair treads" }, { href: "/products/frp-handrail-systems", label: "Handrails" }] },
  { href: "/industries/construction", title: "Building and construction", examples: "Window profiles for passive-house and low-energy buildings, facade supports and curtain-wall mullions, rooftop platforms, and rebar for concrete in corrosive service.", products: [{ href: "/products/frp-window-frames", label: "Window profiles" }, { href: "/products/frp-rebar", label: "GFRP rebar" }] },
] as const;

export default function WhatIsFrpPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "What Is FRP? Definition, Materials, Properties, and Uses",
    description: pageDescription,
    url: absoluteUrl(pagePath),
    mainEntityOfPage: absoluteUrl(pagePath),
    datePublished: "2026-04-14",
    dateModified: updatedAt,
    inLanguage: "en",
    author: { "@id": "https://www.f1composite.com/#organization" },
    publisher: { "@id": "https://www.f1composite.com/#organization" },
    about: [
      {
        "@type": "Thing",
        name: "Glass Fiber Reinforced Plastic",
        alternateName: [
          "FRP",
          "GFRP",
          "Glass Fiber Reinforced Polymer",
          "Fiberglass Reinforced Plastic",
          "Glass Reinforced Plastic",
        ],
        sameAs: "https://en.wikipedia.org/wiki/Fiber-reinforced_plastic",
      },
      {
        "@type": "Thing",
        name: "Pultrusion",
        sameAs: "https://en.wikipedia.org/wiki/Pultrusion",
      },
      {
        "@type": "Thing",
        name: "Composite material",
        sameAs: "https://en.wikipedia.org/wiki/Composite_material",
      },
    ],
    citation: [
      "ASTM D3917 — Standard Specification for Dimensional Tolerance of Thermosetting Glass-Reinforced Plastic Pultruded Shapes",
      "EN 13706 — Reinforced plastics composites — Specifications for pultruded profiles",
      "ASCE/SEI 74-23 — Load and Resistance Factor Design (LRFD) for Pultruded Fiber Reinforced Polymer (FRP) Structures",
    ],
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "#frp-definition-summary"],
    },
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <PageHeader
        updated={updatedAt}
        tag="FRP Guide"
        title="What is FRP? Definition, materials, properties, and uses"
        description="FRP stands for fiber-reinforced polymer, also called fiber-reinforced plastic (fibre-reinforced plastic in British English). Glass-reinforced FRP is called GFRP or GRP; carbon-reinforced FRP is CFRP. Compare the terminology, composition, properties, applications and design limits before selecting a material."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "What is FRP?" },
        ]}
        actions={{
          primary: {
            label: "Browse FRP Profiles",
            href: "/pultruded-frp-profiles",
          },
          secondary: {
            label: "Request Engineering Review",
            href: "/contact?source=what-is-frp-header&inquiry_type=rfq",
            variant: "secondary",
          },
          note: "Already have dimensions or a drawing? Send the section, quantity, environment, and destination.",
        }}
      />

      <PageNav items={toc} />

      {/* Definition */}
      <PageSection id="definition" title="What is glass fiber reinforced plastic?" tone="white">
        {/* P0: snippet-optimized definition block — targets "frp meaning" / "frp full form" / "frp definition" (GSC 2026-10: pos 4.5–6.3) */}
        <div id="frp-definition-summary" className="max-w-[820px] rounded-card border-l-4 border-l-teal bg-bg2 p-[20px]">
          <p className="text-f16 leading-golden text-t1">
            <strong>FRP meaning and full form:</strong> FRP stands for
            fiber-reinforced polymer, also called fiber-reinforced plastic. It
            is a composite material made from
            reinforcing fibers—most commonly glass—embedded in a polymer
            resin. The fibers provide strength and stiffness, while the resin
            binds and protects them. Glass-fiber FRP is also known as GFRP,
            GRP, or fiberglass-reinforced plastic.
          </p>
        </div>
        <p className="mt-[20px] text-f16 leading-golden text-t2">
          <strong className="text-t1">FRP (fiber reinforced polymer)</strong> is
          a structural composite material that combines two constituents: a
          thermoset polymer resin matrix (polyester, vinyl ester, polyurethane,
          phenolic, or epoxy) and a high-performance fiber reinforcement
          (typically E-glass, also called fiberglass). The fibers carry the
          mechanical load; the resin transfers the load between fibers and
          protects them from the environment.
        </p>
        <p className="mt-[12px] text-f16 leading-golden text-t2">
          The resulting fiberglass reinforced polymer is lighter than aluminum,
          stronger per kilogram than steel, immune to rust, electrically
          non-conductive, and thermally insulating. FRP composites are used
          wherever corrosion, weight, electromagnetic transparency, or thermal
          efficiency is critical — from chemical plant platforms and offshore
          grating to{" "}
          <Link
            href="/products/frp-window-frames"
            className="font-semibold text-teal-text hover:text-teal"
          >
            FRP windows and doors
          </Link>{" "}
          for passive-house buildings and pedestrian bridges.
        </p>
        <p className="mt-[12px] text-f16 leading-golden text-t2">
          When the FRP is produced by the{" "}
          <Link
            href="/technology/pultrusion-process"
            className="font-semibold text-teal-text hover:text-teal"
          >
            pultrusion process
          </Link>
          , it is called <strong className="text-t1">pultruded FRP</strong>. The
          full F1 Composite pultruded product range is documented on the{" "}
          <Link
            href="/pultruded-frp-profiles"
            className="font-semibold text-teal-text hover:text-teal"
          >
            pultruded FRP profiles hub
          </Link>
          .
        </p>
      </PageSection>

      {/* Decision paths: route informational readers to the right commercial next step. */}
      <PageSection id="next-step" title="Turn FRP research into a specification" tone="muted" intro="The right next page depends on whether the geometry is standard, custom, or already defined for quotation. Choose the shortest path to the dimensions, engineering input, or commercial response you need.">
        <ul className="grid gap-[12px] md:grid-cols-3">
          {decisionPaths.map((path) => {
            const cover = ("cover" in path ? path.cover : undefined) ?? coverFor(path.href);
            return cover ? (
              <li key={path.href}>
                <CoverCard href={path.href} cover={cover} title={path.title} text={path.description} action={path.label} sizes="(max-width: 767px) 94vw, 390px" />
              </li>
            ) : null;
          })}
        </ul>
        <nav aria-label="Common FRP products" className="mt-[20px]">
          <p className="text-f14 font-semibold text-t1">Looking for a finished FRP product?</p>
          <ul className="mt-[6px] flex flex-wrap gap-x-[18px] gap-y-[4px]">
            {productShortcuts.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-[36px] items-center text-f14 font-semibold text-teal-text underline underline-offset-4 hover:text-teal">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageSection>

      <PageSection id="frp-vs-fiberglass" title="FRP vs fiberglass: what is the difference?" tone="white">
        <p className="max-w-[860px] text-f16 leading-golden text-t2"><strong className="text-t1">Is FRP the same as fiberglass? Not exactly: fiberglass is FRP made with glass fibers, while FRP is the wider family that also uses carbon, aramid or basalt fibers.</strong> Glass fibers combined with a polymer resin make GFRP, also called GRP. Carbon-fiber reinforced polymer is FRP too, but it is not fiberglass. In a supplier catalog, a fiberglass tube commonly means a finished glass-and-resin composite tube.</p>
        <div className="mt-[24px] grid gap-[12px] md:grid-cols-3">
          {[
            { title: "FRP", text: "Fiber-reinforced polymer (or plastic). The reinforcement and resin must still be specified." },
            { title: "GFRP / GRP", text: "The glass-reinforced part of the FRP family. These names do not set a strength, resin or fire rating." },
            { title: "Fiberglass", text: "May refer to glass fiber itself or a finished composite. Read the product description to identify which." },
          ].map((item) => <div key={item.title} className="rounded-card border border-border-default bg-bg2 p-[20px]"><h3 className="text-f18 font-bold text-t1">{item.title}</h3><p className="mt-[8px] text-f14 leading-golden text-t2">{item.text}</p></div>)}
        </div>
        <h3 className="mt-[32px] text-f18 font-bold text-t1">Buying a fiberglass product?</h3>
        <p className="mt-[8px] max-w-[860px] text-f16 leading-golden text-t2">Match the shape, resin, reinforcement, dimensions and service conditions. A structural tube, solid sheet and pressure pipe need different specifications even when all are described as FRP.</p>
        <ul className="mt-[12px] flex flex-wrap gap-x-[24px] gap-y-[4px] text-f14 font-semibold">
          {[
            { href: "/products/fiberglass-structural-shapes/frp-tube", label: "Fiberglass tubing sizes" },
            { href: "/products/fiberglass-structural-shapes/frp-square-tube", label: "Fiberglass square tube sizes" },
            { href: "/products/fiberglass-sheets", label: "Solid fiberglass sheets" },
          ].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="inline-flex min-h-[44px] items-center text-teal-text hover:underline">
                {link.label} <span aria-hidden="true" className="ml-[4px]">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </PageSection>

      {/* Terminology */}
      <PageSection id="terminology" title="GRP vs FRP: terminology and regional buying language" tone="muted">
        <div className="max-w-[860px] rounded-card border-l-4 border-l-teal bg-white p-[20px]">
          <p className="text-f16 leading-golden text-t2">
            <strong className="text-t1">Same material family, different labels:</strong>{" "}
            glass fiber reinforced plastic is the glass-reinforced subset of
            FRP. GFRP and GRP identify the same glass-and-resin composite, while
            fiberglass can mean either the reinforcement itself or the finished
            product. &ldquo;Polymer&rdquo; is the more precise matrix term; &ldquo;plastic&rdquo;
            remains common in specifications and search.
          </p>
        </div>
        <div className="mt-[20px] grid gap-[12px] md:grid-cols-3">
          {[
            { title: "United States", text: "Supplier catalogs often lead with fiberglass structural shapes or FRP. In material specifications, GFRP makes the glass reinforcement explicit." },
            { title: "United Kingdom & European suppliers", text: "GRP profiles, GRP grating and glass fibre are common English-language terms. GRP sections and fiberglass structural shapes can describe the same glass-reinforced product family." },
            { title: "Australia & India", text: "FRP and GRP appear together in supplier catalogs. Moulded and molded are spelling variants; neither changes the panel construction or its load rating." },
          ].map((item) => (
            <div key={item.title} className="rounded-card border border-border-default bg-white p-[20px]">
              <h3 className="text-f16 font-bold text-t1">{item.title}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-[12px] text-f14 leading-golden text-t2">
          These are naming patterns, not separate material grades. FRP vs GRP grating, FRP vs
          GRP cable tray and FRP vs GRP profiles are the same comparison: a glass-reinforced
          product under two regional names. For a like-for-like quote, match reinforcement,
          resin, dimensions, load case and test requirements.
          Browse our <Link href="/pultruded-frp-profiles" className="font-semibold text-teal-text underline">FRP and GRP profiles</Link>,{" "}
          <Link href="/products/frp-gratings" className="font-semibold text-teal-text underline">pultruded GRP grating</Link> or{" "}
          <Link href="/products/molded-frp-grating" className="font-semibold text-teal-text underline">moulded GRP grating</Link> for product-specific data.
        </p>
        <p className="mt-[12px] text-f12 leading-golden text-t3">
          Examples of supplier terminology:{" "}
          <a href="https://www.strongwell.com/products/structural-shapes-and-plate/" className="underline">Strongwell (US)</a>,{" "}
          <a href="https://fibrolux.com/en/products/grp-profiles/" className="underline">Fibrolux (Europe)</a>,{" "}
          <a href="https://terrafirmaindustries.com.au/frp-grates-products/" className="underline">Terra Firma (Australia)</a> and{" "}
          <a href="https://satyamindia.net/product/frp-grp-grating" className="underline">Satyam (India)</a>.
        </p>
        <p className="mt-[20px] text-f16 leading-golden text-t2">
          The terminology around fiber composites is regional and often
          overlapping. In engineering practice:
        </p>
        <dl className="mt-[12px] divide-y divide-border-default border-y border-border-default">
          <div className="grid gap-[4px] py-[14px] md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:gap-[32px]">
            <dt className="text-f16 font-bold text-t1">FRP</dt>
            <dd className="text-f16 leading-golden text-t2">Fiber Reinforced Polymer. An umbrella term used internationally. Can use glass, carbon, aramid, or basalt fibers.</dd>
          </div>
          <div className="grid gap-[4px] py-[14px] md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:gap-[32px]">
            <dt className="text-f16 font-bold text-t1">GRP / GFRP</dt>
            <dd className="text-f16 leading-golden text-t2">Glass Reinforced Plastic / Glass Fiber Reinforced Polymer (or Plastic). Both identify glass reinforcement; neither describes carbon-fiber FRP. GRP is common in UK and European supplier literature, while Australian and Indian suppliers also use FRP and GRP together.</dd>
          </div>
          <div className="grid gap-[4px] py-[14px] md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:gap-[32px]">
            <dt className="text-f16 font-bold text-t1">Glass fiber reinforced plastic</dt>
            <dd className="text-f16 leading-golden text-t2">the full form of GFRP in specifications that use &ldquo;plastic&rdquo; for the cured resin matrix. It is also written fiberglass reinforced plastic.</dd>
          </div>
          <div className="grid gap-[4px] py-[14px] md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:gap-[32px]">
            <dt className="text-f16 font-bold text-t1">Fiberglass</dt>
            <dd className="text-f16 leading-golden text-t2">Informal North American term. Refers either to the raw E-glass fiber or to the finished glass-FRP composite.</dd>
          </div>
          <div className="grid gap-[4px] py-[14px] md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:gap-[32px]">
            <dt className="text-f16 font-bold text-t1">Composites</dt>
            <dd className="text-f16 leading-golden text-t2">Umbrella term for any material combining two or more constituents. In structural use, usually means continuous-fiber FRP.</dd>
          </div>
          <div className="grid gap-[4px] py-[14px] md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:gap-[32px]">
            <dt className="text-f16 font-bold text-t1">Advanced composites</dt>
            <dd className="text-f16 leading-golden text-t2">Composites with engineered fiber architectures and controlled fiber fractions (≥ 50% by weight). Pultruded FRP profiles qualify.</dd>
          </div>
          <div className="grid gap-[4px] py-[14px] md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:gap-[32px]">
            <dt className="text-f16 font-bold text-t1">Pultruded composites / pultruded profiles</dt>
            <dd className="text-f16 leading-golden text-t2">FRP composites manufactured by the pultrusion process: the focus of F1 Composite.</dd>
          </div>
        </dl>
      </PageSection>

      {/* Components */}
      <PageSection id="components" title="What is inside a pultruded FRP profile?" tone="white">

        <div className="grid gap-[32px] lg:grid-cols-2">
          <div>
            <h3 className="text-f18 font-bold text-t1">Reinforcement (60–70% by weight)</h3>
            <ul className="mt-[12px] space-y-[8px] text-f16 leading-golden text-t2">
              <li>
                <strong className="text-t1">E-glass roving</strong> —
                unidirectional fiber bundles carrying axial load. The dominant
                reinforcement by mass.
              </li>
              <li>
                <strong className="text-t1">Continuous strand mat (CSM)</strong> —
                randomly oriented glass mat that adds transverse strength and
                through-thickness integrity.
              </li>
              <li>
                <strong className="text-t1">Woven roving / biaxial fabric</strong> —
                used in custom profiles requiring balanced in-plane stiffness.
              </li>
              <li>
                <strong className="text-t1">Surfacing veil</strong> — polyester
                or C-glass veil that gives a resin-rich, UV-stable outer
                surface. Typically 0.2–0.4 mm thick.
              </li>
              <li>
                <strong className="text-t1">ECR-glass / carbon / basalt /
                aramid</strong> — optional reinforcements for enhanced corrosion
                resistance, high modulus, or specialty requirements.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-f18 font-bold text-t1">Polymer matrix (30–40% by weight)</h3>
            <ul className="mt-[12px] space-y-[8px] text-f16 leading-golden text-t2">
              <li>
                <strong className="text-t1">Isophthalic polyester</strong> —
                general structural use. Best cost / performance balance.
              </li>
              <li>
                <strong className="text-t1">Vinyl ester</strong> — superior
                chemical, chloride, and hydrolysis resistance. Preferred for
                marine and chemical environments.
              </li>
              <li>
                <strong className="text-t1">Polyurethane (PU)</strong> — higher
                toughness than polyester in many formulations; fast cure; used
                for window profiles and impact-loaded parts.
              </li>
              <li>
                <strong className="text-t1">Phenolic</strong> — low smoke and
                toxicity in fire; used where rail (EN 45545-2) or building fire
                classes govern, with a report for the specified formulation.
              </li>
              <li>
                <strong className="text-t1">Epoxy</strong> — highest mechanical
                properties; specified when tensile or fatigue requirements
                approach steel equivalents.
              </li>
              <li>
                <strong className="text-t1">Additives</strong> — UV stabilizers,
                flame retardants, pigments, internal release agents, and
                heat-activated peroxide initiators for the polyester or vinyl
                ester cure in the die.
              </li>
            </ul>
          </div>
        </div>
      </PageSection>

      <FrpProcessShowcase tone="muted" />

      {/* Pultrusion Process */}
      <PageSection id="pultrusion" title="How pultruded FRP is made" tone="white">
        <p className="text-f16 leading-golden text-t2">
          Pultrusion is a continuous, automated process that produces
          constant-cross-section FRP profiles. Developed in the early 1950s and
          widely commercialized from the 1970s, it is now the dominant manufacturing route
          for structural FRP shapes worldwide.
        </p>

        <ol className="mt-[24px] grid gap-[12px] md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              step: "Creel",
              body: "Dozens to several hundred E-glass roving packages are fed from a creel frame, aligned in the longitudinal direction.",
            },
            {
              step: "Resin impregnation",
              body: "Fibers are pulled through an open resin bath or closed injection chamber, fully wetted with liquid thermoset resin.",
            },
            {
              step: "Pre-former",
              body: "Impregnated fibers pass through guide plates that compact the material into the required cross-section geometry.",
            },
            {
              step: "Heated die",
              body: "The compacted fiber/resin bundle enters a heated steel die (typically 120–180 °C) where the resin cures.",
            },
            {
              step: "Pullers",
              body: "Reciprocating or caterpillar pullers draw the cured profile at 0.3–1.5 m/min, providing the continuous 'pulling' action that names the process.",
            },
            {
              step: "Cut-off",
              body: "A synchronized flying saw cuts profiles to length (6 m standard, or a project cut length) and they are stacked for inspection.",
            },
          ].map((item, index) => (
            <li
              key={item.step}
              className="rounded-card border border-border-default bg-bg2 p-[20px] sm:p-[24px]"
            >
              <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Step {index + 1}</p>
              <h3 className="mt-[4px] text-f18 font-bold text-t1">{item.step}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{item.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-[12px] rounded-card border border-border-default bg-bg2 p-[20px] sm:p-[24px]">
          <h3 className="text-f18 font-bold text-t1">Custom die lead time</h3>
          <p className="mt-[8px] text-f16 leading-golden text-t2">
            From an approved drawing, a new custom profile typically takes{" "}
            {weeks(supplyTerms.newDieLeadTimeWeeks)} to first delivery; design approval comes first, and some steps overlap:
          </p>
          <ul className="mt-[12px] space-y-[4px] text-f16 text-t2">
            {toolingLeadTime.map((row) => (
              <li key={row.step} className="flex justify-between gap-[20px] border-b border-border-default py-[8px]">
                <span>{row.step}</span>
                <span className="font-medium text-t1">{row.duration}</span>
              </li>
            ))}
          </ul>
        </div>
      </PageSection>

      {/* Properties */}
      <PageSection id="properties" title="Mechanical and physical properties of pultruded FRP" tone="muted">
        <p className="text-f16 leading-golden text-t2">
          Typical values for E-glass / isophthalic-polyester pultruded
          structural profiles at 23 °C. Properties are directional — the table
          below gives longitudinal (L) values unless noted. Vinyl ester and
          polyurethane systems can give higher values; compare the datasheet
          for the offered formulation.
        </p>

        <div className="relative mt-[24px] overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[560px] border-collapse text-left text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">Property</th>
                <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">Value</th>
                <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">Test standard</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Density", "1.8–2.1 g/cm³", "—"],
                ["Tensile strength (L)", "240–400 MPa", "ASTM D638"],
                ["Tensile modulus (L)", "17–28 GPa", "ASTM D638"],
                ["Flexural strength (L)", "200–350 MPa", "ASTM D790"],
                ["Flexural modulus (L)", "12–20 GPa", "ASTM D790"],
                ["Compressive strength (L)", "200–300 MPa", "ASTM D695"],
                ["Interlaminar shear strength", "20–30 MPa", "ASTM D2344"],
                ["Barcol hardness", "40–55", "ASTM D2583"],
                ["Coefficient of thermal expansion (L)", "8 × 10⁻⁶ / °C", "ASTM E831"],
                ["Thermal conductivity", "0.3 W/m·K", "ASTM C177"],
                ["Dielectric strength", "≈ 7.9 kV/mm (200 V/mil) reference; laminate- and test-specific", "ASTM D149"],
                ["Water absorption (24 h)", "≤ 0.6%", "ASTM D570"],
                ["Glass fiber content by weight", "60–70%", "ASTM D2584 (burn-off)"],
                ["Dimensional tolerance", "±0.25 mm typical", "EN 13706 / ASTM D3917"],
              ].map(([prop, val, std]) => (
                <tr key={prop} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className="px-[14px] py-[10px] font-semibold text-t1">{prop}</th>
                  <td className="px-[14px] py-[10px] font-medium text-t1">{val}</td>
                  <td className="px-[14px] py-[10px] text-t2">{std}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      {/* Advantages */}
      <PageSection id="advantages" title="Why engineers specify FRP over steel and aluminum" tone="white">
        <div className="grid gap-[12px] md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "75% lighter than steel",
              body: "Density 1.8–2.1 g/cm³ vs 7.85 g/cm³ for steel. Enables manual handling, smaller cranes, and lower freight cost.",
            },
            {
              title: "Does not rust",
              body: "No rust, galvanic corrosion or chloride pitting. The resin is matched to the chemicals in marine, chemical and de-icing-salt service.",
            },
            {
              title: "Electrically non-conductive",
              body: "Published dielectric strength references are around 7.9 kV/mm (200 V/mil) through the thickness; the offered laminate and test set the value. Used for electrical substations, rail insulators, and RF-transparent structures.",
            },
            {
              title: "Thermally insulating",
              body: "Conductivity 0.3 W/m·K — about 1/170 of steel and 1/530 of aluminum. Enables passive-house-grade window systems.",
            },
            {
              title: "Less corrosion maintenance",
              body: "No painting or galvanizing for corrosion protection, which is where FRP gains its lifecycle-cost advantage. Outdoor surfaces rely on a veil and UV-stable resin, and are inspected like any structure.",
            },
            {
              title: "Easy fabrication",
              body: "Cut with carbide blade, drill with diamond bit, connect with stainless bolts or adhesive. No hot work permits, no welding.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-card border border-border-default bg-bg2 p-[20px] sm:p-[24px]"
            >
              <h3 className="text-f18 font-bold text-t1">{item.title}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{item.body}</p>
            </article>
          ))}
        </div>
      </PageSection>

      {/* Limitations */}
      <PageSection id="limitations" title="When FRP is not the right choice" tone="muted">
        <p className="text-f16 leading-golden text-t2">
          FRP is not a universal substitute for steel. Engineering considerations
          that frequently disqualify or complicate a pultruded FRP specification:
        </p>
        <ul className="mt-[20px] space-y-[12px] text-f16 leading-golden text-t2">
          <li>
            <strong className="text-t1">Low elastic modulus.</strong> FRP
            stiffness is ~1/10 of steel. For long-span primary beams, deflection
            often governs. Hybrid FRP–concrete or FRP–steel designs can be the
            right answer for spans beyond 10–12 m.
          </li>
          <li>
            <strong className="text-t1">Creep under sustained load.</strong>
            Polyester-matrix FRP creeps under long-term high stress; design
            standards such as ASCE/SEI 74-23 and CEN/TS 19101:2022 reduce the
            design resistance for permanent loads.
          </li>
          <li>
            <strong className="text-t1">No welding.</strong> Thermoset FRP
            cannot be welded, heated, or bent after manufacture. All
            connections are bolted or adhesive bonded.
          </li>
          <li>
            <strong className="text-t1">Temperature limits.</strong> Isophthalic
            polyester has a heat deflection temperature (HDT) of 90–100 °C.
            Vinyl ester 105–120 °C. Phenolic 140–160 °C. For higher service
            temperatures, specialty resins or alternative materials are needed.
          </li>
          <li>
            <strong className="text-t1">Upfront cost.</strong> Per meter, FRP
            often costs more than carbon steel for the same duty. Lifecycle economics
            favor FRP in corrosive environments, but marginal-environment
            projects may not justify the premium.
          </li>
          <li>
            <strong className="text-t1">UV degradation of resin-starved
            surfaces.</strong> Always specify a surfacing veil and a pigmented
            or UV-stabilized resin for outdoor service, and ask for weathering
            data for the resin system you are buying.
          </li>
        </ul>
      </PageSection>

      {/* Engineering: design checks and the two meanings of "FRP system" */}
      <PageSection id="engineering" title="FRP in engineering: design checks and FRP systems" tone="white">
        <p className="max-w-[860px] text-f16 leading-golden text-t2">
          <strong className="text-t1">&ldquo;FRP system&rdquo; means two different things in engineering.</strong> In
          building and bridge repair it usually refers to externally bonded FRP strengthening: carbon or glass fabric
          and laminates bonded to concrete, designed with ACI 440.2R. In structures and industrial access it refers to
          pultruded FRP members (beams, channels, tubes, grating and handrail) assembled with bolts or adhesive. This
          guide and our products cover the second meaning.
        </p>
        <p className="mt-[16px] max-w-[860px] text-f16 leading-golden text-t2">
          FRP design for pultruded members follows ASCE/SEI 74-23 in the US and CEN/TS 19101:2022 in Europe. Because
          the elastic modulus is about one tenth of steel, deflection and buckling usually govern before strength, so
          start with stiffness: check the span against an allowable-load chart, then confirm the section in a
          calculator before detailing connections.
        </p>
        <ul className="mt-[12px] flex flex-wrap gap-x-[24px] gap-y-[4px] text-f14 font-semibold">
          {[
            { href: "/frp-span-tables", label: "FRP span tables for I-beams, channels and tubes" },
            { href: "/frp-profile-calculator", label: "FRP beam and section calculator" },
          ].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="inline-flex min-h-[44px] items-center text-teal-text hover:underline">
                {link.label} <span aria-hidden="true" className="ml-[4px]">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </PageSection>

      {/* Standards */}
      <PageSection id="standards" title="FRP composites: key standards and certification" tone="muted">
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[560px] border-collapse text-left text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">Standard</th>
                <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">Scope</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["ISO 9001", "Quality management system standard. ISO 9001:2026 was published in September 2026; ISO 9001:2015 certificates remain valid during the transition to September 2029. Ask any supplier for the certificate holder, number, edition and scope; F1's certificate is available on request."],
                ["EN 13706-1/2/3", "European pultruded profile standard. Defines structural grades E17 and E23, test methods, and classification."],
                ["ASTM D3917", "Standard specification for dimensional tolerance of thermosetting glass-reinforced plastic pultruded shapes."],
                ["ASTM D638 / D790 / D695 / D2344", "Test methods for tensile, flexural, compressive, and interlaminar shear properties."],
                ["ASCE/SEI 74-23", "Load and Resistance Factor Design (LRFD) for Pultruded FRP Structures (United States)."],
                ["CEN/TS 19101:2022", "Design of fibre-polymer composite structures (Europe). Successor to the 1996 EUROCOMP Design Code; Eurocode parts are in development."],
                ["ASTM E84 / BS 476", "Fire: surface burning characteristics and fire tests on building materials."],
                ["EN 45545-2", "Fire: fire protection on railway rolling stock."],
                ["AS 4586", "Slip resistance classification for pedestrian surface materials (gratings)."],
                ["PHI (Passive House Institute)", "Thermal performance certification for fenestration systems."],
                ["DNV / Lloyd's Register", "Marine certification for offshore structural FRP."],
              ].map(([std, scope]) => (
                <tr key={std} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className="whitespace-nowrap px-[14px] py-[10px] font-semibold text-t1">{std}</th>
                  <td className="px-[14px] py-[10px] leading-golden text-t2">{scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
              {/* Soft-gated download: the PDF is public (also linked from /resources/downloads);
            the e-mail creates an inquiry through the shared /api/contact pipeline. */}
        <div className="mt-[24px] max-w-[640px]">
          <GuideDownloadGate
            fileHref="/downloads/f1composite-frp-profile-design-manual-2026-rev-b.pdf"
            fileLabel="FRP Profile Design Manual (DOC-PF-2026-EN Rev. B)"
            fileDescription="46-page engineering reference: the E23 laminate beside the EN 13706 minimums, section properties of all 114 catalog sizes, allowable-load tables to the published design basis, application guides, durability by resin formulation, fabrication and inspection."
            source="what-is-frp-guide-download"
          />
        </div>
</PageSection>

      {/* Applications */}
      <PageSection id="applications" title="Where advanced FRP composites are specified" tone="white">
        <ul className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[16px]">
          {applicationGroups.map((group) => (
            <li key={group.href}>
              <CoverCard
                href={group.href}
                cover={industryCovers[group.href]}
                title={group.title}
                text={group.examples}
                action="Explore the applications"
                sizes="(max-width: 639px) 94vw, (max-width: 1023px) 46vw, 290px"
                footer={
                  <ul className="flex flex-wrap gap-x-[16px] gap-y-[2px] border-t border-border-default px-[18px] py-[8px] sm:px-[20px]">
                    {group.products.map((product) => (
                      <li key={product.href}>
                        <Link href={product.href} className="inline-flex min-h-[36px] items-center text-f14 font-semibold text-t2 underline decoration-border-default underline-offset-4 hover:text-teal-text">
                          {product.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                }
              />
            </li>
          ))}
        </ul>

        <p className="mt-[24px] max-w-[860px] text-f16 leading-golden text-t2">
          For a deeper overview by industry, see the{" "}
          <Link href="/industries" className="font-semibold text-teal-text hover:text-teal">
            industries
          </Link>{" "}
          section. For live case studies including before/after weight, cost,
          and delivered lead-time data, see our{" "}
          <Link href="/case-studies" className="font-semibold text-teal-text hover:text-teal">
            case studies
          </Link>
          .
        </p>
      </PageSection>

      <PageSection id="faq" title="Frequently asked questions" tone="muted">
        <FAQList items={faqItems} />
        <p className="mt-[20px] text-f16 leading-golden text-t2">
          For glass fibers, insulation and resin-bonded profiles, read{" "}
          <Link href="/resources/blog/frp-fire-resistance-ratings-guide" className="font-semibold text-teal-text hover:underline">
            Does fiberglass burn? Fire behavior and test ratings
          </Link>.
        </p>
      </PageSection>

      <ArticleCitationBlock variant="standalone" {...citation} />
      <RelatedLinks background="bg2"
        groups={[
          {
            title: "Keep reading",
            links: [
              { href: "/resources/blog/fiberglass-reinforced-plastic", label: "Fiberglass reinforced plastic guide" },
              { href: "/resources/blog/frp-material", label: "FRP material selection guide" },
              { href: "/resources/blog/frp-meaning", label: "FRP full form and meaning" },
              { href: "/resources/glossary", label: "FRP and pultrusion glossary" },
            ],
          },
          {
            title: "Technology",
            links: [
              { href: "/technology/pultrusion-process", label: "The pultrusion process explained" },
              { href: "/technology/pultrusion-resin-systems", label: "Pultrusion resin systems" },
              { href: "/technology/pultruded-profile-performance", label: "Pultruded profile performance" },
              { href: "/technology/frp-vs-traditional-materials", label: "FRP vs steel and aluminum" },
              { href: "/technology/industrial-handrail-systems", label: "Industrial handrail systems" },
              { href: "/resources/technical-data", label: "Technical data" },
              { href: "/resources/design-guides", label: "Design guides" },
            ],
          },
          {
            title: "Products and tools",
            links: [
              { href: "/pultruded-frp-profiles", label: "All pultruded FRP profiles" },
              { href: "/products/custom-pultruded-profiles", label: "Custom pultruded profiles" },
              { href: "/frp-profile-calculator", label: "FRP profile calculator" },
              { href: "/resources/frp-windows-guide", label: "FRP windows buyer guide" },
              { href: "/resources/downloads", label: "Catalogs and test reports" },
            ],
          },
        ]}
      />

      <InnerCTA title="Talk to our FRP engineers about your project" advisorPrompt={prefillForWhatIsFRP()} />
    </>
  );
}
