/**
 * Whole-product thermal and optical screening in the North American way:
 * NFRC 100 / CSA A440.2 area weighting of center-of-glass, edge-of-glass and
 * frame U-factors at NFRC model sizes, and NFRC 200 area weighting of SHGC and
 * VT. This mirrors how LBNL WINDOW combines THERM frame results with the
 * glazing system; here the frame and edge values come from libraries instead
 * of a 2-D simulation.
 */

export const EOG_BAND = 0.0635; // m — edge-of-glass region, 63.5 mm (2.5 in) from the sight line (NFRC 100-2026)

export type ProductTypeId =
  | "fixed"
  | "casement"
  | "casement-double"
  | "awning"
  | "hung"
  | "slider"
  | "dual-action"
  | "sliding-door"
  | "door"
  | "door-double"
  | "curtain-wall"
  | "transom";

export type ProductType = {
  id: ProductTypeId;
  label: string;
  /** NFRC 100 product type the model size comes from */
  nfrcType: string;
  /** NFRC 100-2026 Table 4-3 model size, mm */
  model: { width: number; height: number };
  operable: boolean;
  /** CSA A440.2 Energy Rating applies (windows and sliding glass doors) */
  energyRating: boolean;
  /** Typical air leakage at 75 Pa for this operation type, L/(s·m²), used as default L75 */
  defaultL75: number;
};

export const PRODUCT_TYPES: readonly ProductType[] = [
  { id: "casement", label: "Casement, single", nfrcType: "Casement – single", model: { width: 600, height: 1500 }, operable: true, energyRating: true, defaultL75: 0.3 },
  { id: "casement-double", label: "Casement, double (with mullion)", nfrcType: "Casement – double", model: { width: 1200, height: 1500 }, operable: true, energyRating: true, defaultL75: 0.3 },
  { id: "fixed", label: "Fixed (picture) window", nfrcType: "Fixed", model: { width: 1200, height: 1500 }, operable: false, energyRating: true, defaultL75: 0.1 },
  { id: "awning", label: "Awning (projecting)", nfrcType: "Projecting (awning) – single", model: { width: 1500, height: 600 }, operable: true, energyRating: true, defaultL75: 0.3 },
  { id: "dual-action", label: "Tilt-and-turn (dual action)", nfrcType: "Dual action", model: { width: 1200, height: 1500 }, operable: true, energyRating: true, defaultL75: 0.3 },
  { id: "slider", label: "Horizontal slider", nfrcType: "Horizontal slider", model: { width: 1500, height: 1200 }, operable: true, energyRating: true, defaultL75: 0.8 },
  { id: "hung", label: "Single or double hung", nfrcType: "Vertical slider", model: { width: 1200, height: 1500 }, operable: true, energyRating: true, defaultL75: 0.8 },
  { id: "sliding-door", label: "Sliding glass (patio) door", nfrcType: "Sliding glass door", model: { width: 2000, height: 2000 }, operable: true, energyRating: true, defaultL75: 0.9 },
  { id: "door", label: "Side-hinged door, full glass (single)", nfrcType: "Side-hinged door – single", model: { width: 960, height: 2090 }, operable: true, energyRating: false, defaultL75: 0.9 },
  { id: "door-double", label: "Side-hinged door, double (French door)", nfrcType: "Side-hinged door – double", model: { width: 1920, height: 2090 }, operable: true, energyRating: false, defaultL75: 1.0 },
  { id: "curtain-wall", label: "Window wall / curtain wall (2-lite fixed)", nfrcType: "Window wall / curtain wall", model: { width: 2000, height: 2000 }, operable: false, energyRating: false, defaultL75: 0.1 },
  { id: "transom", label: "Transom (fixed over door)", nfrcType: "Transom", model: { width: 2000, height: 600 }, operable: false, energyRating: true, defaultL75: 0.1 },
];

export type Sightlines = {
  /** Outer frame visible face width, mm */
  frame: number;
  /** Sash or panel visible face width (0 for fixed glazing), mm */
  sash: number;
  /** Fixed mullion visible face width for double casements, mm */
  mullion: number;
};

export type Lite = { width: number; height: number };

