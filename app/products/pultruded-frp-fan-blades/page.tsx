import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import ProductRfq from "@/components/products/ProductRfq";
import RelatedLinks from "@/components/sections/RelatedLinks";
import { GuideSection, GuideSources, GuideStandards, SourceRefs } from "@/components/sections/PultrusionGuidePage";
import JsonLd from "@/components/seo/JsonLd";
import { FAQList } from "@/components/ui/FAQ";
import Figure from "@/components/ui/Figure";
import { supplyTerms, usdRange, weeks } from "@/content/data/company";
import { getPultrusionGuide } from "@/content/data/pultrusionGuides";
import { BLADE_MASS_BASIS, BLADE_PLANNING_DENSITY, BLADE_SPEED_BASIS, bladeMassTable, rootPullN, rootPullTable, rpmTable } from "@/lib/bladeSection";
import { formatShortDate } from "@/lib/dates";
import { buildRfqHref } from "@/lib/rfq";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";

// The custom-component page for pultruded fan blades and small rotor blades (2027-01-01). The
// sourced sections, standards, sources and brief items stay in the shared guide data
// (content/data/pultrusionBladeGuides.ts); this page adds the scope, blade types, section rules,
// planning numbers, finishing, material, evidence and supply material in front. Figures are F1's own
// schematics (scripts/covers/draw-pultruded-fan-blade-figures.mjs) and every number in a table is
// calculated in lib/bladeSection.ts. No stock blade die, fan rating, efficiency, fatigue life,
// temperature rating or turbine certification is claimed anywhere on it.
const page = getPultrusionGuide("product", "pultruded-frp-fan-blades")!;
const path = "/products/pultruded-frp-fan-blades";
const updated = "2027-01-01";
const linkStyle = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";
const sectionLabels: Record<string, string> = { "blade-definition": "Define the blade", "constant-section-aerodynamics": "Constant section", "root-and-dynamics": "Root & dynamics", "material-and-fatigue": "Laminate & fatigue", "finishing-and-release": "Release" };
const figureDir = "/images/products/pultruded-fan-blades";
const figures = {
  rotor: { src: `${figureDir}/pultruded-frp-fan-blade-rotor.webp`, alt: "Axial fan seen along the shaft with six constant-chord pultruded FRP blades, and one blade taken apart into root fitting, pultruded blade length and molded tip cap above its hollow airfoil section" },
  uses: { src: `${figureDir}/constant-section-blade-applications.webp`, alt: "Four rotors that use constant-section pultruded blades: a cooling tower fan in its stack, an air-cooled heat exchanger fan under a tube bundle, a small three-blade wind rotor and a straight-bladed vertical-axis rotor" },
  compare: { src: `${figureDir}/pultruded-vs-molded-fan-blade.webp`, alt: "Plan views and root, mid and tip sections of a constant-chord pultruded fan blade with root fairing and tip cap, beside a tapered and twisted molded blade" },
  anatomy: { src: `${figureDir}/pultruded-airfoil-blade-section-anatomy.webp`, alt: page.imageAlt },
};

export const metadata: Metadata = buildPageMetadata({ title: page.title, description: page.description, path, image: `${path}/opengraph-image` });

const quoteHref = buildRfqHref({
  source: "pultrusion-guide-pultruded-frp-fan-blades",
  product: page.name,
  productPath: path,
  message: "Please review a pultruded blade section for my rotor.\nRotor: cooling tower fan / air-cooled exchanger fan / small wind turbine / other:\nDiameter, speed range, number of blades, hub diameter:\nAirfoil section drawing or sample available (drawing number / revision):\nChord, thickness, wall and webs; blade length and root details:\nRequired mass per meter, stiffness and blade-set matching:\nService: air temperature, wet or dry duty, water chemistry, UV, erosion:\nResin, color and tests needed for release:\nQuantity for the first order and per year; destination and target date:",
});

const moq = supplyTerms.moqMeters.toLocaleString("en-US");
const fmt = (value: number, digits = 1) => value.toFixed(digits);

// Who orders a blade section, and what each of them usually has in hand.
const buyers = [
  { title: "Fan manufacturers", text: "You design the hub, the pitch and the blade count, and you rate the fan. You need a profile maker for the blade section. Send the airfoil drawing and the laminate requirements; we return die feasibility, a first-article plan and a price per meter." },
  { title: "Cooling tower and air-cooler service companies", text: "You rebuild fans in the field and need blade lengths for a hub that already exists. Send the blade drawing, or a sample blade and its clamp. The section is quoted to that geometry; matching the duty and releasing the fan for service stay with you or the fan's maker." },
  { title: "Small wind turbine makers", text: "You hold the rotor design and the certification route. Send the section, the blade length and the fatigue requirement. The laminate is fixed on the die drawing and first-article blades go into your own test program." },
];

