/**
 * Center-of-glass thermal model for insulating glass units, following the
 * ISO 15099:2003 procedure that LBNL WINDOW implements for NFRC 100 ratings:
 * gas properties and mixtures (Annex B), vertical-cavity convection (5.3),
 * long-wave radiation between specular grey surfaces, an indoor natural-
 * convection film (8.3.2) and a forced-convection outdoor film (4 + 4V).
 *
 * Scope: vertical glazing, no solar load, glass layers opaque to long-wave
 * radiation (τ_IR = 0), no shading devices. Layers are numbered from the
 * outdoor side; surface #1 faces outdoors, #2 is the inner face of the outer
 * lite, #3 the outer face of the next lite, and so on (North American
 * convention for naming low-e positions).
 */

export type GasId = "air" | "argon" | "krypton" | "xenon";

type GasCoefficients = {
  /** Molecular mass, kg/kmol */
  M: number;
  /** Thermal conductivity a + b·T, W/(m·K) */
  k: readonly [number, number];
  /** Dynamic viscosity a + b·T, Pa·s */
  mu: readonly [number, number];
  /** Specific heat a + b·T, J/(kg·K) */
  cp: readonly [number, number];
};

/** ISO 15099 Table B.1 coefficients (T in kelvin). */
export const GAS_COEFFICIENTS: Record<GasId, GasCoefficients> = {
  air: { M: 28.97, k: [2.873e-3, 7.76e-5], mu: [3.723e-6, 4.94e-8], cp: [1002.737, 1.2324e-2] },
  argon: { M: 39.948, k: [2.285e-3, 5.149e-5], mu: [3.379e-6, 6.451e-8], cp: [521.9285, 0] },
  krypton: { M: 83.8, k: [9.443e-4, 2.826e-5], mu: [2.213e-6, 7.777e-8], cp: [248.0907, 0] },
  xenon: { M: 131.3, k: [4.538e-4, 1.723e-5], mu: [1.069e-6, 7.414e-8], cp: [158.3397, 0] },
};

export type GasComponent = { gas: GasId; fraction: number };
export type GasFill = readonly GasComponent[];

const R_UNIVERSAL = 8314.462; // J/(kmol·K)
const P_ATM = 101325; // Pa
const G = 9.81; // m/s²
export const SIGMA = 5.670374e-8; // W/(m²·K⁴)
const K0 = 273.15;

export type GasProps = { k: number; mu: number; cp: number; rho: number; M: number };

/** Gas or gas-mixture properties at temperature T (K), per ISO 15099 B.2. */
export function gasProperties(fill: GasFill, T: number): GasProps {
  const total = fill.reduce((sum, c) => sum + c.fraction, 0);
  const parts = fill
    .filter((c) => c.fraction > 0)
    .map((c) => {
      const g = GAS_COEFFICIENTS[c.gas];
      const k = g.k[0] + g.k[1] * T;
      const mu = g.mu[0] + g.mu[1] * T;
      const cp = g.cp[0] + g.cp[1] * T;
      const kMono = (15 / 4) * (R_UNIVERSAL / g.M) * mu; // λ′, monatomic part
      return { x: c.fraction / total, M: g.M, k, mu, cp, kMono, kPoly: k - kMono };
    });
  if (parts.length === 1) {
    const p = parts[0];
    return { k: p.k, mu: p.mu, cp: p.cp, M: p.M, rho: (P_ATM * p.M) / (R_UNIVERSAL * T) };
  }
  const M = parts.reduce((s, p) => s + p.x * p.M, 0);
  const cp = parts.reduce((s, p) => s + p.x * p.M * p.cp, 0) / M;
  const rho = (P_ATM * M) / (R_UNIVERSAL * T);
  const phi = (ai: number, aj: number, Mi: number, Mj: number) =>
    (1 + Math.sqrt(ai / aj) * Math.pow(Mj / Mi, 0.25)) ** 2 / (2 * Math.SQRT2 * Math.sqrt(1 + Mi / Mj));
  let mu = 0;
  let kMono = 0;
  let kPoly = 0;
  parts.forEach((pi, i) => {
    let sumMu = 0;
    let sumMono = 0;
    let sumPoly = 0;
    parts.forEach((pj, j) => {
      if (i === j) return;
      const ratio = pj.x / pi.x;
      sumMu += phi(pi.mu, pj.mu, pi.M, pj.M) * ratio;
      // ψ uses (Mi/Mj)^¼ and the mass-difference correction; φ^λ also uses (Mi/Mj)^¼.
      const base = (1 + Math.sqrt(pi.kMono / pj.kMono) * Math.pow(pi.M / pj.M, 0.25)) ** 2 / (2 * Math.SQRT2 * Math.sqrt(1 + pi.M / pj.M));
      const psi = base * (1 + (2.41 * (pi.M - pj.M) * (pi.M - 0.142 * pj.M)) / (pi.M + pj.M) ** 2);
      sumMono += psi * ratio;
      sumPoly += base * ratio;
    });
    mu += pi.mu / (1 + sumMu);
    kMono += pi.kMono / (1 + sumMono);
    kPoly += pi.kPoly / (1 + sumPoly);
  });
  return { k: kMono + kPoly, mu, cp, M, rho };
}

