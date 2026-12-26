import { blogPosts, blogPostsBySlug, type BlogPost } from "@/content/data/blogPosts";

// Collection navigation revision; original article dates remain content-owned.
export const blogLibraryUpdated = "2026-10-26";

export type BlogTopicSlug =
  | "materials-and-process"
  | "structural-design-and-procurement"
  | "windows-and-thermal-performance"
  | "grating-and-access"
  | "cable-management"
  | "gfrp-rebar"
  | "infrastructure-and-energy";

type BlogLink = { label: string; href: string };

export interface BlogTopicGuide {
  title: string;
  intro: string;
  sections: Array<{ heading: string; body: string }>;
  checklistTitle: string;
  checklist: Array<{ parameter: string; reference: string; guidance: string }>;
}

export interface BlogTopic {
  slug: BlogTopicSlug;
  label: string;
  title: string;
  description: string;
  intro: string;
  questions: string[];
  startHere: string[];
  nextLinks: BlogLink[];
  engineeringGuide?: BlogTopicGuide;
}

export interface BlogKeywordTarget {
  slug: string;
  topic: BlogTopicSlug;
  primaryQuery: string;
  secondaryQueries: string[];
  intent: "guide" | "technical" | "comparison" | "commercial";
  nextStep: BlogLink;
}

/**
 * Editorial topic navigation, separate from the commercial query owners in
 * seoQueryTargets.ts. Topic pages collect decisions and reading paths; the
 * linked product, reference and tool pages retain their existing search intent.
 */
