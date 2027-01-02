/**
 * Geometry and planning arithmetic for a constant-section (pultruded) airfoil blade.
 *
 * Everything here is calculated from a stated outline, wall and density. None of it is a tested
 * property of an F1 blade, and no airfoil in this file is an F1 die: the NACA four-digit family is
 * used because its outline is a published formula anyone can check.
 */

/** Planning density for glass-reinforced pultrusion, g/cm³ (the value the site uses for calculated masses). */
export const BLADE_PLANNING_DENSITY = 1.9;

export interface NacaSection {
  /** Maximum camber as a fraction of chord. */
  camber: number;
  /** Chordwise position of maximum camber, fraction of chord. */
  camberPosition: number;
  /** Maximum thickness as a fraction of chord. */
  thickness: number;
}

/** Parse a NACA four-digit designation such as "4415" or "0018". */
export function nacaFourDigit(code: string): NacaSection {
  if (!/^\d{4}$/.test(code)) throw new Error(`Not a NACA four-digit designation: ${code}`);
  return { camber: Number(code[0]) / 100, camberPosition: Number(code[1]) / 10, thickness: Number(code.slice(2)) / 100 };
}

/** Half-thickness at chord fraction x, closed trailing edge (last coefficient -0.1036). */
export function halfThicknessAt(section: NacaSection, x: number) {
  return 5 * section.thickness * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x ** 2 + 0.2843 * x ** 3 - 0.1036 * x ** 4);
}

function camberAt({ camber: m, camberPosition: p }: NacaSection, x: number) {
  if (m === 0 || p === 0) return { y: 0, slope: 0 };
  return x < p
    ? { y: (m / p ** 2) * (2 * p * x - x ** 2), slope: ((2 * m) / p ** 2) * (p - x) }
    : { y: (m / (1 - p) ** 2) * (1 - 2 * p + 2 * p * x - x ** 2), slope: ((2 * m) / (1 - p) ** 2) * (p - x) };
}

/**
 * Closed outline in chord fractions: upper surface from leading to trailing edge, then the lower
 * surface back. Cosine spacing puts more points round the nose, where the curvature is.
 */
export function nacaOutline(section: NacaSection, pointsPerSide = 240): Array<[number, number]> {
  const upper: Array<[number, number]> = [];
  const lower: Array<[number, number]> = [];
  for (let i = 0; i <= pointsPerSide; i++) {
    const x = (1 - Math.cos((Math.PI * i) / pointsPerSide)) / 2;
    const half = halfThicknessAt(section, x);
    const { y, slope } = camberAt(section, x);
    const theta = Math.atan(slope);
    upper.push([x - half * Math.sin(theta), y + half * Math.cos(theta)]);
    lower.push([x + half * Math.sin(theta), y - half * Math.cos(theta)]);
  }
  return [...upper, ...lower.reverse().slice(1, -1)];
}

/** Outline length divided by chord. */
export function perimeterRatio(section: NacaSection) {
  const points = nacaOutline(section);
  return points.reduce((sum, [x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length];
    return sum + Math.hypot(nx - x, ny - y);
  }, 0);
}

/** Enclosed area divided by chord squared (shoelace formula). */
export function areaRatio(section: NacaSection) {
  const points = nacaOutline(section);
  return Math.abs(points.reduce((sum, [x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length];
    return sum + x * ny - nx * y;
  }, 0)) / 2;
}

export interface HollowBladeInput {
  section: NacaSection;
  chordMm: number;
  /** Skin wall, constant round the outline. */
  skinMm: number;
  /** Chord fractions where a shear web joins the two skins. */
  webStations?: readonly number[];
  /** Web wall; defaults to the skin wall. */
  webMm?: number;
  densityGcm3?: number;
}

/**
 * Thin-wall estimate for a hollow blade: the skin is the outline length less π × wall (the
 * centreline of a wall set inside a convex outline) times the wall, and each web is its clear
 * height between the skins times its wall. The solid trailing-edge wedge and corner fillets are
 * not counted, so a real section weighs a little more.
 */
