import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import ToolSection from "@/components/layout/ToolSection";
import { ToolNextSteps } from "@/components/tools/ToolNextSteps";
import RelatedLinks from "@/components/sections/RelatedLinks";
import InnerCTA from "@/components/sections/InnerCTA";
import JsonLd from "@/components/seo/JsonLd";
import { FAQList } from "@/components/ui/FAQ";
import { REFERENCE_TARGETS, TARGET_COMPARISON, frameSystems, thermalBreakNote } from "@/lib/windowUValueData";
import { buildPageMetadata, absoluteUrl } from "@/lib/seo";
import { pageDates } from "@/content/data/pageDates";
import { centerOfGlassU, toIP } from "@/lib/fenestration/glazingThermal";
import { COATINGS, GAS_FILLS, GLAZING_PRESETS, glazingSystem } from "@/lib/fenestration/naData";
import UValueCalculator from "./UValueCalculator";

const pagePath = "/technology/frp-u-value-calculator";
const updatedAt = pageDates[pagePath];

export const metadata: Metadata = buildPageMetadata({
  title: "Free Window U-Value Calculator — NFRC & EN ISO 10077-1",
  description:
    "Free window U-value calculator: US & Canadian U-factor, SHGC and ER by NFRC 100 / CSA A440.2, or EN ISO 10077-1 Uw. Match FRP 70–95 series and low-e glazing.",
  path: pagePath,
});

/** Center-of-glass U of the North American build-ups, computed at build time with the calculator's ISO 15099 model. */
const naGlazingRows = GLAZING_PRESETS.map((preset) => {
  const system = glazingSystem(preset);
  const u = centerOfGlassU(system.layers, system.gaps).U;
  const coatings = Object.entries(preset.coatings)
    .map(([surface, id]) => `#${surface} ε ${COATINGS[id!].emissivity}`)
    .join(", ");
  return { preset, u, uIP: toIP(u), coatings: coatings || "none", gas: GAS_FILLS[preset.gas].label };
});

