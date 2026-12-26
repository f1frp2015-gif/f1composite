/**
 * Reference ballistic test data and physics helpers shared by
 * /technology/fiberglass-ballistic-panels and
 * /resources/blog/ballistic-resistance-composites-guide.
 *
 * Notice: F1 Composite does NOT manufacture, test, or certify UL 752 / NIJ /
 * EN 1522 ballistic armor panels. These values are published standard limits
 * and textbook kinetic-energy calculations for engineering education only.
 */

export interface Ul752Level {
  level: string;
  threatClass: string;
  ammunition: string;
  massGrains: number;
  minVelocityFps: number;
  maxVelocityFps: number;
  shots: number;
}

const GRAINS_TO_KG = 0.00006479891;
const FPS_TO_MS = 0.3048;
const J_TO_FTLB = 0.7375621493;

export function grainsToGrams(grains: number): number {
  return grains * 0.06479891;
}

export function fpsToMs(fps: number): number {
  return fps * FPS_TO_MS;
}

/** Kinetic energy in Joules: KE = 0.5 * m * v^2. */
export function kineticEnergyJoules(massGrains: number, velocityFps: number): number {
  const m = massGrains * GRAINS_TO_KG;
  const v = velocityFps * FPS_TO_MS;
  return 0.5 * m * v * v;
}

export function kineticEnergyFtLb(massGrains: number, velocityFps: number): number {
  return kineticEnergyJoules(massGrains, velocityFps) * J_TO_FTLB;
}

/** Linear momentum in N·s (kg·m/s): p = m * v. */
export function momentumNs(massGrains: number, velocityFps: number): number {
  const m = massGrains * GRAINS_TO_KG;
  const v = velocityFps * FPS_TO_MS;
  return m * v;
}

/**
 * UL 752 Levels 1–8 minimum velocity band (minimum to +10%) and shot count.
 * Standard requirement: no penetration and no hazardous interior spall on
 * the complete tested assembly (panel + frame + anchors).
 */
export const UL_752_LEVELS: readonly Ul752Level[] = [
  {
    level: "Level 1",
    threatClass: "Medium-power handgun",
    ammunition: "9 mm FMJ, lead core",
    massGrains: 124,
    minVelocityFps: 1175,
    maxVelocityFps: 1293,
    shots: 3,
  },
  {
    level: "Level 2",
    threatClass: "High-power handgun",
    ammunition: ".357 Magnum JSP, lead core",
    massGrains: 158,
    minVelocityFps: 1250,
    maxVelocityFps: 1375,
    shots: 3,
  },
  {
    level: "Level 3",
    threatClass: "Super-power handgun",
    ammunition: ".44 Magnum LSWC gas checked",
    massGrains: 240,
    minVelocityFps: 1350,
    maxVelocityFps: 1485,
    shots: 3,
  },
  {
    level: "Level 4",
    threatClass: "High-power rifle (single shot)",
    ammunition: ".30-06 Springfield lead-core SP",
    massGrains: 180,
    minVelocityFps: 2540,
    maxVelocityFps: 2794,
    shots: 1,
  },
  {
    level: "Level 5",
    threatClass: "High-power rifle (single shot)",
    ammunition: "7.62×51 mm NATO FMJ military ball",
    massGrains: 150,
    minVelocityFps: 2750,
    maxVelocityFps: 3025,
    shots: 1,
  },
  {
    level: "Level 6",
    threatClass: "Multi-shot high-velocity handgun",
    ammunition: "9 mm FMJ, lead core",
    massGrains: 124,
    minVelocityFps: 1400,
    maxVelocityFps: 1540,
    shots: 5,
  },
  {
    level: "Level 7",
    threatClass: "Multi-shot intermediate rifle",
    ammunition: "5.56×45 mm NATO (.223 Rem) FMJ",
    massGrains: 55,
    minVelocityFps: 3080,
    maxVelocityFps: 3388,
    shots: 5,
  },
  {
    level: "Level 8",
    threatClass: "Multi-shot high-power rifle",
    ammunition: "7.62×51 mm NATO FMJ military ball",
    massGrains: 150,
    minVelocityFps: 2750,
    maxVelocityFps: 3025,
    shots: 5,
  },
] as const;

export interface ComputedUl752Row extends Ul752Level {
  massGrams: number;
  minVelocityMs: number;
  maxVelocityMs: number;
  minEnergyJ: number;
  maxEnergyJ: number;
  minEnergyFtLb: number;
  minMomentumNs: number;
}

export function ul752Table(): ComputedUl752Row[] {
  return UL_752_LEVELS.map((row) => ({
    ...row,
    massGrams: grainsToGrams(row.massGrains),
    minVelocityMs: fpsToMs(row.minVelocityFps),
    maxVelocityMs: fpsToMs(row.maxVelocityFps),
    minEnergyJ: kineticEnergyJoules(row.massGrains, row.minVelocityFps),
    maxEnergyJ: kineticEnergyJoules(row.massGrains, row.maxVelocityFps),
    minEnergyFtLb: kineticEnergyFtLb(row.massGrains, row.minVelocityFps),
    minMomentumNs: momentumNs(row.massGrains, row.minVelocityFps),
  }));
}

export interface BallisticStandardSummary {
  standard: string;
  region: string;
  scope: string;
  passBasis: string;
  keyClasses: string;
}