// Blade types and the part pultrusion plays in each. "Published" entries restate the cited sources.
const bladeTypes: Array<{ type: string; form: string; part: string; note: string; href?: string; hrefLabel?: string }> = [
  { type: "Cooling tower and air-cooled exchanger fans, small to mid diameter", form: "Constant-chord airfoil, hollow or solid, clamped at the hub", part: "The whole blade length", note: "Published case: vinyl ester blades up to 1.8 m (6 ft) long for fans of 0.9 to 5.5 m (3 to 18 ft)." },
  { type: "Large cooling tower and steam condenser fans", form: "Tapered, twisted airfoil made in a mold", part: "The shaft or spar that joins the airfoil to the hub", note: "Published case: a pultruded FRP shaft with carbon fiber on 6 to 11 m (20 to 36 ft) fans." },
  { type: "Small horizontal-axis wind rotors", form: "Thin cambered or hollow blade of constant chord", part: "The whole blade length; root pad and tip added afterwards", note: "Published case: a 229 mm (9 in) wide, 3.4 m (11 ft 3 in) long blade that replaced aluminum." },
  { type: "Straight-bladed vertical-axis rotors", form: "Symmetric airfoil, the same along the blade", part: "The whole blade length", note: "Published patent: straight pultruded blades, bent elastically into the curve of a Darrieus rotor." },
  { type: "Louver, damper and sunshade blades", form: "Aerofoil or elliptical slat that does not rotate", part: "The whole slat", note: "No centrifugal load or balance requirement.", href: "/products/frp-facade-panels", hrefLabel: "FRP facade and sunshade blades" },
  { type: "Utility-scale wind turbine blades", form: "Molded shells with twist and taper", part: "Spar-cap panels inside the blade, not the blade", note: "A different product and qualification route.", href: "/products/wind-turbine-blade-panels", hrefLabel: "Wind turbine blade panels" },
];

// What the die can and cannot do for an airfoil section.
const sectionRules = [
  { title: "One skin wall round the outline", text: "The skin is drawn with one thickness from the leading edge to the trailing edge. Stiffness is added with webs or with a thicker skin everywhere. Local pads next to thin walls cure unevenly and bow or twist the length, and a twisted blade cannot be pitched correctly." },
  { title: "A nose radius the glass can follow", text: "Mat and fabric have to wrap the leading edge inside the die. A nose radius at least about equal to the skin wall keeps reinforcement in the leading edge, the part of the blade that meets droplets, dust and handling knocks first." },
  { title: "A trailing edge with thickness", text: "A knife edge cannot be filled with glass and chips when blades are stacked. Draw a blunt trailing edge of a stated thickness, or a short solid land. What that costs in air performance is for the fan or turbine maker to judge." },
  { title: "Cells the mandrels can form", text: "Each hollow cell is formed by a steel mandrel held only at the die entry, so a long, thin mandrel deflects. Small chords are drawn solid or with one cell, wide chords with two or three. Root holes, inserts and caps are added to the cut length, from one datum end." },
];

// The parts of a finished blade, by how they are made and who F1 treats as the maker.
const bladeParts = [
  { part: "Blade length (the airfoil section)", made: "Pultruded", scope: "F1 die and production. Cut to length, drilled at the root, weighed and marked.", note: "One die makes every blade length for a fan range." },
  { part: "Root doubler strips and insert blanks", made: "Pultruded and machined", scope: "Constant-section parts from a second die or from flat stock, to your drawing.", note: "Bonding them to the blade is quoted only with a qualified bonding procedure from the maker." },
  { part: "Root fitting, clamp or shank", made: "By the maker", scope: "Not F1 supply. Metal or molded, designed and tested with the blade as one joint.", note: "The most highly stressed part of a constant-section blade." },
  { part: "Tip cap, root cap and root fairing", made: "Molded", scope: "Separate line items from a molding source, to your drawing, or supplied by the maker.", note: "Their shape changes along the blade, so they cannot come out of a pultrusion die." },
  { part: "Leading-edge protection", made: "Applied", scope: "Tape, coating or a bonded strip named on the maker's drawing.", note: "Needed where droplets or dust erode the nose; it is part of the tested configuration." },
  { part: "Hub, seal disc and drive", made: "By others", scope: "Not F1 supply.", note: "Keep them on the fan maker's bill of materials." },
  { part: "Balancing and pitch setting", made: "By the maker", scope: "Done on the assembled rotor. F1 supplies the weighing record for each blade.", note: "Matching a set by mass is not a balance grade." },
];

