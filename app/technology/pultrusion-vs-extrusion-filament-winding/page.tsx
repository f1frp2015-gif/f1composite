import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import InnerCTA from "@/components/sections/InnerCTA";
import ArticleCitationBlock from "@/components/sections/ArticleCitationBlock";
import RelatedLinks from "@/components/sections/RelatedLinks";
import { FAQList } from "@/components/ui/FAQ";
import JsonLd from "@/components/seo/JsonLd";
import { ProcessTrio } from "@/components/sections/ConceptAnimations";
import Figure from "@/components/ui/Figure";
import { buildPageMetadata, absoluteUrl, orgRef, personRef, websiteRef } from "@/lib/seo";
import { citationMetaTags } from "@/lib/citation";

const pageTitle = "Pultrusion vs Extrusion vs Filament Winding";
const pageDescription =
  "Pultrusion vs extrusion vs filament winding: process, fiber orientation, achievable shapes, and mechanical properties compared for FRP and plastic profiles.";
const pagePath = "/technology/pultrusion-vs-extrusion-filament-winding";
const publishedAt = "2026-07-03";
const updatedAt = "2026-11-19";
const authorName = "Haifeng Gong, Ph.D.";
const reviewedBy = "Yifan Liu, Application Engineer";
const referencedStandards = ["ASTM D3917", "ASTM D638", "ASTM D2996"];

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: pageTitle,
    description: pageDescription,
    path: pagePath,
    image: `${pagePath}/opengraph-image`,
  }),
  other: citationMetaTags({ title: pageTitle, authorName, publishedAt }),
};

interface CompRow {
  property: string;
  pultrusion: string;
  extrusion: string;
  filamentWinding: string;
}

const comparisonData: CompRow[] = [
  {
    property: "Reinforcement",
    pultrusion: "Continuous fiber (E-glass, carbon, aramid), pulled through the die",
    extrusion: "None, or short/chopped fiber filler dispersed in the melt",
    filamentWinding: "Continuous fiber, wound onto a rotating mandrel at a controlled angle",
  },
  {
    property: "Matrix material",
    pultrusion: "Thermoset resin (polyester, vinyl ester, PU, phenolic): cures in the die",
    extrusion: "Thermoplastic (PVC, ABS, nylon) or a heated aluminum billet: cools and solidifies after the die",
    filamentWinding: "Thermoset resin (epoxy, vinyl ester): cures on or off the mandrel",
  },
  {
    property: "Fiber orientation",
    pultrusion: "Primarily longitudinal (0°), plus optional multi-axial mat for cross-strength",
    extrusion: "None (unreinforced) or randomly dispersed short fiber",
    filamentWinding: "Helical / hoop-dominant, angle set by the winding pattern",
  },
  {
    property: "Achievable shapes",
    pultrusion: "Open or closed constant cross-section: I-beam, channel, angle, tube, flat bar, rod",
    extrusion: "Constant cross-section, open or closed, typically thin-wall",
    filamentWinding: "Hollow, rotationally symmetric shapes: pipe, tank, pressure vessel",
  },
  {
    property: "Continuous open sections (I-beam, channel, angle)?",
    pultrusion: "Yes. This is pultrusion's core capability",
    extrusion: "Yes, in aluminum or rigid PVC, but without continuous-fiber reinforcement",
    filamentWinding: "No: winding a fiber tow onto a mandrel cannot produce an open section",
  },
  {
    property: "Longitudinal tensile strength (typical)",
    pultrusion: "240–400 MPa for E-glass/polyester structural profiles (higher in unidirectional rods), directional along the pull axis",
    extrusion: "35–55 MPa for unreinforced rigid PVC; higher with short-glass fill, still well below continuous-fiber FRP",
    filamentWinding: "Very high in the hoop/wind direction; low axially unless dedicated axial fiber is added",
  },
  {
    property: "Typical products",
    pultrusion: "Structural profiles, gratings, window/door frames, cable tray, crossarms",
    extrusion: "PVC/aluminum window and door frames, aluminum extrusions, plastic tubing",
    filamentWinding: "FRP pressure pipe, chemical storage tanks, pressure vessels",
  },
];

