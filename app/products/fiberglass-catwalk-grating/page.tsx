import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import KeyFacts from "@/components/sections/KeyFacts";
import RelatedLinks from "@/components/sections/RelatedLinks";
import ProductRfq from "@/components/products/ProductRfq";
import { FAQList } from "@/components/ui/FAQ";
import Figure from "@/components/ui/Figure";
import JsonLd from "@/components/seo/JsonLd";
import { gratingClipTypicalStartingLayout } from "@/content/data/gratingClips";
import { moldedGratingManualImageAssets, moldedGratingSpecGroups } from "@/content/data/moldedGratingSpecs";
import { pultrudedGratingManualImages, pultrudedGratingSpecGroups } from "@/content/data/pultrudedGratingSpecs";
import { getSeoQueryTarget } from "@/content/data/seoQueryTargets";
import { WALKWAY_LOADS } from "@/lib/accessGeometry";
import { buildRfqHref } from "@/lib/rfq";
import { buildPageMetadata, buildProductFamilyPageSchema } from "@/lib/seo";

const pagePath = "/products/fiberglass-catwalk-grating";
const seoTarget = getSeoQueryTarget(pagePath);
const LAST_UPDATED = "2026-12-06";
const product = "Fiberglass catwalk grating";

export const metadata: Metadata = buildPageMetadata({
  title: seoTarget.title,
  description: seoTarget.description,
  path: pagePath,
  image: `${pagePath}/opengraph-image`,
});

const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";
const cell = "px-[12px] py-[10px] align-top";

// Catwalk candidates taken unchanged from the molded and pultruded spec tables:
// the 38 mm square mesh in walkway depths, and the pultruded I-bar series.
const CATWALK_MESH = "38.1 × 38.1 mm square mesh";
const CATWALK_DEPTHS = ["25", "30", "38"];
const moldedRows = moldedGratingSpecGroups
  .filter((group) => group.mesh === CATWALK_MESH)
  .flatMap((group) => group.rows.filter((row) => CATWALK_DEPTHS.includes(row.depth)).map((row) => ({ family: "Molded", series: "38 × 38 mm square mesh", depth: row.depth, openArea: row.openArea, weight: row.weight, note: "Spans both ways; cut-outs can be made on site without losing the panel" })));
const pultrudedRows = pultrudedGratingSpecGroups
  .flatMap((group) => group.rows)
  .filter((row) => /^I-\d/.test(row.type))
  .map((row) => ({ family: "Pultruded", series: `${row.type} I-bar`, depth: row.depth, openArea: row.openArea, weight: row.weight, note: `Bearing bars at ${row.bearingBarCenter} mm centers; spans one way, across the stringers` }));
const candidates = [...moldedRows, ...pultrudedRows];

const catwalkLoads = WALKWAY_LOADS.filter((row) => !row.rule.startsWith("NBC"));

const catwalkScenarios = [
  {
    environment: "Tank tops, clarifiers & pipe-penetrated decks",
    preferred: "Molded 38 × 38 mm square mesh (25 or 38 mm deep)",
    resinSurface: "Vinyl ester or isophthalic polyester · quartz grit top",
    why: "Bi-directional glass roving lets panels route around valve stems, nozzles and irregular curbs while keeping load transfer in both axes.",
  },
  {
    environment: "Long straight pipe racks & conveyor galleries",
    preferred: "Pultruded I-bar series (30 or 38 mm deep)",
    resinSurface: "Isophthalic or vinyl ester · gritted top bar",
    why: "Higher longitudinal fiber content spans further perpendicular to stringers, reducing secondary cross-beams on straight runs.",
  },
  {
    environment: "Elevated catwalks above personnel or machinery",
    preferred: "Molded 19 × 19 mm mini mesh or 13 mm micro mesh",
    resinSurface: "Isophthalic or FR grade · gritted anti-slip",
    why: "Smaller clear openings block dropped wrenches, nuts and bolts and meet wheeled or heel-safe walkway rules.",
  },
  {
    environment: "Industrial rooftop HVAC & solar service walkways",
    preferred: "Molded 25 or 30 mm square mesh on sleeper frames",
    resinSurface: "UV-stabilized isophthalic + surface veil · gritted",
    why: "Distributes foot traffic over standing-seam metal or membrane roofs without corroding or creating roof-deck trip points.",
  },
  {
    environment: "Rail tunnels, subways & offshore escape walkways",
    preferred: "Project-qualified low-smoke FR or phenolic grating",
    resinSurface: "ATH-FR polyester, FR vinyl ester or phenolic resole",
    why: "Selected against specimen-specific ASTM E84, NFPA 130, EN 45545-2 or IMO FTP Code smoke and flame limits.",
  },
] as const;