const materials = [
  { title: "Resin: chosen by the air the blade works in", points: ["Isophthalic polyester for dry, ambient air and general outdoor duty", "Vinyl ester for wet, chlorinated or salt-laden cooling tower air and for warmer air streams", "Epoxy or polyurethane by review, where the maker's fatigue or stiffness target asks for it"], note: "The resin name carries no temperature rating. The limit comes from the glass transition temperature measured on the offered laminate, with the maker's margin." },
  { title: "Reinforcement: built for bending and for twist", points: ["Glass roving along the blade for bending stiffness and root pull", "Stitched fabric or mat in the skins for torsional stiffness, shear and bolt bearing at the root", "Layup fixed on the die drawing and kept the same from first article to series"], note: "A blade is loaded in bending, torsion and tension together for millions of cycles, so the share of off-axis glass matters more than in a beam." },
  { title: "Surface and color: molded in", points: ["Polyester surface veil over the whole outline for a smooth, resin-rich aerodynamic face", "UV stabilizer in the resin for outdoor rotors", "Pigmented through the wall; a coating can be added and then belongs to the tested blade"], note: "Release agent reaches the surface during pultrusion. Areas to be bonded or coated are abraded first, and the drawing should say where." },
];

// The evidence a blade specification usually asks for, and where each number comes from.
const evidence: Array<{ ask: string; method: string; from: string }> = [
  { ask: "Chord, thickness, contour, twist over the length, straightness", method: "Approved drawing; ASTM D3917 as baseline", from: "Inspection record for each batch against the drawing datums and a contour gauge or scan." },
  { ask: "Mass per meter and blade mass", method: "Weighing record", from: "Every blade weighed and marked, so the maker can match sets." },
  { ask: "Tensile strength and modulus along the blade", method: "ISO 527-4 / ASTM D3039", from: "Coupons cut from the blade skin." },
  { ask: "Flexural strength and modulus, both directions", method: "ISO 14125", from: "Coupons cut lengthwise and crosswise from the skin." },
  { ask: "Interlaminar shear", method: "ISO 14130", from: "Short-beam coupons from the skin; a check on cure and wet-out." },
  { ask: "Glass content and density", method: "ISO 1172; ISO 1183-1 / ASTM D792", from: "Batch record against the layup on the die drawing." },
  { ask: "Glass transition temperature", method: "ISO 11357-2 (DSC) or ASTM E1640 (DMA)", from: "Test on the offered laminate; the basis for any air-temperature limit." },
  { ask: "Water absorption and Barcol hardness", method: "ISO 62 / ASTM D570; ASTM D2583", from: "Batch record; hardness is a cure check, not a strength value." },
  { ask: "Bending and torsional stiffness of the section", method: "Agreed blade-length test", from: "Load-deflection and twist test on a cut length, compared with the maker's target." },
  { ask: "Fatigue of the blade with its root joint", method: "The maker's test program", from: "Finished blades with their fittings, at the maker's or an agreed laboratory. Not a coupon value." },
  { ask: "Visual quality of aerodynamic surfaces", method: "ASTM D4385 terms; agreed level", from: "Inspection record; leading edge and bonded areas to the stricter level." },
];

const steps = [
  { title: "Drawing review", duration: `Reply in ${supplyTerms.responseTime}`, text: "We check the section against the die rules above, mark what has to change and say which parts of the blade are pultruded. You get a budget price per meter and a tooling charge." },
  { title: "Die and first article", duration: `Die ${weeks(supplyTerms.dieManufactureWeeks)}, trial 1–2 weeks`, text: "The die and its mandrels are cut to the approved section. First-article lengths are measured for contour, twist and mass per meter and sent with the inspection record." },
  { title: "Your tests", duration: "Set by your program", text: "Coupon tests run on first-article material. Stiffness, fatigue and fan or rotor tests are yours. Until they pass and you release the part, every length is marked as a development sample." },
  { title: "Series production", duration: `${weeks(supplyTerms.newDieLeadTimeWeeks)} from approved drawing to first delivery`, text: `Blades are cut, drilled, weighed, marked and packed with the trailing edges protected. The minimum order is ${moq} m per section, for a first run or a repeat order.` },
  { title: "Repeat orders and spares", duration: `Existing die: ${weeks(supplyTerms.existingDieVariantLeadTimeWeeks)}`, text: "Repeat orders reference the released drawing revision, layup and color. A change to any of them is raised with you before production, because your qualification rests on that configuration." },
];

const massRows = bladeMassTable();
const rpmRows = rpmTable();
const pullRows = rootPullTable();
// Worked example tying the three tables together: a 400 mm chord with a 3 mm skin at 50 m/s.
const exampleMass = massRows.find((row) => row.chordMm === 400)!.cells.find((cell) => cell.skinMm === 3)!.massKgPerM;
const examplePullKn = rootPullN(exampleMass, 50, BLADE_SPEED_BASIS.hubRatio) / 1000;

function Plate({ figure, preload = false, sizes = "(max-width: 1024px) 94vw, 56vw" }: { figure: { src: string; alt: string }; preload?: boolean; sizes?: string }) {
  return <div className="relative aspect-[8/5] bg-white"><Image src={figure.src} alt={figure.alt} fill sizes={sizes} preload={preload} className="object-contain" /></div>;
}