const faqs = [
  {
    question: "Is pultrusion the same as extrusion?",
    answer:
      "No. Both processes push or pull material through a shaping die to produce a constant cross-section, which is why the names sound similar, but the material physics are different. Pultrusion pulls continuous fiber reinforcement through a resin bath and then a heated die, where a thermoset resin cures into a rigid, fiber-reinforced composite. Extrusion pushes a heated thermoplastic (or a thermoplastic with short/chopped fiber filler) through a die under pressure, then cools it to solidify. There is no continuous fiber running the length of the part. The result: pultruded FRP achieves substantially higher longitudinal tensile strength and stiffness-to-weight than an extruded plastic profile of the same cross-section.",
  },
  {
    question: "Can extrusion produce the same structural shapes as pultrusion?",
    answer:
      "Aluminum and rigid PVC extrusion can produce visually similar open shapes: I-beams, channels, angles, window frames. The limitation is material, not geometry: without continuous fiber reinforcement, an extruded profile's longitudinal strength and stiffness are governed by the base material alone (aluminum's modulus, or unreinforced/short-fiber-filled thermoplastic's much lower strength). For corrosion-critical environments or electrical/thermal insulation requirements, pultruded FRP can outperform extruded alternatives at a comparable or lighter cross-section; aluminum remains stiffer, so long spans need a deflection check.",
  },
  {
    question: "Why can't filament winding make an I-beam or channel?",
    answer:
      "Filament winding wraps a resin-wetted fiber tow around a rotating mandrel. The mandrel geometry has to allow the finished part to be removed or dissolved after cure, which restricts the process to hollow, rotationally symmetric shapes: pipes, tanks, pressure vessels. There is no mandrel geometry that produces an open cross-section like an I-beam or channel, so filament winding and pultrusion serve different shape families rather than competing on the same part.",
  },
  {
    question: "Which process gives the highest fiber-direction strength?",
    answer:
      "It depends on the load path the part needs to carry, not on one process being universally \"stronger.\" Pultrusion's unidirectional roving gives the highest longitudinal (0°) strength for open, beam-like sections under bending or axial load. Filament winding's helical and hoop windings give the highest circumferential strength for pressure vessels and pipe under internal pressure. Choosing between them starts from the part's actual loading, not the process in isolation.",
  },
  {
    question: "Does F1 Composite manufacture filament-wound products?",
    answer:
      "No. F1 Composite specializes in pultrusion: continuous, constant-cross-section structural profiles, gratings, and fenestration systems (I-beams, channels, angles, tubes, flat bars, rods, and custom sections). We do not filament-wind pipe or pressure vessels, and we do not pretend otherwise. If a project needs a filament-wound tank or large-diameter pressure pipe, that requires a different specialist process; our custom pultrusion capability covers open and closed constant-cross-section geometries instead.",
  },
];

