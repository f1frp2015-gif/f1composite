import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import ToolSection from "@/components/layout/ToolSection";
import InnerCTA from "@/components/sections/InnerCTA";
import RelatedLinks from "@/components/sections/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import { FAQList } from "@/components/ui/FAQ";
import NafsPerformanceGradeCalculator from "@/components/tools/NafsPerformanceGradeCalculator";
import { CANADA_LOCATIONS } from "@/lib/fenestration/canadaClimate";
import { PG_STEPS } from "@/lib/fenestration/nafsCanada";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { pageDates } from "@/content/data/pageDates";

const pagePath = "/tools/nafs-performance-grade-calculator";
const updatedAt = pageDates[pagePath];
const pageDescription =
  "NAFS performance grade, design pressure, water test pressure and air leakage level for windows and doors at 680 Canadian locations, per CSA A440S1 and the NBC.";

export const metadata: Metadata = buildPageMetadata({
  title: "NAFS Performance Grade Calculator for Canada | CSA A440S1",
  description: pageDescription,
  path: pagePath,
});

const cell = "px-[14px] py-[8px]";
const head = "px-[14px] py-[8px] font-semibold text-t1";

const faqs = [
  {
    question: "What does the performance grade (PG) of a window mean?",
    answer:
      "The performance grade is the design pressure, in pounds per square foot, at which a window or door passed the NAFS structural, air and water tests: PG40 means a design pressure of 40 psf (1,920 Pa), with the structural test at 1.5 times that pressure. The grade is tied to the size and configuration that was tested, and together with the performance class (R, LC, CW or AW) it forms the primary designator on the label.",
  },
  {
    question: "How is the required design pressure worked out in Canada?",
    answer:
      "The Canadian Supplement CSA A440S1 takes the 1-in-50-year hourly wind pressure for the location from NBC Table C-2 and multiplies it by an exposure factor for the height and terrain and a pressure coefficient for the building type. This calculator uses DP = 0.75 × q₁/₅₀ × Cₑ × 2.7 for Part 9 buildings and × 3.75 for other buildings, with Cₑ = (h/10)^0.2 (at least 0.9) in open terrain and 0.7 (h/12)^0.3 (at least 0.7) in rough terrain, then rounds up to the next 240 Pa grade.",
  },
  {
    question: "Why is the water test pressure sometimes higher than 15 % of the design pressure?",
    answer:
      "NAFS ties the water penetration test pressure to the grade: 15 % of the design pressure for classes R, LC and CW and 20 % for AW, between 140 and 720 Pa. The Canadian Supplement adds a climate check: the 1-in-5-year driving rain wind pressure for the location, increased with height by (h/10)^0.28. Where that is higher, as on much of the coast, the water test pressure is set by the rain, not by the grade.",
  },
  {
    question: "What air leakage level does Canada require?",
    answer:
      "The Canadian Supplement adds air infiltration and exfiltration levels to NAFS. A2 is the minimum level for windows and doors; A3 and Fixed are tighter. Air leakage also enters the CSA A440.2 Energy Rating, so a tighter rating helps the ER as well as comfort.",
  },
  {
    question: "Does this replace a project-specific calculation?",
    answer:
      "No. It screens the minimum requirements from published climatic data and the Supplement's simplified method. Buildings outside Part 9, sites with unusual exposure, corner zones and local by-laws may need a Part 4 wind analysis by the building envelope engineer, and British Columbia publishes its own table of grades for Part 9 buildings. For buildings outside Part 9 the Supplement takes the water test pressure from the 1-in-10-year driving rain wind pressure in its Table A.1, which the NBC does not list: enter it when you have it, or the tool uses the 1-in-5 value and says so. The authority having jurisdiction decides which NAFS and A440S1 editions apply.",
  },
  {
    question: "Which standards editions does it follow?",
    answer:
      "The method is that of the CSA A440S1:19 Canadian Supplement. NBC 2020 references it with NAFS-17 (AAMA/WDMA/CSA 101/I.S.2/A440-17); NBC 2025 references NAFS-22 (101/I.S.2/A440:22) and keeps A440S1:19. You can run the climatic data of either code's Table C-2: NBC 2020 is the basis of most provincial codes in force, and provinces adopt NBC 2025 on their own schedules. Check the editions your province has adopted.",
  },
];