export const blogTopics: BlogTopic[] = [
  {
    slug: "materials-and-process",
    label: "Materials & process",
    title: "FRP Material & Pultrusion Articles | F1 Composite",
    description: "Read FRP material and pultrusion articles on fibers, resins, density, fire testing and recycling. Find the evidence needed to specify a composite.",
    intro: "Start with the material names, then examine the fibers, resin and manufacturing method behind a specific property. Use the articles to identify which test evidence your application needs.",
    questions: ["What do FRP, GRP and GFRP mean in a specification?", "How do reinforcement and resin affect density and performance?", "Which fire, impact or recycling claims apply to the material being offered?"],
    startHere: ["fiberglass-reinforced-plastic", "frp-material", "frp-density-fiberglass-profile-density-explained"],
    nextLinks: [
      { label: "FRP terminology and material overview", href: "/what-is-frp" },
      { label: "Pultrusion process", href: "/technology/pultrusion-process" },
      { label: "Compare pultrusion resin systems", href: "/technology/pultrusion-resin-systems" },
      { label: "Estimate profile density", href: "/frp-density-calculator" },
    ],
  },
  {
    slug: "structural-design-and-procurement",
    label: "Structural design & sourcing",
    title: "FRP Structural Design & Sourcing Articles | F1 Composite",
    description: "Explore FRP structural design and sourcing articles covering material comparisons, supplier qualification, cost drivers, order quantities and lead times.",
    intro: "Work from the load case and service environment to a supplier-ready specification. These articles connect profile selection, qualification evidence and quotation scope so that offers can be compared on the same basis.",
    questions: ["Which design checks change when a steel profile is replaced by FRP?", "What should a supplier submit before a profile is approved?", "Which assumptions make cost, MOQ and delivery quotations comparable?"],
    startHere: ["engineers-most-asked-questions-pultruded-frp", "how-to-source-pultruded-frp-profiles-from-china-2026-buyers-guide", "frp-profile-cost-benchmarks-and-lead-times-2026"],
    nextLinks: [
      { label: "Compare structural profile families", href: "/products/fiberglass-structural-shapes" },
      { label: "Screen a profile for load and deflection", href: "/frp-profile-calculator" },
      { label: "Supplier selection guide", href: "/resources/how-to-choose-frp-pultrusion-supplier" },
      { label: "Profile price estimator", href: "/fiberglass-pultruded-profile-price" },
    ],
  },
  {
    slug: "windows-and-thermal-performance",
    label: "Windows & thermal performance",
    title: "Fiberglass Window Engineering Articles | F1 Composite",
    description: "Read fiberglass window engineering articles on U-values, thermal breaks, condensation, fabrication and test evidence for window and door projects.",
    intro: "Follow the questions that arise when specifying or fabricating fiberglass windows: frame and whole-window heat transfer, climate targets, finish, hardware and assembly testing. Match each claim to its tested configuration.",
    questions: ["How do frame Uf, whole-window Uw and SHGC affect the project?", "What changes when a fabricator switches to pultruded window lineals?", "Which certificates and assembly tests match the proposed window system?"],
    startHere: ["en-iso-10077-window-u-value-calculation", "passive-house-window-u-value-requirements", "qualify-chinese-fiberglass-window-profile-supplier"],
    nextLinks: [
      { label: "Fiberglass window specification guide", href: "/resources/frp-windows-guide" },
      { label: "Window and door profile supply", href: "/products/window-door-profiles" },
      { label: "Whole-window U-value calculator", href: "/technology/frp-u-value-calculator" },
      { label: "Review product evidence", href: "/resources/evidence" },
    ],
  },
  {
    slug: "grating-and-access",
    label: "Grating, handrails & ladders",
    title: "FRP Grating & Access System Guides | F1 Composite",
    description: "Read FRP grating, handrail and fixed-ladder guides covering load tables, support layout, installation, access requirements and whole-system costs.",
    intro: "Plan the complete access system, from grating span and support direction to handrail bases and ladder geometry. Use these guides to prepare project questions, then verify dimensions and loads against the applicable design and supplier documents.",
    questions: ["Which grating load table matches the panel, span and load type?", "How should panels, handrails and their fixings be installed?", "Which access requirements and lifecycle costs belong in the specification?"],
    startHere: ["how-to-read-frp-grating-load-table", "how-to-install-frp-grating", "frp-handrail-guardrail-requirements-osha-ibc-iso-14122"],
    nextLinks: [
      { label: "Compare fiberglass grating systems", href: "/products/grating" },
      { label: "Industrial handrail systems compared", href: "/technology/industrial-handrail-systems" },
      { label: "Handrail systems and components", href: "/products/frp-handrail-systems" },
      { label: "Fixed ladder specifications", href: "/products/frp-ladders" },
      { label: "Access geometry checker", href: "/tools/access-geometry-checker" },
    ],
    engineeringGuide: {
      title: "Engineering selection guide for industrial walkways, handrails and fixed ladders",
      intro: "Specify industrial access structures as one connected load path—from deck grating and hold-down clips to guardrail posts, stair grab rails, base anchors and vertical ladder transitions.",
      sections: [
        {
          heading: "1. Separate graspable stair handrails from edge-protection guardrails",
          body: "Under OSHA 29 CFR 1910.29 and IBC Sections 1014–1015, horizontal platform guardrails sit at 42 in (1,067 mm) nominal height (1,100 mm minimum under EN ISO 14122-3), while stair handrails sit at 30–38 in (34–38 in IBC) with circular 1.25–2.0 in (32–51 mm) outside diameter and at least 2.25 in (57 mm) finger clearance. Open stairs installed since January 17, 2017 under OSHA require both a 42 in stair rail and a separate graspable handrail.",
        },
        {
          heading: "2. Stiffness, post base moments and grating span checks",
          body: "Pultruded EN 13706 E23 profiles have a longitudinal modulus of 23 GPa (about one ninth of carbon steel), so deflection governs both catwalk grating spans (check L/200 comfort and 300 lb point loads) and handrail post spacing. An 890 N (200 lb) top-rail load at 1,067 mm generates 0.95 kN·m of service base moment—always bolt guardrail posts into structural concrete, steel or FRP stringers, never into grating panels alone.",
        },
        {
          heading: "3. Modular cold assembly, resin chemistry and cut-edge sealing",
          body: "Pre-cut, pre-drilled bolted FRP kits assemble with standard hand tools and structural adhesive without field welding or hot-work permits. Match isophthalic polyester (with UV veil) to general outdoor and water-treatment service, upgrade to vinyl ester for acid and hypochlorite splash, and coat every shop-cut, field-cut or drilled edge with catalyzed sealing resin.",
        },
      ],
      checklistTitle: "RFQ & drawing checklist for industrial access packages",
      checklist: [
        {
          parameter: "Governing code & occupancy",
          reference: "OSHA 1910.28/29 · IBC · EN ISO 14122 · AS 1657",
          guidance: "State top-rail height, point/line loads, deflection limit, and whether 2-rail industrial or 4 in sphere infill applies.",
        },
        {
          parameter: "Deck grating & clip schedule",
          reference: "Section 06 74 13 · L/200 walk comfort",
          guidance: "Specify molded mesh or pultruded bearing-bar span direction, clear span, anti-slip grit and 316SS clip count per panel.",
        },
        {
          parameter: "Post mounting & base anchorage",
          reference: "0.95 kN·m service moment (200 lb at 1,067 mm)",
          guidance: "Choose top-mount foot bases or side-mount stringer fixing; confirm concrete edge distance and anchor designer of record.",
        },
        {
          parameter: "Resin matrix & hardware",
          reference: "EN 13706 E23 · Section 06 82 14",
          guidance: "List chemicals, temperature, UV, fire-report requirement (ASTM E84 / UL 94) and metallic vs non-metallic fastener limits.",
        },
      ],
    },
  },
  {
    slug: "cable-management",
    label: "Cable tray & electrical supports",
    title: "FRP Cable Tray Specification & Installation Articles",
    description: "Compare FRP cable tray, ladder and trunking systems, prepare a load and standards checklist, and review supports, splices and installation details.",
    intro: "Choose the cable support system before comparing materials. These articles distinguish trays, ladders and trunking, explain the evidence needed for a quotation, and connect the specification to installation details.",
    questions: ["Does the project require cable tray, ladder or enclosed trunking?", "Which load, span, resin and fire documents should accompany an RFQ?", "How are supports, joints, expansion and electrical requirements addressed?"],
    startHere: ["frp-cable-tray-trunking-ladder-vs-metal", "frp-cable-tray-specifications-advantages", "how-to-install-frp-cable-tray"],
    nextLinks: [
      { label: "Cable tray support applications", href: "/applications/frp-cable-tray-supports" },
      { label: "Fasteners and fittings", href: "/products/frp-fasteners-fittings" },
      { label: "Quality and testing evidence", href: "/technology/quality-testing" },
    ],
    engineeringGuide: {
      title: "Engineering selection guide for FRP cable management systems",
      intro: "A reliable cable tray specification separates geometry, structural load rating, resin chemistry, fire performance, and field installation rules before comparing unit prices.",
      sections: [
        {
          heading: "1. Tray, ladder, and enclosed trunking geometry",
          body: "Open FRP cable ladders carry heavy power feeders across 3 m to 6 m support spans with free ventilation and easy cable drops through the rungs. Perforated or ventilated cable trays suit control and instrumentation bundles needing continuous bottom support. Enclosed FRP cable trunking protects sensitive signal cables from falling debris, washdown spray, UV exposure, and salt crust in coastal, chemical, and tunnel corridors.",
        },
        {
          heading: "2. Governing standards and load-span verification",
          body: "North American industrial projects typically specify NEMA FG 1 for fiberglass cable tray systems, rating side-rail assemblies by support span and working load class (such as 8A through 20C) with a minimum safety factor of 1.5 against destruction. European and international IEC projects reference IEC 61537 for cable trays and ladders, IEC 61084-1 for enclosed trunking, and EN 13706 for pultruded structural support profiles. Always evaluate midspan deflection at the project's maximum service temperature, because composite modulus drops faster than steel above 65 °C.",
        },
        {
          heading: "3. Resin system and fire-smoke qualification",
          body: "Isophthalic polyester resin with UV-stabilized surfacing veil handles general outdoor, wastewater, and mild coastal exposures. Upgrade to epoxy vinyl ester where trays sit above hydrochloric acid, sodium hypochlorite, caustic soda, or solvent mist. Where tunnels, metro stations, offshore modules, or industrial substations impose fire and smoke limits, request specimen-specific ASTM E84 Class A, UL 94 V-0, or EN 45545-2 test reports rather than relying on generic fire-retardant labels.",
        },
        {
          heading: "4. Splices, thermal expansion, and electrical grounding",
          body: "Place straight splice plates near the quarter-span point (roughly 0.25L from a support), never directly over a support or at midspan where bending moment peaks. Because pultruded fiberglass expands thermally along long sunlit pipe racks, install slotted expansion splice plates at intervals defined by NEMA VE 2 (BI 50016), anchor the tray at the midpoint between expansion joints, and use hold-down guides at all remaining supports. Seal every field-cut edge with compatible catalyzed resin, and route a dedicated equipment grounding conductor because FRP is electrically non-conductive.",
        },
      ],
      checklistTitle: "RFQ specification checklist for FRP cable trays and ladders",
      checklist: [
        { parameter: "Load class & support span", reference: "NEMA FG 1 / IEC 61537", guidance: "State cable weight per linear meter, support spacing, allowable L/200 deflection limit, and any wind, snow, or ice surcharge." },
        { parameter: "System format & dimensions", reference: "IEC 61537 / IEC 61084-1", guidance: "Specify ladder, ventilated tray, or solid-bottom trunking, nominal width, loading depth, rung spacing, and cover clips." },
        { parameter: "Chemical & UV exposure", reference: "EN 13706 / ASTM D543", guidance: "List chemical media, concentration, ambient temperature range, and whether UV surfacing veil is required for direct sunlight." },
        { parameter: "Fire, smoke & toxicity", reference: "ASTM E84 / UL 94 / EN 45545-2", guidance: "Name the exact fire standard edition, flame-spread or smoke-density cap, and third-party test report required for approval." },
        { parameter: "Hardware, supports & grounding", reference: "NEMA BI 50016 / IEC 61914", guidance: "Specify 316 stainless steel or FRP fasteners, expansion joint spacing, cable cleat short-circuit ratings, and separate grounding path." },
      ],
    },
  },
  {
    slug: "gfrp-rebar",
    label: "GFRP rebar & concrete reinforcement",
    title: "GFRP Rebar Specification & Installation Guides",
    description: "Prepare a GFRP rebar specification with guides to standards, bent bars, stirrups, schedules, handling and installation before concrete placement.",
    intro: "Move from design requirements to a bar schedule and an installation plan. The articles separate product qualification from structural design and explain why bends, handling and site changes must be agreed before delivery.",
    questions: ["Which product standards and design documents apply to the rebar?", "How should factory-formed bends, stirrups and mesh be scheduled?", "What handling and placement checks are needed before concrete is poured?"],
    startHere: ["gfrp-rebar-specification-guide-aci-440-astm-d7957", "gfrp-bent-bars-stirrups-mesh-ordering-guide", "how-to-install-gfrp-rebar", "fiberglass-rebar-for-residential-concrete"],
    nextLinks: [
      { label: "GFRP rebar supply and RFQ", href: "/products/frp-rebar" },
      { label: "Compare fiberglass rebar and steel", href: "/technology/fiberglass-rebar-vs-steel" },
      { label: "Rebar size and design-value calculator", href: "/tools/gfrp-rebar-calculator" },
      { label: "GFRP rebar applications by segment", href: "/resources/gfrp-rebar-applications" },
      { label: "GFRP rebar standards by market", href: "/resources/gfrp-rebar-standards" },
      { label: "Download the bar schedule template", href: "/downloads/f1-rebar-schedule-template.csv" },
    ],
  },
  {
    slug: "infrastructure-and-energy",
    label: "Infrastructure, marine & energy",
    title: "FRP Infrastructure & Energy Articles | F1 Composite",
    description: "Explore FRP articles on bridge decks, coastal infrastructure, wind-blade spar caps, solar supports and pipe applications with project-specific design checks.",
    intro: "Explore where pultruded composites fit in bridges, marine facilities and energy equipment. Start with the application, then examine its loading, exposure and qualification requirements before transferring a material result to a new project.",
    questions: ["Which loads and exposure conditions govern this infrastructure application?", "What distinguishes glass and carbon spar-cap evidence for wind blades?", "Where do pultruded profiles fit in solar, oil-and-gas or mine systems?"],
    startHere: ["frp-bridge-deck-design-guide", "frp-replacing-steel-coastal-infrastructure", "pultruded-frp-offshore-fishery-solar-mounts-and-frames"],
    nextLinks: [
      { label: "Bridge engineering and reference projects", href: "/case-studies/beam-bridge" },
      { label: "Marine applications", href: "/industries/marine" },
      { label: "Solar mounting profiles", href: "/applications/frp-solar-mounting-profiles" },
      { label: "Wind turbine blade panels", href: "/products/wind-turbine-blade-panels" },
    ],
  },
];