function CatwalkSectionFigure() {
  return (
    <svg viewBox="0 0 540 330" className="h-auto w-full" role="img" aria-labelledby="catwalk-fig-title catwalk-fig-desc">
      <title id="catwalk-fig-title">Engineered cross-section of a fiberglass grating catwalk</title>
      <desc id="catwalk-fig-desc">A gritted FRP grating panel spans between two flanged stringer beams, anchored by 316SS M-clips with at least 38 mm bearing width, bordered by side-mounted guardrail posts and 100 mm toe boards. Dimensions show standard reference rules, not a project design.</desc>
      <rect x="0" y="0" width="540" height="330" fill="#f8fafb" />

      {/* Clear walking width dashed reference */}
      <line x1="142" y1="162" x2="398" y2="162" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="5 3" />
      <polygon points="142,162 150,158 150,166" fill="#0f766e" />
      <polygon points="398,162 390,158 390,166" fill="#0f766e" />
      <text x="270" y="153" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e" fontFamily="DM Sans, Helvetica, Arial, sans-serif">
        clear width ≥ 600 mm (800 mm preferred · ISO 14122-2 / AS 1657)
      </text>

      {/* Guardrail posts (side-mounted to stringer webs) */}
      <rect x="118" y="42" width="10" height="202" rx="1" fill="#334155" />
      <rect x="412" y="42" width="10" height="202" rx="1" fill="#334155" />
      {/* Side-mount bolts */}
      {[224, 236].map((by) => (
        <g key={by}>
          <circle cx="128" cy={by} r="2.2" fill="#94a3b8" />
          <circle cx="412" cy={by} r="2.2" fill="#94a3b8" />
        </g>
      ))}

      {/* Top rail and mid-rail */}
      <rect x="112" y="42" width="316" height="7" rx="2" fill="#1e293b" />
      <rect x="112" y="122" width="316" height="6" rx="2" fill="#475569" />

      {/* Toe boards (yellow, >= 3.5 in / 100 mm) */}
      <rect x="130" y="176" width="8" height="26" rx="1" fill="#d97706" />
      <rect x="402" y="176" width="8" height="26" rx="1" fill="#d97706" />

      {/* FRP catwalk grating panel (gritted top) */}
      <rect x="128" y="202" width="284" height="16" fill="#0f766e" stroke="#134e4a" strokeWidth="1.2" />
      <line x1="128" y1="202" x2="412" y2="202" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="3 2" />
      {Array.from({ length: 14 }, (_, idx) => (
        <rect key={idx} x={140 + idx * 19} y="204" width="6" height="13" fill="#eef7f5" />
      ))}

      {/* 316SS M-clip hold-downs */}
      {[152, 388].map((cx) => (
        <g key={cx}>
          <rect x={cx - 5} y="199" width="10" height="3" fill="#b45309" />
          <line x1={cx} y1="200" x2={cx} y2="227" stroke="#b45309" strokeWidth="2.4" />
        </g>
      ))}

      {/* Stringer I-beams */}
      {[128, 376].map((sx) => (
        <g key={sx}>
          <rect x={sx} y="218" width="36" height="7" fill="#64748b" stroke="#334155" strokeWidth="1" />
          <rect x={sx + 14} y="225" width="8" height="44" fill="#64748b" stroke="#334155" strokeWidth="1" />
          <rect x={sx} y="269" width="36" height="7" fill="#64748b" stroke="#334155" strokeWidth="1" />
        </g>
      ))}

      {/* Span dimension between stringers */}
      <line x1="164" y1="248" x2="376" y2="248" stroke="#1f2a30" strokeWidth="1.4" />
      <polygon points="164,248 172,244 172,252" fill="#1f2a30" />
      <polygon points="376,248 368,244 368,252" fill="#1f2a30" />
      <text x="270" y="264" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1f2a30" fontFamily="DM Sans, Helvetica, Arial, sans-serif">
        clear grating span L (check Δ ≤ L/200 &amp; 300 lb point load)
      </text>

      {/* Guardrail height dimension on right */}
      <line x1="448" y1="42" x2="448" y2="202" stroke="#1f2a30" strokeWidth="1.3" />
      <line x1="442" y1="42" x2="454" y2="42" stroke="#1f2a30" strokeWidth="1.3" />
      <line x1="442" y1="202" x2="454" y2="202" stroke="#1f2a30" strokeWidth="1.3" />
      <text x="458" y="114" fontSize="11.5" fontWeight="700" fill="#1f2a30" fontFamily="DM Sans, Helvetica, Arial, sans-serif">42 in ± 3 in</text>
      <text x="458" y="129" fontSize="11" fill="#5e6d75" fontFamily="DM Sans, Helvetica, Arial, sans-serif">(OSHA 1910.29)</text>
      <text x="458" y="144" fontSize="11" fill="#5e6d75" fontFamily="DM Sans, Helvetica, Arial, sans-serif">≥ 1,100 mm ISO</text>

      {/* Callouts on left & bottom */}
      <line x1="88" y1="188" x2="128" y2="188" stroke="#5e6d75" strokeWidth="1.2" />
      <text x="84" y="185" textAnchor="end" fontSize="11" fontWeight="600" fill="#b45309" fontFamily="DM Sans, Helvetica, Arial, sans-serif">toe board</text>
      <text x="84" y="198" textAnchor="end" fontSize="10.5" fill="#5e6d75" fontFamily="DM Sans, Helvetica, Arial, sans-serif">≥ 3.5 in / 100 mm</text>

      <line x1="152" y1="296" x2="152" y2="229" stroke="#b45309" strokeWidth="1.2" />
      <text x="152" y="311" textAnchor="middle" fontSize="11" fontWeight="600" fill="#b45309" fontFamily="DM Sans, Helvetica, Arial, sans-serif">
        316SS clip · ≥ 38 mm (1.5 in) flange bearing
      </text>
      <text x="394" y="311" textAnchor="middle" fontSize="11" fill="#5e6d75" fontFamily="DM Sans, Helvetica, Arial, sans-serif">
        FRP or steel stringers
      </text>
    </svg>
  );
}