const uValueFaqs = [
  {
    question: "Is this U-value calculator free, and does it follow PHI / Passive House standards?",
    answer:
      "The calculator is free and uses the EN ISO 10077-1 simplified whole-window formula. It can compare a result numerically with the PHI cool-temperate Uw ≤ 0.80 W/m²·K criterion, but that comparison is not certification. A separate locked preset reproduces the published inputs for PHI Component-ID 2491wi03: Fengdu Passive GFRP 90 Series, 1.23 × 1.48 m, Uf 0.78, Ug 0.70 and Ψg 0.023, giving the certified Uw 0.78 after rounding.",
  },
  {
    question: "Why do FRP frames out-perform thermally broken aluminum on U-value?",
    answer:
      "FRP thermal conductivity is approximately 0.3–0.4 W/m·K: hundreds of times lower than aluminum (~160 W/m·K) and of the same order as PVC (~0.17 W/m·K). FRP frames reach low Uf not through wall conductivity alone: slim, stiff pultruded walls allow deep multi-chamber (and foam-fillable) profiles with no metal reinforcement bridging the section, whereas PVC of equal stiffness needs a steel core that short-circuits its chambers. Thermally broken aluminum retains a continuous metallic path and typically lands at Uf ≈ 2.8–3.4 W/m²·K for standard polyamide-break systems (premium multi-break systems ≈ 1.6–2.5). Pultruded FRP frames achieve Uf of about 0.78–1.4 W/m²·K (65- to 90-series, 0.78 on the PHI-certified 90 series) with no metal thermal break required.",
  },
  {
    question: "What inputs does the calculator need?",
    answer:
      "In the default United States & Canada tab: country and US climate zone or Canadian location, imperial (Btu/h·ft²·°F, in) or metric (W/m²·K, mm) units, NFRC 100 product type and model or custom size, FRP series (70 / 80 / 85 / 90 / 95 or 65 mm) with an optional custom frame Uf entry, North American low-e glazing build-up, gas fill and spacer, plus Canadian air leakage L75 for the Energy Rating. The Europe & international tab takes frame system, glazing Ug, spacer Ψg, window type and millimeter dimensions for EN ISO 10077-1.",
  },
  {
    question: "Can the calculator help me select a window for my climate zone?",
    answer:
      "Yes, for numerical screening. The target panel compares Uw with the PHI criteria, the England Approved Document L 2021 limits, the German limit for replaced windows, US ENERGY STAR v7.0 and IECC 2024 U-factor limits, ENERGY STAR Canada and the NBC 2020 prescriptive values, the New Zealand H1/AS1 values and selected Chinese GB limits. The EU itself sets no window U-value; member states do. The panel does not determine compliance: NFRC, CSA A440.2 and AFRC use different rating procedures, ENERGY STAR also requires SHGC, and Chinese acceptance depends on the project zone, window-to-wall ratio, and test evidence. For a project in the US or Canada, the United States & Canada tab rates the window by the NFRC method and checks the U-factor, SHGC and Energy Rating against IECC 2024, ASHRAE 90.1-2025, ENERGY STAR v7.0, NBC 2020 / 2025, NECB and ENERGY STAR Canada limits for the zone or location you choose.",
  },
  {
    question: "How do I convert a U-value from metric to imperial?",
    answer:
      "Multiply the metric value by 0.1761: 1 W/m²·K equals 0.1761 BTU/(h·ft²·°F). A Uw of 0.78 W/m²·K is therefore about 0.14 BTU/(h·ft²·°F). The conversion changes the units only; an EN ISO 10077-1 result is still not an NFRC U-factor.",
  },
  {
    question: "How does this compare with NFRC simulation in the US/Canada?",
    answer:
      "NFRC 100 (US) and CSA A440.2 (Canada) use 2D thermal simulation with WINDOW/THERM at fixed model sizes and their own boundary conditions, rather than the simplified EN ISO 10077-1 approach. The two results can differ by more than rounding and the ratings are not interchangeable: an EN ISO 10077-1 value cannot be quoted as an NFRC U-factor. The calculator's United States & Canada tab follows the NFRC steps (center of glass by ISO 15099 at −18 °C outdoors and 5.5 m/s wind, a 63.5 mm edge-of-glass band, the frame U-factor and area weighting at the NFRC model size) to estimate the U-factor, SHGC and VT. A certified rating still needs a THERM model by an NFRC-accredited simulation laboratory and certification through an inspection agency; F1 Composite can supply the profile drawings and material data for that simulation.",
  },
  {
    question: "What U-factor and SHGC do US and Canadian codes require?",
    answer:
      "In the US, IECC 2024 sets a maximum U-factor of 0.30 Btu/h·ft²·°F in zones 3 and 4, 0.28 in zones 5–6 and Marine 4 and 0.27 in zones 7–8, with SHGC ≤ 0.25 in zones 0–3 and ≤ 0.40 in zone 4. ENERGY STAR v7.0 asks for U ≤ 0.22 with SHGC ≥ 0.17 in the Northern zone. In Canada, NBC 2020 and NBC 2025 Section 9.36 ask for U ≤ 1.84, 1.61 or 1.44 W/m²·K in zones 4–5, 6–7A and 7B–8, or an Energy Rating of at least 21, 25 or 29; NBC 2025 adds a maximum SHGC that depends on the window-to-wall ratio, and ENERGY STAR Canada v5.0 asks for U ≤ 1.22 or ER ≥ 34. Commercial buildings follow IECC 2024 C402.5 or ASHRAE 90.1-2025 in the US and the NECB in Canada.",
  },
  {
    question: "How is the Canadian Energy Rating (ER) calculated?",
    answer:
      "CSA A440.2 rates the heating-season energy balance of a window: ER = 57.76 × SHGC − 21.90 × U − 1.97 × L75 + 40, with U in W/m²·K, SHGC for the whole window and L75 the air leakage at 75 Pa in L/(s·m²). Solar gain raises the rating, so a high-solar-gain triple can pass ER 34 with a U-value above 1.22. The rating applies at the CSA reference sizes, and skylights are rated by U-factor only.",
  },
];