const tableFrame = "overflow-hidden rounded-card border border-border-default bg-white";
const captionStyle = "border-b border-border-default px-[20px] py-[16px] text-left font-semibold text-t1";
const th = "px-[16px] py-[12px]";
const td = "px-[16px] py-[12px] leading-relaxed text-t2";
const num = "px-[16px] py-[12px] text-right tabular-nums text-t2";
const tableNote = "border-t border-border-default p-[20px] text-f12 leading-relaxed text-t3";

export default function PultrudedFanBladesPage() {
  const nav = [
    { id: "role", label: "What we supply" },
    { id: "blade-types", label: "Blade types" },
    { id: "section", label: "Section design" },
    { id: "numbers", label: "Speed & root pull" },
    { id: "blade-parts", label: "Blade parts" },
    { id: "material", label: "Material" },
    { id: "evidence", label: "Test evidence" },
    { id: "supply", label: "Die to delivery" },
    ...page.sections.map((section) => ({ id: section.id, label: sectionLabels[section.id] ?? section.title })),
    { id: "standards", label: "Standards" },
    { id: "faq", label: "Questions" },
    { id: "sources", label: "Sources" },
    { id: "quote", label: "Project brief" },
  ];
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "TechArticle",
        headline: page.heading,
        name: page.name,
        description: page.description,
        url: absoluteUrl(path),
        mainEntityOfPage: absoluteUrl(path),
        dateModified: updated,
        image: absoluteUrl(figures.rotor.src),
        publisher: { "@id": "https://www.f1composite.com/#organization" },
        citation: page.sources.map((source) => source.url),
      }} />
      <PageHeader
        tag="Custom pultruded component"
        title="Pultruded FRP fan blades and small rotor blades, made to your airfoil drawing"
        description="A pultruded fan blade is one airfoil section, the same from root to tip: a fiberglass shape, usually hollow, pulled through a steel die and cut to any length. That suits the blades of axial fans in cooling towers and air-cooled heat exchangers, and the straight blades of small wind turbines. F1 Composite cuts a die to your section drawing, pultrudes the blade in the resin and layup you specify, then cuts, drills, weighs and marks each length. The hub, root fitting, tip cap, balancing and the rating of the fan or turbine stay with its maker."
        updated={updated}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products/product-lines" }, { label: "Custom pultruded profiles", href: "/products/custom-pultruded-profiles" }, { label: page.name }]}
        facts={[{ label: "Made by", value: "Pultrusion, to your section" }, { label: "Section envelope", value: "Up to 600 × 300 mm" }, { label: "New die to first delivery", value: weeks(supplyTerms.newDieLeadTimeWeeks) }, { label: "MOQ", value: `${moq} m per section` }]}
        actions={{ primary: { label: "Send your blade drawing", href: quoteHref }, secondary: { label: "See the section rules", href: "#section", variant: "secondary" }, stickyMobile: true }}
        figure={<Figure number={1} title="A fan with pultruded blades" caption="The blade length is the pultruded part. Hub, seal disc, root fitting and tip cap are the fan maker's."><Plate figure={figures.rotor} preload sizes="(max-width: 1023px) 94vw, 44vw" /></Figure>}
      />
      <PageNav items={nav} />

      <PageSection id="role" title="What F1 supplies, and to whom" intro="Fans and small turbines are designed, rated and warranted by their makers. Pultruded FRP blades are an established part of that trade: another pultruder has published its supply of blade lengths to an axial fan maker for cooling towers and air-cooled heat exchangers. F1's place in the chain is the same: the blade section, made to the drawing, with the records the maker asks for.">
        <div className="grid gap-[20px] md:grid-cols-3">{buyers.map((buyer) => <article key={buyer.title} className="rounded-card border border-border-default bg-bg2 p-[20px]"><h3 className="text-f18 font-bold text-t1">{buyer.title}</h3><p className="mt-[8px] text-f14 leading-relaxed text-t2">{buyer.text}</p></article>)}</div>
        <div className="mt-[24px] grid gap-[16px] md:grid-cols-2">
          <div className="rounded-card border border-border-default bg-white p-[20px]"><h3 className="text-f16 font-bold text-t1">Inside F1&apos;s scope</h3><ul className="mt-[8px] space-y-[6px] text-f14 leading-relaxed text-t2">{["Die and mandrel design and manufacture for your airfoil section", "Pultrusion in the specified resin, layup, surface veil and color", "Cutting to blade length, root drilling and slotting to the fabrication drawing", "First-article measurement, batch inspection records and the agreed coupon tests", "Weighing and marking of every blade; export packing of long thin-walled lengths"].map((item) => <li key={item}>· {item}</li>)}</ul></div>
          <div className="rounded-card border border-border-default bg-white p-[20px]"><h3 className="text-f16 font-bold text-t1">Outside it</h3><ul className="mt-[8px] space-y-[6px] text-f14 leading-relaxed text-t2">{["The airfoil design, and the air performance, noise and efficiency of the fan", "Hubs, clamps, root fittings, seal discs, tip caps and drives", "Blade and root-joint fatigue testing, natural-frequency checks and the speed range", "Balancing of the assembled rotor and setting of blade pitch", "Fan ratings, turbine certification and release for service"].map((item) => <li key={item}>· {item}</li>)}</ul></div>
        </div>
        <SourceRefs page={page} ids={["strongwell-fan", "cofimco-shaft"]} />
      </PageSection>

      <PageSection id="blade-types" title="Which blades suit pultrusion, and which do not" tone="muted" intro="Pultrusion makes one section continuously, so it suits blades whose section does not need to change along the length, and the constant-section parts inside blades that do. The table sets out the common cases and says plainly where a molded blade is the normal choice.">
        <Figure number={2} title="Four rotors that use a constant-section blade" caption="Duty differs more than geometry: wet or dry air, steady or gusting load. That is what sets the resin, the leading edge and the fatigue evidence."><Plate figure={figures.uses} sizes="(max-width: 1024px) 94vw, 80vw" /></Figure>
        <div className={`mt-[24px] ${tableFrame}`}><div className="relative overflow-x-auto"><table className="w-full min-w-[900px] border-collapse text-left text-f14"><caption className={captionStyle}>Blade types and the part pultrusion plays in each</caption><thead className="bg-bg2"><tr>{["Blade", "Usual form", "Pultruded part", "Reference"].map((head) => <th key={head} scope="col" className={th}>{head}</th>)}</tr></thead><tbody>{bladeTypes.map((row) => <tr key={row.type} className="border-t border-border-default align-top"><th scope="row" className="px-[16px] py-[12px] font-semibold text-t1">{row.type}</th><td className={td}>{row.form}</td><td className={td}>{row.part}</td><td className={td}>{row.note}{row.href ? <> See <Link href={row.href} className={linkStyle}>{row.hrefLabel}</Link>.</> : null}</td></tr>)}</tbody></table></div></div>
        <SourceRefs page={page} ids={["strongwell-fan", "cofimco-shaft", "strongwell-wind", "flowind-patent"]} />
        <div className="mt-[32px]">
          <Figure number={3} title="A pultruded blade beside a molded one" caption="A die fixes one section and one angle. Root fairings and tip caps are added afterwards; taper and twist need a mold."><Plate figure={figures.compare} sizes="(max-width: 1024px) 94vw, 80vw" /></Figure>
        </div>
        <p className="mt-[16px] max-w-[880px] text-f14 leading-relaxed text-t2">What the missing taper and twist cost, and how makers recover part of it, is set out with its sources under <a href="#constant-section-aerodynamics" className={linkStyle}>constant section</a>. Structural profiles for the tower itself are on the <Link href="/applications/frp-cooling-tower-profiles" className={linkStyle}>FRP cooling tower profiles</Link> page.</p>
      </PageSection>

      <PageSection id="section" title="Designing an airfoil section the die can make" intro="Every feature of a pultruded blade runs its full length. The four rules below decide whether an airfoil drawn for extrusion or molding can be pultruded as it stands or needs a small change first.">
        <div className="grid items-start gap-[24px] lg:grid-cols-[1.35fr_1fr]">
          <Figure number={4} title="Anatomy of a hollow pultruded blade section" caption={page.imageCaption}><Plate figure={figures.anatomy} /></Figure>
          <div className="grid gap-[12px]">{sectionRules.map((rule) => <div key={rule.title} className="border-t-2 border-teal pt-[10px]"><h3 className="text-f16 font-bold text-t1">{rule.title}</h3><p className="mt-[6px] text-f14 leading-relaxed text-t2">{rule.text}</p></div>)}</div>
        </div>
        <div className="mt-[32px] grid items-start gap-[24px] lg:grid-cols-[1.2fr_1fr]">
          <div className={tableFrame}><div className="relative overflow-x-auto"><table className="spec-table w-full min-w-[560px] border-collapse text-left text-f14"><caption className={captionStyle}>Planning mass of a hollow blade section, kg per meter</caption><thead className="bg-bg2"><tr><th scope="col" className={th}>Chord</th><th scope="col" className={`${th} text-right`}>Thickness</th>{BLADE_MASS_BASIS.skinsMm.map((skin) => <th key={skin} scope="col" className={`${th} text-right`}>{skin} mm skin</th>)}</tr></thead><tbody>{massRows.map((row) => <tr key={row.chordMm} className="border-t border-border-default"><th scope="row" className="px-[16px] py-[12px] font-semibold text-t1">{row.chordMm} mm</th><td className={num}>{fmt(row.thicknessMm, 0)} mm</td>{row.cells.map((cell) => <td key={cell.skinMm} className={num}>{fmt(cell.massKgPerM, 2)}</td>)}</tr>)}</tbody></table></div><p className={tableNote}>Calculated, not measured. Reference shape: NACA {BLADE_MASS_BASIS.designation} outline (thickness 15% of chord) with two webs at {BLADE_MASS_BASIS.webStations.map((station) => `${Math.round(station * 100)}%`).join(" and ")} of chord, webs the same wall as the skin. Mass = (outline length less π × wall) × wall, plus the webs, × {BLADE_PLANNING_DENSITY} g/cm³. The solid trailing edge and fillets are not counted, so a real section is a little heavier. The quoted mass comes from the approved section and the first article.</p></div>
          <div className="rounded-card border border-border-default bg-bg2 p-[20px]"><h3 className="text-f16 font-bold text-t1">Limits to plan around</h3><dl className="mt-[10px] grid gap-[10px] text-f14 leading-relaxed sm:grid-cols-[auto_1fr]"><dt className="font-semibold text-t1">Chord</dt><dd className="text-t2">The section has to fit a 600 × 300 mm envelope, so chords up to about 600 mm; feasibility is confirmed on the drawing.</dd><dt className="font-semibold text-t1">Wall</dt><dd className="text-t2">From 1.5 mm. Thin skins on wide chords are limited by handling and by the stiffness you need.</dd><dt className="font-semibold text-t1">Length</dt><dd className="text-t2">Any cut length from one die; {supplyTerms.standardLengthM} m stock lengths as standard, up to 14 m by agreement. Lengths over about 11.8 m do not fit a standard container.</dd><dt className="font-semibold text-t1">Twist and taper</dt><dd className="text-t2">None from the die. Pitch is set at the hub; fairings and caps are separate parts.</dd><dt className="font-semibold text-t1">Tolerances</dt><dd className="text-t2">Agreed on the drawing, feature by feature: chord, thickness, contour, twist per meter and mass per meter.</dd></dl><p className="mt-[12px] text-f14 leading-relaxed text-t2">Process limits and how tolerances are stated are on the <Link href="/products/custom-pultruded-profiles" className={linkStyle}>custom pultruded profiles</Link> page.</p></div>
        </div>
      </PageSection>

      <PageSection id="numbers" title="Two numbers to settle early: tip speed and root pull" tone="muted" intro="Both follow from arithmetic, and both are simpler for a constant-section blade than for a tapered one. They are planning figures for the first conversation; the fan or turbine maker's own analysis governs.">
        <div className="grid items-start gap-[24px] lg:grid-cols-2">
          <div className={tableFrame}><div className="relative overflow-x-auto"><table className="spec-table w-full min-w-[480px] border-collapse text-left text-f14"><caption className={captionStyle}>Rotor speed for a given tip speed, rev/min</caption><thead className="bg-bg2"><tr><th scope="col" className={th}>Fan diameter</th>{BLADE_SPEED_BASIS.tipSpeedsMs.map((speed) => <th key={speed} scope="col" className={`${th} text-right`}>{speed} m/s</th>)}</tr></thead><tbody>{rpmRows.map((row) => <tr key={row.diameterM} className="border-t border-border-default"><th scope="row" className="px-[16px] py-[12px] font-semibold text-t1">{fmt(row.diameterM)} m ({fmt(row.diameterFt, 0)} ft)</th>{row.rpm.map((value, index) => <td key={index} className={num}>{Math.round(value).toLocaleString("en-US")}</td>)}</tr>)}</tbody></table></div><p className={tableNote}>Tip speed = π × diameter × rev/min ÷ 60. The maker sets it against the noise limit, the erosion risk and the purchaser&apos;s specification; the three columns are round numbers for comparison, not limits.</p></div>
          <div className={tableFrame}><div className="relative overflow-x-auto"><table className="spec-table w-full min-w-[480px] border-collapse text-left text-f14"><caption className={captionStyle}>Centrifugal pull at the blade root, kN</caption><thead className="bg-bg2"><tr><th scope="col" className={th}>Blade mass</th>{BLADE_SPEED_BASIS.tipSpeedsMs.map((speed) => <th key={speed} scope="col" className={`${th} text-right`}>{speed} m/s</th>)}</tr></thead><tbody>{pullRows.map((row) => <tr key={row.massKgPerM} className="border-t border-border-default"><th scope="row" className="px-[16px] py-[12px] font-semibold text-t1">{fmt(row.massKgPerM)} kg/m</th>{row.pullKn.map((value, index) => <td key={index} className={num}>{fmt(value, 2)}</td>)}</tr>)}</tbody></table></div><p className={tableNote}>Pull = mass per meter × tip speed² × (1 − hub ratio²) ÷ 2, for a blade with the same mass per meter along its length and a hub radius {Math.round(BLADE_SPEED_BASIS.hubRatio * 100)}% of the tip radius. At a fixed tip speed it does not depend on the fan diameter. Fittings, caps and fairings add to it, and bending from air load is a separate check.</p></div>
        </div>
        <p className="mt-[20px] max-w-[880px] text-f14 leading-relaxed text-t2">Read the two tables together with the mass table above: a 400 mm chord with a 3 mm skin is about {fmt(exampleMass)} kg/m, so at 50 m/s each blade pulls on its root fitting with roughly {fmt(examplePullKn)} kN before any fitting is counted. That is the load the root holes, the insert or the clamp must carry for the life of the fan.</p>
      </PageSection>

      <PageSection id="blade-parts" title="From pultruded length to finished blade" intro="A finished blade is more than its airfoil. The parts whose shape is constant can come out of a die; the parts that change along the blade are molded or machined and go on the quotation as separate lines, or stay with the maker.">
        <div className={tableFrame}><div className="relative overflow-x-auto"><table className="w-full min-w-[820px] border-collapse text-left text-f14"><caption className={captionStyle}>Blade parts and how F1 quotes each</caption><thead className="bg-bg2"><tr>{["Part", "How it is made", "How F1 quotes it", "Why"].map((head) => <th key={head} scope="col" className={th}>{head}</th>)}</tr></thead><tbody>{bladeParts.map((row) => <tr key={row.part} className="border-t border-border-default align-top"><th scope="row" className="px-[16px] py-[12px] font-semibold text-t1">{row.part}</th><td className={`px-[16px] py-[12px] font-semibold ${row.made.startsWith("Pultruded") ? "text-teal-text" : "text-t2"}`}>{row.made}</td><td className={td}>{row.scope}</td><td className="px-[16px] py-[12px] leading-relaxed text-t3">{row.note}</td></tr>)}</tbody></table></div></div>
        <SourceRefs page={page} ids={["nrel-analysis", "cofimco-shaft"]} />
      </PageSection>

      <PageSection id="material" title="Material: resin, glass and surface to the duty" tone="muted" intro="A blade specification usually fixes three things: the air the blade runs in, the stiffness and fatigue it must show, and how its surface holds up outdoors. Each maps to a choice made before the die is cut.">
        <div className="grid gap-[20px] lg:grid-cols-3">{materials.map((item) => <article key={item.title} className="flex flex-col rounded-card border border-border-default bg-white p-[20px]"><h3 className="text-f18 font-bold text-t1">{item.title}</h3><ul className="mt-[10px] space-y-[6px] text-f14 leading-relaxed text-t2">{item.points.map((point) => <li key={point}>· {point}</li>)}</ul><p className="mt-auto border-t border-border-default pt-[12px] text-f12 leading-relaxed text-t3">{item.note}</p></article>)}</div>
        <p className="mt-[20px] max-w-[880px] text-f14 leading-relaxed text-t2">How the resin families differ is on the <Link href="/technology/pultrusion-resin-systems" className={linkStyle}>pultrusion resin systems</Link> page, and coupon values for standard glass-reinforced pultrusion, with the method behind each, are on the <Link href="/technology/pultruded-profile-performance" className={linkStyle}>pultruded profile performance</Link> page. A blade layup carries more off-axis glass than a structural shape, which changes several of those values, so the offered laminate is tested instead of quoted from a table.</p>
      </PageSection>

      <PageSection id="evidence" title="Test evidence: what a blade specification asks for" intro="Send the specification and we match each requirement to a method and a record. No fatigue life, temperature rating, fan efficiency or noise figure is stated on this page, because none exists apart from a tested section on a tested rotor.">
        <div className={tableFrame}><div className="relative overflow-x-auto"><table className="w-full min-w-[760px] border-collapse text-left text-f14"><thead className="bg-bg2"><tr>{["Requirement", "Usual method", "Where the result comes from"].map((head) => <th key={head} scope="col" className={th}>{head}</th>)}</tr></thead><tbody>{evidence.map((row) => <tr key={row.ask} className="border-t border-border-default align-top"><th scope="row" className="px-[16px] py-[12px] font-semibold text-t1">{row.ask}</th><td className="px-[16px] py-[12px] font-mono text-f12 text-t2">{row.method}</td><td className={td}>{row.from}</td></tr>)}</tbody></table></div><p className={tableNote}>The methods listed are the ones profile specifications commonly name; your specification and the adopted edition of its standards decide which apply and what the limits are. Reports are issued for the tested configuration and are supplied with their laboratory, date and specimen description.</p></div>
      </PageSection>

      <PageSection id="supply" title="From drawing to delivered blades" tone="muted" intro={`A new airfoil section needs a new die. Tooling is a one-time charge: about ${usdRange(supplyTerms.dieCostUsd.singleCavity)} for a small solid or single-cell section, and ${usdRange(supplyTerms.dieCostUsd.largeOrMultiCavity)} for a wide multi-cell airfoil with its mandrels. These are planning ranges; the quotation follows the drawing.`}>
        <ol className="grid gap-[16px] md:grid-cols-2 xl:grid-cols-5">{steps.map((step, index) => <li key={step.title} className="flex flex-col rounded-card border border-border-default bg-white p-[20px]"><p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Step {index + 1}</p><h3 className="mt-[4px] text-f18 font-bold text-t1">{step.title}</h3><p className="mt-[4px] text-f14 font-semibold text-teal-text">{step.duration}</p><p className="mt-[8px] text-f14 leading-relaxed text-t2">{step.text}</p></li>)}</ol>
      </PageSection>

      {page.sections.map((section, index) => <GuideSection key={section.id} page={page} section={section} tone={index % 2 === 0 ? "white" : "muted"} />)}

      <PageSection id="standards" title="Standards and acceptance evidence" tone="muted" intro="The fan or turbine maker and its customer decide which standards apply to a rotor and in which edition. A profile maker's record is evidence for the blade length; it is not a rating of the fan or a certificate for the turbine.">
        <GuideStandards page={page} />
        <p className="mt-[20px] max-w-[880px] text-f14 leading-relaxed text-t3">Public source scopes were reviewed on <time dateTime={updated}>{formatShortDate(updated)}</time>. These references do not establish that any F1 section holds a fan rating, a balance grade or a turbine certification.</p>
      </PageSection>

      <PageSection id="faq" title="Pultruded fan blades: practical questions">
        <FAQList items={[
          { question: "What is a pultruded fan blade?", answer: "A fan blade cut from a continuous pultruded profile: glass fiber and resin pulled through a heated steel die in the shape of the airfoil. The blade has the same chord, thickness and angle from root to tip. The fan maker adds the root fitting and the tip cap, sets the pitch at the hub and balances the rotor." },
          { question: "Why use FRP fan blades in a cooling tower?", answer: "The air in a wet cooling tower is saturated and often carries chlorides and treatment chemicals. A glass-reinforced laminate in a suitable resin does not corrode in it, and a hollow section is light for its stiffness, which lowers the pull on the hub. Extruded aluminum and pultruded FRP are both constant-section blades; the choice between them rests on the air chemistry, the temperature and the maker's tested design." },
          { question: "What chord and blade length can be pultruded?", answer: `The section has to fit a 600 × 300 mm die envelope, so chords up to about 600 mm. Length is not limited by the process: the profile is continuous and is cut to the blade length, with ${supplyTerms.standardLengthM} m stock lengths as standard and up to 14 m by agreement. Small chords are usually solid or single-cell; wide chords take two or three cells.` },
          { question: "Can you make a blade from a sample instead of a drawing?", answer: "Yes, where you have the right to reproduce the design. We measure the sample, draw the section, confirm the fit and contour dimensions with you and cut a die to it. The result matches the geometry. Whether it may run on a given fan is decided by the fan's maker or operator, usually after a fit check, a weighing check and their own tests." },
          { question: "What are the minimum quantity and lead time?", answer: `The minimum order is ${moq} m per section, for the first run on a new die or a repeat order; that is about ${Math.floor(supplyTerms.moqMeters / 1.8).toLocaleString("en-US")} blades 1.8 m long. A new section takes ${weeks(supplyTerms.newDieLeadTimeWeeks)} from approved drawing to first delivery, of which ${weeks(supplyTerms.dieManufactureWeeks)} is die manufacture. Your own stiffness and fatigue tests add their schedule.` },
          { question: "Do you make blades for large wind turbines?", answer: "No. Utility-scale blades are molded shells with twist and taper. Pultrusion supplies the spar-cap panels inside them, which are a separate product with their own qualification route and are described on the wind turbine blade panels page." },
          ...page.faqs,
        ]} />
      </PageSection>

      <PageSection id="sources" title="Technical sources and further reading" tone="muted" intro="Public laboratory reports give the engineering of constant-section blades. Industry sources show how other makers describe pultruded blades and blade parts. None of them is evidence for an F1 section.">
        <GuideSources page={page} />
      </PageSection>

      <PageSection id="quote" title="Prepare a blade brief" tone="deep">
        <ProductRfq
          product={page.name}
          productPath={path}
          quoteHref={quoteHref}
          quoteLabel="Send your blade drawing"
          intro="Send the airfoil section drawing or a sample, the rotor data, the laminate and test requirements and the quantities by blade length. We reply with die feasibility, the first-article plan and a price per meter."
          items={page.specification.map((item, index) => ({ title: `${String(index + 1).padStart(2, "0")} · ${item}` }))}
          links={page.related.slice(0, 3)}
        />
      </PageSection>
      <RelatedLinks title="Continue the specification" groups={[{ title: "Products and application guidance", links: [...page.related, { href: "/products/frp-facade-panels", label: "Aerofoil louver and sunshade blades" }, { href: "/technology/pultrusion-process", label: "How pultrusion works" }, { href: "/technology/pultruded-profile-performance", label: "Pultruded profile performance data" }] }]} />
    </>
  );
}