/** Nusselt number of a vertical gas cavity, ISO 15099 eq. 42–45 (tilt 90°). */
export function verticalCavityNusselt(Ra: number, aspect: number): number {
  let nu1: number;
  if (Ra > 5e4) nu1 = 0.0673838 * Math.cbrt(Ra);
  else if (Ra > 1e4) nu1 = 0.028154 * Math.pow(Ra, 0.4134);
  else nu1 = 1 + 1.7596678e-10 * Math.pow(Ra, 2.2984755);
  const nu2 = 0.242 * Math.pow(Ra / aspect, 0.272);
  return Math.max(nu1, nu2, 1);
}

/** Gap convective-conductive coefficient h_cv (W/m²K) between faces at Ta and Tb (K). */
export function gapConvectionCoefficient(fill: GasFill, width: number, Ta: number, Tb: number, height: number): number {
  const Tm = (Ta + Tb) / 2;
  const p = gasProperties(fill, Tm);
  const dT = Math.max(Math.abs(Ta - Tb), 1e-6);
  const Ra = (p.rho ** 2 * width ** 3 * G * p.cp * dT) / (p.mu * p.k * Tm);
  return (verticalCavityNusselt(Ra, height / width) * p.k) / width;
}

/** Indoor natural-convection film coefficient, ISO 15099 8.3.2.2 (vertical, glass colder or warmer than room). */
export function indoorConvectionCoefficient(Tsurface: number, Tair: number, height: number): number {
  const dT = Math.abs(Tsurface - Tair);
  if (dT < 1e-6) return 0;
  const Tmf = Tair + 0.25 * (Tsurface - Tair);
  const air = gasProperties([{ gas: "air", fraction: 1 }], Tmf);
  const Ra = (air.rho ** 2 * height ** 3 * G * air.cp * dT) / (Tmf * air.mu * air.k);
  // Vertical: θ = 90°, sin θ = 1. Critical Rayleigh number Ra_cv = 2.5e5·(e^{0.72θ}/sin θ)^{1/5}.
  const RaCv = 2.5e5 * Math.pow(Math.exp(0.72 * 90), 0.2);
  const Nu = Ra <= RaCv ? 0.56 * Math.pow(Ra, 0.25) : 0.13 * (Math.cbrt(Ra) - Math.cbrt(RaCv)) + 0.56 * Math.pow(RaCv, 0.25);
  return (Nu * air.k) / height;
}

export type GlassLayer = {
  /** Thickness, m */
  thickness: number;
  /** Thermal conductivity, W/(m·K); float glass 1.0 */
  conductivity?: number;
  /** Hemispherical emissivity of the outdoor-facing surface */
  emissFront: number;
  /** Hemispherical emissivity of the indoor-facing surface */
  emissBack: number;
};

export type GasGap = { width: number; fill: GasFill };

export type Environment = {
  /** Indoor air and mean radiant temperature, °C */
  tIn: number;
  /** Outdoor air and sky/ground radiant temperature, °C */
  tOut: number;
  /** Outdoor wind speed, m/s (windward: h_c = 4 + 4V) */
  wind: number;
  /** Glazing height used for the indoor film and the cavity aspect ratio, m */
  height: number;
};

/** NFRC 100 / NFRC 500 winter conditions as applied in LBNL WINDOW. */
export const NFRC_WINTER: Environment = { tIn: 21, tOut: -18, wind: 5.5, height: 1 };

export type CogResult = {
  U: number;
  q: number;
  /** Surface temperatures #1…#2n, °C */
  surfaceTemps: number[];
  /** Interior glass surface temperature, °C */
  tInside: number;
  hOut: number;
  hIn: number;
  hInConvective: number;
  gaps: { hConvective: number; hRadiative: number }[];
  iterations: number;
};