/**
 * One primary editorial query per existing article. These are intent choices,
 * not measured search volumes or ranking claims. The three existing blog
 * query owners retain their exact primaryQuery values from seoQueryTargets.ts.
 */
export const blogKeywordTargets: BlogKeywordTarget[] = [
  {
    slug: "frp-cable-tray-trunking-ladder-vs-metal", topic: "cable-management",
    primaryQuery: "FRP cable tray vs metal", secondaryQueries: ["cable ladder vs cable tray", "FRP trunking vs cable tray"], intent: "comparison",
    nextStep: { label: "Specify cable tray supports", href: "/applications/frp-cable-tray-supports" },
  },
  {
    slug: "china-first-all-composite-truss-bridge-pengshui", topic: "infrastructure-and-energy",
    primaryQuery: "Pengshui all composite truss bridge", secondaryQueries: ["China composite pedestrian bridge", "FRP truss bridge mountain access"], intent: "technical",
    nextStep: { label: "Explore bridge engineering references", href: "/case-studies/beam-bridge" },
  },
  {
    slug: "fiberglass-reinforced-plastic", topic: "materials-and-process",
    primaryQuery: "fiberglass reinforced plastic", secondaryQueries: ["fiberglass reinforced plastic properties", "fiberglass reinforced plastic uses"], intent: "guide",
    nextStep: { label: "Compare pultruded profile families", href: "/pultruded-frp-profiles" },
  },
  {
    slug: "frp-material", topic: "materials-and-process",
    primaryQuery: "FRP material", secondaryQueries: ["FRP material properties", "FRP resin and fiber selection"], intent: "technical",
    nextStep: { label: "Compare pultrusion resin systems", href: "/technology/pultrusion-resin-systems" },
  },
  {
    slug: "frp-meaning", topic: "materials-and-process",
    primaryQuery: "FRP full form", secondaryQueries: ["FRP meaning", "fiber reinforced polymer or plastic"], intent: "guide",
    nextStep: { label: "Read the FRP material overview", href: "/what-is-frp" },
  },
  {
    slug: "qualify-chinese-fiberglass-window-profile-supplier", topic: "windows-and-thermal-performance",
    primaryQuery: "qualify fiberglass window profile supplier", secondaryQueries: ["fiberglass window supplier checklist", "Chinese window profile supplier qualification"], intent: "commercial",
    nextStep: { label: "Review window and door profile supply", href: "/products/window-door-profiles" },
  },
  {
    slug: "fiberglass-window-profile-price-drivers", topic: "windows-and-thermal-performance",
    primaryQuery: "fiberglass window profile price drivers", secondaryQueries: ["fiberglass window lineal cost", "pultruded window profile quotation factors"], intent: "commercial",
    nextStep: { label: "Prepare a window profile inquiry", href: "/products/window-door-profiles" },
  },
  {
    slug: "fabricating-fiberglass-window-lineals-switching-guide", topic: "windows-and-thermal-performance",
    primaryQuery: "fabricating fiberglass window lineals", secondaryQueries: ["switching to fiberglass window profiles", "fiberglass window lineal machining"], intent: "technical",
    nextStep: { label: "Specify window and door lineals", href: "/products/window-door-profiles" },
  },
  {
    slug: "aluminum-window-condensation-cold-climate", topic: "windows-and-thermal-performance",
    primaryQuery: "aluminum window condensation in cold climates", secondaryQueries: ["window frame condensation causes", "thermal bridging aluminum window frames"], intent: "guide",
    nextStep: { label: "Compare FRP and aluminum window frames", href: "/technology/frp-vs-aluminum-windows" },
  },
  {
    slug: "frp-window-profile-market-suppliers-demand", topic: "windows-and-thermal-performance",
    primaryQuery: "FRP window profile market", secondaryQueries: ["fiberglass window profile suppliers", "pultruded window profile demand"], intent: "commercial",
    nextStep: { label: "Review window profile specifications", href: "/products/window-door-profiles" },
  },
  {
    slug: "frp-thermal-break-profiles-curtain-wall", topic: "windows-and-thermal-performance",
    primaryQuery: "FRP curtain wall thermal break profiles", secondaryQueries: ["structural thermal isolators curtain wall", "GFRP curtain wall thermal break design"], intent: "technical",
    nextStep: { label: "Discuss a custom thermal-break section", href: "/products/custom-pultruded-profiles" },
  },
  {
    slug: "pultruded-frp-pipe-oil-and-gas", topic: "infrastructure-and-energy",
    primaryQuery: "pultruded FRP pipe in oil and gas", secondaryQueries: ["pultruded tube oil and gas applications", "pultruded FRP pipe limitations"], intent: "technical",
    nextStep: { label: "Review structural fiberglass tube scope", href: "/products/fiberglass-structural-shapes/frp-tube" },
  },
  {
    slug: "frp-pipe-for-coal-mine-gas-drainage", topic: "infrastructure-and-energy",
    primaryQuery: "FRP pipe for coal mine gas drainage", secondaryQueries: ["antistatic FRP mine pipe", "flame retardant coal mine drainage pipe"], intent: "technical",
    nextStep: { label: "Prepare custom-profile requirements", href: "/products/custom-pultruded-profiles" },
  },
  {
    slug: "frp-vs-steel-structural-profiles", topic: "structural-design-and-procurement",
    primaryQuery: "FRP vs steel structural profiles", secondaryQueries: ["pultruded profile vs steel section", "FRP structural profile stiffness comparison"], intent: "comparison",
    nextStep: { label: "Compare structural material properties", href: "/technology/frp-vs-traditional-materials" },
  },
  {
    slug: "frp-fenestration-thermal-performance", topic: "windows-and-thermal-performance",
    primaryQuery: "FRP window frame thermal performance", secondaryQueries: ["fiberglass window frame Uf", "FRP frame thermal bridging"], intent: "technical",
    nextStep: { label: "Calculate whole-window U-value", href: "/technology/frp-u-value-calculator" },
  },
  {
    slug: "frp-grating-vs-steel-grating-cost-comparison", topic: "grating-and-access",
    primaryQuery: "FRP grating lifecycle cost", secondaryQueries: ["FRP vs steel grating maintenance cost", "grating whole system cost comparison"], intent: "comparison",
    nextStep: { label: "Compare FRP and steel grating systems", href: "/technology/frp-vs-steel-gratings" },
  },
  {
    slug: "frp-cable-tray-specifications-advantages", topic: "cable-management",
    primaryQuery: "FRP cable tray specification checklist", secondaryQueries: ["FRP cable tray load requirements", "FRP cable tray RFQ checklist"], intent: "technical",
    nextStep: { label: "Prepare a cable support inquiry", href: "/applications/frp-cable-tray-supports" },
  },
  {
    slug: "frp-bridge-deck-design-guide", topic: "infrastructure-and-energy",
    primaryQuery: "FRP bridge deck design", secondaryQueries: ["FRP bridge deck specification", "composite bridge deck design considerations"], intent: "technical",
    nextStep: { label: "Explore bridge design and load paths", href: "/case-studies/beam-bridge" },
  },
  {
    slug: "frp-windows-hurricane-wind-borne-debris-resistance", topic: "windows-and-thermal-performance",
    primaryQuery: "FRP window hurricane testing requirements", secondaryQueries: ["fiberglass windows ASTM E1996", "wind borne debris window test evidence"], intent: "technical",
    nextStep: { label: "Review window product evidence", href: "/resources/evidence" },
  },
  {
    slug: "pultrusion-industry-questions-2026", topic: "materials-and-process",
    primaryQuery: "pultrusion industry questions 2026", secondaryQueries: ["pultrusion qualification challenges", "pultrusion industry technical questions"], intent: "guide",
    nextStep: { label: "Understand the pultrusion process", href: "/technology/pultrusion-process" },
  },
  {
    slug: "engineers-most-asked-questions-pultruded-frp", topic: "structural-design-and-procurement",
    primaryQuery: "questions before specifying pultruded FRP", secondaryQueries: ["pultruded FRP specification checklist", "FRP engineering design questions"], intent: "guide",
    nextStep: { label: "Review structural profile options", href: "/products/fiberglass-structural-shapes" },
  },
  {
    slug: "biggest-pain-point-pultrusion-qualification-speed", topic: "structural-design-and-procurement",
    primaryQuery: "pultruded FRP qualification process", secondaryQueries: ["FRP profile qualification lead time", "pultrusion approval documentation"], intent: "technical",
    nextStep: { label: "Review quality and testing requirements", href: "/technology/quality-testing" },
  },
  {
    slug: "pultrusion-industry-trends-2026", topic: "materials-and-process",
    primaryQuery: "pultrusion industry trends 2026", secondaryQueries: ["pultrusion standards developments", "pultrusion sustainability trends"], intent: "guide",
    nextStep: { label: "Explore pultrusion technology", href: "/technology/pultrusion-process" },
  },
  {
    slug: "frp-replacing-steel-coastal-infrastructure", topic: "infrastructure-and-energy",
    primaryQuery: "FRP replacing steel in coastal infrastructure", secondaryQueries: ["FRP coastal corrosion resistance", "marine infrastructure FRP lifecycle"], intent: "comparison",
    nextStep: { label: "Explore marine applications", href: "/industries/marine" },
  },
  {
    slug: "frp-fenestration-passivhaus-certification", topic: "windows-and-thermal-performance",
    primaryQuery: "fiberglass window frame Passivhaus certification", secondaryQueries: ["FRP fenestration PHI certification", "Passive House window frame certificate scope"], intent: "technical",
    nextStep: { label: "Inspect window certificate applicability", href: "/resources/evidence" },
  },
  {
    slug: "thermoset-frp-recycling-breakthrough", topic: "materials-and-process",
    primaryQuery: "thermoset FRP chemical recycling", secondaryQueries: ["glass fiber recovery thermoset composites", "FRP resin chemical degradation recycling"], intent: "technical",
    nextStep: { label: "Review the pultrusion manufacturing process", href: "/technology/pultrusion-process" },
  },
  {
    slug: "frp-fire-resistance-ratings-guide", topic: "materials-and-process",
    primaryQuery: "does fiberglass burn", secondaryQueries: ["is fibreglass flammable", "is fiberglass flammable", "does fiberglass insulation burn", "FRP fire resistance ratings", "ASTM E84 Class A FRP"], intent: "guide",
    nextStep: { label: "Review product-specific test evidence", href: "/resources/evidence" },
  },
  {
    slug: "frp-impact-resistance-vs-steel-aluminum", topic: "materials-and-process",
    primaryQuery: "FRP impact resistance vs steel and aluminum", secondaryQueries: ["pultruded FRP drop test", "FRP three point bending impact resistance"], intent: "comparison",
    nextStep: { label: "Compare structural material properties", href: "/technology/frp-vs-traditional-materials" },
  },
  {
    slug: "gfrp-fenestration-australian-market-as2047", topic: "windows-and-thermal-performance",
    primaryQuery: "GFRP windows AS 2047 testing", secondaryQueries: ["fiberglass windows Australian requirements", "AS 2047 window test scope"], intent: "technical",
    nextStep: { label: "Review tested window product evidence", href: "/resources/evidence" },
  },
  {
    slug: "frp-window-profiles-powder-coating-aluminum-finish", topic: "windows-and-thermal-performance",
    primaryQuery: "powder coated FRP window profiles", secondaryQueries: ["fiberglass window profile powder coating", "FRP window aluminum appearance finish"], intent: "technical",
    nextStep: { label: "Specify window profile finish and fabrication", href: "/products/window-door-profiles" },
  },
  {
    slug: "frp-lift-sliding-door-as2047-engineering", topic: "windows-and-thermal-performance",
    primaryQuery: "FRP lift sliding door AS 2047", secondaryQueries: ["GFRP patio door engineering", "fiberglass lift sliding door test configuration"], intent: "technical",
    nextStep: { label: "Review finished window and door supply", href: "/products/fiberglass-windows-doors" },
  },
  {
    slug: "frp-window-finish-transverse-reinforcement", topic: "windows-and-thermal-performance",
    primaryQuery: "FRP window profile surface finish", secondaryQueries: ["fiberglass window fiber telegraphing", "transverse reinforcement pultruded window finish"], intent: "technical",
    nextStep: { label: "Specify fabricated window profiles", href: "/products/window-door-profiles" },
  },
  {
    slug: "how-to-source-pultruded-frp-profiles-from-china-2026-buyers-guide", topic: "structural-design-and-procurement",
    primaryQuery: "how to source pultruded FRP profiles from China", secondaryQueries: ["importing pultruded FRP profiles", "China FRP profile procurement checklist"], intent: "commercial",
    nextStep: { label: "Review export terms and shipment preparation", href: "/resources/frp-pultrusion-fob-ddp-export-guide" },
  },
  {
    slug: "frp-profile-cost-benchmarks-and-lead-times-2026", topic: "structural-design-and-procurement",
    primaryQuery: "FRP profile MOQ and lead times", secondaryQueries: ["FRP profile cost benchmarks", "custom pultrusion tooling and order quantity"], intent: "commercial",
    nextStep: { label: "Build a profile price estimate", href: "/fiberglass-pultruded-profile-price" },
  },
  {
    slug: "gfrp-pultruded-spar-cap-fatigue-wind-blade", topic: "infrastructure-and-energy",
    primaryQuery: "GFRP pultruded spar cap fatigue", secondaryQueries: ["glass fiber spar cap fatigue testing", "wind blade pultruded laminate fatigue design"], intent: "technical",
    nextStep: { label: "Review wind turbine blade panels", href: "/products/wind-turbine-blade-panels" },
  },
  {
    slug: "cfrp-pultruded-spar-cap-static-design-wind-blade", topic: "infrastructure-and-energy",
    primaryQuery: "CFRP pultruded spar cap static design", secondaryQueries: ["carbon fiber spar cap characteristic values", "DNV wind blade pultruded laminate design"], intent: "technical",
    nextStep: { label: "Review wind blade panel supply scope", href: "/products/wind-turbine-blade-panels" },
  },
  {
    slug: "pultruded-frp-offshore-fishery-solar-mounts-and-frames", topic: "infrastructure-and-energy",
    primaryQuery: "FRP offshore fishery solar mounting", secondaryQueries: ["FRP tidal solar support profiles", "pultruded composites fishery photovoltaic frames"], intent: "technical",
    nextStep: { label: "Specify solar mounting profiles", href: "/applications/frp-solar-mounting-profiles" },
  },
  {
    slug: "frp-curtain-wall-mullion-transom-carbon-glass-hybrid-pultrusion", topic: "windows-and-thermal-performance",
    primaryQuery: "FRP curtain wall mullions and transoms", secondaryQueries: ["hybrid carbon glass curtain wall profiles", "pultruded curtain wall mullion stiffness"], intent: "technical",
    nextStep: { label: "Review custom-profile development", href: "/products/custom-pultruded-profiles" },
  },
  {
    slug: "en-iso-10077-window-u-value-calculation", topic: "windows-and-thermal-performance",
    primaryQuery: "EN ISO 10077 window U value calculation", secondaryQueries: ["whole window Uw calculation", "Uf Ug psi window U value formula"], intent: "technical",
    nextStep: { label: "Calculate a whole-window U-value", href: "/technology/frp-u-value-calculator" },
  },
  {
    slug: "passive-house-window-u-value-requirements", topic: "windows-and-thermal-performance",
    primaryQuery: "Passive House window U value requirements", secondaryQueries: ["PHI window U value climate zones", "Phius window thermal requirements"], intent: "guide",
    nextStep: { label: "Review window project requirements", href: "/resources/frp-windows-guide" },
  },
  {
    slug: "window-u-value-vs-shgc-climate", topic: "windows-and-thermal-performance",
    primaryQuery: "window U value vs SHGC by climate", secondaryQueries: ["U value and solar heat gain coefficient", "window thermal targets hot and cold climates"], intent: "comparison",
    nextStep: { label: "Screen whole-window thermal performance", href: "/technology/frp-u-value-calculator" },
  },
  {
    slug: "pultruded-thermal-break-profiles-aluminum-windows", topic: "windows-and-thermal-performance",
    primaryQuery: "GFRP thermal breaks for aluminum windows", secondaryQueries: ["pultruded thermal break vs polyamide", "fiberglass aluminum window thermal isolator"], intent: "comparison",
    nextStep: { label: "Specify a custom thermal-break profile", href: "/products/custom-pultruded-profiles" },
  },
  {
    slug: "frp-density-fiberglass-profile-density-explained", topic: "materials-and-process",
    primaryQuery: "pultruded FRP density explained", secondaryQueries: ["fiberglass profile density factors", "glass content and composite density"], intent: "technical",
    nextStep: { label: "Calculate estimated composite density", href: "/frp-density-calculator" },
  },
  {
    slug: "frp-handrail-guardrail-requirements-osha-ibc-iso-14122", topic: "grating-and-access",
    primaryQuery: "FRP handrail and guardrail requirements", secondaryQueries: ["FRP guardrail OSHA 1910.29", "FRP handrail ISO 14122 requirements"], intent: "technical",
    nextStep: { label: "Review handrail system specifications", href: "/products/frp-handrail-systems" },
  },
  {
    slug: "fixed-ladder-requirements-osha-iso-14122-4", topic: "grating-and-access",
    primaryQuery: "FRP fixed ladder requirements", secondaryQueries: ["fiberglass ladder OSHA requirements", "fixed ladder ISO 14122-4"], intent: "technical",
    nextStep: { label: "Specify a fixed ladder system", href: "/products/frp-ladders" },
  },
  {
    slug: "gfrp-rebar-specification-guide-aci-440-astm-d7957", topic: "gfrp-rebar",
    primaryQuery: "GFRP rebar specification guide", secondaryQueries: ["GFRP rebar ASTM D7957", "ACI 440.11 rebar submittal requirements"], intent: "technical",
    nextStep: { label: "Prepare a GFRP rebar specification inquiry", href: "/products/frp-rebar" },
  },
  {
    slug: "gfrp-bent-bars-stirrups-mesh-ordering-guide", topic: "gfrp-rebar",
    primaryQuery: "GFRP bent bars and stirrups ordering guide", secondaryQueries: ["can you bend fiberglass rebar", "GFRP rebar bend schedule", "GFRP mesh ordering requirements"], intent: "commercial",
    nextStep: { label: "Download the rebar schedule template", href: "/downloads/f1-rebar-schedule-template.csv" },
  },
  {
    slug: "how-to-install-frp-grating", topic: "grating-and-access",
    primaryQuery: "how to install FRP grating", secondaryQueries: ["fiberglass grating hold down clips", "FRP grating cutting and edge sealing"], intent: "guide",
    nextStep: { label: "Select a fiberglass grating system", href: "/products/grating" },
  },
  {
    slug: "how-to-read-frp-grating-load-table", topic: "grating-and-access",
    primaryQuery: "how to read FRP grating load tables", secondaryQueries: ["FRP grating span and deflection", "fiberglass grating load table interpretation"], intent: "technical",
    nextStep: { label: "Compare grating panel constructions", href: "/products/grating" },
  },
  {
    slug: "how-to-install-frp-cable-tray", topic: "cable-management",
    primaryQuery: "how to install FRP cable tray", secondaryQueries: ["FRP cable ladder support installation", "FRP cable tray expansion and splice joints"], intent: "guide",
    nextStep: { label: "Review cable tray support specifications", href: "/applications/frp-cable-tray-supports" },
  },
  {
    slug: "how-to-install-frp-handrail", topic: "grating-and-access",
    primaryQuery: "how to install FRP handrail", secondaryQueries: ["fiberglass handrail post base anchors", "FRP handrail fittings and edge sealing"], intent: "guide",
    nextStep: { label: "Review handrail components and fixings", href: "/products/frp-handrail-systems" },
  },
  {
    slug: "how-to-install-gfrp-rebar", topic: "gfrp-rebar",
    primaryQuery: "how to install GFRP rebar", secondaryQueries: ["GFRP rebar handling and storage", "fiberglass rebar ties and concrete placement"], intent: "guide",
    nextStep: { label: "Review rebar supply and schedule requirements", href: "/products/frp-rebar" },
  },
  {
    slug: "fiberglass-rebar-cost-per-foot", topic: "gfrp-rebar",
    primaryQuery: "fiberglass rebar cost per foot", secondaryQueries: ["GFRP rebar price", "fiberglass rebar vs steel price"], intent: "commercial",
    nextStep: { label: "Request a GFRP rebar quotation", href: "/products/frp-rebar" },
  },
  {
    slug: "how-to-cut-fiberglass-rebar", topic: "gfrp-rebar",
    primaryQuery: "how to cut fiberglass rebar", secondaryQueries: ["cut GFRP rebar with an angle grinder", "fiberglass rebar cutting tools"], intent: "guide",
    nextStep: { label: "Order GFRP bars cut to your schedule", href: "/products/frp-rebar" },
  },
  {
    slug: "basalt-rebar-vs-fiberglass-rebar", topic: "gfrp-rebar",
    primaryQuery: "basalt rebar vs fiberglass rebar", secondaryQueries: ["BFRP vs GFRP rebar", "basalt rebar standards"], intent: "comparison",
    nextStep: { label: "Review GFRP rebar supply", href: "/products/frp-rebar" },
  },
  {
    slug: "gfrp-rebar-manufacturers-how-to-qualify-a-supplier", topic: "gfrp-rebar",
    primaryQuery: "GFRP rebar manufacturers", secondaryQueries: ["frp rebar manufacturers", "gfrp rebar suppliers", "fiberglass rebar manufacturers china", "how to qualify a GFRP rebar supplier"], intent: "commercial",
    nextStep: { label: "Review GFRP rebar supply and documents", href: "/products/frp-rebar" },
  },
  {
    slug: "importing-gfrp-rebar-container-loading-documents", topic: "gfrp-rebar",
    primaryQuery: "importing GFRP rebar", secondaryQueries: ["gfrp rebar container loading", "fiberglass rebar HS code", "gfrp rebar MOQ and lead time", "fiberglass rebar price per ton"], intent: "guide",
    nextStep: { label: "Request a GFRP rebar quotation", href: "/products/frp-rebar" },
  },
  {
    slug: "fiberglass-rebar-for-residential-concrete", topic: "gfrp-rebar",
    primaryQuery: "fiberglass rebar for residential concrete", secondaryQueries: ["fiberglass rebar for driveway", "fiberglass rebar for slab on grade", "fiberglass rebar for pool", "fiberglass rebar footings", "fiberglass rebar ICF walls", "#3 fiberglass rebar vs #4 steel"], intent: "guide",
    nextStep: { label: "Set up a distributor or project supply of flatwork bars", href: "/products/frp-rebar" },
  },
  {
    slug: "frp-grating-specification-guide", topic: "grating-and-access",
    primaryQuery: "FRP grating specification", secondaryQueries: ["fiberglass grating specification", "FRP grating guide specification 06 74 13"], intent: "technical",
    nextStep: { label: "Download the FRP grating guide specification", href: "/downloads/f1-frp-grating-guide-specification.txt" },
  },
  {
    slug: "golden-hand-bridge-vietnam-fiberglass-hands", topic: "infrastructure-and-energy",
    primaryQuery: "golden hand bridge", secondaryQueries: ["golden hand bridge vietnam", "golden bridge da nang hands material"], intent: "guide",
    nextStep: { label: "Explore FRP pedestrian bridges", href: "/applications/frp-pedestrian-bridge-superstructures" },
  },
  {
    slug: "tower-bridge-sacramento-frp-sidewalk", topic: "infrastructure-and-energy",
    primaryQuery: "tower bridge sacramento", secondaryQueries: ["first FRP cantilever sidewalk", "tower bridge sacramento lift span"], intent: "guide",
    nextStep: { label: "See structural FRP deck panels", href: "/products/frp-deck-panels" },
  },
  {
    slug: "fiberglass-utility-poles-guide", topic: "infrastructure-and-energy",
    primaryQuery: "fiberglass utility poles", secondaryQueries: ["FRP composite utility pole standard", "fiberglass pole vs wood pole"], intent: "guide",
    nextStep: { label: "Specify FRP utility crossarms", href: "/applications/frp-utility-crossarms" },
  },
  {
    slug: "composite-utility-pole-cost", topic: "infrastructure-and-energy",
    primaryQuery: "composite utility pole cost", secondaryQueries: ["fiberglass utility pole price", "composite pole vs wood pole cost"], intent: "guide",
    nextStep: { label: "Specify FRP utility crossarms", href: "/applications/frp-utility-crossarms" },
  },
  {
    slug: "composite-retaining-wall", topic: "infrastructure-and-energy",
    primaryQuery: "composite retaining wall", secondaryQueries: ["FRP sheet pile retaining wall", "composite retaining wall height"], intent: "guide",
    nextStep: { label: "See FRP sheet piling", href: "/products/frp-sheet-piling" },
  },
  {
    slug: "8-ft-fiberglass-tree-stakes", topic: "structural-design-and-procurement",
    primaryQuery: "8 ft fiberglass tree stakes", secondaryQueries: ["8 foot fiberglass stakes", "how deep to drive tree stakes"], intent: "guide",
    nextStep: { label: "Specify fiberglass tree stakes", href: "/products/fiberglass-stakes" },
  },
  {
    slug: "switchback-ramp-ada-design", topic: "grating-and-access",
    primaryQuery: "switchback ramp", secondaryQueries: ["ADA switchback ramp requirements", "switchback ramp dimensions"], intent: "technical",
    nextStep: { label: "Build it from FRP access components", href: "/products/frp-access-platforms-stairs" },
  },
  {
    slug: "ipe-alternatives-decking-comparison", topic: "materials-and-process",
    primaryQuery: "ipe alternatives", secondaryQueries: ["ipe decking alternatives", "fiberglass decking vs ipe"], intent: "comparison",
    nextStep: { label: "See structural FRP deck panels", href: "/products/frp-deck-panels" },
  },
  {
    slug: "fiberglass-roof-deck-guide", topic: "materials-and-process",
    primaryQuery: "fiberglass roof deck", secondaryQueries: ["walkable fiberglass roof", "FRP roof deck panels"], intent: "guide",
    nextStep: { label: "See FRP deck panels for roof walkways", href: "/products/frp-deck-panels" },
  },
  {
    slug: "phenolic-resin", topic: "materials-and-process",
    primaryQuery: "phenolic resin", secondaryQueries: ["phenolic resin FRP", "phenolic resin properties", "phenolic resin fire performance", "resole vs novolac"], intent: "technical",
    nextStep: { label: "Compare pultrusion resin systems", href: "/technology/pultrusion-resin-systems" },
  },
  {
    slug: "isophthalic-polyester-resin", topic: "materials-and-process",
    primaryQuery: "isophthalic resin", secondaryQueries: ["isophthalic polyester resin", "isophthalic vs orthophthalic resin", "iso resin"], intent: "technical",
    nextStep: { label: "Review published E23-ISO laminate data", href: "/resources/technical-data" },
  },
  {
    slug: "vacuum-infusion", topic: "materials-and-process",
    primaryQuery: "vacuum infusion", secondaryQueries: ["vacuum injection molding", "vacuum infusion vs pultrusion", "VARTM process"], intent: "technical",
    nextStep: { label: "Compare composite manufacturing methods", href: "/technology/pultrusion-vs-extrusion-filament-winding" },
  },
  {
    slug: "fiberglass-vs-carbon-fiber", topic: "materials-and-process",
    primaryQuery: "fiberglass vs carbon fiber", secondaryQueries: ["FRP vs carbon fiber", "carbon fiber vs fiberglass strength", "carbon fiber vs fiberglass cost"], intent: "comparison",
    nextStep: { label: "Explore carbon fiber pultrusion", href: "/products/pultrusion-carbon-fiber" },
  },
  {
    slug: "telescopic-fiberglass-pole", topic: "structural-design-and-procurement",
    primaryQuery: "telescopic fiberglass pole", secondaryQueries: ["telescoping mechanism", "telescoping fiberglass tubes", "ASTM F711 hot stick"], intent: "technical",
    nextStep: { label: "Compare pultruded fiberglass round tubes", href: "/products/fiberglass-structural-shapes/frp-tube" },
  },
  {
    slug: "bendable-fiberglass-rods", topic: "structural-design-and-procurement",
    primaryQuery: "bendable fiberglass rods", secondaryQueries: ["flexible fiberglass rod", "flexible rod that holds shape", "fiberglass rod minimum bend radius"], intent: "technical",
    nextStep: { label: "See solid fiberglass round rod sizes", href: "/products/fiberglass-structural-shapes/frp-rod" },
  },
  {
    slug: "large-diameter-fiberglass-pipe", topic: "infrastructure-and-energy",
    primaryQuery: "large diameter fiberglass pipe", secondaryQueries: ["large diameter FRP pipe", "filament wound fiberglass pipe", "GRP pipe stiffness SN5000", "AWWA C950 fiberglass pipe"], intent: "technical",
    nextStep: { label: "Compare pultruded fiberglass round tubes", href: "/products/fiberglass-structural-shapes/frp-tube" },
  },
  {
    slug: "wood-vs-fiberglass-shovel", topic: "materials-and-process",
    primaryQuery: "wood vs fiberglass shovel", secondaryQueries: ["fiberglass vs wood shovel handle", "best shovel handle material", "wood vs fiberglass handle"], intent: "comparison",
    nextStep: { label: "Compare solid fiberglass round rods", href: "/products/fiberglass-structural-shapes/frp-rod" },
  },
  {
    slug: "ballistic-resistance-composites-guide", topic: "materials-and-process",
    primaryQuery: "ballistic resistance", secondaryQueries: ["ballistic resistance composites", "V50 ballistic limit", "UL 752 vs NIJ vs EN 1522"], intent: "technical",
    nextStep: { label: "Read the fiberglass ballistic panels guide", href: "/technology/fiberglass-ballistic-panels" },
  },
];