export type ProductGeometry = {
  width: number;
  height: number;
  /** Projected fenestration product area, m² */
  area: number;
  lites: (Lite & { glass: number; edge: number; center: number })[];
  frameArea: number;
  edgeArea: number;
  centerArea: number;
  glassArea: number;
  /** Total visible glass perimeter, m (the EN ISO 10077-1 l_g) */
  perimeter: number;
};

/** Daylight openings of each lite for the product type, m. Returns null if the frame closes the opening. */
export function productLites(typeId: ProductTypeId, widthMm: number, heightMm: number, s: Sightlines): Lite[] | null {
  const W = widthMm / 1000;
  const H = heightMm / 1000;
  const f = s.frame / 1000;
  const isFixedType = typeId === "fixed" || typeId === "curtain-wall" || typeId === "transom";
  const sa = isFixedType ? 0 : s.sash / 1000;
  const m = s.mullion / 1000;
  const b = f + sa;
  let lites: Lite[];
  switch (typeId) {
    case "casement-double":
    case "door-double": {
      const w = (W - 2 * b - (m + 2 * sa)) / 2;
      lites = [{ width: w, height: H - 2 * b }, { width: w, height: H - 2 * b }];
      break;
    }
    case "curtain-wall": {
      const w = (W - 2 * f - m) / 2;
      lites = [{ width: w, height: H - 2 * f }, { width: w, height: H - 2 * f }];
      break;
    }
    case "slider":
    case "sliding-door": {
      // Two sashes or panels side by side; the two meeting stiles are counted in full (no credit for their overlap).
      const w = (W - 2 * f - 4 * sa) / 2;
      lites = [{ width: w, height: H - 2 * b }, { width: w, height: H - 2 * b }];
      break;
    }
    case "hung": {
      // Two sashes stacked; the two meeting rails are counted in full.
      const h = (H - 2 * f - 4 * sa) / 2;
      lites = [{ width: W - 2 * b, height: h }, { width: W - 2 * b, height: h }];
      break;
    }
    default:
      lites = [{ width: W - 2 * b, height: H - 2 * b }];
  }
  return lites.every((l) => l.width > 0.05 && l.height > 0.05) ? lites : null;
}

export function productGeometry(typeId: ProductTypeId, widthMm: number, heightMm: number, s: Sightlines): ProductGeometry | null {
  const lites = productLites(typeId, widthMm, heightMm, s);
  if (!lites) return null;
  const area = (widthMm / 1000) * (heightMm / 1000);
  const detailed = lites.map((l) => {
    const glass = l.width * l.height;
    const center = Math.max(0, l.width - 2 * EOG_BAND) * Math.max(0, l.height - 2 * EOG_BAND);
    return { ...l, glass, center, edge: glass - center };
  });
  const glassArea = detailed.reduce((sum, l) => sum + l.glass, 0);
  return {
    width: widthMm,
    height: heightMm,
    area,
    lites: detailed,
    glassArea,
    frameArea: area - glassArea,
    edgeArea: detailed.reduce((sum, l) => sum + l.edge, 0),
    centerArea: detailed.reduce((sum, l) => sum + l.center, 0),
    perimeter: detailed.reduce((sum, l) => sum + 2 * (l.width + l.height), 0),
  };
}

export type WholeProductInput = {
  geometry: ProductGeometry;
  uFrame: number;
  uEdge: number;
  uCenter: number;
  shgcCenter: number;
  vtCenter: number;
  shgcFrame: number;
};

export type WholeProductResult = {
  U: number;
  SHGC: number;
  VT: number;
  heat: { frame: number; edge: number; center: number; total: number };
};

/** NFRC 100 / NFRC 200 area-weighted whole-product values. */
export function wholeProduct({ geometry: g, uFrame, uEdge, uCenter, shgcCenter, vtCenter, shgcFrame }: WholeProductInput): WholeProductResult {
  const frame = uFrame * g.frameArea;
  const edge = uEdge * g.edgeArea;
  const center = uCenter * g.centerArea;
  const total = frame + edge + center;
  return {
    U: total / g.area,
    // NFRC 200 takes the edge-of-glass SHGC and VT equal to the center-of-glass values; the frame transmits no light.
    SHGC: (shgcFrame * g.frameArea + shgcCenter * g.glassArea) / g.area,
    VT: (vtCenter * g.glassArea) / g.area,
    heat: { frame, edge, center, total },
  };
}