/** Solve the steady 1-D heat balance of a glazing system; returns the center-of-glass U-factor. */
export function centerOfGlassU(layers: readonly GlassLayer[], gaps: readonly GasGap[], env: Environment = NFRC_WINTER): CogResult {
  if (layers.length < 1 || gaps.length !== layers.length - 1) throw new Error("A glazing system needs n layers and n−1 gaps");
  const Tin = env.tIn + K0;
  const Tout = env.tOut + K0;
  const n = layers.length;
  const surfaces = 2 * n;
  // Initial guess: linear profile.
  let T = Array.from({ length: surfaces }, (_, i) => Tout + ((Tin - Tout) * (i + 1)) / (surfaces + 1));
  const hcOut = 4 + 4 * env.wind;
  let result: Omit<CogResult, "surfaceTemps" | "tInside" | "iterations"> & { T: number[] } = {
    U: 0, q: 0, hOut: 0, hIn: 0, hInConvective: 0, gaps: [], T,
  };
  let iterations = 0;
  for (let iter = 0; iter < 200; iter += 1) {
    iterations = iter + 1;
    const first = T[0];
    const last = T[surfaces - 1];
    const hrOut = layers[0].emissFront * SIGMA * (first ** 2 + Tout ** 2) * (first + Tout);
    const hOut = hcOut + hrOut;
    const hcIn = indoorConvectionCoefficient(last, Tin, env.height);
    const hrIn = layers[n - 1].emissBack * SIGMA * (last ** 2 + Tin ** 2) * (last + Tin);
    const hIn = hcIn + hrIn;
    const gapH = gaps.map((gap, j) => {
      const Ta = T[2 * j + 1];
      const Tb = T[2 * j + 2];
      const epsEff = 1 / (1 / layers[j].emissBack + 1 / layers[j + 1].emissFront - 1);
      const hr = epsEff * SIGMA * (Ta ** 2 + Tb ** 2) * (Ta + Tb);
      const hc = gapConvectionCoefficient(gap.fill, gap.width, Ta, Tb, env.height);
      return { hConvective: hc, hRadiative: hr };
    });
    // Series resistances from outdoors to indoors.
    const resistances: number[] = [1 / hOut];
    layers.forEach((layer, i) => {
      resistances.push(layer.thickness / (layer.conductivity ?? 1.0));
      if (i < n - 1) resistances.push(1 / (gapH[i].hConvective + gapH[i].hRadiative));
    });
    resistances.push(1 / hIn);
    const Rtot = resistances.reduce((a, b) => a + b, 0);
    const q = (Tin - Tout) / Rtot;
    const next: number[] = [];
    let t = Tout;
    for (let s = 0; s < surfaces; s += 1) {
      t += q * resistances[s];
      next.push(t);
    }
    const change = Math.max(...next.map((v, i) => Math.abs(v - T[i])));
    // Mild under-relaxation keeps the strongly non-linear convection terms stable.
    T = next.map((v, i) => 0.3 * T[i] + 0.7 * v);
    result = { U: 1 / Rtot, q, hOut, hIn, hInConvective: hcIn, gaps: gapH, T };
    if (change < 1e-7) break;
  }
  return {
    U: result.U,
    q: result.q,
    hOut: result.hOut,
    hIn: result.hIn,
    hInConvective: result.hInConvective,
    gaps: result.gaps,
    surfaceTemps: result.T.map((v) => v - K0),
    tInside: result.T[surfaces - 1] - K0,
    iterations,
  };
}

/** Saturation vapour pressure over water/ice, Pa (Magnus–Tetens form used in ASHRAE psychrometrics). */
export function saturationPressure(tC: number): number {
  return tC >= 0 ? 610.94 * Math.exp((17.625 * tC) / (tC + 243.04)) : 611.21 * Math.exp((22.587 * tC) / (tC + 273.86));
}

/** Indoor relative humidity (%) at which a surface at tSurface starts to condense, room at tRoom. */
export function condensationOnsetRh(tSurface: number, tRoom: number): number {
  return Math.min(100, (100 * saturationPressure(tSurface)) / saturationPressure(tRoom));
}

export const W_TO_IP = 1 / 5.678263; // 1 W/(m²·K) = 0.17611 Btu/(h·ft²·°F)
export const toIP = (uSI: number) => uSI * W_TO_IP;
export const toSI = (uIP: number) => uIP / W_TO_IP;