export default function PultrusionVsExtrusionFilamentWindingPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${absoluteUrl(pagePath)}#article`,
    headline: pageTitle,
    description: pageDescription,
    url: absoluteUrl(pagePath),
    mainEntityOfPage: absoluteUrl(pagePath),
    image: absoluteUrl(`${pagePath}/opengraph-image`),
    datePublished: publishedAt,
    dateModified: updatedAt,
    isPartOf: websiteRef,
    author: personRef(authorName),
    editor: personRef(reviewedBy),
    publisher: orgRef,
    about: [
      { "@type": "Thing", name: "Pultrusion" },
      { "@type": "Thing", name: "Plastic extrusion" },
      { "@type": "Thing", name: "Filament winding" },
    ],
    citation: [
      ...referencedStandards,
      "https://www.addcomposites.com/learn/course/filament-winding",
      "https://www.addcomposites.com/learn/course/afp",
    ],
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <PageHeader
        tag="Manufacturing Process Comparison"
        title="Pultrusion vs extrusion vs filament winding"
        description="Three continuous composite/plastic manufacturing processes are often confused because they all push or pull material through a die or mandrel. Here's how they actually differ, and which shapes each one can and cannot make."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Technology", href: "/technology" },
          { label: "Pultrusion vs Extrusion vs Filament Winding" },
        ]}
      />
      <PageNav items={[{ id: "short-answer", label: "Short answer" }, { id: "process-comparison", label: "Comparison" }, { id: "pultrusion-vs-extrusion", label: "Extrusion" }, { id: "pultrusion-vs-filament-winding", label: "Filament winding" }, { id: "faq", label: "FAQ" }]} />


      <PageSection id="short-answer" title="Same-sounding names, three different shape and property envelopes" tone="white">
        <p className="text-f16 leading-golden text-t2">
          Pultrusion, extrusion, and filament winding are all continuous manufacturing processes that shape material by moving it through (or around) a tool. That surface similarity is where the resemblance ends. Pultrusion pulls continuous fiber through a heated die to make open or closed constant-cross-section structural profiles. Extrusion pushes a thermoplastic melt through a die to make thin-wall profiles with no continuous fiber reinforcement. Filament winding wraps continuous fiber around a rotating mandrel to build hollow, rotationally symmetric shapes like pipe and tanks, geometrically incapable of producing an open section such as an I-beam.
        </p>
        <p className="mt-[12px] text-f16 leading-golden text-t2">
          Confusing the three usually happens at the RFQ stage: a buyer searches for &ldquo;pultruded pipe&rdquo; when what they actually need is a filament-wound pressure pipe, or specifies &ldquo;extruded FRP&rdquo; when the intent is a pultruded structural section. Getting the process right up front avoids quoting delays and, more importantly, avoids a fabricator accepting an order they cannot physically produce.
        </p>
        <div className="mt-[20px] max-w-[860px]">
          <Figure
            number={1}
            title="Pulled, pushed, wound"
            caption={<>The verb is the whole difference: pultrusion <strong>pulls</strong> continuous fibers through a die (structural, constant section), extrusion <strong>pushes</strong> molten plastic (no continuous reinforcement), and filament winding <strong>wraps</strong> fibers around a mandrel (hollow shapes).</>}
          >
            <ProcessTrio bare />
          </Figure>
        </div>
      </PageSection>

      <PageSection id="process-comparison" title="Side-by-side: pultrusion, extrusion, and filament winding" tone="muted">
        <p className="text-f16 leading-golden text-t2">
          Property ranges are representative figures for typical material combinations in each process (E-glass/polyester pultrusion, rigid PVC or aluminum extrusion, E-glass/epoxy filament winding). They are not a single-product datasheet.
        </p>
        <div className="relative mt-[20px] overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[900px] border-collapse text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className="px-[14px] py-[8px] text-left font-semibold text-t1">Property</th>
                <th scope="col" className="bg-teal-bg2 px-[14px] py-[8px] text-left font-semibold text-teal-text">Pultrusion</th>
                <th scope="col" className="px-[14px] py-[8px] text-left font-semibold text-t1">Extrusion</th>
                <th scope="col" className="px-[14px] py-[8px] text-left font-semibold text-t1">Filament winding</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row) => (
                <tr key={row.property} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className="px-[14px] py-[10px] text-left font-semibold text-t1">{row.property}</th>
                  <td className="bg-teal-bg px-[14px] py-[10px] text-t1">{row.pultrusion}</td>
                  <td className="px-[14px] py-[10px] text-t2">{row.extrusion}</td>
                  <td className="px-[14px] py-[10px] text-t2">{row.filamentWinding}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection id="pultrusion-vs-extrusion" title="Same die concept, different material physics" tone="white">
        <p className="text-f16 leading-golden text-t2">
          Both processes force material through a fixed-geometry die to produce a constant cross-section. This is why the two get confused, and why &ldquo;pull&rdquo; and &ldquo;extrusion&rdquo; were combined to name pultrusion in the first place. The difference is what goes into the die. Pultrusion pulls continuous fiber roving through a resin bath and then the heated die, where the thermoset resin cures irreversibly. Extrusion pushes a thermoplastic melt (with no continuous fiber, or only short/chopped fiber filler) through the die and cools it to solidify: a reversible physical change, which is also why extruded thermoplastics can be reground and re-extruded, while cured thermoset FRP cannot.
        </p>
        <p className="mt-[12px] text-f16 leading-golden text-t2">
          The practical consequence for a specifying engineer: an extruded aluminum or PVC profile and a pultruded FRP profile can look identical on a drawing, but they are not interchangeable on load-bearing, corrosion, or electrical-insulation performance. Aluminum extrusion is genuinely strong and stiff (see the{" "}
          <Link href="/technology/frp-vs-traditional-materials" className="text-teal-text hover:underline">
            full FRP vs aluminum property comparison
          </Link>
          ) but conducts electricity and heat and corrodes in coastal/chemical environments. Unreinforced or short-fiber-filled thermoplastic extrusions are lighter-duty still, and are chosen for cost and formability rather than structural performance.
        </p>
      </PageSection>

      <PageSection id="pultrusion-vs-filament-winding" title="Open sections vs hollow rotational shapes" tone="muted">
        <p className="text-f16 leading-golden text-t2">
          Pultrusion and filament winding both lay continuous fiber into a thermoset matrix, so the raw materials can be nearly identical: the difference is entirely in the tooling geometry and fiber path. Pultrusion pulls fiber lengthwise through a stationary die, which is why it can produce open sections (I-beams, channels, angles) as easily as closed ones (tubes, rods). Filament winding wraps fiber around a rotating mandrel at a controlled helix or hoop angle, which only works for hollow, axisymmetric parts that can be slid or dissolved off the mandrel after cure: pipe, tanks, and pressure vessels.
        </p>
        <p className="mt-[12px] text-f16 leading-golden text-t2">
          This is a hard geometric boundary, not a cost or quality trade-off: no amount of tooling investment lets filament winding produce an I-beam, and pultrusion cannot economically produce a large-diameter pressure vessel with hoop-dominant fiber orientation. F1 Composite&rsquo;s process is pultrusion; see{" "}
          <Link href="/technology/pultrusion-process" className="text-teal-text hover:underline">
            how our pultrusion lines work
          </Link>{" "}
          and our{" "}
          <Link href="/products/custom-pultruded-profiles" className="text-teal-text hover:underline">
            custom pultrusion capability
          </Link>{" "}
          for open and closed constant-cross-section geometries.
        </p>
        <p className="mt-[12px] text-f16 leading-golden text-t2">
          When a part instead requires helical or hoop-dominant winding on a mandrel, or variable-angle fiber steering across curved surfaces, see Addcomposites&rsquo; open engineering modules on{" "}
          <a
            href="https://www.addcomposites.com/learn/course/filament-winding"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-text hover:underline"
          >
            Filament Winding
          </a>{" "}
          and{" "}
          <a
            href="https://www.addcomposites.com/learn/course/afp"
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-text hover:underline"
          >
            Automated Fiber Placement (AFP)
          </a>{" "}
          for winding-angle kinematics, mandrel extraction, and tow-steering path planning.
        </p>
      </PageSection>

      <PageSection id="faq" title="Frequently asked questions" tone="white">
        <FAQList items={faqs} />
        <ArticleCitationBlock title={pageTitle} path={pagePath} authorName={authorName} publishedAt={publishedAt} />
      </PageSection>

      <RelatedLinks background="bg2"
        groups={[
          {
            title: "Composite manufacturing processes",
            links: [
              { href: "/technology/pultrusion-process", label: "How pultrusion works" },
              { href: "/technology/frp-vs-traditional-materials", label: "FRP vs steel, aluminum, timber, concrete" },
              { href: "/resources/glossary#extrusion-plastics", label: "Glossary: Extrusion (plastics)" },
              { href: "/resources/glossary#filament-winding", label: "Glossary: Filament winding" },
              { href: "/resources/blog/vacuum-infusion", label: "Vacuum infusion and where it meets pultrusion" },
              { href: "/resources/blog/large-diameter-fiberglass-pipe", label: "Large-diameter fiberglass pipe: winding, casting and stiffness" },
            ],
          },
          {
            title: "F1 Composite capabilities",
            links: [
              { href: "/products/custom-pultruded-profiles", label: "Custom pultrusion services" },
              { href: "/products/fiberglass-structural-shapes", label: "Standard pultruded profiles" },
              { href: "/technology/quality-testing", label: "Quality & testing standards" },
              { href: "/pultruded-frp-profiles", label: "Pultruded FRP profiles hub" },
            ],
          },
          {
            title: "Deeper reading",
            links: [
              { href: "/resources/glossary", label: "Full pultrusion glossary" },
              { href: "/resources/how-to-choose-frp-pultrusion-supplier", label: "How to choose a pultrusion supplier" },
              { href: "/technology/china-alternative-to-strongwell-fiberline-exel", label: "China alternative to Strongwell / Exel" },
            ],
          },
        ]}
      />

      <InnerCTA title="Need a pultruded profile engineered to your load case?" />
    </>
  );
}