const faqItems = [
  {
    question: "What is fiberglass catwalk grating?",
    answer: "It is molded or pultruded FRP grating used as the walking surface of a catwalk: a narrow elevated walkway for maintenance and service access along process lines, tank tops, roofs and pipe racks. The panels sit on stringers or existing steel and are held down with clips.",
  },
  {
    question: "What load does catwalk grating have to carry?",
    answer: "The load comes from the rule that governs the structure. ASCE 7-22 Table 4.3-1 and IBC Table 1607.1 list 40 psf with a 300 lb concentrated load for catwalks used for maintenance and service access, and 60 psf for walkways and elevated platforms other than exitways. EN ISO 14122-2 uses 2 kN/m² on the structure and 1.5 kN on a 200 × 200 mm area of the flooring.",
  },
  {
    question: "What deflection limit should be used when sizing catwalk grating?",
    answer: "Elevated catwalks are almost always governed by underfoot deflection (bounce) rather than ultimate breaking load. Engineering specifications commonly limit midspan deflection under pedestrian concentrated or uniform loads to L/200 or 6.4 mm (1/4 in), whichever is smaller. EN ISO 14122-2 additionally limits deflection to 1/200 of the span and caps any step difference between a loaded grating panel and its unloaded neighbor at 4 mm to prevent tripping.",
  },
  {
    question: "How wide should a catwalk be?",
    answer: "EN ISO 14122-2 asks for a clear width of at least 600 mm, recommends 800 mm, and 1,000 mm where several people pass. AS 1657 also sets 600 mm as the minimum. Guardrail posts and toe boards take up width, so set the grating panel wider than the clear walking width.",
  },
  {
    question: "Molded or pultruded grating for a catwalk?",
    answer: "Molded grating carries load in both directions, so it suits catwalks with cut-outs, angled ends and irregular supports. Pultruded grating has more glass along the bearing bars and spans further one way, which reduces the number of supports on a long straight run. Both are held with the same family of clips.",
  },
  {
    question: "When should a catwalk use 19 mm mini mesh instead of 38 mm square mesh?",
    answer: "Choose 19 × 19 mm mini mesh (or 13 mm micro openings) when the catwalk passes above operating aisles, packaging lines or sensitive equipment where dropped bolts, sockets or hand tools must not fall through a 38 mm opening, or when small-wheeled carts and accessible route rules apply.",
  },
  {
    question: "Can fiberglass catwalk grating be installed on industrial rooftops?",
    answer: "Yes. Rooftop maintenance walkways around HVAC units, skylights and solar arrays commonly pair UV-stabilized molded FRP grating (25 or 30 mm deep with a gritted top) with pultruded FRP channel sleepers and elastomeric roof pads so standing-seam metal or TPO/PVC membranes are protected without penetrations.",
  },
  {
    question: "How is catwalk grating fixed down?",
    answer: `With stainless steel hold-down clips at the supports. As a starting layout, use at least ${gratingClipTypicalStartingLayout[1].value.replace("Minimum ", "").replace(" panel-to-support hold-downs", "")} hold-downs per panel and at least ${gratingClipTypicalStartingLayout[0].value.replace("Minimum ", "").replace(" panel-to-support hold-downs", "")} on each support line, with a bearing length of 38 mm (1.5 in) or more. The approved layout drawing sets the final quantity.`,
  },
  {
    question: "Do you supply the catwalk structure as well as the grating?",
    answer: "Yes. Stringers and cross members come from the pultruded channel, I-beam and square tube catalog, guardrails from the handrail system, and stairs from the stair tread range. Send the layout and loads; the structure is designed for the project by the responsible engineer.",
  },
];

