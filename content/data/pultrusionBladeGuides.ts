import type { PultrusionGuide } from "./pultrusionGuideTypes";

// Pultruded fan blades and small rotor blades (2027-01-01). The published figures quoted below come
// from the cited reports and case studies and describe those organizations' blades, not an F1
// product. F1 holds no stock blade die, no fan rating and no turbine certification; the page says so.
const bladeSources: PultrusionGuide["sources"] = [
  { id: "nrel-feasibility", title: "NREL/CP-500-27506: feasibility study of pultruded blades for wind turbine rotors (2000)", url: "https://www.osti.gov/biblio/753806", kind: "authority", note: "U.S. national laboratory conference paper. Source for the constant-section limits, the energy penalty against a twisted and tapered blade, root stiffening, the stall-flutter criterion and coupon strength. Its rotor is a research design, not an F1 blade." },
  { id: "nrel-analysis", title: "NREL/SR-500-25949: analysis and tests of pultruded blades for wind turbine rotors (1999)", url: "https://www.osti.gov/biblio/12142", kind: "authority", note: "Subcontract report on a 15.8 m, 80 kW five-blade test rotor. Source for the pultruded laminate description, the blade finishing steps and the field-test conclusions. Values apply to that material and rotor." },
  { id: "iec-small-wind", title: "IEC 61400-2:2013: wind turbines, part 2, small wind turbines", url: "https://webstore.iec.ch/en/publication/5433", kind: "authority", note: "Official publisher record, edition 3.0. The standard sets safety requirements for small wind turbines, including design, installation, maintenance and operation. It is applied by the turbine maker to the whole machine." },
  { id: "iso-rigid", title: "ISO 21940-11:2016: balancing rigid-behavior rotors", url: "https://www.iso.org/standard/54074.html", kind: "authority", note: "Official scope for balancing procedures and tolerances when the rotor has rigid behavior. The fan or turbine maker decides whether it applies and to which balance grade." },
  { id: "astm-d3917", title: "ASTM D3917-23: dimensional tolerances of pultruded shapes", url: "https://store.astm.org/d3917-23.html", kind: "authority", note: "Public scope checked. Standard profile tolerances are a baseline; an airfoil contour, twist limit and trailing-edge thickness need their own limits on the drawing." },
  { id: "astm-d4385", title: "ASTM D4385-19: classifying visual defects in pultruded products", url: "https://store.astm.org/d4385-19.html", kind: "authority", note: "Public scope checked. Gives the vocabulary for visual defects; the acceptance level for an aerodynamic surface is agreed for the order." },
  { id: "strongwell-fan", title: "Strongwell: pultruded axial flow fan blades for a fan manufacturer (case study)", url: "https://www.strongwell.com/composites-draw-all-fanfare/", kind: "industry", note: "Another pultruder's published case: vinyl ester blades with stitched mat, profile up to 6 ft long, for fans of 3 to 18 ft in cooling towers and air-cooled heat exchangers. Evidence that the product type exists; none of it describes an F1 blade." },
  { id: "strongwell-wind", title: "Strongwell: pultruded fiberglass blades for a small wind turbine (case study)", url: "https://www.strongwell.com/case-study-fiberglass-wind-turbine-blades-have-the-competitive-edge/", kind: "industry", note: "Another pultruder's published case: a 9 in wide, 11 ft 3 in long blade in glass mat, rovings and vinyl ester that replaced an aluminum blade. The performance statements are that supplier's." },
  { id: "cofimco-shaft", title: "Cofimco 35F: large fan blade with a pultruded FRP shaft", url: "https://files.chartindustries.com/35F.pdf", kind: "industry", note: "Fan maker's data sheet for 20 to 36 ft fans: the airfoil is a conventional one, and the pultruded part is the shaft that joins it to the hub. Shows where pultrusion sits in a large blade." },
  { id: "flowind-patent", title: "US 5,375,324: vertical axis wind turbine with pultruded blades", url: "https://patents.google.com/patent/US5375324", kind: "industry", note: "Patent record describing straight pultruded blades bent elastically into the curved shape of a Darrieus rotor. A patent shows a design idea; it is not performance evidence." },
];

const bladeStandards: PultrusionGuide["standards"] = [
  { name: "IEC 61400-2:2013", category: "Standard", jurisdiction: "International; small wind turbines", applies: "Safety requirements for small wind turbines, covering design, installation, maintenance and operation. The turbine maker applies it to the rotor, tower and controls as one machine.", limits: "A blade length from a pultrusion die is one input to that assessment. It carries no design class, load case or certificate of its own.", sourceIds: ["iec-small-wind"] },
  { name: "ISO 21940-11:2016", category: "Standard", jurisdiction: "International; when the rotor maker specifies it", applies: "Balancing procedures and residual-unbalance tolerances for rotors with rigid behavior. Blade sets are usually matched by mass or moment before the assembled rotor is balanced.", limits: "Balancing is done on the assembled rotor by its maker. F1 can weigh and match blade lengths to a stated band; that is not a balance grade.", sourceIds: ["iso-rigid"] },
  { name: "ASTM D3917-23", category: "Standard", jurisdiction: "When invoked in the profile purchase specification", applies: "Dimensional-tolerance baseline for standard thermoset glass-reinforced pultruded shapes.", limits: "It does not define an airfoil contour tolerance. Chord, thickness, contour deviation, twist per meter and trailing-edge thickness are set feature by feature on the drawing.", sourceIds: ["astm-d3917"] },
  { name: "ASTM D4385-19", category: "Standard", jurisdiction: "When invoked in the profile purchase specification", applies: "Classification of visual defects in pultruded products, used to write the surface acceptance level.", limits: "The allowable defects on a leading edge or a bonded root area are stricter than on a structural shape and are agreed for the order.", sourceIds: ["astm-d4385"] },
];