export const BALLISTIC_STANDARD_CROSSWALK: readonly BallisticStandardSummary[] = [
  {
    standard: "UL 752",
    region: "North America",
    scope: "Architectural barriers: wall panels, glazing, doors, frames and transaction counters",
    passBasis: "Zero penetration and no hazardous spall leaving the protected face; tested as a complete framed assembly",
    keyClasses: "Levels 1–8 (handgun to multi-shot 7.62 mm NATO); Levels 9–10 add .30-06 AP and .50 BMG",
  },
  {
    standard: "NIJ 0108.01",
    region: "United States",
    scope: "Ballistic-resistant protective materials (rigid panels, vehicle armor, shields)",
    passBasis: "Zero penetration of specified test rounds against rigid plate or flexible panel criteria",
    keyClasses: "Types I, II-A, II, III-A (handgun), III (7.62 mm NATO), IV (.30-06 M2 AP)",
  },
  {
    standard: "NIJ 0101.07",
    region: "United States",
    scope: "Law-enforcement body armor (vests and hard plates; separate from architectural walls)",
    passBasis: "Penetration resistance plus backface deformation limit (≤ 44 mm clay) to reduce blunt trauma",
    keyClasses: "HG1–HG2 (handgun) and RF1–RF3 (rifle; replaces legacy III/IV naming)",
  },
  {
    standard: "EN 1522 / EN 1523",
    region: "Europe",
    scope: "Windows, doors, shutters and blinds tested for bullet resistance",
    passBasis: "Complete assembly classification; separate S (splinter) or NS (no splinter) suffix",
    keyClasses: "FB1–FB7 (handgun .22 LR through 7.62×51 mm NATO steel-core AP) plus FSG shotgun",
  },
  {
    standard: "STANAG 2920",
    region: "NATO / defense",
    scope: "Fragment-simulating projectiles (FSP) and armor-material screening",
    passBasis: "Statistical V50 ballistic limit: velocity at which 50% of impacts perforate and 50% are stopped",
    keyClasses: "Reported directly as V50 (m/s) for a defined fragment mass and areal density (kg/m²)",
  },
] as const;

export interface ArmorMaterialComparisonRow {
  material: string;
  defeatMechanism: string;
  multiHit: string;
  spallRisk: string;
  massAndWorkability: string;
  corrosion: string;
}

export const BALLISTIC_MATERIAL_MATRIX: readonly ArmorMaterialComparisonRow[] = [
  {
    material: "High-strength steel (e.g. AR500 / RHA)",
    defeatMechanism: "Ductile plastic deformation and projectile erosion/fragmentation",
    multiHit: "Strong across repeated hits within rating",
    spallRisk: "High ricochet and bullet-fragmentation spall without an anti-spall liner",
    massAndWorkability: "Very heavy; needs crane/lifting aids and plasma/waterjet cutting",
    corrosion: "Rusts unless galvanized, painted or sealed",
  },
  {
    material: "Ceramic strike face + composite backing",
    defeatMechanism: "Hard ceramic shatters/blunts AP core; backing catches fragments and residual energy",
    multiHit: "Lower near prior fracture zone unless segmented into tiles",
    spallRisk: "Controlled by cover fabric and composite backing",
    massAndWorkability: "Lighter than steel for rifle AP threats; brittle if dropped before install",
    corrosion: "Ceramic inert; edge seal protects backing",
  },
  {
    material: "Woven E-glass / S-2 glass thermoset armor panel",
    defeatMechanism: "Progressive interlaminar delamination, roving shear, and yarn tensile absorption",
    multiHit: "Good outside the immediate delaminated crater",
    spallRisk: "Captures projectile inside delaminated plies; low ricochet",
    massAndWorkability: "Lighter than equivalent handgun steel; cuts with carbide/diamond blades",
    corrosion: "Does not rust; seal cut edges against moisture",
  },
  {
    material: "Aramid (e.g. Kevlar / Twaron) laminate",
    defeatMechanism: "High fiber tenacity spreads impact wave transversely and catches deformed core",
    multiHit: "Good for handgun and fragment threats",
    spallRisk: "Low ricochet; traps fragments inside fabric plies",
    massAndWorkability: "Very high performance per kg; higher material cost than E-glass",
    corrosion: "Sensitive to prolonged UV and moisture unless encapsulated",
  },
  {
    material: "UHMWPE pressed sheet",
    defeatMechanism: "Ultra-high specific strength and melting/drawing energy absorption under impact",
    multiHit: "Good for FMJ threats; weaker against hard steel-core AP unless ceramic-faced",
    spallRisk: "Low",
    massAndWorkability: "Floats (density < 1.0 g/cm³); low softening temperature limits high-heat zones",
    corrosion: "Impervious to water and most chemicals; poor elevated-temperature retention",
  },
  {
    material: "Standard pultruded FRP sheet (non-ballistic)",
    defeatMechanism: "Not engineered for ballistic defeat: unidirectional rovings split easily between longitudinal fibers",
    multiHit: "Not rated",
    spallRisk: "Not tested; projectiles can punch through and eject resin/glass shards",
    massAndWorkability: "Structural/liner product only (EN 13706 / ASTM D790)",
    corrosion: "Corrosion-resistant for industrial liners, covers and framing",
  },
] as const;
