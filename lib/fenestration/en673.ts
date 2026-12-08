import type { GasFill, GasGap, GlassLayer } from "./glazingThermal";

/**
 * EN 673 declared center-of-glass U-value (Ug), used only for the European
 * cross-check: mean temperature 283 K, 15 K across the gas spaces, h_e 25 and
 * h_i 3.6 + 4.1·ε/0.837 W/(m²·K) (7.7 for uncoated glass), gas properties at
 * 10 °C mixed by volume fraction, Nu = 0.035 (Gr·Pr)^0.38 for vertical glazing.
 */

const EN673_GAS = {
  air: { rho: 1.232, mu: 1.761e-5, k: 2.496e-2, c: 1008 },
  argon: { rho: 1.699, mu: 2.164e-5, k: 1.684e-2, c: 519 },
  krypton: { rho: 3.56, mu: 2.38e-5, k: 0.9e-2, c: 245 },
} as const;

const SIGMA = 5.670374e-8;
const TM = 283;
const DT_TOTAL = 15;
const H_E = 25;
const K_GLASS = 1.0;

function mix(fill: GasFill) {
  const p = { rho: 0, mu: 0, k: 0, c: 0 };
  for (const { gas, fraction } of fill) {
    if (!(gas in EN673_GAS)) return null;
    const g = EN673_GAS[gas as keyof typeof EN673_GAS];
    p.rho += fraction * g.rho;
    p.mu += fraction * g.mu;
    p.k += fraction * g.k;
    p.c += fraction * g.c;
  }
  return p;
}

function gapConductance(fill: GasFill, s: number, dT: number, e1: number, e2: number) {
  const g = mix(fill);
  if (!g) return null;
  const hr = (4 * SIGMA * TM ** 3) / (1 / e1 + 1 / e2 - 1);
  const gr = (9.81 * s ** 3 * dT * g.rho ** 2) / (TM * g.mu ** 2);
  const pr = (g.mu * g.c) / g.k;
  const nu = Math.max(1, 0.035 * (gr * pr) ** 0.38);
  return hr + (nu * g.k) / s;
}

/** EN 673 Ug in W/(m²·K), or null when a gas in the fill has no EN 673 data here. */
export function en673Ug(layers: readonly GlassLayer[], gaps: readonly GasGap[]): number | null {
  let dT = gaps.map(() => DT_TOTAL / Math.max(1, gaps.length));
  let hs: number[] = [];
  for (let iteration = 0; iteration < 30; iteration++) {
    const next = gaps.map((gap, i) => gapConductance(gap.fill, gap.width, Math.max(dT[i], 0.1), layers[i].emissBack, layers[i + 1].emissFront));
    if (next.some((h) => h == null)) return null;
    hs = next as number[];
    const resistances = hs.map((h) => 1 / h);
    const total = resistances.reduce((a, b) => a + b, 0);
    dT = resistances.map((r) => (DT_TOTAL * r) / total);
  }
  const hi = 3.6 + (4.1 * layers[layers.length - 1].emissBack) / 0.837;
  const glass = layers.reduce((sum, l) => sum + l.thickness / (l.conductivity ?? K_GLASS), 0);
  const gapsR = hs.reduce((sum, h) => sum + 1 / h, 0);
  return 1 / (1 / H_E + gapsR + glass + 1 / hi);
}
