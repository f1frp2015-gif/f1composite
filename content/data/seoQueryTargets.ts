/**
 * Search-intent ownership for the site's highest-value query clusters.
 *
 * One URL owns each primary query. Supporting pages must target a distinct
 * intent (technical, comparison, guide, or regional) and link back to the
 * commercial owner instead of repeating its exact title/H1.
 */
export interface SeoQueryTarget {
  targetUrl: string;
  primaryQuery: string;
  intent: "brand" | "commercial" | "technical" | "comparison" | "guide" | "regional";
  title: string;
  description: string;
  supportingUrls: readonly string[];
}

export const seoQueryTargets = [
  {
    targetUrl: "/products/frp-grating-bunnings", primaryQuery: "frp grating bunnings", intent: "comparison",
    title: "FRP Grating Bunnings: Compare Options | F1 Composite",
    description: "Searching for FRP grating at Bunnings? Compare plastic floor tiles with spanning 1220×2440/3660 mm fibreglass grating and request an Australian quote.",
    supportingUrls: ["/products/grating", "/regions/frp-supplier-australia"],
  },
  {
    targetUrl: "/technology/frp-profile-machining", primaryQuery: "FRP profile machining", intent: "technical",
    title: "FRP Profile Machining: Cutting, Drilling & Tolerances",
    description: "Specify FRP profile cutting, drilling, slots and CNC machining with illustrated datum, tolerance and first-article inspection guidance for fiberglass parts.",
    supportingUrls: ["/products/custom-pultruded-profiles", "/technology/quality-testing", "/resources/design-guides", "/products/fiberglass-structural-shapes/frp-tube", "/products/fiberglass-structural-shapes/frp-square-tube"],
  },
  {
    targetUrl: "/products/frp-door-frames", primaryQuery: "frp door frame", intent: "commercial",
    title: "FRP Door Frame & Fiberglass Door Frame | F1 Composite",
    description: "Custom FRP door frame profiles for fabricators. Develop a pultruded fiberglass door frame with matched jambs, heads, seals and hardware. Request a quote.",
    supportingUrls: ["/products/window-door-profiles", "/products/fiberglass-door-thresholds", "/products/frp-window-frames"],
  },
  {
    targetUrl: "/products/window-door-profiles", primaryQuery: "fiberglass window and door profiles", intent: "commercial",
    title: "Fiberglass Window & Door Profiles for Fabricators",
    description: "Pultruded fiberglass window and door profiles for fabricators. Specify frame, sash, mullion and sill sections, cut lengths, machining and supporting documents.",
    supportingUrls: ["/products/frp-window-frames", "/products/frp-window-reinforcement", "/products/custom-pultruded-profiles"],
  },
  {
    targetUrl: "/products/fiberglass-windows-doors", primaryQuery: "finished fiberglass windows and doors", intent: "commercial",
    title: "Finished Fiberglass Windows & Doors | F1 Composite",
    description: "Specify finished fiberglass windows and doors by opening schedule, glazing, hardware and project requirements. Review assembly scope, reports and packing.",
    supportingUrls: ["/products/frp-window-frames", "/resources/frp-windows-guide", "/industries/construction"],
  },
  {
    targetUrl: "/products/grating", primaryQuery: "fiberglass grating", intent: "commercial",
    title: "Fiberglass Grating & FRP Grating Panels | F1 Composite",
    description: "Compare molded and pultruded fiberglass grating panels, mesh sizes, surfaces and fixing clips. Download specifications and request a project quote.",
    supportingUrls: ["/products/frp-gratings", "/products/molded-frp-grating", "/products/frp-stair-treads"],
  },
  {
    targetUrl: "/industries/water-wastewater", primaryQuery: "FRP profiles for water and wastewater", intent: "commercial",
    title: "FRP for Water & Wastewater | Profiles & Grating",
    description: "FRP profiles and grating for water and wastewater facilities. Review cable supports, access frames, walkways, chemical exposure and component supply scope.",
    supportingUrls: ["/applications/frp-cable-tray-supports", "/applications/frp-chemical-plant-platforms", "/products/grating"],
  },

  {
    targetUrl: "/resources/evidence",
    primaryQuery: "FRP test reports and product certificates",
    intent: "technical",
    title: "FRP Test Reports & Product Evidence",
    description: "Review original component certificates, test reports and technical references with product scope and project applicability guidance.",
    supportingUrls: ["/technology/quality-testing", "/resources/downloads", "/products/frp-window-frames"],
  },
  {
    targetUrl: "/",
    primaryQuery: "FRP pultrusion manufacturer",
    intent: "commercial",
    title: "FRP Pultrusion Manufacturer in China | F1 Composite",
    description:
      "Factory-direct FRP pultrusion from FengDu's network in China, exported by F1 Composite: standard and custom pultruded profiles, grating and window profiles.",
    supportingUrls: [
      "/pultruded-frp-profiles",
      "/products/fiberglass-structural-shapes",
      "/products/frp-pultrusion-manufacturer-factory-direct",
      "/about",
    ],
  },
  {
    targetUrl: "/what-is-frp",
    primaryQuery: "what is FRP",
    intent: "guide",
    title: "What Is FRP? Meaning, Full Form & Material Guide",
    description:
      "FRP stands for fiber-reinforced polymer (or plastic): glass or carbon fibers in resin. Compare FRP vs GRP, EN 13706 E23 material properties & structural uses.",
    supportingUrls: [
      "/resources/blog/fiberglass-reinforced-plastic",
      "/resources/blog/frp-material",
      "/resources/blog/frp-meaning",
      "/technology/pultrusion-process",
      "/technology/frp-vs-traditional-materials",
      "/resources/glossary",
    ],
  },
  {
    targetUrl: "/resources/blog/fiberglass-reinforced-plastic",
    primaryQuery: "fiberglass reinforced plastic",
    intent: "guide",
    title: "Fiberglass Reinforced Plastic: Types, Properties & Uses",
    description:
      "Fiberglass reinforced plastic is the most widely used of the reinforced plastics. Learn its composition, forms, properties, processes and structural uses.",
    supportingUrls: [
      "/what-is-frp",
      "/resources/blog/frp-material",
      "/pultruded-frp-profiles",
    ],
  },
  {
    targetUrl: "/resources/blog/frp-material",
    primaryQuery: "FRP material",
    intent: "technical",
    title: "FRP Material: Properties, Types & Selection Guide",
    description:
      "Compare FRP material fibers, resins and properties. Learn how engineers select a laminate by load, corrosion, fire, temperature and manufacturing method.",
    supportingUrls: [
      "/what-is-frp",
      "/resources/blog/fiberglass-reinforced-plastic",
      "/resources/technical-data",
    ],
  },
  {
    targetUrl: "/resources/blog/frp-meaning",
    primaryQuery: "FRP full form",
    intent: "guide",
    title: "FRP Full Form: Fiber Reinforced Polymer or Plastic?",
    description:
      "FRP full form is fiber reinforced polymer or fiber reinforced plastic. Learn what FRP, GFRP, GRP and CFRP mean in construction and specifications.",
    supportingUrls: [
      "/what-is-frp",
      "/resources/blog/fiberglass-reinforced-plastic",
      "/resources/glossary",
    ],
  },
  {
    targetUrl: "/pultruded-frp-profiles",
    primaryQuery: "pultruded FRP profiles",
    intent: "commercial",
    title: "Pultruded FRP Profiles & Pultrusions: 114 Sizes, Custom Dies",
    description:
      "114 pultruded FRP (GRP) profile sizes in mm & inches with weights, span tables, DXF files & price estimator. EN 13706 E23 shapes or custom dies; 1,000 m MOQ.",
    supportingUrls: [
      "/products/fiberglass-structural-shapes",
      "/products/custom-pultruded-profiles",
      "/technology/pultrusion-process",
      "/resources/how-to-choose-frp-pultrusion-supplier",
    ],
  },
  {
    targetUrl: "/products/fiberglass-structural-shapes",
    primaryQuery: "fiberglass structural shapes",
    intent: "commercial",
    title: "Fiberglass & FRP Structural Shapes: Sizes & Weights",
    description:
      "Compare 114 FRP structural shapes, also called fiberglass or GRP sections: beams, channels, angles, tubes, flat bars and rods, with sizes and weights.",
    supportingUrls: [
      "/products/fiberglass-structural-shapes/frp-i-beam",
      "/products/fiberglass-structural-shapes/frp-channel",
      "/products/fiberglass-structural-shapes/frp-angle",
      "/frp-span-tables",
    ],
  },
  {
    targetUrl: "/products/fiberglass-structural-shapes/frp-tube",
    primaryQuery: "fiberglass tubing",
    intent: "commercial",
    title: "Fiberglass Round Tube | Pultruded FRP & GRP Tubing",
    description:
      "Pultruded fiberglass round tube, also called GRP tube, in 25–150 mm OD. Compare nominal walls and weights for structural tubing and request a drawing-led quote.",
    supportingUrls: ["/what-is-frp", "/products/fiberglass-structural-shapes", "/frp-span-tables", "/products/custom-pultruded-profiles"],
  },
  {
    targetUrl: "/products/fiberglass-structural-shapes/frp-square-tube",
    primaryQuery: "fiberglass square tube",
    intent: "commercial",
    title: "Fiberglass Square & Rectangular Tube | Pultruded FRP",
    description:
      "Compare pultruded fiberglass square tube and rectangular tubing sizes, walls and weights. Select a section and request cut lengths, resin options and a quote.",
    supportingUrls: ["/what-is-frp", "/products/fiberglass-structural-shapes", "/frp-span-tables", "/products/custom-pultruded-profiles"],
  },
  {
    targetUrl: "/products/fiberglass-structural-shapes/frp-rod",
    primaryQuery: "fiberglass rods",
    intent: "commercial",
    title: "Fiberglass Rod — Pultruded Solid FRP Round Rod Ø6–50 mm",
    description: "Compare solid fiberglass rod sizes and catalog weights. Specify cut lengths, tolerances and machining, with separate routes for rebar and electrical parts.",
    supportingUrls: [
      "/products/fiberglass-structural-shapes"
    ]
  },
  {
    targetUrl: "/products/fiberglass-structural-shapes/frp-i-beam",
    primaryQuery: "fiberglass I beam",
    intent: "commercial",
    title: "Fiberglass I-Beam — Pultruded FRP I-Beam Sizes & Weights",
    description: "Compare fiberglass I-beam sizes, catalog weights and nominal section properties. Define spans, loads, connections and material requirements for a project quote.",
    supportingUrls: [
      "/products/fiberglass-structural-shapes"
    ]
  },
  {
    targetUrl: "/products/fiberglass-structural-shapes/frp-channel",
    primaryQuery: "fiberglass channel",
    intent: "commercial",
    title: "Fiberglass Channel — Pultruded FRP C & U Channels",
    description: "Compare fiberglass C and U channel from 38 to 360 mm deep (1.5 to 14 in) with catalog weights. Pultruded FRP channel in 6 m lengths, cut and drilled to order.",
    supportingUrls: [
      "/products/fiberglass-structural-shapes"
    ]
  },
  {
    targetUrl: "/products/fiberglass-structural-shapes/frp-angle",
    primaryQuery: "fiberglass angle",
    intent: "commercial",
    title: "Fiberglass Angle (FRP Angle) — Pultruded L-Profile Sizes",
    description: "Compare equal-leg fiberglass angle and FRP angle sizes with catalog weights for bracing, ledgers and stair clips. Custom unequal legs and cleats to drawing.",
    supportingUrls: [
      "/products/fiberglass-structural-shapes"
    ]
  },
  {
    targetUrl: "/products/fiberglass-structural-shapes/frp-flat-bar",
    primaryQuery: "fiberglass flat bar",
    intent: "commercial",
    title: "Fiberglass Flat Bar — Pultruded FRP Bar Stock Manufacturer",
    description: "Fiberglass flat bar and strips 12 to 305 mm wide (0.5 to 12 in), with catalog weights. Pultruded FRP bar stock in 6 m lengths or cut to size for spacers.",
    supportingUrls: [
      "/products/fiberglass-structural-shapes"
    ]
  },
  {
    targetUrl: "/applications/frp-cooling-tower-profiles",
    primaryQuery: "FRP cooling tower profiles",
    intent: "commercial",
    title: "FRP Cooling Tower Profiles & Structural Components",
    description: "FRP cooling tower profiles for frames, fan decks and access. See which tower parts are FRP, how it compares with steel and wood, and what to send for a quote.",
    supportingUrls: [
      "/products/fiberglass-structural-shapes/frp-square-tube",
      "/products/fiberglass-structural-shapes/frp-i-beam",
      "/products/fiberglass-structural-shapes/frp-channel",
      "/products/fiberglass-structural-shapes/frp-angle",
      "/products/fiberglass-structural-shapes"
    ]
  },
  {
    targetUrl: "/applications/frp-cable-tray-supports",
    primaryQuery: "FRP cable tray",
    intent: "commercial",
    title: "FRP Cable Trays & Cable Ladders | Selection Guide",
    description: "Compare FRP cable trays and cable ladders for corrosive environments. Define tray bases, ladder rungs, resins, supports, fittings and project requirements.",
    supportingUrls: [
      "/products/fiberglass-structural-shapes/frp-channel",
      "/products/fiberglass-structural-shapes/frp-angle",
      "/regions/frp-cable-tray-uae-oil-gas"
    ]
  },
  {
    targetUrl: "/applications/frp-chemical-plant-platforms",
    primaryQuery: "FRP chemical plant platforms",
    intent: "commercial",
    title: "FRP Chemical Plant Platforms - Beams, Gratings and Handrails",
    description: "Plan FRP chemical plant platforms and walkways: distinguish grating supply from coordinated framing, stairs and handrails; define exposure, loads and scope.",
    supportingUrls: [
      "/products/fiberglass-structural-shapes/frp-i-beam",
      "/products/fiberglass-structural-shapes/frp-square-tube",
      "/products/fiberglass-structural-shapes/frp-tube",
      "/products/fiberglass-structural-shapes/frp-flat-bar"
    ]
  },
  {
    targetUrl: "/applications/frp-switchgear-insulation-components",
    primaryQuery: "FRP switchgear insulation",
    intent: "technical",
    title: "FRP Switchgear Insulation | Supports & Mechanisms",
    description: "Specify pultruded FRP switchgear supports and operating parts: insulation paths, fault loads, cycling, thermal duty, material tests and OEM qualification.",
    supportingUrls: [
      "/products/frp-switchgear-insulating-profiles"
    ]
  },
  {
    targetUrl: "/products/frp-switchgear-insulating-profiles",
    primaryQuery: "FRP switchgear insulating profiles",
    intent: "commercial",
    title: "FRP Switchgear Insulating Profiles | Qualification",
    description: "Drawing-led inquiries for FRP switchgear support profiles and linkage blanks, with functional tolerances, material evidence, machining and release requirements.",
    supportingUrls: [
      "/applications/frp-switchgear-insulation-components"
    ]
  },
  {
    targetUrl: "/products/fiberglass-sheets",
    primaryQuery: "fiberglass sheets manufacturer",
    intent: "commercial",
    title: "Fiberglass Sheets Manufacturer — Cut-to-Size FRP Sheet",
    description:
      "Source solid pultruded fiberglass sheet cut to size for liners, covers, baffles and fabricated parts, with smooth, gritted and embossed surfaces.",
    supportingUrls: [
      "/products/fiberglass-plates",
      "/products/fiberglass-structural-shapes/frp-flat-bar",
      "/products/custom-pultruded-profiles",
      "/technology/pultrusion-resin-systems",
    ],
  },
  {
    targetUrl: "/products/frp-aquaculture-walkway",
    primaryQuery: "FRP aquaculture walkway",
    intent: "commercial",
    title: "FRP Aquaculture Walkway Plank for Fish & Oyster Rafts",
    description:
      "Hollow pultruded fiberglass walkway plank, 360 mm wide by 27 mm thick, up to 16 m long, for fish rafts and oyster rafts, with connection plates cut to order.",
    supportingUrls: [
      "/products/thick-pultruded-fiberglass-plate",
      "/products/fiberglass-plates",
    ],
  },
  {
    targetUrl: "/products/thick-pultruded-fiberglass-plate",
    primaryQuery: "thick fiberglass sheet",
    intent: "commercial",
    title: "Thick Fiberglass Sheet: Solid Pultruded FRP Plate",
    description:
      "Solid pultruded fiberglass plate, 12.7 mm thick, 500 and 1,220 mm wide, lengths under 13 m, with ASTM D790 and D2344 reports for wall and liner use.",
    supportingUrls: [
      "/products/fiberglass-sheets",
      "/products/fiberglass-plates",
    ],
  },
  {
    targetUrl: "/products/fiberglass-plates",
    primaryQuery: "pultruded FRP plate",
    intent: "commercial",
    title: "Hollow & Multi-cell FRP Profiles | Section Drawings",
    description:
      "Compare 19 pultruded fiberglass plate profiles with hollow and multi-cell section drawings, A/B/t1/t2 source values and source IDs.",
    supportingUrls: [
      "/products/fiberglass-sheets",
      "/products/custom-pultruded-profiles",
      "/products/frp-deck-panels",
      "/pultruded-frp-profiles",
    ],
  },
  {
    targetUrl: "/products/wind-turbine-blade-panels",
    primaryQuery: "wind turbine blade pultruded panels",
    intent: "commercial",
    title: "Wind Turbine Blade Panels — GFRP, CFRP & Hybrid",
    description:
      "Source pultruded GFRP, CFRP and carbon-glass hybrid panels for wind turbine blades, cut to project length with report-scoped fatigue and fiber data.",
    supportingUrls: [
      "/industries/energy",
      "/products/fiberglass-sheets",
      "/products/custom-pultruded-profiles",
      "/technology/quality-testing",
    ],
  },
  {
    targetUrl: "/products/frp-rebar",
    primaryQuery: "FRP rebar supplier",
    intent: "commercial",
    title: "Fiberglass GFRP Rebar Supplier | 45 & 60 GPa, ASTM D7957",
    description: "GFRP rebar Ø6–36 mm in 45 and 60 GPa grades, benchmarked against the listed Grade III bars: straight bars, stirrups, mesh, test reports per size, export RFQ.",
    supportingUrls: ["/technology/fiberglass-rebar-vs-steel", "/products/product-lines", "/resources/gfrp-rebar-applications", "/resources/gfrp-rebar-standards", "/resources/gfrp-rebar-size-chart", "/tools/gfrp-rebar-calculator", "/resources/blog/fiberglass-rebar-for-residential-concrete"],
  },
  {
    targetUrl: "/products/basalt-frp-rebar", primaryQuery: "basalt rebar supplier", intent: "commercial",
    title: "Basalt FRP Rebar (BFRP) Supplier | Bars Ø3–Ø25 mm & Manual",
    description: "Basalt FRP (BFRP) rebar Ø3–25 mm: 1,100 MPa and 50 GPa classes, 1.9 g/cm³. Published values, sizes, standards, export packing and a downloadable product manual.",
    supportingUrls: ["/products/frp-rebar", "/resources/blog/basalt-rebar-vs-fiberglass-rebar"],
  },
  {
    targetUrl: "/resources/gfrp-rebar-applications",
    primaryQuery: "GFRP rebar applications",
    intent: "guide",
    title: "GFRP Rebar Applications: Marine, Slabs, Bridges, Buildings",
    description: "Where GFRP rebar is specified: seawalls, precast, slabs, bridges, buildings, flood channels, walls, MRI and rail, soft-eyes and water plants, by market.",
    supportingUrls: ["/products/frp-rebar", "/resources/gfrp-rebar-standards"],
  },
  {
    targetUrl: "/resources/gfrp-rebar-standards",
    primaryQuery: "GFRP rebar standards",
    intent: "technical",
    title: "GFRP Rebar Standards: ASTM D7957, CSA S807, ISO 10406",
    description: "GFRP rebar standards by market: ASTM D7957 minimums, ACI 440.11, CSA S807 grades, ISO 10406-1, EN 1992 Annex R, AS 5204, GB/T 26743, and what to ask for.",
    supportingUrls: ["/products/frp-rebar", "/resources/gfrp-rebar-applications", "/tools/gfrp-rebar-calculator", "/resources/gfrp-rebar-size-chart"],
  },
  {
    targetUrl: "/resources/gfrp-rebar-size-chart",
    primaryQuery: "GFRP rebar size chart",
    intent: "technical",
    title: "GFRP Rebar Size Chart: Diameters, Areas & Weights",
    description: "GFRP rebar size chart for ASTM D7957 No. 2 to No. 10 and metric Ø6–Ø36 bars: nominal diameter, area and calculated weight per foot and meter, next to steel.",
    supportingUrls: ["/products/frp-rebar", "/tools/gfrp-rebar-calculator"],
  },
  {
    targetUrl: "/products/frp-fasteners-fittings",
    primaryQuery: "FRP fasteners and fittings",
    intent: "commercial",
    title: "FRP Fasteners: Threaded Rods, Bolts, Nuts & Washers",
    description: "FRP bolts and fiberglass threaded rods with matched nuts and washers: 3/8″ to 1″ UNC and M8 to M24 metric, plus molded fittings. Request a matched set.",
    supportingUrls: ["/products/product-lines", "/products/frp-handrail-systems", "/products/frp-gratings", "/products/molded-frp-grating"],
  },
  {
    targetUrl: "/products/product-lines",
    primaryQuery: "FRP products",
    intent: "commercial",
    title: "FRP Products: Profiles, Grating, Access Systems & Rebar",
    description:
      "Browse FRP products from one pultrusion network: structural shapes, custom profiles, grating, ladders, stairs, handrails, window profiles, rebar and fasteners.",
    supportingUrls: [
      "/pultruded-frp-profiles",
      "/products/frp-fasteners-fittings",
      "/products/frp-gratings",
      "/products/frp-deck-panels",
      "/products/molded-frp-grating",
      "/products/frp-ladders",
      "/products/frp-handrail-systems",
      "/products/frp-window-frames",
      "/products/custom-pultruded-profiles",
    ],
  },
  {
    targetUrl: "/products/custom-pultruded-profiles",
    primaryQuery: "custom pultrusion manufacturer",
    intent: "commercial",
    title: "Custom Pultrusions & Pultruded FRP Profiles to Drawing",
    description:
      "Custom pultrusions & pultruded FRP profiles to your drawing: resin, color, steel dies, tolerances, DFM rules, machining & first-article checks. 1,000 m MOQ.",
    supportingUrls: ["/pultruded-frp-profiles", "/technology/pultrusion-process", "/technology/frp-profile-machining", "/technology/quality-testing"],
  },
  {
    targetUrl: "/products/frp-window-frames",
    primaryQuery: "FRP window frames",
    intent: "commercial",
    title: "FRP Window Frames & Profiles: Uw 0.78 PHI & 9 Systems",
    description:
      "FRP window frames in 9 pultruded systems (50–140 mm): PHI-certified Uw 0.78 90 series & AS 2047 data. Buy lineals to fabricate or finished windows & doors.",
    supportingUrls: [
      "/resources/frp-windows-guide",
      "/technology/polyurethane-pultrusion-windows",
      "/technology/frp-vs-aluminum-windows",
      "/technology/frp-vs-pvc-windows",
    ],
  },
  {
    targetUrl: "/products/frp-pultrusion-manufacturer-factory-direct",
    primaryQuery: "FRP pultrusion manufacturing capabilities",
    intent: "commercial",
    title: "FRP Company & Factory-Direct Pultrusion Capabilities",
    description:
      "Evaluate an FRP company directly: 4 bases, 300 pultrusion lines, 1,000+ dies, CNAS lab & FOB/DDP export supply for standard and custom FRP profiles.",
    supportingUrls: [
      "/",
      "/pultruded-frp-profiles",
      "/resources/frp-pultrusion-fob-ddp-export-guide",
      "/technology/quality-testing",
    ],
  },
  {
    targetUrl: "/technology/polyurethane-pultrusion-windows",
    primaryQuery: "polyurethane pultrusion windows",
    intent: "technical",
    title: "Polyurethane Pultrusion Windows: GFRP-PU Profiles & Units",
    description:
      "How GFRP-PU window frames are pultruded and when PU is worth it. Nine series as profile sets or finished units; the 90 series is PHI-certified at Uw 0.78.",
    supportingUrls: ["/products/frp-window-frames", "/resources/frp-windows-guide"],
  },
  {
    targetUrl: "/technology/pultrusion-process",
    primaryQuery: "pultrusion",
    intent: "technical",
    title: "What Is Pultrusion? The Fiberglass Pultrusion Process",
    description:
      "Pultrusion explained: how pultruded fiberglass profiles are made, which shapes can be pultruded, tolerances, advantages and disadvantages, and design rules.",
    supportingUrls: [
      "/what-is-frp",
      "/products/custom-pultruded-profiles",
      "/technology/pultrusion-resin-systems",
    ],
  },
  {
    targetUrl: "/technology/frp-vs-traditional-materials",
    primaryQuery: "FRP vs steel vs aluminum",
    intent: "comparison",
    title: "FRP vs Steel vs Aluminum: Strength & Stiffness Compared",
    description:
      "Is FRP stronger than steel? Compare EN 13706 E23 FRP (23 GPa, 240 MPa) with steel and aluminum, and see why equal stiffness needs about 8.7× the steel I.",
    supportingUrls: [
      "/resources/blog/frp-vs-steel-structural-profiles",
      "/technology/frp-vs-aluminum-windows",
      "/technology/frp-vs-steel-gratings",
    ],
  },
  {
    targetUrl: "/resources/frp-windows-guide",
    primaryQuery: "FRP windows guide",
    intent: "guide",
    title: "FRP Windows Guide — Selection, U-Value & Certification",
    description:
      "Explore FRP frame selection, Uw, Uf and Ug, configuration-specific reports, supplier qualification, and profile or finished-unit buying routes.",
    supportingUrls: ["/products/frp-window-frames", "/technology/polyurethane-pultrusion-windows"],
  },
  {
    targetUrl: "/products/frp-sound-barrier-wall",
    primaryQuery: "FRP sound barrier wall",
    intent: "commercial",
    title: "FRP Sound Barrier Wall Panels | F1 Composite",
    description:
      "Custom FRP sound barrier wall panels for highways, railways and industrial sites. Lightweight, corrosion-resistant fiberglass systems. Request a quote.",
    supportingUrls: [
      "/industries/infrastructure",
      "/industries/industrial",
      "/products/custom-pultruded-profiles",
      "/what-is-frp",
    ],
  },
  {
    targetUrl: "/products/frp-ladders",
    primaryQuery: "fiberglass fixed ladder",
    intent: "commercial",
    title: "FRP Ladders: Fiberglass Fixed Ladders & GRP Access Systems",
    description:
      "FRP ladders for permanent industrial access: fiberglass fixed ladders with square rails, fluted rungs, brackets, optional cage components and code checks.",
    supportingUrls: [
      "/products/frp-handrail-systems",
      "/products/frp-stair-treads",
      "/products/fiberglass-structural-shapes/frp-square-tube",
      "/applications/frp-chemical-plant-platforms",
      "/industries/industrial",
    ],
  },
  {
    targetUrl: "/products/fiberglass-stakes",
    primaryQuery: "fiberglass tree stakes",
    intent: "commercial",
    title: "Fiberglass Tree Stakes & Plant Supports | F1 Composite",
    description:
      "Specify fiberglass tree stakes for nursery and planting projects. Compare reference sizes, support height, flexible ties and bulk supply with F1 Composite.",
    supportingUrls: [
      "/products/fiberglass-snow-markers",
      "/products/fiberglass-structural-shapes/frp-rod",
      "/products/custom-pultruded-profiles",
      "/products/frp-rebar",
      "/applications/agriculture-horticulture-stakes",
    ],
  },
  {
    targetUrl: "/products/fiberglass-snow-markers",
    primaryQuery: "fiberglass driveway markers",
    intent: "commercial",
    title: "Fiberglass Driveway Markers & Snow Stakes | Wholesale",
    description:
      "Wholesale fiberglass driveway markers and snow stakes. Specify height, solid or hollow rods, reflective bands, installation needs and custom packs with F1.",
    supportingUrls: [
      "/products/fiberglass-stakes",
      "/products/fiberglass-structural-shapes/frp-rod",
      "/pultruded-frp-profiles",
    ],
  },
  {
    targetUrl: "/products/pultruded-carbon-fiber-tubes",
    primaryQuery: "hollow carbon fiber rod",
    intent: "commercial",
    title: "Hollow Carbon Fiber Rod & Pultruded Tubes | F1 Composite",
    description:
      "Specify a hollow carbon fiber rod or pultruded tube by OD, bore, wall and fit. Compare solid rods and request a custom CFRP tube review from F1 Composite.",
    supportingUrls: [
      "/products/fiberglass-structural-shapes/frp-rod/carbon-fiber-rod",
      "/products/pultrusion-carbon-fiber",
      "/products/fiberglass-structural-shapes/frp-tube",
    ],
  },
  {
    targetUrl: "/products/frp-handrail-systems",
    primaryQuery: "fiberglass handrail systems",
    intent: "commercial",
    title: "Fiberglass Handrails & FRP Handrail Systems | Pultruded",
    description:
      "Fiberglass handrails and GRP guardrail systems: square & round pultruded tubes, molded fittings, kick plates, pre-cut bolted kits & code load checks.",
    supportingUrls: [
      "/products/frp-ladders",
      "/products/frp-stair-treads",
      "/products/fiberglass-structural-shapes/frp-tube",
      "/products/fiberglass-structural-shapes/frp-square-tube",
      "/applications/frp-chemical-plant-platforms",
    ],
  },
  {
    targetUrl: "/products/frp-gratings",
    primaryQuery: "pultruded FRP grating manufacturer",
    intent: "commercial",
    title: "FRP Pultruded Grating & GRP Grating | T-Bar & I-Bar",
    description:
      "Compare pultruded fiberglass grating, also called GRP grating, in T-bar and I-bar series with panel data, load-table support and matched 316SS clips.",
    supportingUrls: [
      "/products/frp-deck-panels",
      "/products/molded-frp-grating",
      "/technology/frp-vs-steel-gratings",
      "/regions/frp-grating-supplier-saudi-arabia",
      "/applications/frp-chemical-plant-platforms",
    ],
  },
  {
    targetUrl: "/products/frp-deck-panels",
    primaryQuery: "structural FRP deck panels",
    intent: "commercial",
    title: "Structural FRP Deck Panels | 12 Cross-Sections",
    description:
      "Compare 12 structural FRP deck-panel cross-sections with neutral drawings, nominal A/B/t1/t2 values, joint geometry and project approval requirements.",
    supportingUrls: [
      "/applications/frp-bridge-deck-panels",
      "/applications/frp-pedestrian-bridge-superstructures",
      "/industries/infrastructure",
      "/case-studies/european-bridge-deck",
      "/products/frp-gratings",
    ],
  },
  {
    targetUrl: "/products/molded-frp-grating",
    primaryQuery: "molded FRP grating",
    intent: "commercial",
    title: "Molded Grating & Molded FRP Grating | Square & Mini Mesh",
    description:
      "Molded grating (moulded GRP) with square, mini & large-open mesh, 13–65 mm depths, gritted surfaces, 316SS M/C/J clips & custom resin chemical selection.",
    supportingUrls: [
      "/products/frp-gratings",
      "/technology/frp-vs-steel-gratings",
      "/regions/frp-grating-supplier-saudi-arabia",
      "/applications/frp-chemical-plant-platforms",
    ],
  },
  {
    targetUrl: "/case-studies/beam-bridge",
    primaryQuery: "beam bridge",
    intent: "guide",
    title: "Beam Bridge Design: Pedestrian & Cycle Bridge Guide",
    description:
      "Beam bridge design guide for pedestrian and cycle crossings: load paths, width, vibration, FRP detailing and three source-backed bridge case studies.",
    supportingUrls: [
      "/applications/frp-bridge-deck-panels",
      "/applications/frp-pedestrian-bridge-superstructures",
      "/products/fiberglass-structural-shapes/frp-i-beam",
      "/products/frp-deck-panels",
      "/industries/infrastructure",
      "/resources/blog/frp-bridge-deck-design-guide",
      "/resources/blog/china-first-all-composite-truss-bridge-pengshui",
    ],
  },
  {
    targetUrl: "/technology/frp-vs-steel-gratings",
    primaryQuery: "FRP grating vs steel grating",
    intent: "comparison",
    title: "FRP Grating vs Steel — Corrosion, Slip & Lifecycle Cost",
    description:
      "Compare FRP grating with steel on load, corrosion, weight, slip resistance, electrical safety, installation and lifecycle cost.",
    supportingUrls: ["/products/molded-frp-grating", "/products/frp-gratings", "/industries/industrial"],
  },
  {
    targetUrl: "/technology/fiberglass-rebar-vs-steel",
    primaryQuery: "fiberglass rebar vs steel",
    intent: "comparison",
    title: "Fiberglass Rebar vs Steel — Test Data & Design Tradeoffs",
    description:
      "Compare fiberglass rebar vs steel using FHWA, MnDOT, university-lab and ASTM data on strength, stiffness, weight, durability, cracking and lifecycle cost.",
    supportingUrls: [
      "/products/frp-rebar",
      "/industries/infrastructure",
      "/industries/construction",
      "/technology/frp-vs-traditional-materials",
    ],
  },
  {
    targetUrl: "/frp-profile-calculator",
    primaryQuery: "FRP calculator",
    intent: "technical",
    title: "FRP Calculator — Beam, Load & Section Properties",
    description:
      "Run preliminary bending, shear and deflection screens for pultruded FRP profiles with method-specific EN, GB and ASCE-oriented input datasets.",
    supportingUrls: ["/frp-span-tables", "/products/fiberglass-structural-shapes"],
  },
  {
    targetUrl: "/frp-span-tables",
    primaryQuery: "FRP span tables",
    intent: "technical",
    title: "FRP Span Tables — Pultruded Fiberglass Load Charts",
    description:
      "Use allowable uniform-load span tables for pultruded FRP I-beams, channels and tubes based on EN 13706 E23, ASCE/SEI 74-23 and L/250 deflection.",
    supportingUrls: ["/frp-profile-calculator", "/products/fiberglass-structural-shapes"],
  },
  {
    targetUrl: "/fiberglass-pultruded-profile-price",
    primaryQuery: "fiberglass pultruded profile price",
    intent: "commercial",
    title: "Fiberglass Pultruded Profile Price — Estimator & Guide",
    description:
      "Estimate fiberglass pultruded profile prices in USD per meter and kilogram. See how section size, resin, glass content, finish and order volume affect cost.",
    supportingUrls: ["/pultruded-frp-profiles", "/products/fiberglass-structural-shapes"],
  },
  {
    targetUrl: "/technology/china-alternative-to-strongwell-fiberline-exel",
    primaryQuery: "China alternative to Strongwell",
    intent: "comparison",
    title: "China Alternative to Strongwell, Fiberline & Exel FRP",
    description:
      "Compare F1-STRUX pultruded FRP profiles with Strongwell, Fiberline, Creative Pultrusions and Exel on standards, tooling and export supply.",
    supportingUrls: [
      "/pultruded-frp-profiles",
      "/resources/how-to-choose-frp-pultrusion-supplier",
    ],
  },
  {
    targetUrl: "/products/fiberglass-structural-shapes/frp-wide-flange-beam",
    primaryQuery: "fiberglass wide flange beam",
    intent: "commercial",
    title: "Fiberglass Wide Flange Beam (FRP WF Beam) Sizes",
    description:
      "Fiberglass WF beams: 305 × 305 mm catalog wide flange and standard 4 × 4 to 12 × 12 in sizes with kg/m, Ix, Iy and b/2t, WF vs I-beam selection.",
    supportingUrls: [
      "/products/fiberglass-structural-shapes/frp-i-beam",
      "/products/fiberglass-structural-shapes",
      "/tools/frp-column-calculator",
    ],
  },
  {
    targetUrl: "/products/frp-grating-clips",
    primaryQuery: "fiberglass grating clips",
    intent: "commercial",
    title: "Fiberglass Grating Clips: M, C, J & T Hold-Down Clips",
    description:
      "Fiberglass grating clips in 316 stainless steel: saddle (M), C, J and T hold-downs, molded and pultruded fit, clips-per-panel estimator and free DXF details.",
    supportingUrls: [
      "/products/molded-frp-grating",
      "/products/frp-gratings",
      "/products/frp-fasteners-fittings",
    ],
  },
  {
    targetUrl: "/technology/industrial-handrail-systems",
    primaryQuery: "industrial handrail systems",
    intent: "comparison",
    title: "Industrial Handrail Systems: Types, Materials & Codes",
    description:
      "Compare industrial handrail systems by plant configuration, modular vs welded build, steel, 316SS, aluminum and FRP stiffness, mounting and OSHA/IBC codes.",
    supportingUrls: [
      "/products/frp-handrail-systems",
      "/products/frp-access-platforms-stairs",
      "/tools/handrail-load-calculator",
      "/technology",
      "/technology/frp-vs-traditional-materials",
      "/resources/blog/frp-handrail-guardrail-requirements-osha-ibc-iso-14122",
      "/resources/blog/how-to-install-frp-handrail",
    ],
  },
  {
    targetUrl: "/technology/prefabricated-pedestrian-bridge",
    primaryQuery: "prefabricated pedestrian bridge",
    intent: "comparison",
    title: "Prefabricated Pedestrian Bridge: Materials & Spans",
    description:
      "Compare prefabricated pedestrian bridges in steel, FRP, aluminum, timber and concrete: spans, AASHTO loads, delivery options, quote scope and a buyer checklist.",
    supportingUrls: [
      "/applications/frp-pedestrian-bridge-superstructures",
      "/applications/frp-bridge-deck-panels",
      "/products/frp-deck-panels",
      "/resources/blog/china-first-all-composite-truss-bridge-pengshui",
      "/technology",
    ],
  },
  {
    targetUrl: "/technology/molded-vs-pultruded-frp-grating",
    primaryQuery: "molded vs pultruded grating",
    intent: "comparison",
    title: "Molded vs Pultruded FRP Grating: Differences & Uses",
    description:
      "Molded vs pultruded FRP grating compared from catalog data: construction, spans, depth, open area, weight, field cutting and clips, with a when-to-choose table.",
    supportingUrls: [
      "/products/molded-frp-grating",
      "/products/frp-gratings",
      "/products/grating",
    ],
  },
  {
    targetUrl: "/products/frp-access-platforms-stairs",
    primaryQuery: "FRP access platforms and stairs",
    intent: "commercial",
    title: "FRP Platforms, Access Stairs & Crossovers | Fiberglass",
    description:
      "FRP platforms, crossovers, stair towers and walkways bolted from pultruded profiles, grating, treads and handrails, with OSHA and ISO stair and load rules.",
    supportingUrls: [
      "/applications/frp-chemical-plant-platforms",
      "/products/frp-stair-treads",
      "/products/frp-stairs",
    ],
  },
  {
    targetUrl: "/products/frp-stairs",
    primaryQuery: "FRP stairs",
    intent: "commercial",
    title: "FRP Stairs: Fiberglass Stair Systems, Towers & Stringers",
    description:
      "FRP stairs bolted from pultruded channel or I-beam stringers, grating treads and handrails, with stair layouts by rise checked to OSHA, ISO 14122 and AS 1657.",
    supportingUrls: [
      "/products/frp-access-platforms-stairs",
      "/products/frp-stair-treads",
      "/products/fiberglass-structural-shapes/frp-channel",
    ],
  },
  {
    targetUrl: "/products/ada-frp-grating",
    primaryQuery: "ADA fiberglass grating",
    intent: "commercial",
    title: "ADA Fiberglass Grating: ½ in Opening Rule & Panels",
    description:
      "ADA compliant grating starts with §302.3: ≤ ½ in (13 mm) openings set across travel. Compare molded 13 mm mini mesh, T-1210/T-1215 rows & route checks.",
    supportingUrls: [
      "/products/molded-frp-grating",
      "/products/frp-gratings",
    ],
  },
  {
    targetUrl: "/products/fiberglass-catwalk-grating",
    primaryQuery: "fiberglass catwalk grating",
    intent: "commercial",
    title: "Fiberglass Catwalk Grating: FRP Walkway Panels",
    description:
      "Fiberglass catwalk grating for maintenance walkways: molded 38 mm mesh and pultruded I-bar rows, L/200 deflection and floor loads, clips and pipe cutouts.",
    supportingUrls: [
      "/products/grating",
      "/products/molded-frp-grating",
      "/products/frp-gratings",
      "/products/frp-access-platforms-stairs",
      "/industries/water-wastewater",
      "/industries/marine",
    ],
  },
  {
    targetUrl: "/products/pultrusion-carbon-fiber",
    primaryQuery: "pultrusion carbon fiber",
    intent: "commercial",
    title: "Pultrusion Carbon Fiber: Plates, Tubes & Rods",
    description:
      "Explore carbon fiber pultrusion for plates, strips, tubes and rods. Compare tow classes, epoxy and vinyl ester matrices, peel-ply surfaces and custom specs.",
    supportingUrls: [
      "/products/product-lines",
      "/products/pultruded-cfrp-strengthening-strips",
      "/products/carbon-fiber-robotic-beams",
      "/technology/pultrusion-process",
      "/resources/blog/fiberglass-vs-carbon-fiber",
    ],
  },
  {
    targetUrl: "/products/rtrc-fiberglass-conduit",
    primaryQuery: "reinforced thermosetting resin conduit",
    intent: "commercial",
    title: "Reinforced Thermosetting Resin Conduit (RTRC) | Fiberglass",
    description:
      "RTRC fiberglass conduit and fittings: NEC Article 355 uses, NEMA TC 14 and UL 2515/2420 wall types, trade sizes ½–6 in and support spacing. Request a quote.",
    supportingUrls: [
      "/applications/frp-cable-tray-supports",
    ],
  },
  {
    targetUrl: "/products/fiberglass-siding-panels",
    primaryQuery: "fiberglass siding panels",
    intent: "commercial",
    title: "Fiberglass Siding Panels | FRP Wall Panels for Industry",
    description:
      "Corrugated, ribbed and flat fiberglass siding panels for chemical plants, salt stores and farm buildings: ASTM D3841, weights, resins, fire class and fixing.",
    supportingUrls: [
      "/products/fiberglass-sheets",
    ],
  },
  {
    targetUrl: "/products/fiberglass-baffles",
    primaryQuery: "fiberglass baffles",
    intent: "commercial",
    title: "Fiberglass Baffles for Clarifiers & Contact Tanks | FRP",
    description:
      "FRP density current, scum and inlet baffles and baffle walls for water treatment: EPA baffling factors, design head, 316SS fixings and NSF 61 for potable water.",
    supportingUrls: [
      "/industries/water-wastewater",
      "/products/fiberglass-sheets",
    ],
  },
  {
    targetUrl: "/products/fiberglass-planking",
    primaryQuery: "fiberglass planking",
    intent: "commercial",
    title: "Fiberglass Planking: Solid & Grooved Pultruded FRP",
    description:
      "Fiberglass planking for walkways, docks & cooling towers: compare solid grooved vs open grating, wood/metal boards, thermal expansion & 12 deck profiles.",
    supportingUrls: [
      "/products/frp-deck-panels",
      "/products/frp-aquaculture-walkway",
      "/products/grating",
    ],
  },
  {
    targetUrl: "/products/phenolic-frp-grating",
    primaryQuery: "phenolic grating",
    intent: "commercial",
    title: "Phenolic Grating: Fire, Smoke & Offshore Standards",
    description:
      "Phenolic FRP grating engineering guide: ASTM E84, E662, F3059, USCG L2, BS 476 & EN 45545-2 vs FR vinyl ester, alkali pH limits & custom-resin scope.",
    supportingUrls: [
      "/products/molded-frp-grating",
      "/products/grating",
      "/resources/blog/phenolic-resin",
    ],
  },
  {
    targetUrl: "/technology/aluminum-vs-fiberglass-ladder",
    primaryQuery: "aluminum vs fiberglass ladder",
    intent: "comparison",
    title: "Aluminum vs Fiberglass Ladder: Safety, Weight & Codes",
    description:
      "Aluminum vs fiberglass ladder compared: OSHA 1926.1053(b)(12), ANSI A14.5 vs A14.2, 25 kV test limits, carry weight, duty ratings, UV & corrosion.",
    supportingUrls: [
      "/products/frp-ladders",
      "/technology",
    ],
  },
  {
    targetUrl: "/technology/fiberglass-ballistic-panels",
    primaryQuery: "ballistic panels",
    intent: "technical",
    title: "Fiberglass Ballistic Panels: UL 752 Levels & Spec Rules",
    description:
      "How fiberglass ballistic panels differ from pultruded FRP sheets: computed UL 752 L1–L8 energy table, delamination arrest, no-spall & framing rules.",
    supportingUrls: [
      "/technology",
      "/products/thick-pultruded-fiberglass-plate",
    ],
  },
  {
    targetUrl: "/technology/prefabricated-frp-structures",
    primaryQuery: "prefab structure",
    intent: "comparison",
    title: "Prefabricated FRP Structures: Materials, Kits & Shipping",
    description:
      "Compare prefab structure options across FRP, steel, aluminum, concrete & timber: 4 delivery levels, flat-pack container limits & bolted assembly.",
    supportingUrls: [
      "/products/frp-access-platforms-stairs",
      "/products/frp-stairs",
      "/technology",
    ],
  },
  {
    targetUrl: "/technology/steel-alternatives",
    primaryQuery: "steel alternatives",
    intent: "comparison",
    title: "Steel Alternatives: 7 Structural Materials Compared",
    description:
      "Compare 7 steel alternatives vs S355: FRP, 316SS, Corten, aluminum, timber, concrete & HDPE on E/ρ, σ/ρ, corrosion, fire & when to keep steel.",
    supportingUrls: [
      "/technology/frp-vs-traditional-materials",
      "/technology",
    ],
  },
  {
    targetUrl: "/products/pultruded-frp-fan-blades",
    primaryQuery: "pultruded fan blades",
    intent: "commercial",
    title: "Pultruded FRP Fan Blades | Cooling Tower & Small Turbine",
    description:
      "Pultruded FRP fan blades: hollow fiberglass airfoil sections made to your drawing for cooling tower fans, air-cooled exchangers and small wind turbine rotors.",
    supportingUrls: [
      "/applications/frp-cooling-tower-profiles",
      "/products/custom-pultruded-profiles",
      "/products/wind-turbine-blade-panels",
    ],
  },
  {
    targetUrl: "/mcp-server",
    primaryQuery: "FRP engineering MCP server",
    intent: "technical",
    title: "F1 Composite MCP Server: FRP Engineering Tools",
    description:
      "Connect Claude, Cursor, VS Code and AI agents to F1 Composite's 22 read-only FRP structural, grating, window, rebar and 1:1 DXF MCP tools over HTTP.",
    supportingUrls: [
      "/tools",
      "/resources/downloads",
    ],
  },
] as const satisfies readonly SeoQueryTarget[];

const targetsByUrl = new Map<string, SeoQueryTarget>();
const targetsByQuery = new Map<string, SeoQueryTarget>();

for (const target of seoQueryTargets) {
  const queryKey = target.primaryQuery.trim().toLowerCase();
  if (targetsByUrl.has(target.targetUrl)) throw new Error(`Duplicate SEO target URL: ${target.targetUrl}`);
  if (targetsByQuery.has(queryKey)) throw new Error(`Duplicate primary SEO query: ${target.primaryQuery}`);
  targetsByUrl.set(target.targetUrl, target);
  targetsByQuery.set(queryKey, target);
}

export function getSeoQueryTarget(targetUrl: string): SeoQueryTarget {
  const target = targetsByUrl.get(targetUrl);
  if (!target) throw new Error(`Missing SEO query target for ${targetUrl}`);
  return target;
}