export default function CatwalkGratingPage() {
  const keyFacts = [
    { label: "What it is", value: "FRP grating used as the deck of a narrow elevated walkway for maintenance and service access." },
    { label: "Molded rows", value: `38 × 38 mm square mesh, ${CATWALK_DEPTHS.join(", ")} mm deep, ${moldedRows[0]?.weight ?? ""} to ${moldedRows[moldedRows.length - 1]?.weight ?? ""} kg/m² nominal.` },
    { label: "Pultruded rows", value: "I-bar series in 25, 30 and 38 mm depths with 40%, 50% or 60% open area." },
    { label: "Catwalk load", value: "ASCE 7-22: 40 psf (1.92 kPa) with a 300 lb (1.33 kN) concentrated load; EN ISO 14122-2: 2.0 kN/m² and 1.5 kN on 200 × 200 mm." },
    { label: "Deflection & width", value: "Clear width ≥ 600 mm (EN ISO 14122-2 / AS 1657); typical pedestrian comfort limit Δ ≤ L/200 or ≤ 6.4 mm (1/4 in)." },
    { label: "Fixing", value: "316 stainless steel clips, ≥ 38 mm stringer bearing, at least four hold-downs per panel as a starting layout." },
  ];

  return (
    <>
      <JsonLd
        data={buildProductFamilyPageSchema({
          name: "Fiberglass catwalk grating",
          description: seoTarget.description,
          path: pagePath,
          image: pultrudedGratingManualImages.hero,
          imageAlt: "Pultruded FRP grating laid as a rooftop walkway",
          category: "FRP grating for catwalks and walkways",
          material: ["Glass-fiber-reinforced thermoset"],
          productLine: "F1-GRID",
          additionalProperty: [
            { name: "Molded catwalk series", value: "38 × 38 mm square mesh (25, 30, 38 mm depths)" },
            { name: "Pultruded catwalk series", value: "I-bar 25, 30, 38 mm depths (40–60% open area)" },
            { name: "Reference catwalk floor load", value: "ASCE 7-22 40 psf + 300 lb concentrated load" },
            { name: "Minimum clear walking width", value: "600 mm (EN ISO 14122-2 / AS 1657)" },
          ],
          datePublished: "2026-11-25",
          dateModified: LAST_UPDATED,
        })}
      />
      <PageHeader
        tag="Catwalk grating"
        line={{ name: "F1-GRID", label: "Catwalks and walkways" }}
        updated={LAST_UPDATED}
        title="Fiberglass catwalk grating"
        description="Molded and pultruded FRP grating panels for maintenance catwalks and service walkways: the loads, deflection limits and widths the rules ask for, the catalog rows used most often, and the supports, clips and penetration details that complete the walkway."
        facts={[
          { label: "Catwalk load", value: "40 psf + 300 lb" },
          { label: "Clear width", value: "≥ 600 mm" },
          { label: "Molded", value: "38 × 38 mesh" },
          { label: "Pultruded", value: "I-bar, 25–38 mm" },
        ]}
        actions={{
          primary: { label: "Request a quote", href: buildRfqHref({ source: "product-header", product, productPath: pagePath }) },
          secondary: { label: "See catwalk rows", href: "#rows", variant: "secondary" },
          stickyMobile: true,
        }}
        figure={
          <Figure number={1} title="Catwalk cross-section" note="Diagram · not to scale" bleed>
            <CatwalkSectionFigure />
          </Figure>
        }
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/pultruded-frp-profiles" },
          { label: "Grating", href: "/products/grating" },
          { label: "Catwalk Grating" },
        ]}
      />
      <PageNav
        items={[
          { id: "key-facts", label: "Key facts" },
          { id: "rules", label: "Loads and widths" },
          { id: "rows", label: "Catwalk rows" },
          { id: "scenarios", label: "By environment" },
          { id: "build", label: "Supports and fixing" },
          { id: "faq", label: "FAQ" },
          { id: "quote", label: "Quote" },
        ]}
      />

      <KeyFacts
        title="Fiberglass catwalk grating: key facts"
        tone="muted"
        summary="Fiberglass catwalk grating is molded or pultruded FRP grating laid on stringers as the deck of a maintenance walkway. Most catwalks use a 38 × 38 mm molded mesh 25 to 38 mm deep, or a pultruded I-bar panel where the supports are further apart, sized for L/200 deflection comfort and fixed with 316SS clips."
        facts={keyFacts}
      />

      <PageSection id="rules" title="Loads, deflection limits and widths a catwalk is designed to" tone="white">
        <div className="grid gap-[20px] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="overflow-x-auto rounded-card border border-border-default bg-white">
            <table className="w-full min-w-[620px] border-collapse text-left text-f14 leading-golden">
              <caption className="sr-only">Reference floor loads for catwalks and walkways</caption>
              <thead>
                <tr className="border-b border-border-default bg-bg2">
                  {["Rule", "Applies to", "Load"].map((heading) => <th key={heading} scope="col" className={`${cell} whitespace-nowrap font-semibold text-t1`}>{heading}</th>)}
                </tr>
              </thead>
              <tbody>
                {catwalkLoads.map((row) => (
                  <tr key={`${row.rule}-${row.use}`} className="border-b border-border-default last:border-b-0">
                    <th scope="row" className={`${cell} font-semibold text-t1`}>{row.rule}</th>
                    <td className={`${cell} text-t2`}>{row.use}</td>
                    <td className={`${cell} text-t2`}>{row.load}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-[12px] text-f16 leading-golden text-t2">
            <p>
              A catwalk used only for maintenance carries a lighter uniform floor load than a general platform, yet the <strong>300 lb (1.33 kN) concentrated foot load</strong> and the pedestrian bounce limit almost always decide the panel depth and stringer spacing. Specify a deflection limit of <strong>L/200 or 6.4 mm (1/4 in)</strong>, and note EN ISO 14122-2&apos;s 4 mm maximum step offset between adjacent panels.
            </p>
            <p>
              Edge protection follows a separate rule. OSHA 1910.28 requires fall protection where a walking-working surface has an unprotected edge 4 ft (1.2 m) or more above a lower level, and 1910.29 sets the guardrail top edge at 42 in ± 3 in with a toeboard at least 3.5 in high where objects could fall on people below.
            </p>
            <p>
              Check the geometry of a layout in the <Link href="/tools/access-geometry-checker" className={link}>access geometry checker</Link>, and size guardrail posts in the <Link href="/tools/handrail-load-calculator" className={link}>FRP handrail load calculator</Link>.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection id="rows" title="Grating rows used for catwalks" tone="muted" intro="Rows taken from the molded and pultruded specification tables. Depth in mm, nominal weight in kg/m². The load table for the offered panel is sent with the quotation and checked against your span, load and deflection limit.">
        <div className="overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Molded and pultruded FRP grating rows used for catwalks</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Type", "Mesh or series", "Depth", "Open area", "Weight", "Use on a catwalk"].map((heading) => <th key={heading} scope="col" className={`${cell} whitespace-nowrap font-semibold text-t1`}>{heading}</th>)}
              </tr>
            </thead>
            <tbody>
              {candidates.map((row) => (
                <tr key={`${row.series}-${row.depth}`} className="border-b border-border-default last:border-b-0">
                  <td className={`${cell} text-t2`}>{row.family}</td>
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{row.series}</th>
                  <td className={`${cell} text-t2 tabular-nums`}>{row.depth}</td>
                  <td className={`${cell} text-t2 tabular-nums`}>{row.openArea}</td>
                  <td className={`${cell} text-t2 tabular-nums`}>{row.weight}</td>
                  <td className={`${cell} text-t2`}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-[20px] grid gap-[16px] md:grid-cols-2">
          <Figure number={2} title="Molded grating walkway" note="Catalog photo">
            <div className="relative aspect-[16/9]">
              <Image src={moldedGratingManualImageAssets.hero} alt="Molded FRP grating walkway with handrails in a coastal setting" fill sizes="(max-width: 767px) 94vw, 46vw" className="object-cover" />
            </div>
          </Figure>
          <Figure number={3} title="Pultruded grating walkway" note="Catalog photo">
            <div className="relative aspect-[16/9]">
              <Image src={pultrudedGratingManualImages.hero} alt="Pultruded FRP grating laid as a rooftop walkway" fill sizes="(max-width: 767px) 94vw, 46vw" className="object-cover" />
            </div>
          </Figure>
        </div>
        <p className="mt-[14px] text-f14 leading-golden text-t2">
          Full tables and panel sizes: <Link href="/products/molded-frp-grating" className={link}>molded FRP grating</Link> and <Link href="/products/frp-gratings" className={link}>pultruded FRP grating</Link>. All grating families: <Link href="/products/grating" className={link}>fiberglass grating</Link>. Choosing between the two: <Link href="/technology/molded-vs-pultruded-frp-grating" className={link}>molded vs pultruded grating</Link>.
        </p>
      </PageSection>

      <PageSection
        id="scenarios"
        title="Match catwalk series and resin to the site duty"
        tone="white"
        intro="Before picking panel depth alone, align the grid geometry, resin matrix and top grit with what sits underneath the catwalk and what splashes onto it."
      >
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left text-f14 leading-golden">
            <caption className="sr-only">Catwalk grating selection by industrial environment and support layout</caption>
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                {["Catwalk environment", "Preferred panel family", "Resin & surface", "Engineering reason"].map((heading) => (
                  <th key={heading} scope="col" className={`${cell} font-semibold text-t1`}>{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {catwalkScenarios.map((item) => (
                <tr key={item.environment} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className={`${cell} font-semibold text-t1`}>{item.environment}</th>
                  <td className={`${cell} text-t2`}>{item.preferred}</td>
                  <td className={`${cell} text-t2`}>{item.resinSurface}</td>
                  <td className={`${cell} text-t2`}>{item.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[14px] text-f14 leading-golden text-t2">
          For harsh acid, caustic or chlorine splash zones, see <Link href="/applications/frp-chemical-plant-platforms" className={link}>FRP chemical plant platforms</Link> and <Link href="/technology/pultrusion-resin-systems" className={link}>pultrusion resin systems</Link>. Where enclosed rail tunnels or offshore topsides mandate ultra-low smoke and char retention, review <Link href="/resources/blog/phenolic-resin" className={link}>phenolic resin fire-smoke performance</Link>.
        </p>
      </PageSection>

      <PageSection id="build" title="Supports, fixing and penetration detailing" tone="muted">
        <div className="grid gap-[12px] md:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Stringers", body: <>Two or more stringers run the length of the catwalk and set the grating span. They are usually pultruded <Link href="/products/fiberglass-structural-shapes/frp-channel" className={link}>FRP channel</Link>, <Link href="/products/fiberglass-structural-shapes/frp-i-beam" className={link}>I-beam</Link> or <Link href="/products/fiberglass-structural-shapes/frp-square-tube" className={link}>fiberglass square tube</Link>, or the existing steel.</> },
            { title: "Clips", body: <>Hold-downs go at every support line: at least four per panel and no more than 1,200 mm apart along a support as a starting layout. Estimate quantities on <Link href="/products/frp-grating-clips" className={link}>fiberglass grating clips</Link>.</> },
            { title: "Guardrail and toe board", body: <>Posts, rails and toe boards come from the <Link href="/products/frp-handrail-systems" className={link}>fiberglass handrail systems</Link> page and bolt to the stringers, not to the grating.</> },
            { title: "Access", body: <>Stairs, ladders and crossovers that reach the catwalk are covered under <Link href="/products/frp-access-platforms-stairs" className={link}>FRP access platforms and stairs</Link>.</> },
          ].map((item) => (
            <div key={item.title} className="rounded-card border border-border-default bg-white p-[16px]">
              <h3 className="text-f16 font-bold text-t1">{item.title}</h3>
              <p className="mt-[6px] text-f14 leading-golden text-t2">{item.body}</p>
            </div>
          ))}
        </div>

        <Figure
          number={4}
          title="Catwalk bearing-bar orientation, 38 mm stringer seating and pipe cut-out framing"
          note="Diagram · not to scale"
          bleed
          className="mt-[24px]"
          caption="Orient pultruded bearing bars perpendicular to the stringers, frame pipe cutouts larger than 150 mm with secondary trimmer kerbs, and resin-seal every cut edge."
        >
          <div className="relative aspect-[8/5] bg-white">
            <Image
              src="/images/products/grating/catwalk-grating-panel-layout-detailing.webp"
              alt="Plan diagram of fiberglass catwalk grating panels spanning perpendicular to longitudinal stringers with 316SS hold-down clips, 38 mm flange bearing, a framed pipe cutout collar, and deflection comfort criteria"
              fill
              sizes="(max-width: 1023px) 94vw, 90vw"
              className="object-contain"
            />
          </div>
        </Figure>

        <p className="mt-[16px] max-w-[900px] text-f14 leading-golden text-t2">
          Lay pultruded panels with the bearing bars across the stringers: cross-rods hold bar spacing and must never carry the main span. Maintain at least 38 mm (1.5 in) flange bearing at panel ends, leave a 3–6 mm clearance gap to curbs, add secondary support angles around pipe penetrations wider than 150 mm, and seal field-cut edges with catalyzed resin. See <Link href="/resources/blog/how-to-install-frp-grating" className={link}>how to install FRP grating</Link> for step-by-step cutting and clip rules.
        </p>
      </PageSection>

      <PageSection id="faq" title="Catwalk grating questions" tone="white">
        <FAQList items={faqItems} />
      </PageSection>

      <PageSection id="quote" title="Quote catwalk grating" tone="deep">
        <ProductRfq
          product={product}
          productPath={pagePath}
          intro="Send the catwalk layout with support spacing, the load rule and the exposure. We return the panel series and depth, a panel layout and the clip count."
          items={[
            { title: "Layout", text: "Length, clear width, support positions and spacing, cut-outs and changes of direction." },
            { title: "Load rule", text: "ASCE 7, EN ISO 14122, AS 1657 or the project value, with the deflection limit." },
            { title: "Exposure", text: "Chemicals, temperature, outdoor UV, and any fire or conductivity requirement." },
            { title: "Scope", text: "Grating only, or grating with stringers, handrail, toe board, stairs and clips." },
          ]}
        />
      </PageSection>

      <RelatedLinks
        background="white"
        groups={[
          { title: "Grating", links: [{ href: "/products/grating", label: "Fiberglass grating overview" }, { href: "/products/molded-frp-grating", label: "Molded FRP grating" }, { href: "/products/frp-gratings", label: "Pultruded FRP grating" }] },
          { title: "Specify", links: [{ href: "/resources/blog/how-to-read-frp-grating-load-table", label: "How to read a grating load table" }, { href: "/tools/frp-grating-selector", label: "FRP grating selector" }, { href: "/products/ada-frp-grating", label: "ADA small-opening grating" }] },
          { title: "Structure", links: [{ href: "/products/frp-access-platforms-stairs", label: "Access platforms and stairs" }, { href: "/products/frp-handrail-systems", label: "Industrial handrail systems" }, { href: "/products/frp-stair-treads", label: "Stair treads" }] },
        ]}
      />
    </>
  );
}
