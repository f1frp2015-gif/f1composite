/**
 * Marine-fishery walkway plank (360 x 27 mm hollow pultruded section, lengths
 * up to 16 m by road) and raft connection plate, for /products/frp-aquaculture-walkway.
 *
 * Only the nominal outside size and the length range were supplied. No section
 * drawing, mass per metre, section properties or test report exists for this
 * plank yet, so none is published; the page says so and lists what the
 * quotation will carry. Thermal movement is calculated from the reference
 * expansion coefficient already used on the site (content/data/faq-100.md).
 */

export const aquacultureWalkwayPath = "/products/frp-aquaculture-walkway";
export const aquacultureWalkwayUpdated = "2026-12-09";

export const plankSize = { widthMm: 360, thicknessMm: 27, maxLengthMm: 16000 } as const;

export interface WalkwaySizeRow {
  item: string;
  value: string;
  status: string;
  note: string;
}

export const walkwaySizes: WalkwaySizeRow[] = [
  { item: "Width", value: "360 mm", status: "Nominal", note: "Outside width of the hollow multi-cell section. Tolerance is set on the section drawing." },
  { item: "Thickness", value: "27 mm", status: "Nominal", note: "Overall depth of the plank, with a grooved anti-slip top face." },
  { item: "Length", value: "Up to 16,000 mm by road, longer on request", status: "Per order", note: "Pultrusion is continuous, so 16 m is the road-transport limit, not a process limit. One piece can run across many float positions. A 40 ft container is about 12.0 m long inside, so planks above about 12 m travel by road or other non-container transport." },
  { item: "Section", value: "Hollow, multi-cell pultrusion", status: "Per drawing", note: "Wall thicknesses, cell layout and mass per metre are issued on the section drawing with the quotation." },
  { item: "Test reports", value: "Not yet issued", status: "Open", note: "No flexural, shear, hardness or Tg report exists for this section yet. First-article testing is agreed on the order." },
];

export interface WalkwayUse {
  id: string;
  title: string;
  text: string;
  check: string;
}

export const walkwayUses: WalkwayUse[] = [
  {
    id: "fish-raft",
    title: "Fish raft walkways",
    text: "Main and cross walkways between net cages on floating fish rafts, where staff carry feed and gear along a long, continuous surface.",
    check: "Float spacing, feed-cart or hoist loads, wave heave at the walkway ends, handrail or lifeline posts.",
  },
  {
    id: "oyster-raft",
    title: "Oyster raft working walkways",
    text: "Access lanes over oyster and shellfish rafts for boats, pickers and lifting gear. Long planks span many drum or float positions with few joints.",
    check: "Point load under a crane or hoist leg, shell and mud loading, cleaning of fouling growth.",
  },
  {
    id: "connection",
    title: "Raft connection plates",
    text: "Plates that tie walkway planks to cross members, link raft modules and form corner and joint details. Cut from solid thick pultruded plate.",
    check: "Bolt diameter, edge distance, load direction and whether the plate carries tension or only locates parts.",
  },
  {
    id: "landing",
    title: "Boat landings and gangways",
    text: "Short stretches where boats tie up and crews step across. Grooved surface keeps grip when wet.",
    check: "Impact from boats, handrail attachment, surface wear at the step-off edge.",
  },
];

export interface MarineCheck {
  title: string;
  text: string;
}

export const marineChecks: MarineCheck[] = [
  { title: "Seawater and UV", text: "Choose the resin and surface veil for permanent splash and immersion, and a UV inhibitor for open water. Vinyl ester and isophthalic polyester systems are reviewed against the water temperature and the site. The laminate is confirmed on the quotation." },
  { title: "Sealed ends", text: "A hollow plank is not a float. Seal cut ends with resin or end caps so water does not fill the cells and add weight. Do not count the cells as buoyancy." },
  { title: "Anti-slip and fouling", text: "The grooved face gives grip when wet. Algae, shell and fish slime build up on any marine deck, so plan regular washdown and scraping of the walking face." },
  { title: "Fasteners", text: "Use fixings suited to seawater: 316 stainless, or FRP and nylon. Keep aluminum fittings away from stainless to avoid galvanic attack, and drill with edge distance." },
  { title: "Support spacing", text: "A long plank rides on floats like a continuous beam. State the float spacing, the walker and cart load and the wave allowance so the span and deflection can be checked. A comfort limit of span/200 is a common starting point." },
  { title: "Handling at 16 m", text: "Lift long planks with two or more spreaders and keep them flat on full-width supports. Plan the boat and crane for 16 m lengths before ordering." },
];

// Thermal movement of one plank: dL = L x alpha x dT, with the 6 to 10 x 10^-6 per deg C
// longitudinal coefficient already published on the site. A reference range, not a
// measurement of this section.
export const thermalMovement = (lengthMm: number, alphaPerC: number, deltaC: number) =>
  lengthMm * alphaPerC * deltaC;

export const movementRows = [
  { span: "Temperature swing 20 °C", low: thermalMovement(16000, 6e-6, 20), high: thermalMovement(16000, 10e-6, 20) },
  { span: "Temperature swing 30 °C", low: thermalMovement(16000, 6e-6, 30), high: thermalMovement(16000, 10e-6, 30) },
  { span: "Temperature swing 40 °C", low: thermalMovement(16000, 6e-6, 40), high: thermalMovement(16000, 10e-6, 40) },
];

export const walkwayAliases: { term: string; meaning: string }[] = [
  { term: "Fish raft walkway, fish cage walkway", meaning: "Working walkway on a floating fish farm. This page." },
  { term: "Oyster raft walkway, oyster farm walkway plank", meaning: "Working walkway on floating oyster and shellfish rafts. This page." },
  { term: "Aquaculture platform walkway, mariculture catwalk", meaning: "General names for walkways on floating farm platforms." },
  { term: "FRP gangway plank, GRP walkway board", meaning: "The same plank under UK, Australian and Asian trade names." },
  { term: "FRP raft deck plank", meaning: "The plank used as decking on a floating raft frame." },
  { term: "Raft connection plate, link plate", meaning: "The plate that joins planks and raft modules. Cut from solid thick pultruded plate." },
];