export default function NafsPerformanceGradePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          dateModified: updatedAt,
          name: "NAFS Performance Grade Calculator for Canada",
          url: absoluteUrl(pagePath),
          description: pageDescription,
          applicationCategory: "EngineeringApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@id": "https://www.f1composite.com/#organization" },
        }}
      />
      <PageHeader
        updated={updatedAt}
        tag="Tools"
        title="NAFS performance grade calculator for Canada"
        description="Pick a Canadian location, the building and the height of the window or door. The calculator returns the minimum performance grade, positive and negative design pressure, water penetration test pressure and air leakage level under the CSA A440S1 Canadian Supplement to NAFS. Unit skylights are not covered."
        facts={[
          { label: "Locations", value: String(CANADA_LOCATIONS.length) },
          { label: "Grades", value: `PG${PG_STEPS[0].pg}–PG${PG_STEPS[PG_STEPS.length - 1].pg}` },
          { label: "Basis", value: "NAFS · CSA A440S1" },
        ]}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Tools", href: "/tools" }, { label: "NAFS performance grade" }]}
      />

      <PageNav items={[{ id: "tool", label: "Calculator" }, { id: "method", label: "Method" }, { id: "grades", label: "Grade table" }, { id: "faq", label: "FAQ" }]} />

      <ToolSection label="NAFS performance grade calculator">
        <NafsPerformanceGradeCalculator />
      </ToolSection>

      <PageSection
        id="method"
        title="How the Canadian minimums are set"
        intro="NAFS rates a window or door; the Canadian Supplement CSA A440S1 says which rating a location needs. Three requirements come out of it."
        tone="muted"
      >
        <div className="grid gap-[16px] md:grid-cols-3">
          <div className="rounded-card border border-border-default bg-white p-[20px]">
            <h3 className="text-f18 font-bold text-t1">Design pressure</h3>
            <p className="mt-[8px] text-f14 leading-golden text-t2">
              DP = 0.75 × q<sub>1/50</sub> × C<sub>e</sub> × 2.7 (Part 9) or × 3.75 (other buildings). q<sub>1/50</sub> is the
              1-in-50-year hourly wind pressure from NBC Table C-2; C<sub>e</sub> = (h/10)<sup>0.2</sup> ≥ 0.9 in open terrain
              or 0.7 (h/12)<sup>0.3</sup> ≥ 0.7 in rough terrain, with h the height to the top of the product. The result is
              rounded up to the next grade, in 240 Pa (5 psf) steps from PG15.
            </p>
          </div>
          <div className="rounded-card border border-border-default bg-white p-[20px]">
            <h3 className="text-f18 font-bold text-t1">Water penetration</h3>
            <p className="mt-[8px] text-f14 leading-golden text-t2">
              The test pressure is the larger of the value tied to the grade (15 % of DP, 20 % for class AW, 140–720 Pa) and
              the driving rain wind pressure (1-in-5-year for Part 9, 1-in-10-year for other buildings) × max(1,
              (h/10)<sup>0.28</sup>), rounded up to the next NAFS step.
              Class gateways set a floor: LC 180 Pa, CW 220 Pa, AW 390 Pa.
            </p>
          </div>
          <div className="rounded-card border border-border-default bg-white p-[20px]">
            <h3 className="text-f18 font-bold text-t1">Air leakage</h3>
            <p className="mt-[8px] text-f14 leading-golden text-t2">
              The Supplement&apos;s Canadian air infiltration and exfiltration levels start at A2; A3 and Fixed are tighter.
              Specify the level with the grade, and use the tested leakage in the{" "}
              <Link href="/technology/frp-u-value-calculator#m=na" className="font-semibold text-teal-text hover:underline">CSA A440.2 Energy Rating</Link>.
            </p>
          </div>
        </div>
        <p className="mt-[16px] max-w-[820px] text-f14 leading-golden text-t2">
          The climatic values are transcribed from Table C-2 in Division B, Appendix C of the National Building Code of
          Canada 2020 (680 locations) and 2025 (675 locations), © National Research Council of Canada, for reference. For a
          permit, read the values in the code in force or tick the box to enter site-specific values. A few locations differ
          from the values in Fenestration Canada&apos;s calculator; this tool follows the code tables. The calculation
          reproduces the CSA A440S1:19 procedure; review CSA A440S1 before relying on a result, and use a Part 4 wind analysis
          where the building envelope engineer requires one.
        </p>
        <p className="mt-[12px] max-w-[820px] text-f14 leading-golden text-t2">
          Air leakage also has an energy-code side. Where the NECB applies (buildings outside Part 9), Article 3.2.4.3 limits
          operable windows to 0.5 L/(s·m²) and fixed windows to 0.2 L/(s·m²) at 75 Pa, which are the A3 and Fixed levels.
        </p>
      </PageSection>

      <PageSection id="grades" title="NAFS performance grades in SI and US units" tone="white">
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[560px] border-collapse text-left text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className={head}>Grade</th>
                <th scope="col" className={`${head} text-right`}>Design pressure (Pa)</th>
                <th scope="col" className={`${head} text-right`}>Design pressure (psf)</th>
                <th scope="col" className={`${head} text-right`}>Water test, R/LC/CW (Pa)</th>
                <th scope="col" className={`${head} text-right`}>Water test, AW (Pa)</th>
              </tr>
            </thead>
            <tbody>
              {PG_STEPS.map((s) => (
                <tr key={s.pg} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>PG{s.pg}</th>
                  <td className={`${cell} text-right tabular-nums text-t2`}>{s.designPressure.toLocaleString("en-US")}</td>
                  <td className={`${cell} text-right tabular-nums text-t2`}>{s.pg}</td>
                  <td className={`${cell} text-right tabular-nums text-t2`}>{s.water}</td>
                  <td className={`${cell} text-right tabular-nums text-t2`}>{s.waterAW ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection id="faq" title="Frequently asked questions" tone="muted">
        <FAQList items={faqs} />
      </PageSection>

      <RelatedLinks
        background="white"
        groups={[
          { title: "Windows for Canada", links: [
            { href: "/regions/frp-passive-house-windows-canada", label: "Passive house windows: Canada" },
            { href: "/products/frp-window-frames", label: "FRP window frames" },
            { href: "/products/window-door-profiles", label: "Window and door profiles" },
          ] },
          { title: "Tools", links: [
            { href: "/technology/frp-u-value-calculator", label: "Window U-value calculator (NFRC / CSA A440.2)" },
            { href: "/tools/thermal-expansion-calculator", label: "Thermal expansion calculator" },
            { href: "/tools", label: "All engineering tools" },
          ] },
        ]}
      />
      <InnerCTA
        title="Send the grade with your window RFQ"
        quoteHref="/contact?source=tool-nafs&inquiry_type=rfq"
        text="Send the location, building height, required grade, water test pressure and air leakage level with the window schedule."
      />
    </>
  );
}
