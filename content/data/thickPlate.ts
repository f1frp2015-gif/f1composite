/**
 * Thick solid pultruded fiberglass plate: sizes, the 500 mm trial test results
 * and the application map for /products/thick-pultruded-fiberglass-plate.
 *
 * Every measured value below is transcribed from the five files in
 * public/downloads (order T26306, tests of 5-6 Dec 2026). The files are
 * published as issued. Only the 500 mm x 12.7 mm trial batch HB-XL-004-A-1 has
 * test data; the 1,220 mm width is quoted per order and carries no result yet.
 * Reference values (thermal conductivity, container length) are labelled as
 * such and are not measurements of this plate.
 */

export const thickPlateUpdated = "2026-12-09";
export const thickPlatePath = "/products/thick-pultruded-fiberglass-plate";

export const thickPlateBatch = "HB-XL-004-A-1";

export interface ThickPlateSize {
  dimension: string;
  range: string;
  status: string;
  note: string;
}

export const thickPlateSizes: ThickPlateSize[] = [
  {
    dimension: "Thickness",
    range: "12.7 mm nominal (1/2 in)",
    status: "Trial built and tested",
    note: "Trial panels measured 13.13 to 13.33 mm, above nominal. The die cavity is corrected from the trial shrinkage and the tolerance is fixed on the order drawing. Other thicknesses from 2 to 25 mm are on the fiberglass sheets page.",
  },
  {
    dimension: "Width",
    range: "500 mm",
    status: "Trial built and tested",
    note: "The test data on this page is from a 500 mm wide panel. Test coupons were cut at about 1/6, 1/2 and 5/6 of the width.",
  },
  {
    dimension: "Width",
    range: "1,220 mm (4 ft)",
    status: "Quoted per order",
    note: "No test report for this width has been issued yet. Mechanical values for the 1,220 mm panel are confirmed by first-article testing on the order.",
  },
  {
    dimension: "Length",
    range: "Under 13,000 mm, or cut to size",
    status: "Per order",
    note: "A 40 ft container is about 12.0 m long inside, so lengths above that travel on a flat rack or open-top unit, or are cut for the container.",
  },
  {
    dimension: "Surface",
    range: "Polyester surface veil, both faces",
    status: "As trial",
    note: "Natural colour, no pigment, UV inhibitor in the trial laminate. Pigment, gritted or embossed faces are confirmed per order.",
  },
];

export interface ThickPlateResult {
  property: string;
  method: string;
  average: string;
  lowest: string;
  cv: string;
  note: string;
}

export const thickPlateResults: ThickPlateResult[] = [
  { property: "Longitudinal flexural strength", method: "ASTM D790-17, 3-point", average: "662 MPa", lowest: "639 MPa", cv: "4.1 %", note: "Modulus 33.6 GPa average (31.2 to 36.2). Strain at break 2.32 %." },
  { property: "Transverse flexural strength", method: "ASTM D790-17, 3-point", average: "161 MPa", lowest: "159 MPa", cv: "1.0 %", note: "Modulus 14.0 GPa average (13.9 to 14.0). Strain at break 1.63 %." },
  { property: "Longitudinal interlaminar shear", method: "ASTM D2344-2023, short beam", average: "34.1 MPa", lowest: "31.9 MPa", cv: "7.0 %", note: "All three specimens failed in interlaminar shear." },
  { property: "Transverse interlaminar shear", method: "ASTM D2344-2023, short beam", average: "19.2 MPa", lowest: "18.3 MPa", cv: "4.6 %", note: "All three specimens failed in interlaminar shear." },
  { property: "Barcol hardness", method: "Q/FD C03.004.36-2024/2", average: "50 HBa", lowest: "-", cv: "-", note: "Certificate of 6 Dec 2026, one panel." },
  { property: "Glass transition temperature (Tg)", method: "Q/FD C03.004.41-2024/5", average: "87 °C", lowest: "-", cv: "-", note: "Same certificate. Appearance check on the same panel: pass." },
];

export interface ThickPlateReportFile {
  title: string;
  reference: string;
  issuer: string;
  date: string;
  file: string;
}

