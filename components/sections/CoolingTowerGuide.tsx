import type { ReactNode } from "react";
import Link from "next/link";
import type { FAQItem } from "@/components/ui/FAQ";
import { E23_MIN } from "@/lib/catalog/en13706";

const link = "font-semibold text-teal-text underline underline-offset-4 hover:text-teal";

const components: { part: string; role: string; form: string; scope: ReactNode }[] = [
  { part: "Columns, beams and bracing", role: "Carry the fan, fill, water and wind loads to the basin", form: "Pultruded square tubes, I-beams, channels and angles", scope: <><Link href="/products/fiberglass-structural-shapes" className={link}>FRP structural shapes</Link>, cut and drilled to drawing</> },
  { part: "Fan deck and walkways", role: "Working surface around the fan; a solid deck also closes the plenum", form: "Pultruded deck panels or grating", scope: <Link href="/products/frp-gratings" className={link}>Pultruded grating</Link> },
  { part: "Stairs, ladders and guardrails", role: "Access for inspection and fan service", form: "Pultruded tube, channel and grating", scope: <Link href="/products/frp-access-platforms-stairs" className={link}>Platforms and stairs</Link> },
  { part: "Casing", role: "Keeps water in and guides the air", form: "Corrugated or flat FRP sheet", scope: <Link href="/products/fiberglass-siding-panels" className={link}>Fiberglass panels</Link> },
  { part: "Louvers", role: "Let air in and hold splash back", form: "FRP or PVC blades and frames", scope: "Custom sections, after drawing and tooling review" },
  { part: "Fan blades", role: "Move the air through the fill and out of the stack", form: "Molded FRP or aluminum airfoils; constant-chord FRP blades can be pultruded", scope: <><Link href="/products/pultruded-frp-fan-blades" className={link}>Pultruded fan blade sections</Link>, to the fan maker&apos;s drawing</> },
  { part: "Fan stack and small-tower shells", role: "Guide the discharge air; enclose packaged towers", form: "Molded FRP", scope: "Not supplied" },
  { part: "Fill and drift eliminators", role: "Transfer heat; catch droplets", form: "Usually PVC or polypropylene, not FRP", scope: "Not supplied" },
];

const materials = [
  { name: "Pultruded FRP", density: "About 1.9", wet: "Does not rust or rot; the resin must suit the water chemistry and temperature", watch: `Lower stiffness (${E23_MIN.e_l_gpa} GPa minimum for EN 13706 E23), so deflection and buckling often govern` },
  { name: "Galvanized steel", density: "7.85", wet: "Zinc is consumed over time, faster with chlorides or low pH", watch: "Coating loss at cuts, bolts and wet crevices" },
  { name: "Treated wood", density: "Roughly 0.5 to 0.7", wet: "Decay and chemical attack are possible even in treated wood", watch: "Preservative loss and hidden internal decay" },
  { name: "Reinforced concrete", density: "About 2.4", wet: "Long-lasting when cover and mix suit the water", watch: "Weight, foundations, and chloride or sulfate attack" },
] as const;

export const coolingTowerFaqs: FAQItem[] = [
  { question: "What is an FRP cooling tower?", answer: "It is an evaporative cooling tower with a frame, casing or shell made of fiberglass-reinforced plastic (FRP). Warm water runs down over fill while a fan or natural draft moves air through it, and evaporation removes the heat. Small packaged towers usually have a molded FRP shell. Larger field-erected towers use a frame of pultruded FRP members with FRP casing." },
  { question: "Does F1 Composite supply complete FRP cooling towers?", answer: "No. We supply pultruded frame members, grating and agreed access components to tower builders, repair contractors and plant owners. The tower manufacturer or project engineer is responsible for thermal design, fan, fill, water distribution and the verified structure." },
  { question: "Can FRP members replace wood or steel in an existing cooling tower?", answer: "Often, but not by matching outside dimensions. FRP is less stiff than steel and its joints behave differently from both materials, so an engineer checks the load path, deflection, buckling and connections. Send the existing drawings, member sizes, hole patterns and water temperature with the inquiry." },
  { question: "Which resin is used for cooling tower profiles?", answer: "Polyester and vinyl ester formulations are both used. The choice depends on the maximum water temperature, pH, chlorides, biocides and cleaning chemicals, plus any fire requirement. Strength and stiffness fall as temperature rises, so the design should use values for the hottest service condition." },
];

export default function CoolingTowerGuide() {
  const head = "px-[14px] py-[10px] font-semibold text-t1";
  const cell = "px-[14px] py-[12px] text-t2";
  const table = "w-full border-collapse text-left text-f14 leading-golden";
  const box = "mt-[14px] overflow-x-auto rounded-card border border-border-default bg-white";
  return (
    <>
      <p className="max-w-[820px] text-f16 leading-golden text-t2">
        An FRP cooling tower uses fiberglass-reinforced plastic for its frame, casing or shell because these parts stay wet, warm and chemically treated. Only some parts of the tower are FRP, and they are made in different ways.
      </p>
      <h3 className="mt-[24px] text-f18 font-bold text-t1">FRP cooling tower components</h3>
      <div className={box}>
        <table className={`${table} min-w-[820px]`}>
          <caption className="sr-only">Cooling tower components, their usual FRP form and F1 Composite supply scope</caption>
          <thead><tr className="border-b border-border-default bg-bg2">{["Component", "What it does", "Usual form", "From F1 Composite"].map((label) => <th key={label} scope="col" className={head}>{label}</th>)}</tr></thead>
          <tbody>{components.map((row) => <tr key={row.part} className="border-b border-border-default align-top last:border-b-0"><th scope="row" className="px-[14px] py-[12px] font-semibold text-t1">{row.part}</th><td className={cell}>{row.role}</td><td className={cell}>{row.form}</td><td className={cell}>{row.scope}</td></tr>)}</tbody>
        </table>
      </div>
      <h3 className="mt-[32px] text-f18 font-bold text-t1">Counterflow and crossflow frames</h3>
      <p className="mt-[8px] max-w-[820px] text-f16 leading-golden text-t2">
        In a counterflow tower, air rises through fill that sits on or hangs from a grid of beams, so those beams carry the fill, its water and any scale. In a crossflow tower, air enters from the sides through tall fill banks, so the louver columns and their bracing are longer. State the tower type with the member schedule because it changes which members govern.
      </p>
      <h3 className="mt-[32px] text-f18 font-bold text-t1">FRP compared with steel, wood and concrete</h3>
      <div className={box}>
        <table className={`${table} min-w-[720px]`}>
          <caption className="sr-only">Cooling tower structural materials compared</caption>
          <thead><tr className="border-b border-border-default bg-bg2">{["Frame material", "Density, g/cm³", "In wet service", "What to watch"].map((label) => <th key={label} scope="col" className={head}>{label}</th>)}</tr></thead>
          <tbody>{materials.map((row) => <tr key={row.name} className="border-b border-border-default align-top last:border-b-0"><th scope="row" className="px-[14px] py-[12px] font-semibold text-t1">{row.name}</th><td className={cell}>{row.density}</td><td className={cell}>{row.wet}</td><td className={cell}>{row.watch}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="mt-[14px] max-w-[820px] text-f14 leading-golden text-t2">
        CTI STD-137 covers pultruded structural products for cooling towers. Name the edition in the inquiry if the project requires it. For a wider comparison, see <Link href="/technology/frp-vs-traditional-materials" className={link}>FRP vs steel and aluminum</Link>.
      </p>
    </>
  );
}
