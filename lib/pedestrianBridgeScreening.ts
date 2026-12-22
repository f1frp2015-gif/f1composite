// Two-girder screening for /technology/prefabricated-pedestrian-bridge: how far
// catalog FRP I-beams reach under the AASHTO pedestrian load before the
// deflection or strength check stops them.
//
// Simply supported girders share the deck load equally. Material, resistance
// and shear-flexible deflection follow lib/spanTables.ts; the live-load factor
// is the 1.75 of AASHTO LRFD Strength I instead of the building-code 1.6.
// Dead load, vehicles, vibration, stability and connections are not included.

import { buildSpanTables, DESIGN_BASIS } from "@/lib/spanTables";
import { calcShearArea } from "@/lib/frpSectionProperties";

/** 90 psf, AASHTO LRFD Guide Specifications for the Design of Pedestrian Bridges, art. 3.1. */
export const PEDESTRIAN_LOAD_KPA = 90 * 0.04788026;
export const DEFLECTION_RATIO = 500;
export const LIVE_LOAD_FACTOR = 1.75;
export const SCREENING_WIDTHS_FT = [4, 6, 8] as const;
const MODELS = ["I 200×100×10", "I 240×120×12", "I 300×150×15", "I 305×305×12.7"] as const;

const E = DESIGN_BASIS.E_L_GPa * 1000;
const G = DESIGN_BASIS.G_LT_GPa * 1000;

function passes(spanMm: number, w: number, I: number, W: number, Av: number) {
  const deflection = ((5 * w * spanMm ** 4) / (384 * E * I)) * (1 + (9.6 * E * I) / (G * Av * spanMm ** 2));
  const bending = (LIVE_LOAD_FACTOR * w * spanMm ** 2) / 8 / W;
  const shear = (LIVE_LOAD_FACTOR * w * spanMm) / 2 / Av;
  return deflection <= spanMm / DEFLECTION_RATIO && bending <= DESIGN_BASIS.bendingAllowableMPa && shear <= DESIGN_BASIS.shearAllowableMPa;
}

/** Longest span in metres, rounded down to 0.1 m, for each girder and deck width. */
export function screenGirders() {
  const rows = buildSpanTables()[0].rows;
  return MODELS.map((model) => {
    const row = rows.find((item) => item.model === model)!;
    const Av = calcShearArea("i-beam", row.dims.h, row.dims.b, row.dims.tw, row.dims.tf);
    const spansM = SCREENING_WIDTHS_FT.map((feet) => {
      const w = (PEDESTRIAN_LOAD_KPA * feet * 0.3048) / 2; // kN/m = N/mm
      let span = 0;
      while (passes(span + 100, w, row.IxMm4, row.WxMm3, Av)) span += 100;
      return span / 1000;
    });
    return { model, spansM };
  });
}