const topicsBySlug = new Map(blogTopics.map((topic) => [topic.slug as string, topic]));
const targetsBySlug = new Map(blogKeywordTargets.map((target) => [target.slug, target]));

export function getBlogTopic(slug: string): BlogTopic | undefined {
  return topicsBySlug.get(slug);
}

export function getBlogTarget(slug: string): BlogKeywordTarget | undefined {
  return targetsBySlug.get(slug);
}

export function topicHref(slug: string): string {
  return `/resources/blog/topics/${slug}`;
}

function newestFirst(a: BlogPost, b: BlogPost) {
  return b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug);
}

export function getTopicPosts(topicSlug: string): BlogPost[] {
  return blogPosts
    .filter((post) => getBlogTarget(post.slug)?.topic === topicSlug)
    .sort(newestFirst);
}

/** Preserve editorial links first, then offer topic entry points and new reads. */
export function getRelatedBlogPosts(slug: string, limit = 3): BlogPost[] {
  const post = blogPostsBySlug[slug];
  const target = getBlogTarget(slug);
  if (!post || !target || !Number.isFinite(limit) || limit <= 0) return [];

  const topic = getBlogTopic(target.topic);
  const linkedSlugs = post.relatedLinks
    .filter((link) => link.href.startsWith("/resources/blog/"))
    .map((link) => link.href.slice("/resources/blog/".length).split(/[?#]/)[0]);
  const candidateSlugs = [
    ...linkedSlugs,
    ...(topic?.startHere ?? []),
    ...getTopicPosts(target.topic).map((item) => item.slug),
  ];
  const seen = new Set([slug]);
  const related: BlogPost[] = [];
  const count = Math.floor(limit);
  if (count === 0) return [];
  for (const candidate of candidateSlugs) {
    if (seen.has(candidate) || !blogPostsBySlug[candidate]) continue;
    seen.add(candidate);
    related.push(blogPostsBySlug[candidate]);
    if (related.length >= count) break;
  }
  return related;
}