export const thickPlateReportFiles: ThickPlateReportFile[] = [
  {
    title: "Longitudinal flexural test report",
    reference: "S261259 · order T26306",
    issuer: "Chongqing Fast Testing Technology Co., Ltd",
    date: "2026-12-05",
    file: "/downloads/f1composite-thick-plate-500x12.7-longitudinal-flexural-s261259.pdf",
  },
  {
    title: "Transverse flexural test report",
    reference: "S261260 · order T26306",
    issuer: "Chongqing Fast Testing Technology Co., Ltd",
    date: "2026-12-05",
    file: "/downloads/f1composite-thick-plate-500x12.7-transverse-flexural-s261260.pdf",
  },
  {
    title: "Longitudinal interlaminar shear test report",
    reference: "S261261 · order T26306",
    issuer: "Chongqing Fast Testing Technology Co., Ltd",
    date: "2026-12-05",
    file: "/downloads/f1composite-thick-plate-500x12.7-longitudinal-interlaminar-shear-s261261.pdf",
  },
  {
    title: "Transverse interlaminar shear test report",
    reference: "S261262 · order T26306",
    issuer: "Chongqing Fast Testing Technology Co., Ltd",
    date: "2026-12-05",
    file: "/downloads/f1composite-thick-plate-500x12.7-transverse-interlaminar-shear-s261262.pdf",
  },
  {
    title: "Appearance, Barcol hardness and Tg certificate (English translation)",
    reference: `Batch ${thickPlateBatch}`,
    issuer: "Chongqing Fengdu New Material Group Co., Ltd",
    date: "2026-12-06",
    file: "/downloads/f1composite-thick-plate-500x12.7-appearance-barcol-tg-certificate-en.pdf",
  },
];

export interface ThickPlateApplication {
  id: string;
  title: string;
  group: "Requested focus" | "Adjacent uses";
  why: string;
  check: string;
  evidence: string;
  link?: { label: string; href: string };
}

export const thickPlateApplications: ThickPlateApplication[] = [
  {
    id: "wall-panels",
    title: "Wall panels and wall liners",
    group: "Requested focus",
    why: "A solid, non-porous, rot-proof face for wash-down rooms, chemical stores, water-treatment buildings and food areas. At 12.7 mm the plate is stiff enough to span stud or rail spacing without a backing board.",
    check: "Support spacing and wind or impact load, fixing and edge sealing, surface finish, and the fire classification the room requires. A fire rating belongs to a specified resin and surface system with its own test report.",
    evidence: "Flexural data for the trial laminate. No fire, chemical-immersion or impact test on this plate yet.",
    link: { label: "Facade and cladding panels", href: "/products/frp-facade-panels" },
  },
  {
    id: "liner-plates",
    title: "Liner plates and backing boards",
    group: "Requested focus",
    why: "Wear and splash liners, kick plates, equipment-cover backing and tank or trench lining where steel would corrode and thin sheet would flex.",
    check: "Chemical, concentration and temperature for the resin choice; abrasion if material slides on the face; fixing pattern; cut-edge sealing in immersion.",
    evidence: "Vinyl ester trial laminate with veiled faces. Chemical resistance is confirmed per service, not from this test set.",
    link: { label: "Baffles for clarifiers and contact tanks", href: "/products/fiberglass-baffles" },
  },
  {
    id: "thermal-breaks",
    title: "Thermal breaks and insulating spacers",
    group: "Requested focus",
    why: "Plate cut into spacers, pads and isolation strips stops a metal-to-metal path where a cladding rail, bracket or frame crosses the insulation line. It carries load across the break, which foam cannot.",
    check: "The plate is a thermal break, not an insulation board. Set the required heat-flow value, the compressive load on the pad and the bolt pre-load before choosing thickness.",
    evidence: "Reference thermal conductivity only (see the calculation below). No guarded hot-plate result for this plate.",
    link: { label: "FRP versus traditional materials", href: "/technology/frp-vs-traditional-materials" },
  },
  {
    id: "electrical",
    title: "Electrical barriers and switchgear backplates",
    group: "Adjacent uses",
    why: "Non-metallic barrier, mounting and separation plate inside cabinets, substations and cable galleries.",
    check: "Dielectric strength, tracking resistance and flame class at the working voltage. These are laminate-specific and are tested on request.",
    evidence: "No dielectric or tracking test on this plate yet.",
  },
  {
    id: "water-process",
    title: "Cooling-tower, water-treatment and chemical-plant partitions",
    group: "Adjacent uses",
    why: "Weirs, scum baffles, partition walls and covers that sit in permanent moisture, chlorine or acid fume.",
    check: "Resin and veil for the chemical, UV exposure for outdoor plate, support span under water or wind load.",
    evidence: "Mechanical trial data; chemical suitability per service.",
    link: { label: "Water and wastewater industry", href: "/industries/water-wastewater" },
  },
  {
    id: "cold-and-transport",
    title: "Cold-store, truck-body and marine linings",
    group: "Adjacent uses",
    why: "Impact-tolerant lining and threshold plate that does not rust, dent or conduct cold through a fixing.",
    check: "Low-temperature behaviour, impact energy, fire requirement of the vehicle or vessel code.",
    evidence: "No low-temperature or impact test on this plate yet.",
    link: { label: "Vehicle industry", href: "/industries/vehicle" },
  },
  {
    id: "fabricated-parts",
    title: "Fabricated blanks: brackets, gussets, pads and splice plates",
    group: "Adjacent uses",
    why: "Thick plate cuts, drills and slots cleanly into connection parts, as the machined hole and slot in Figure 3 show.",
    check: "Bearing and edge distance at each bolt, hole size, the load path and whether the part needs a project-specific capacity check.",
    evidence: "Interlaminar shear and flexure data in both directions.",
    link: { label: "FRP profile machining", href: "/technology/frp-profile-machining" },
  },
];

