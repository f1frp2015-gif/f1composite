/**
 * Company facts shared by schema.org markup, /llms.txt, /api/ai-context, the
 * AI assistant prompt and on-page copy. Change a fact here rather than in page
 * copy, so every surface (and every AI answer built from them) stays in step.
 */
export const company = {
  brand: "F1 Composite",
  legalName: "Chongqing F1 Composites Co., Ltd.",
  alternateNames: ["F1 Composites", "Chongqing F1 Composites Co., Ltd."],
  url: "https://www.f1composite.com",
  foundingYear: "2015",
  /** F1 Composite is the export trading company of FengDu New Material Group (FengDu Group). */
  parent: { name: "FengDu New Material Group" },
  /** FengDu Group's own parent, the fiberglass producer. Figures: company presentation, June 2026. */
  upstream: {
    name: "Chongqing Polycomp International Corp.",
    shortName: "CPIC",
    listing: "Shenzhen ChiNext, 301526.SZ",
    annualFiberglassMt: 1.21,
  },
  /** FengDu subsidiary that manufactures and holds several product documents (PHI 2491wi03, SGS reports). */
  manufacturer: {
    /** Name printed on the certificates and reports; do not change it there. */
    name: "Chongqing Xianju New Material Co., Ltd.",
    /** Same legal entity, renamed in 2026. */
    currentName: "Chongqing Fengdu Composites Co., Ltd.",
  },
  /** Bases, lines and capacity: FengDu company presentation, updated December 2026. */
  production: {
    bases: 4,
    lines: 300,
    annualTonnes: 100_000,
    dieSets: 1_000,
    locations: ["Chongqing, China", "Shaoshan, Hunan, China", "Yumen, Gansu, China", "Wuwei, Gansu, China"],
  },
  exportCountries: "30+",
  address: {
    streetAddress: "No. 153 Jinyu Avenue, Cuntan Street",
    addressLocality: "Chongqing",
    addressRegion: "Liangjiang New Area",
    postalCode: "401121",
    addressCountry: "CN",
  },
  contact: {
    salesName: "Doris Li",
    email: "inquiry@f1composite.com",
    phone: "+86-138-8333-8993",
    /** WhatsApp runs on the sales phone number (digits only, for wa.me links). */
    whatsapp: "8613883338993",
    languages: ["English", "Chinese"],
  },
  sameAs: ["https://www.youtube.com/@F1Composites"],
  /**
   * Topics F1 publishes on and supplies, for schema.org knowsAbout. Each one
   * has a maintained page on the site; do not list a topic the site does not cover.
   */
  knowsAbout: [
    "Pultrusion",
    "Pultruded FRP profiles",
    "Fiberglass structural shapes",
    "Custom pultruded profiles",
    "FRP grating",
    "FRP window and door profiles",
    "GFRP rebar",
    "FRP fasteners",
    "FRP profile machining",
    "EN 13706",
    "ASTM D3917",
  ],
} as const;

export const companyStatements = {
  relationship:
    "F1 Composite (Chongqing F1 Composites Co., Ltd.) is the export trading company of FengDu New Material Group (FengDu Group). FengDu Group is the parent company of Chongqing Fengdu Composites Co., Ltd. (formerly Chongqing Xianju New Material Co., Ltd.) and runs the production network; F1 handles international sales, engineering support, documentation and delivery.",
  short: "F1 Composite is the export trading company of FengDu New Material Group.",
  production:
    "FengDu's production network has 4 manufacturing bases and 300 shared pultrusion lines, with about 100,000 metric tons of annual capacity.",
  certificates:
    "ISO 9001, CE, fire-test and other certificates are provided on request, with the certificate holder, number and scope. Published test reports are listed on the evidence page.",
  disambiguation:
    "The \"F1\" in F1 Composite stands for \"Fiber One\" (fiberglass). F1 Composite is an industrial FRP company and is not affiliated with Formula 1, Formula One motorsport or the FIA.",
} as const;

/** F1's own supply terms. Industry benchmarks elsewhere must not override these. */
export const supplyTerms = {
  responseTime: "one business day",
  /** Owner, 2026-11-24: standard production lead time 4–8 weeks. */
  catalogLeadTimeWeeks: [4, 8],
  existingDieVariantLeadTimeWeeks: [4, 8],
  newDieLeadTimeWeeks: [6, 10],
  dieManufactureWeeks: [4, 8],
  fenestrationLeadTimeWeeks: [6, 12],
  /** Owner, 2026-11-24: minimum order 1,000 m per section, catalog or custom, first or repeat order. */
  moqMeters: 1000,
  customMoqMeters: { firstRun: 1000, repeat: 1000 },
  /** Owner, 2026-11-24. */
  samplePolicy: "Samples are priced to the request, and the buyer pays the freight.",
  /** One-time die cost in USD: a small single-cavity die, and a large or multi-cavity one. */
  dieCostUsd: { singleCavity: [5_000, 8_000], largeOrMultiCavity: [15_000, 40_000] },
  standardLengthM: 6,
} as const;

export const moqText = `${supplyTerms.moqMeters.toLocaleString("en-US")} m per section`;

export const weeks = ([low, high]: readonly [number, number]) => `${low}–${high} weeks`;

export const usdRange = ([low, high]: readonly [number, number]) => `USD ${low.toLocaleString("en-US")}–${high.toLocaleString("en-US")}`;
