import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import InnerCTA from "@/components/sections/InnerCTA";
import RelatedLinks from "@/components/sections/RelatedLinks";
import { FAQList } from "@/components/ui/FAQ";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, absoluteUrl, orgRef, websiteRef } from "@/lib/seo";
import { company } from "@/content/data/company";

const pagePath = "/technology/china-alternative-to-tencom-creative-pultrusions-windows";

export const metadata: Metadata = buildPageMetadata({
  title: "China Alternative to Tencom & Creative Pultrusions Windows",
  description:
    "F1-THERM pultruded fiberglass window profiles, a China alternative to Tencom, Creative Pultrusions and Inline: PHI-certified 90 series, test reports on request.",
  path: pagePath,
});

const comparisonRows: Array<{ dimension: string; f1: string; incumbents: string }> = [
  {
    dimension: "Window-profile specialization",
    f1: "Dedicated fenestration line (F1-THERM): nine window and door series from 50 to 140 mm, with frame, sash, mullion, transom and glazing-bead profiles",
    incumbents: "Tencom and Creative Pultrusions offer window-related pultrusions (such as Tencom's window reinforcements) within broader custom-pultrusion programs; Inline pultrudes its own lineals for the finished windows and doors it sells",
  },
  {
    dimension: "Resin systems for window profiles",
    f1: "Polyurethane (GFRP-PU) across the window and door series",
    incumbents: "Typically polyester / vinyl ester lineals; PU offerings vary by manufacturer",
  },
  {
    dimension: "Thermal certification",
    f1: "PHI component certificate 2491wi03: Uw 0.78 W/m²·K, phB efficiency class for the cool-temperate climate zone",
    incumbents: "Varies by system; certification is usually carried by the window fabricator, not the profile supplier",
  },
  {
    dimension: "Unit-level testing",
    f1: "EN 14351-1 (CE) and NAFS (AAMA/WDMA/CSA 101/I.S.2/A440) test reports on request for finished units",
    incumbents: "Profile suppliers generally leave unit testing to the fabricator",
  },
  {
    dimension: "Dimensional consistency",
    f1: "ASTM D3917 tolerances, batch mill certificates, co-pultruded gasket channels for repeatable seal fit",
    incumbents: "Established pultruders hold comparable tolerances; verify per supplier and per die",
  },
  {
    dimension: "Supply models",
    f1: "Profile sets for fabricators, or complete factory-assembled, glazed units",
    incumbents: "Primarily custom profile supply (Tencom, Creative); Inline sells finished windows and doors in North America",
  },
  {
    dimension: "Sourcing model",
    f1: `Direct from the manufacturing factory, FOB or DDP export to ${company.exportCountries} countries`,
    incumbents: "North-America-centric supply; export reach varies",
  },
];

const faqItems = [
  {
    question: "Is there a China-based alternative to Tencom fiberglass window profiles?",
    answer:
      "Yes. F1 Composite's F1-THERM fenestration line is a China-based alternative to Tencom's custom fiberglass pultrusions for windows, such as window reinforcements and lineals. F1 pultrudes the full window profile set (frame, sash, mullion, transom and glazing bead across nine series from 50 to 140 mm) with co-pultruded EPDM gasket channels, and supplies either the profiles alone for local fabrication or complete factory-assembled units. Profiles are held to ASTM D3917 dimensional tolerances with batch mill certificates, and the 90-series system carries PHI component certificate 2491wi03 (Uw 0.78 W/m²·K).",
  },
  {
    question: "How does F1 Composite compare with Creative Pultrusions and Inline Fiberglass on window profiles?",
    answer:
      "Creative Pultrusions (part of Creative Composites Group, USA) and Inline Fiberglass (Canada) are established, capable manufacturers of fiberglass window lineals. F1 Composite supplies to the same pultrusion fundamentals (continuous E-glass reinforcement, thermoset matrix, heated-die forming) with two differences in emphasis: a dedicated fenestration system (rather than lineals within a broader custom program) that includes polyurethane-resin 90-series profiles certified by PHI at the phB efficiency class for the cool-temperate climate zone, and a factory-direct export model on FOB or DDP terms rather than North-America-centric distribution.",
  },
  {
    question: "How consistent are Chinese pultruded window profiles across production runs?",
    answer:
      "Consistency is a fair concern when qualifying any new pultrusion supplier, and it should be verified with data rather than promised. F1 Composite holds window profiles to ASTM D3917 dimensional tolerances, issues mill test certificates per production batch, and pultrudes gasket channels co-continuously with the profile so seal fit does not drift between runs. For qualification, we support third-party inspection (SGS/BV), pre-shipment dimensional reports against the die drawing, and staged orders (a first article run, then production volumes) so a fabricator can verify run-to-run repeatability on their own equipment before committing.",
  },
  {
    question: "What certifications back F1's window profiles compared to North American suppliers?",
    answer:
      "The 90-series frame holds PHI component certificate 2491wi03 (whole-window Uw 0.78 W/m²·K, phB efficiency class for the cool-temperate climate zone). EN 14351-1 (CE marking) and NAFS (AAMA/WDMA/CSA 101/I.S.2/A440) test reports are provided on request for the configuration you specify. Profile properties are characterized to EN ISO 10077-2 for thermal simulation. Most North American lineal suppliers leave unit-level certification to the window fabricator; F1 can supply finished units, or profiles plus the simulation data a fabricator needs for its own certification.",
  },
  {
    question: "Why source fiberglass window profiles from China instead of a North American pultruder?",
    answer:
      "The argument is comparable specifications at factory-direct prices, plus system depth: nine window and door series (50–140 mm frame depths) in polyurethane-resin profiles from one supplier, the PHI component certificate with EN 14351-1 and NAFS test reports on request, and export on FOB or DDP terms with duty itemized. For fabricators, that means one qualified source for the whole window system rather than assembling lineals, gaskets, and simulation data from separate suppliers. North American pultruders remain the right choice where local content rules, short freight, or existing die ownership dominate the decision.",
  },
];

export default function ChinaAlternativeWindowsPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${absoluteUrl(pagePath)}#article`,
    headline: "China Alternative to Tencom & Creative Pultrusions Windows",
    description:
      "F1-THERM pultruded fiberglass window profiles, a China alternative to Tencom, Creative Pultrusions and Inline: PHI-certified 90 series, test reports on request.",
    url: absoluteUrl(pagePath),
    mainEntityOfPage: absoluteUrl(pagePath),
    inLanguage: "en",
    isPartOf: websiteRef,
    author: orgRef,
    publisher: orgRef,
    about: ["FRP window frames", "GFRP-PU pultrusion", "PHI 2491wi03", "F1-THERM"],
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <PageHeader
        tag="Comparison · F1-THERM"
        title="China alternative to Tencom, Creative Pultrusions & Inline window profiles"
        description="F1-THERM is a factory-direct alternative from China to the established North American fiberglass window lineal suppliers. It has a PHI component certificate, EN 14351-1 and NAFS test reports on request, and is sold as profile sets or finished units."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Technology", href: "/technology" },
          { label: "China Alternative — Window Profiles" },
        ]}
      />
      <PageNav items={[{ id: "positioning", label: "Positioning" }, { id: "side-by-side", label: "Side by side" }, { id: "faq", label: "FAQ" }]} />

      {/* Positioning intro */}
      <PageSection id="positioning" title="Same pultrusion fundamentals, a deeper window system, factory-direct" tone="white">
        <p className="text-f16 leading-golden text-t2">
          Tencom (Ohio, USA), Creative Pultrusions (part of Creative Composites Group, USA),
          and Inline Fiberglass (Toronto, Canada) are the names North American window
          fabricators know for pultruded fiberglass lineals. They are capable manufacturers,
          and they work from the same physics that{" "}
          <Link href="/products/frp-window-frames" className="font-semibold text-teal-text hover:text-teal">
            F1 Composite&apos;s fiberglass window profiles
          </Link>{" "}
          are built on: continuous E-glass reinforcement in a thermoset matrix,
          conductivity ≈ 0.3 W/m·K, and the dimensional stability that lets a
          frame move with its glass instead of against it.
        </p>
        <p className="mt-[12px] text-f16 leading-golden text-t2">
          Fabricators usually look at a China-made alternative for system depth
          and route to market rather than for the material itself. F1 supplies
          nine window and door series (50–140 mm frame depths) in{" "}
          <Link href="/technology/polyurethane-pultrusion-windows" className="font-semibold text-teal-text hover:text-teal">
            polyurethane (GFRP-PU) profiles
          </Link>
          . The 90 series holds a PHI component
          certificate, EN 14351-1 and NAFS test reports are available on request,
          and everything ships factory-direct on FOB or DDP terms. You can buy
          profiles for your own fabrication line or complete factory-assembled units.
        </p>
      </PageSection>

      {/* Comparison table */}
      <PageSection id="side-by-side" title="F1-THERM vs the North American lineal suppliers" tone="muted">
        <p className="text-f16 leading-golden text-t2">
          A fair, specification-level comparison. Where a competitor detail varies by program
          or die, it is described rather than asserted: verify per supplier during
          qualification.
        </p>

        <div className="relative mt-[20px] overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">Dimension</th>
                <th scope="col" className="bg-teal-bg2 px-[14px] py-[8px] font-semibold text-teal-text">F1 Composite (F1-THERM)</th>
                <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">Tencom · Creative Pultrusions · Inline</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.dimension} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className="px-[14px] py-[12px] font-semibold text-t1">{row.dimension}</th>
                  <td className="bg-teal-bg px-[14px] py-[12px] font-medium text-t1">{row.f1}</td>
                  <td className="px-[14px] py-[12px] text-t2">{row.incumbents}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-[20px] text-f14 text-t3">
          For the frame-material comparison behind these systems, see{" "}
          <Link href="/technology/frp-vs-aluminum-windows" className="font-semibold text-teal-text hover:text-teal">
            FRP vs aluminum
          </Link>{" "}
          and{" "}
          <Link href="/technology/frp-vs-pvc-windows" className="font-semibold text-teal-text hover:text-teal">
            FRP vs PVC window frames
          </Link>
          .
        </p>
      </PageSection>

      <PageSection id="faq" title="Frequently asked questions" tone="white">
        <FAQList items={faqItems} />
      </PageSection>

      <RelatedLinks
        groups={[
          {
            title: "Products",
            links: [
              { href: "/products/frp-window-frames", label: "Fiberglass windows and doors, 50–140 mm" },
              { href: "/products/window-door-profiles", label: "Window and door profiles for fabricators" },
            ],
          },
          {
            title: "Evidence and tools",
            links: [
              { href: "/technology/quality-testing", label: "Quality testing (EN 13706 / ASTM)" },
              { href: "/resources/technical-data", label: "Technical data and test reports" },
              { href: "/technology/frp-u-value-calculator", label: "Window U-value calculator" },
            ],
          },
          {
            title: "Guides",
            links: [
              { href: "/technology/polyurethane-pultrusion-windows", label: "Polyurethane pultrusion windows (GFRP-PU)" },
              { href: "/regions/frp-passive-house-windows-canada", label: "FRP passive house windows for Canada" },
            ],
          },
        ]}
      />

      <InnerCTA title="Qualifying a window-profile supplier? Send your die drawing or spec for a like-for-like quote." />
    </>
  );
}