export function hollowBladeSection({ section, chordMm, skinMm, webStations = [], webMm = skinMm, densityGcm3 = BLADE_PLANNING_DENSITY }: HollowBladeInput) {
  const perimeterMm = perimeterRatio(section) * chordMm;
  const thicknessMm = section.thickness * chordMm;
  const skinAreaMm2 = (perimeterMm - Math.PI * skinMm) * skinMm;
  const webs = webStations.map((station) => {
    const clearHeightMm = Math.max(0, 2 * halfThicknessAt(section, station) * chordMm - 2 * skinMm);
    return { station, clearHeightMm, areaMm2: clearHeightMm * webMm };
  });
  const webAreaMm2 = webs.reduce((sum, web) => sum + web.areaMm2, 0);
  const areaMm2 = skinAreaMm2 + webAreaMm2;
  return { perimeterMm, thicknessMm, skinAreaMm2, webs, webAreaMm2, areaMm2, massKgPerM: (areaMm2 * densityGcm3) / 1000 };
}

/** Tip speed in m/s of a rotor of the given diameter turning at the given speed. */
export function tipSpeed(diameterM: number, rpm: number) {
  return (Math.PI * diameterM * rpm) / 60;
}

/** Rotor speed in rev/min that gives the stated tip speed. */
export function rpmForTipSpeed(diameterM: number, tipSpeedMs: number) {
  return (60 * tipSpeedMs) / (Math.PI * diameterM);
}

/**
 * Centrifugal pull at the root of a blade with the same mass per metre along its whole length,
 * in newtons: the integral of μ ω² r from the hub radius to the tip, μ V² (1 − h²) / 2, where V is
 * the tip speed and h the hub-to-tip radius ratio. Root fittings, tip caps and fairings add to it.
 */
export function rootPullN(massKgPerM: number, tipSpeedMs: number, hubRatio: number) {
  if (hubRatio < 0 || hubRatio >= 1) throw new Error("Hub ratio must be at least 0 and below 1");
  return (massKgPerM * tipSpeedMs ** 2 * (1 - hubRatio ** 2)) / 2;
}

/** The reference shape, walls and chords behind the planning-mass table on the fan blade page. */
export const BLADE_MASS_BASIS = {
  designation: "4415",
  webStations: [0.25, 0.55],
  chordsMm: [200, 300, 400, 500, 600],
  skinsMm: [2.5, 3, 4, 5],
} as const;

export function bladeMassTable() {
  const section = nacaFourDigit(BLADE_MASS_BASIS.designation);
  return BLADE_MASS_BASIS.chordsMm.map((chordMm) => ({
    chordMm,
    thicknessMm: section.thickness * chordMm,
    cells: BLADE_MASS_BASIS.skinsMm.map((skinMm) => ({ skinMm, ...hollowBladeSection({ section, chordMm, skinMm, webStations: BLADE_MASS_BASIS.webStations }) })),
  }));
}

/** Fan diameters, tip speeds and hub ratio behind the speed and root-pull tables. */
export const BLADE_SPEED_BASIS = {
  diametersM: [0.9, 1.5, 2.4, 3.0, 3.7, 4.3, 5.5],
  tipSpeedsMs: [40, 50, 60],
  massesKgPerM: [2, 4, 6, 8, 12],
  hubRatio: 0.25,
} as const;

export function rpmTable() {
  return BLADE_SPEED_BASIS.diametersM.map((diameterM) => ({
    diameterM,
    diameterFt: diameterM / 0.3048,
    rpm: BLADE_SPEED_BASIS.tipSpeedsMs.map((speed) => rpmForTipSpeed(diameterM, speed)),
  }));
}

export function rootPullTable() {
  return BLADE_SPEED_BASIS.massesKgPerM.map((massKgPerM) => ({
    massKgPerM,
    pullKn: BLADE_SPEED_BASIS.tipSpeedsMs.map((speed) => rootPullN(massKgPerM, speed, BLADE_SPEED_BASIS.hubRatio) / 1000),
  }));
}