export const bladeGuides: PultrusionGuide[] = [
  {
    kind: "product",
    slug: "pultruded-frp-fan-blades",
    name: "Pultruded FRP fan blades",
    title: "Pultruded FRP Fan Blades | Cooling Tower & Small Turbine",
    description: "Pultruded FRP fan blades: hollow fiberglass airfoil sections made to your drawing for cooling tower fans, air-cooled exchangers and small wind turbine rotors.",
    heading: "Pultruded FRP fan blades and small rotor blades, made to your airfoil drawing",
    summary: "A pultruded blade is one airfoil section, the same from root to tip, pulled through a die and cut to length. F1 makes the die to the fan or turbine maker's section drawing and supplies cut, drilled and weighed blade lengths. Hubs, root fittings, tip caps, balancing and the rating of the fan or turbine stay with its maker.",
    scope: "Custom blade section inquiry only. No stock airfoil die, rated fan, certified turbine blade or published performance curve is established by this page, and no F1 blade has been fatigue tested.",
    material: "Glass-reinforced thermoset laminate; resin, reinforcement layup, surface veil and color agreed during review and fixed by the first article",
    profiles: ["Hollow single-cell and multi-cell airfoil sections", "Thin solid cambered sections for small rotors", "Cut, drilled, weighed and identified blade lengths to approved drawings"],
    image: "/images/products/pultruded-fan-blades/pultruded-airfoil-blade-section-anatomy.webp",
    imageAlt: "Hollow pultruded airfoil blade section with callouts for chord, thickness, skin wall, shear webs, leading-edge radius and trailing-edge land",
    imageCaption: "A hollow airfoil section as a die sees it: one wall round the outline, webs between the skins and a blunt trailing edge.",
    sections: [
      {
        id: "blade-definition",
        title: "Define which part of the blade is the pultrusion",
        paragraphs: [
          "Start the inquiry with the rotor, then mark where the pultruded length begins and ends. On a fan it usually runs from the hub clamp or root fitting to the tip cap. Published examples show the range: one pultruder reports vinyl ester blades with a stitched mat, cut from a profile up to 6 ft (1.8 m) long, for fans of 3 to 18 ft (0.9 to 5.5 m) in cooling towers and air-cooled heat exchangers. A fan maker's 20 to 36 ft blade takes the other route: a conventional airfoil bolted to a pultruded shaft that joins it to the hub.",
          "State whether you are buying raw lengths or finished blade blanks: cut to length, drilled at the root, weighed and marked. List the parts that are not constant in section, such as the root fitting, the tip cap and any root fairing, and say who supplies each. A quotation built only on chord and length leaves the root joint undefined, and the root joint is where a constant-section blade is most highly stressed.",
        ],
        sourceIds: ["strongwell-fan", "cofimco-shaft"],
      },
      {
        id: "constant-section-aerodynamics",
        title: "Know what a constant section gives up, and what recovers it",
        paragraphs: [
          "A pultrusion die makes one cross-section. The blade therefore has the same chord, thickness and angle from root to tip: no taper and no twist. The U.S. national laboratory study of pultruded wind turbine blades states the limit directly and puts a number on it for that rotor: straight, untwisted blades were projected to produce about 12 to 13% less energy than a fully twisted and tapered rotor of the same rating. The same work found that a shaped fairing over the inner 40% of the blade could recover most of that loss.",
          "The rule for a fan is the same in kind. Near the hub the blade moves slowly, so an untwisted root does little work and air can flow back through the center of the fan. Fan makers close that area with a hub seal disc or root caps; one maker states that its root cap reduces reverse airflow and evens the flow along the blade. Treat the efficiency of a constant-chord fan as something the fan maker measures on the assembled fan, with the seal disc, tip clearance and pitch that will be used in service.",
        ],
        sourceIds: ["nrel-feasibility", "nrel-analysis", "cofimco-shaft"],
      },
      {
        id: "root-and-dynamics",
        title: "Design the root joint and check the blade's natural frequencies",
        paragraphs: [
          "A tapered blade carries its bending moment into a deep, wide root. A constant-section blade arrives at the hub with the same thin section it has at the tip. The laboratory study concluded that the inner third of its blade needed flatwise stiffening, either by building up laminate on both surfaces or by adding an inboard fairing, and its test blades received a bonded root pad and tapered unidirectional plies before they were bolted to the hub plates. Plan the equivalent for a fan blade: an insert, a clamp block or a bonded doubler, designed by the fan maker and tested as a joint.",
          "The same study explains the dynamic side. With as much mass at the tip as at the root, a constant-section blade has a lower bending frequency than a tapered one, and the flexible pultruded rotors of the 1980s had tower strikes and stall flutter. Its own rotor ran with stable yaw once blade frequency, tip speed and torsional stiffness were designed together. For a fan on a variable-speed drive the maker checks blade frequencies against the whole speed range. Mass per meter, bending stiffness and torsional stiffness of the section are therefore drawing requirements, not by-products.",
        ],
        sourceIds: ["nrel-feasibility", "nrel-analysis", "cofimco-shaft"],
      },
      {
        id: "material-and-fatigue",
        title: "Fix the laminate, and treat published strengths as reference points",
        paragraphs: [
          "Published blades show what a pultruded blade laminate looks like. The laboratory's design material was E-glass and polyester at 42% fiber by volume, with 57% of the fiber along the blade, 26% at plus and minus 45 degrees and 17% as random mat, giving a bending modulus of 3.0 million psi (about 21 GPa). Its coupons in glass and vinyl ester exceeded 80,000 psi (about 550 MPa) in ultimate strength and kept about 40% of that at 4 million cycles; after factors for load, material and stress concentration the static design stress was 30,000 psi (about 207 MPa). The fan blade case study reports vinyl ester with stitched mat and fatigue testing at temperatures up to 180 °F (82 °C).",
          "Those figures belong to the laminates and laboratories named in the sources. An F1 blade has its own layup, set on the die drawing, and its properties come from coupons cut from that section and, where the maker requires it, from fatigue tests on finished blades with their root joint. Fix the resin, the share of off-axis fabric, the surface veil and the color before the die is cut. A change to any of them after the first article is a new configuration for the maker's qualification.",
        ],
        sourceIds: ["nrel-analysis", "nrel-feasibility", "strongwell-fan"],
      },
      {
        id: "finishing-and-release",
        title: "Agree on finishing, matching and release at the blade level",
        paragraphs: [
          "The finishing steps in the published test program are a fair list for any pultruded blade. The surface was sanded where parts were to be bonded, because release agent migrates to the surface during pultrusion. A root pad was bonded on. The tips were molded separately around a foam core, and aluminum ribs were fitted into the blade cavities where hardware had to be attached. Decide which of these steps are in the pultruder's scope and which are done at the fan or turbine works, and put each on a drawing.",
          "Accept blades as sets. Agree on the dimensional checks (chord, thickness, contour, twist over the length, straightness and cut length), the visual standard for the aerodynamic surfaces and the weighing record that lets the maker match a set. Balancing of the assembled rotor follows the maker's procedure and the grade it has chosen. Lengths from a first article stay marked as development samples until the maker has run its own tests and released the configuration.",
        ],
        sourceIds: ["nrel-analysis", "iso-rigid", "astm-d3917", "astm-d4385"],
      },
    ],
    standards: bladeStandards,
    specification: [
      "Rotor type and duty: fan or turbine, diameter, speed range, number of blades, hub diameter and who is responsible for its rating.",
      "Airfoil section drawing with chord, thickness, contour tolerance, wall, webs, trailing-edge thickness and the datum for pitch.",
      "Blade length, root and tip details, holes or inserts, and which fittings, caps and fairings are supplied by others.",
      "Required mass per meter, bending and torsional stiffness, and any limit on set-to-set mass or moment variation.",
      "Service conditions: air temperature, wet or dry duty, water chemistry, ultraviolet exposure, erosion and any hazardous-area requirement.",
      "Resin, reinforcement, surface veil, color and the mechanical, fatigue and environmental tests needed for release.",
      "First-article quantity, inspection and weighing records, annual demand, packing, destination and target date.",
    ],
    faqs: [
      { question: "Is there a stock pultruded fan blade section?", answer: "No. Every airfoil section needs its own die, cut to the fan or turbine maker's drawing. Send the section and the blade length for a feasibility review; no catalog blade, rated fan or performance curve is offered from stock." },
      { question: "Can a pultruded blade be twisted or tapered?", answer: "Not by the die. A pultruded length has the same chord and angle from end to end. Makers recover part of the loss with a root fairing, a hub seal disc or tip caps fitted after pultrusion, and those parts are separate line items." },
      { question: "Does the blade come with a fan rating or a turbine certificate?", answer: "No. Air performance, noise, balance grade and turbine certification belong to the assembled rotor and its maker. The blade is supplied with its dimensional, weighing and material records against the approved drawing." },
    ],
    sources: bladeSources,
    related: [
      { href: "/applications/frp-cooling-tower-profiles", label: "FRP profiles for cooling tower structures" },
      { href: "/products/custom-pultruded-profiles", label: "Custom pultruded profiles" },
      { href: "/products/wind-turbine-blade-panels", label: "Pultruded panels for large wind turbine blades" },
    ],
  },
];