export interface ThermalRow {
  material: string;
  thickness: string;
  conductivity: string;
  resistance: string;
  note: string;
}

// R = thickness / conductivity. Conductivity values are reference figures, not
// measurements of this plate. FRP 0.2 to 0.4 W/m·K is the range already used on
// the site (faq-100, blog posts); steel 50 and EPS 0.035 are handbook values.
export const thickPlateThermalRows: ThermalRow[] = [
  { material: "Steel plate", thickness: "12.7 mm", conductivity: "about 50", resistance: "0.0003", note: "A direct heat path." },
  { material: "Pultruded FRP plate", thickness: "12.7 mm", conductivity: "0.2 to 0.4 (reference)", resistance: "0.03 to 0.06", note: "About 125 to 250 times the resistance of the steel plate." },
  { material: "EPS insulation board", thickness: "50 mm", conductivity: "about 0.035", resistance: "about 1.4", note: "What an insulation layer looks like." },
];

export interface PlateAlias {
  term: string;
  meaning: string;
}

export const thickPlateAliases: PlateAlias[] = [
  { term: "Thick fiberglass sheet, solid FRP plate", meaning: "The names buyers use in North America for flat, solid pultruded laminate from about 6 mm upward. Same product as this page." },
  { term: "GRP sheet, GRP plate, fibreglass sheet", meaning: "UK, Australian and Middle East spelling and naming of the same flat laminate. Check that the specification is a pultruded plate and not a moulded or hand-laid GRP panel." },
  { term: "1/2 inch fiberglass sheet, 12.7 mm FRP plate", meaning: "The nominal thickness tested on this page." },
  { term: "4 ft wide FRP plate, 1220 mm panel", meaning: "The wide size, quoted per order. In the US trade it is usually sold as 4 x 8, 4 x 10 or 4 x 12 ft sheets; this plate is also available in long lengths." },
  { term: "FRP liner plate, backing plate, wall panel", meaning: "The same plate named by its job. The job decides resin, surface and fire evidence." },
  { term: "Thermal break plate, insulating spacer", meaning: "Plate used to interrupt a metal heat path. It is not a replacement for insulation board." },
];