const interpretation = [
  {
    title: "The frame dominates on small windows.",
    text: <>On a 600 × 900 mm fixed light the frame covers 35–40% of the area, and more with an opening sash, so the frame U<sub>f</sub> drives U<sub>w</sub> more than the glazing does. On a 2400 × 2400 mm picture window the frame is under 15% of the area and U<sub>g</sub> dominates. Calculate with the real dimensions.</>,
  },
  {
    title: "The spacer matters more than it looks.",
    text: <>Switching from an aluminum spacer (Ψ<sub>g</sub> 0.08) to a warm-edge spacer (Ψ<sub>g</sub> 0.03–0.04) lowers U<sub>w</sub> by about 0.05–0.2 W/m²·K, more on small windows. It is often the cheapest single improvement.</>,
  },
  {
    title: "Triple glazing needs a frame to match.",
    text: <>With U<sub>g</sub> 0.6 glass in an aluminum frame (U<sub>f</sub> 3.2), the frame of a 1230 × 1480 mm fixed light loses as much heat as all of the glass. An insulating frame keeps the glazing upgrade visible in U<sub>w</sub>.</>,
  },
];

const mistakes = [
  {
    title: <>Quoting U<sub>f</sub> instead of U<sub>w</sub></>,
    text: <>Datasheets often give the frame-only U<sub>f</sub> or the center-of-glass U<sub>g</sub>. Energy codes and PHI certification use the whole-window U<sub>w</sub>, so ask for U<sub>w</sub> at the size being installed.</>,
  },
  {
    title: <>Leaving out the installation Ψ</>,
    text: <>The joint between window and wall adds another linear thermal bridge, typically 0.02–0.10 W/m·K. Strict certification schemes count it separately. This calculator gives the assembly U<sub>w</sub>, not the installed U<sub>w,inst</sub>.</>,
  },
  {
    title: <>Assuming thermally broken aluminum is good enough</>,
    text: <>Even premium multi-break aluminum frames rarely reach U<sub>f</sub> below 1.4 W/m²·K, so passive house targets need deep, insulated aluminum systems. FRP, timber and multi-chamber PVC reach them with simpler sections.</>,
  },
];

const standards = [
  <>EN ISO 10077-1: thermal transmittance of windows, doors and shutters, general method</>,
  <>EN ISO 10077-2: numerical method for frames</>,
  <>ISO 15099: detailed calculation of windows, doors and shading devices</>,
  <>ANSI/NFRC 100-2026 and NFRC 200-2026: U-factor, SHGC and visible transmittance of fenestration products (North America)</>,
  <>CSA A440.2:19 and A440.2:22: fenestration energy performance and the Energy Rating (Canada; referenced by NBC 2020 and NBC 2025)</>,
  <>Passive House Institute certified components: U<sub>w</sub> ≤ 0.80 W/m²·K, cool-temperate</>,
];

const cell = "px-[14px] py-[10px]";
const head = "px-[14px] py-[8px] font-semibold text-t1";

export default function UValueCalculatorPage() {
  const quoteHref = `/contact?${new URLSearchParams({
    source: "tool-u-value",
    inquiry_type: "rfq",
    message:
      "I need an FRP window or profile quotation. Project country/climate: [...]. Window type and opening size: [...]. Target whole-window U-value: [...] W/m²·K. Supply model: [finished units / profiles for local fabrication].",
  }).toString()}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Window U-Value Calculator",
          applicationCategory: "EngineeringApplication",
          operatingSystem: "Web",
          url: absoluteUrl(pagePath),
          dateModified: updatedAt,
          browserRequirements: "Requires JavaScript. Requires HTML5.",
          inLanguage: "en",
          isAccessibleForFree: true,
          description:
            "Whole-window thermal transmittance calculator using EN ISO 10077-1, with a North American method for the US and Canada (NFRC 100 / NFRC 200 / CSA A440.2) that estimates the U-factor, SHGC, VT and Energy Rating and screens them against IECC, ASHRAE 90.1, ENERGY STAR, NBC and NECB limits. Compare FRP, aluminum, PVC, and timber frames, and load a read-only PHI certificate reference.",
          featureList: [
            "Whole-window U-value (Uw) calculation per EN ISO 10077-1",
            "Frame comparison: FRP, aluminum, PVC, timber",
            "Glazing configurations: double, triple, quadruple",
            "Spacer type selection (aluminum, warm-edge)",
            "Frame/glass area ratio handling",
            "Passive House Uw ≤ 0.80 numeric target comparison",
            "EU, US, Canadian and Chinese reference targets with method caveats",
            "North American U-factor by NFRC 100 area weighting at model sizes, center of glass by ISO 15099",
            "SHGC and VT by NFRC 200; CSA A440.2 Energy Rating",
            "Common US and Canadian double and triple low-e glazing build-ups",
            "IECC 2024, ASHRAE 90.1-2025, ENERGY STAR v7.0, NBC 2020 / 2025, NECB and ENERGY STAR Canada screens",
          ],
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
          creator: { "@id": "https://www.f1composite.com/#organization" },
          softwareVersion: "2.0",
          applicationSubCategory: "Thermal Analysis Tool",
          keywords: "U-value calculator, window thermal performance, EN ISO 10077-1, NFRC 100, U-factor, SHGC, CSA A440.2, Energy Rating, Passive House, energy efficiency, thermal transmittance",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "How to calculate a whole-window U-value (Uw) per EN ISO 10077-1",
          description:
            "Work out whole-window thermal transmittance and compare the number with Passive House, England, Germany, ENERGY STAR, IECC, NBC and GB reference targets without treating unlike rating methods as certifications.",
          totalTime: "PT2M",
          step: [
            {
              "@type": "HowToStep",
              position: 1,
              name: "Choose frame, glass, and spacer",
              text: "Select the frame system (FRP, aluminum, PVC, or timber), the glazing build-up (double / triple / quadruple), and the edge spacer, or load a quick-start preset.",
            },
            {
              "@type": "HowToStep",
              position: 2,
              name: "Enter window type and dimensions",
              text: "Choose the window type (fixed, casement, sliding, or door), then enter the width and height in millimeters. The calculator determines the frame and glass areas automatically.",
            },
            {
              "@type": "HowToStep",
              position: 3,
              name: "Read the Uw and target comparison",
              text: "The calculator returns the whole-window Uw using EN ISO 10077-1, the component breakdown, improvement over an aluminum baseline, and numeric comparisons whose certification-method limitations are stated beside the results.",
            },
            {
              "@type": "HowToStep",
              position: 4,
              name: "Match an F1 FRP frame and request a quote",
              text: "Use the matching F1 fenestration series and request a quote against your Uw spec, or email the result to F1 Composite for a tailored fenestration proposal.",
            },
          ],
        }}
      />
      <PageHeader
        updated={updatedAt}
        tag="Tools"
        title="Window U-value calculator"
        description="Estimate US and Canadian whole-window U-factor, SHGC and Energy Rating (ER) by the NFRC 100 / CSA A440.2 method in imperial or metric units — match F1 FRP 70, 80, 85, 90 and 95 series (or enter a custom frame Uf) with common North American low-e glazing and screen against ENERGY STAR v7.0, IECC 2024, ASHRAE 90.1, NBC and NECB limits. Switch tabs anytime for the EN ISO 10077-1 simplified method and locked PHI certificate reference."
        facts={[
          { label: "Methods", value: "NFRC 100 · CSA A440.2 · EN ISO 10077-1" },
          { label: "Frames compared", value: String(frameSystems.length) },
          { label: "Numeric targets", value: String(TARGET_COMPARISON.length) },
        ]}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Tools", href: "/tools" }, { label: "Window U-value" }]}
      />

      <PageNav
        items={[
          { id: "tool", label: "Calculator" },
          { id: "next-steps", label: "Next steps" },
          { id: "north-america", label: "US & Canada method" },
          { id: "how-to", label: "EN ISO 10077-1" },
          { id: "mistakes", label: "Specification mistakes" },
          { id: "frames", label: "Frame values" },
          { id: "targets", label: "Reference targets" },
          { id: "faq", label: "FAQ" },
        ]}
      />

      <ToolSection label="Window U-value calculator">
        <UValueCalculator />
      </ToolSection>

      <ToolNextSteps
        id="next-steps"
        title="Match your U-value target to an F1 FRP window system"
        intro="Use this screening result to compare F1's 65–90 series frame depths and choose between factory-direct lineals for fabrication or finished glazed units. Confirm project certification or hot-box evidence before release."
        items={[
          {
            href: "/products/frp-window-frames#series",
            title: "Compare 9 FRP window & door systems",
            description: "Match your Uw or NFRC U-factor target against 50–140 mm pultruded series and PHI 2491wi03 (Uw 0.78) evidence.",
          },
          {
            href: "/products/window-door-profiles",
            title: "Lineals for window fabricators",
            description: "Source pultruded frame, sash, mullion and glazing-bead profile sets with gaskets and BOM templates.",
          },
          {
            href: "/products/fiberglass-windows-doors",
            title: "Finished fiberglass windows and doors",
            description: "Send your opening schedule, glazing build-up, project climate and required test reports for quotation.",
          },
        ]}
      />

      <PageSection
        id="north-america"
        title="How US and Canadian windows are rated: NFRC 100, NFRC 200 and CSA A440.2"
        intro={<>In the United States and Canada a window is rated as a whole product at a fixed model size: NFRC 100 gives the U-factor, NFRC 200 the solar heat gain coefficient (SHGC) and visible transmittance (VT), and in Canada CSA A440.2 adds the Energy Rating (ER). The calculator&rsquo;s default United States &amp; Canada tab follows the steps accredited laboratories run in LBNL WINDOW and THERM, with representative F1 FRP 70–95 frame values (or your own THERM U<sub>f</sub> input) in place of a 2-D simulation.</>}
        tone="muted"
      >
        <div className="grid gap-[24px] lg:grid-cols-2">
          <ol className="list-decimal space-y-[10px] pl-[20px] text-f16 leading-golden text-t2">
            <li><strong className="text-t1">Center of glass.</strong> ISO 15099, as in LBNL WINDOW, at the NFRC 100 winter condition: −18 °C outdoors, 21 °C indoors, 5.5 m/s wind, no sun.</li>
            <li><strong className="text-t1">Edge of glass.</strong> A band 63.5 mm (2.5 in) wide along the sightline, set by the spacer: aluminum, stainless steel, silicone foam (Super Spacer), or thermoplastic (TPS).</li>
            <li><strong className="text-t1">Frame.</strong> The frame U-factor from THERM. NFRC counts the spacer&rsquo;s heat flow inside the frame, which EN ISO 10077 puts in Ψ<sub>g</sub> instead.</li>
            <li><strong className="text-t1">Area weighting at the model size.</strong> U<sub>t</sub> = (U<sub>f</sub>A<sub>f</sub> + U<sub>e</sub>A<sub>e</sub> + U<sub>c</sub>A<sub>c</sub>) / A<sub>pf</sub>, for example a casement at 600 × 1500 mm, a fixed window or hung window at 1200 × 1500 mm and a sliding glass door at 2000 × 2000 mm.</li>
            <li><strong className="text-t1">Solar and daylight.</strong> SHGC and VT by NFRC 200, where the frame adds solar gain in proportion to its U-factor and passes no light. In Canada, ER = 57.76·SHGC − 21.90·U − 1.97·L<sub>75</sub> + 40.</li>
          </ol>
          <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
            <table className="w-full min-w-[520px] border-collapse text-left text-f14">
              <thead>
                <tr className="border-b border-border-default bg-bg2">
                  <th scope="col" className={head}></th>
                  <th scope="col" className={head}>NFRC 100 / CSA A440.2</th>
                  <th scope="col" className={head}>EN ISO 10077-1</th>
                </tr>
              </thead>
              <tbody className="align-top">
                {[
                  ["Result", "U-factor in Btu/h·ft²·°F (US) or W/m²·K (Canada), with SHGC, VT and, in Canada, ER", <>U<sub>w</sub> in W/m²·K</>],
                  ["Size", "Fixed model size per product type (or project size)", "The actual window, or 1230 × 1480 mm"],
                  ["Glass", "ISO 15099 at −18 / 21 °C and 5.5 m/s wind", "EN 673 at a 15 K difference around 10 °C"],
                  ["Frame and edge", "Frame U-factor plus a 63.5 mm (2.5 in) edge-of-glass band", <>U<sub>f</sub> (EN ISO 10077-2) plus Ψ<sub>g</sub> along the glass edge</>],
                  ["Solar", "SHGC to NFRC 200", "g-value to EN 410"],
                  ["Who rates it", "NFRC-accredited simulation laboratories and inspection agencies; in Canada also certification bodies rating to CSA A440.2", "A notified laboratory, for the CE declaration under EN 14351-1"],
                ].map(([label, na, iso]) => (
                  <tr key={String(label)} className="border-b border-border-default last:border-b-0">
                    <th scope="row" className={`${cell} font-semibold text-t1`}>{label}</th>
                    <td className={`${cell} text-t2`}>{na}</td>
                    <td className={`${cell} text-t2`}>{iso}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <h3 className="mt-[32px] text-f18 font-bold text-t1">Common US and Canadian glazing: center-of-glass values</h3>
        <div className="relative mt-[12px] overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[900px] border-collapse text-left text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className={head}>Insulating glass unit</th>
                <th scope="col" className={head}>Low-e surfaces</th>
                <th scope="col" className={`${head} text-right`}>U Btu/h·ft²·°F</th>
                <th scope="col" className={`${head} text-right`}>U W/m²·K</th>
                <th scope="col" className={`${head} text-right`}>SHGC</th>
                <th scope="col" className={`${head} text-right`}>VT</th>
                <th scope="col" className={head}>Typical use</th>
              </tr>
            </thead>
            <tbody>
              {naGlazingRows.map(({ preset, u, uIP, coatings, gas }) => (
                <tr key={preset.id} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>
                    {preset.label}
                    <span className="block text-f12 font-normal text-t3">{preset.lites.join(" / ")} mm glass, {preset.gaps.map((g) => g.toFixed(1)).join(" + ")} mm, {gas}</span>
                  </th>
                  <td className={`${cell} text-t2`}>{coatings}</td>
                  <td className={`${cell} text-right tabular-nums text-t1`}>{uIP.toFixed(2)}</td>
                  <td className={`${cell} text-right tabular-nums text-t1`}>{u.toFixed(2)}</td>
                  <td className={`${cell} text-right tabular-nums text-t2`}>{preset.shgc.toFixed(2)}</td>
                  <td className={`${cell} text-right tabular-nums text-t2`}>{preset.vt.toFixed(2)}</td>
                  <td className={`${cell} text-f12 leading-golden text-t3`}>{preset.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[12px] max-w-[820px] text-f14 leading-golden text-t2">
          U is computed with the calculator&rsquo;s ISO 15099 model at the NFRC 100 condition; where the coating makers publish
          the same build-up, it agrees with their center-of-glass value within 0.01 Btu/h·ft²·°F. SHGC and VT are typical
          published values, rounded. Whole-window values are higher because of the frame and the glass edge; use the IGU supplier&rsquo;s
          NFRC data for a rating.
        </p>
        <p className="mt-[12px] max-w-[820px] text-f14 leading-golden text-t2">
          Editions followed: ANSI/NFRC 100-2026 and NFRC 200-2026, CSA A440.2:19 (referenced by NBC 2020) and A440.2:22 (NBC
          2025). NFRC retired its Component Modeling Approach in May 2026; commercial systems are now rated with the NFRC 715
          trendline approach. For the structural, water and air side of a Canadian window, the{" "}
          <Link href="/tools/nafs-performance-grade-calculator" className="font-semibold text-teal-text hover:underline">NAFS performance grade calculator</Link>{" "}
          gives the design pressure, water test pressure and air leakage level for 680 locations.
        </p>
      </PageSection>

      <PageSection
        id="how-to"
        title="How to calculate Uw by EN ISO 10077-1 (Europe & international)"
        intro={<>The whole-window U-value (U<sub>w</sub>) is the heat loss through a window assembly in W/m²·K. It combines the frame U<sub>f</sub>, the glazing U<sub>g</sub> and the edge term Ψ<sub>g</sub> where the frame meets the glass, weighted by area and edge length: U<sub>w</sub> = (A<sub>g</sub>·U<sub>g</sub> + A<sub>f</sub>·U<sub>f</sub> + l<sub>g</sub>·Ψ<sub>g</sub>) ÷ (A<sub>g</sub> + A<sub>f</sub>). The Europe &amp; international tab uses that EN ISO 10077-1 simplified formula; its result must not be relabeled as an NFRC, NRCan, GB/T 8484 or project certification result, since those procedures use their own model sizes, boundary conditions or physical tests.</>}
        tone="white"
      >
        <div className="grid gap-[24px] lg:grid-cols-2">
          <div className="rounded-card border border-border-default bg-bg2 p-[20px] sm:p-[24px]">
            <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Worked example</p>
            <h3 className="mt-[4px] text-f18 font-bold text-t1">A passive house window</h3>
            <p className="mt-[8px] text-f14 leading-golden text-t2">
              A project specifies a 1230 × 1480 mm fixed window with triple glazing (U<sub>g</sub> 0.6) and a standard warm-edge
              spacer (Ψ<sub>g</sub> 0.04). With the calculator&rsquo;s frame values, aluminum with a polyamide thermal break (U<sub>f</sub> 3.2
              W/m²·K) gives U<sub>w</sub> ≈ 1.12, multi-chamber PVC (U<sub>f</sub> 1.5) gives ≈ 0.87 and the F1 FRP 90-series
              (U<sub>f</sub> 0.85) gives ≈ 0.76 W/m²·K.
            </p>
            <p className="mt-[8px] text-f14 leading-golden text-t2">
              The FRP result is numerically below 0.80, but that alone does not make the assembly PHI-certified; the certified
              reference is the locked PHI preset. At this size the frame covers 16–20% of the window, which is why realistic
              dimensions matter.
            </p>
          </div>
          <div>
            <h3 className="text-f18 font-bold text-t1">Reading the result</h3>
            <ul className="mt-[12px] space-y-[12px] text-f16 leading-golden text-t2">
              {interpretation.map((item) => (
                <li key={item.title}>
                  <strong className="text-t1">{item.title}</strong> {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageSection>

      <PageSection id="mistakes" title="Common specification mistakes" tone="white">
        <ul className="grid gap-[12px] md:grid-cols-3">
          {mistakes.map((item, index) => (
            <li key={index} className="rounded-card border border-border-default bg-white p-[20px] sm:p-[24px]">
              <h3 className="text-f18 font-bold text-t1">{item.title}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{item.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-[24px] max-w-[820px] rounded-card border-l-4 border-l-teal bg-bg2 p-[20px]">
          <p className="text-f16 font-bold text-t1">Referenced standards</p>
          <ul className="mt-[8px] space-y-[4px] text-f14 leading-golden text-t2">
            {standards.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </PageSection>

      <PageSection
        id="frames"
        title="Frame values used"
        intro={<>The frame U<sub>f</sub> values behind the calculator. FRP, timber and multi-chamber PVC insulate without a thermal break; aluminum needs one, and a steel core in PVC bridges the chambers.</>}
        tone="muted"
      >
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className={head}>Frame</th>
                <th scope="col" className={`${head} text-right`}>U<sub>f</sub> (W/m²·K)</th>
                <th scope="col" className={`${head} text-right`}>Depth (mm)</th>
                <th scope="col" className={`${head} text-right`}>Face width (mm)</th>
                <th scope="col" className={head}>Thermal break</th>
              </tr>
            </thead>
            <tbody>
              {frameSystems.map((frame) => (
                <tr key={frame.id} className={`border-b border-border-default align-top last:border-b-0 ${frame.id.startsWith("frp") ? "bg-teal-bg" : ""}`}>
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{frame.label}</th>
                  <td className={`${cell} text-right tabular-nums text-t1`}>{frame.Uf.toFixed(2)}</td>
                  <td className={`${cell} text-right tabular-nums text-t2`}>{frame.depth}</td>
                  <td className={`${cell} text-right tabular-nums text-t2`}>{frame.faceWidth}</td>
                  <td className={`${cell} text-t2`}>{thermalBreakNote(frame)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection
        id="targets"
        title="Window U-value reference targets"
        intro="Published U-factor limits and program targets, for orientation. Calculation and certification methods differ by jurisdiction, so this table is not a compliance determination."
        tone="white"
      >
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[900px] border-collapse text-left text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className={head}>Region</th>
                <th scope="col" className={head}>Standard</th>
                <th scope="col" className={head}>Climate zone or tier</th>
                <th scope="col" className={`${head} whitespace-nowrap`}>Max U<sub>w</sub> (W/m²·K)</th>
                <th scope="col" className={head}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {REFERENCE_TARGETS.map((row, index) => (
                <tr key={index} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{row.region}</th>
                  <td className={`${cell} text-t2`}>{row.std}</td>
                  <td className={`${cell} text-t2`}>{row.zone}</td>
                  <td className={`${cell} whitespace-nowrap font-semibold tabular-nums text-t1`}>{row.uw}</td>
                  <td className={`${cell} text-f12 leading-golden text-t3`}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[16px] max-w-[820px] text-f14 leading-golden text-t2">
          The Europe &amp; international tab uses the EN ISO 10077-1:2017 simplified method, and the United States &amp; Canada
          tab estimates ratings the NFRC way. US ratings follow NFRC 100 and Canadian ratings CSA
          A440.2, both by simulation (THERM and WINDOW) at fixed model sizes and boundary conditions; Australian ratings come from
          AFRC, which uses NFRC-based methods. Their values are not interchangeable with EN ISO 10077-1 results. From March 2027
          the Future Homes Standard in England asks for U-values calculated at the actual window size. For Chinese compliance,
          U-values are verified by the GB/T 8484-2020 hot-box test against the limits of the mandatory GB 55015-2021. The values
          are indicative; confirm the edition in force with the local authority.
        </p>
      </PageSection>

      <PageSection id="faq" title="Frequently asked questions" tone="muted">
        <FAQList items={uValueFaqs} />
      </PageSection>

      <RelatedLinks
        background="white"
        groups={[
          { title: "FRP windows", links: [
            { href: "/products/frp-window-frames", label: "FRP window frames" },
            { href: "/products/window-door-profiles", label: "Window and door profiles" },
            { href: "/ai/passive-house", label: "Passive House window selector" },
            { href: "/tools/nafs-performance-grade-calculator", label: "NAFS performance grade for Canada" },
          ] },
          { title: "Markets", links: [
            { href: "/regions/frp-passive-house-windows-canada", label: "Passive house windows: Canada" },
            { href: "/regions/frp-passive-house-windows-germany", label: "Passive house windows: Germany" },
            { href: "/regions/grp-windows-uk", label: "GRP windows: UK" },
          ] },
          { title: "Guides", links: [
            { href: "/resources/frp-windows-guide", label: "FRP windows: materials, fabrication and buying" },
            { href: "/resources/blog/en-iso-10077-window-u-value-calculation", label: "How the whole-window U-value is calculated" },
            { href: "/resources/blog/window-u-value-vs-shgc-climate", label: "U-value vs SHGC by climate" },
            { href: "/technology/frp-vs-aluminum-windows", label: "FRP vs aluminum windows" },
            { href: "/technology/frp-vs-pvc-windows", label: "FRP vs PVC windows" },
          ] },
        ]}
      />

      <InnerCTA
        title="Send the window sizes and U-value target with your RFQ"
        quoteHref={quoteHref}
        text="Send the project climate, window types and sizes, the target U-value and whether you need finished units or profiles for local fabrication."
        advisorPrompt="Help me specify a passive house window: climate zone [...], target Uw [...] W/m²·K, window type and size [...]. Which F1 FRP series and glazing fit, and what is the certification path?"
      />
    </>
  );
}
