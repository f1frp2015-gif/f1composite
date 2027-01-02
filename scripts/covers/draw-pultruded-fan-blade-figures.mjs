// node scripts/covers/draw-pultruded-fan-blade-figures.mjs
// Draws the four schematic figures for /products/pultruded-frp-fan-blades (1200x750 WebP):
//   fan-rotor              an axial fan in plan with one blade taken apart: root fitting, pultruded length, tip cap
//   section-anatomy        the features a hollow airfoil section drawing has to fix
//   pultruded-vs-molded    a constant-chord pultruded blade beside a tapered, twisted molded one
//   where-blades-fit       the four rotors a constant-section blade is used on
// Original schematics. The airfoil outline is the published NACA four-digit formula (lib/bladeSection.ts),
// used as a familiar reference shape; it is not an F1 die, a customer's section or a rated blade.
import { mkdirSync } from "node:fs";
import sharp from "sharp";
import { loadProjectModule } from "../load-project-module.mjs";

const { nacaFourDigit, nacaOutline, halfThicknessAt } = loadProjectModule("lib/bladeSection.ts");

const W = 1200, H = 750;
const TEAL = "#0f766e", INK = "#1f2a30", MUTED = "#6b7a82", LINE = "#d5d9dc", AMBER = "#c2610c";
const FRP = "#7fcabf", FRP_DARK = "#0f5f59";
const STEEL = "#8a949b", STEEL_DARK = "#59636b", STEEL_LIGHT = "#c3cacf";
const MOLD = "#8fa2b4", MOLD_DARK = "#56697b", PANEL = "#f7f9fa";
const font = `font-family="DM Sans, Helvetica, Arial, sans-serif"`;
const OUT = "public/images/products/pultruded-fan-blades";
mkdirSync(OUT, { recursive: true });

const t = (x, y, s, opts = {}) => `<text x="${x}" y="${y}" ${font} font-size="${opts.size ?? 15}" font-weight="${opts.weight ?? 400}" fill="${opts.fill ?? INK}"${opts.anchor ? ` text-anchor="${opts.anchor}"` : ""}${opts.spacing ? ` letter-spacing="${opts.spacing}"` : ""}>${s}</text>`;
const leader = (pts) => `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${MUTED}" stroke-width="1.5"/><circle cx="${pts.at(-1)[0]}" cy="${pts.at(-1)[1]}" r="3" fill="${MUTED}"/>`;
const poly = (pts, attrs) => `<polygon points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ")}" ${attrs}/>`;
const dim = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="1.5" marker-start="url(#dim)" marker-end="url(#dim)"/>`;

function frame(heading, sub, body, footer) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <marker id="arr" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L8 4.5L0 9Z" fill="${AMBER}"/></marker>
    <marker id="dim" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="${INK}"/></marker>
  </defs>
  <rect width="100%" height="100%" fill="#ffffff"/>
  <text x="60" y="58" ${font} font-size="20" font-weight="600" fill="${TEAL}" letter-spacing="2">${heading}</text>
  <text x="60" y="88" ${font} font-size="17" fill="${MUTED}">${sub}</text>
  ${body}
  <line x1="60" y1="696" x2="1140" y2="696" stroke="${LINE}"/>
  <text x="60" y="724" ${font} font-size="15" fill="${MUTED}">${footer}</text>
</svg>`;
}

// ---------------------------------------------------------------- airfoil helpers
// Section coordinates are chord fractions with y up; place() maps them to the drawing with the
// leading edge at (x, y), the chord in pixels and a nose-up pitch angle in degrees.
const place = ({ x, y, chord, pitch = 0 }) => {
  const a = (pitch * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
  return ([px, py]) => { const X = px * chord, Y = -py * chord; return [x + X * cos - Y * sin, y + X * sin + Y * cos]; };
};
const TE_CUT = 0.985; // a die needs a trailing edge with thickness: the outline stops short of the point
const outlineOf = (section, n = 90) => nacaOutline(section, n).filter(([px]) => px <= TE_CUT);

// The cavity a mandrel leaves: the outline moved inward by the skin wall, stopped before the trailing edge.
function cavityOf(section, skin, aft = 0.84) {
  const outline = nacaOutline(section, 200);
  const cx = outline.reduce((s, p) => s + p[0], 0) / outline.length, cy = outline.reduce((s, p) => s + p[1], 0) / outline.length;
  const inner = [];
  outline.forEach((p, i) => {
    const a = outline[(i - 1 + outline.length) % outline.length], b = outline[(i + 1) % outline.length];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    let nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
    if (nx * (cx - p[0]) + ny * (cy - p[1]) < 0) { nx = -nx; ny = -ny; }
    const q = [p[0] + nx * skin, p[1] + ny * skin];
    if (outline.some((o) => Math.hypot(o[0] - q[0], o[1] - q[1]) < skin * 0.96)) return;
    inner.push(q);
  });
  // Clip to x <= aft so the cavity ends in a square wall and the trailing edge stays solid.
  const clipped = [];
  inner.forEach((p, i) => {
    const q = inner[(i + 1) % inner.length];
    if (p[0] <= aft) clipped.push(p);
    if ((p[0] <= aft) !== (q[0] <= aft)) { const f = (aft - p[0]) / (q[0] - p[0]); clipped.push([aft, p[1] + f * (q[1] - p[1])]); }
  });
  return clipped;
}

// A full hollow section: skin, cavity and webs. Returns SVG and the mapper for callouts.
function hollowSection(section, opts, { skin = 0.02, webs = [0.25, 0.55], fill = FRP, stroke = FRP_DARK, strokeWidth = 1.6, cavityFill = "#ffffff" } = {}) {
  const T = place(opts);
  const outer = poly(outlineOf(section).map(T), `fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"`);
  const cavity = poly(cavityOf(section, skin).map(T), `fill="${cavityFill}" stroke="${stroke}" stroke-width="${strokeWidth * 0.7}" stroke-linejoin="round"`);
  const camber = (x) => midline(section, x);
  const webSvg = webs.map((station) => {
    const half = halfThicknessAt(section, station), mid = camber(station);
    const top = mid + half - skin * 0.6, bottom = mid - half + skin * 0.6, w = skin / 2;
    return poly([[station - w, top], [station + w, top], [station + w, bottom], [station - w, bottom]].map(T), `fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth * 0.7}"`);
  }).join("");
  return { svg: outer + cavity + webSvg, T };
}
// Camber-line height at x: the mean of the upper and lower surface points nearest that station.
function midline(section, x) {
  const { camber: m, camberPosition: p } = section;
  if (!m || !p) return 0;
  return x < p ? (m / p ** 2) * (2 * p * x - x ** 2) : (m / (1 - p) ** 2) * (1 - 2 * p + 2 * p * x - x ** 2);
}
const solidSection = (section, opts, fill = FRP, stroke = FRP_DARK) => poly(outlineOf(section, 60).map(place(opts)), `fill="${fill}" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round"`);

const FAN = nacaFourDigit("4415");

// ---------------------------------------------------------------- FIG: fan rotor, one blade apart
function fanRotor() {
  const cx = 300, cy = 412, ring = 224, tip = 214, rootR = 70, chord = 50, blades = 6;
  const blade = (k) => {
    const a = (k * 360) / blades - 90;
    return `<g transform="rotate(${a} ${cx} ${cy})">
      <rect x="${cx + rootR}" y="${cy - chord / 2}" width="${tip - rootR - 12}" height="${chord}" rx="3" fill="${FRP}" stroke="${FRP_DARK}" stroke-width="1.6"/>
      <line x1="${cx + rootR}" y1="${cy - chord / 2 + 15}" x2="${cx + tip - 12}" y2="${cy - chord / 2 + 15}" stroke="${FRP_DARK}" stroke-width="1" opacity="0.45"/>
      <rect x="${cx + tip - 12}" y="${cy - chord / 2 - 2}" width="12" height="${chord + 4}" rx="4" fill="${MOLD}" stroke="${MOLD_DARK}" stroke-width="1.4"/>
      <rect x="${cx + 30}" y="${cy - 9}" width="${rootR - 26}" height="18" fill="${STEEL}" stroke="${STEEL_DARK}" stroke-width="1.2"/>
    </g>`;
  };
  const rotor = `
    <circle cx="${cx}" cy="${cy}" r="${ring + 12}" fill="#eef1f3" stroke="${STEEL}" stroke-width="10"/>
    <circle cx="${cx}" cy="${cy}" r="${ring}" fill="#ffffff" stroke="${LINE}" stroke-width="1"/>
    ${Array.from({ length: blades }, (_, k) => blade(k)).join("")}
    <circle cx="${cx}" cy="${cy}" r="92" fill="${STEEL_LIGHT}" fill-opacity="0.82" stroke="${STEEL_DARK}" stroke-width="1.4" stroke-dasharray="7 5"/>
    <circle cx="${cx}" cy="${cy}" r="40" fill="${STEEL}" stroke="${STEEL_DARK}" stroke-width="1.6"/>
    <circle cx="${cx}" cy="${cy}" r="11" fill="${STEEL_DARK}"/>
    <path d="M ${(cx + 262 * Math.cos(-1.22)).toFixed(1)} ${(cy + 262 * Math.sin(-1.22)).toFixed(1)} A 262 262 0 0 1 ${(cx + 262 * Math.cos(-0.62)).toFixed(1)} ${(cy + 262 * Math.sin(-0.62)).toFixed(1)}" fill="none" stroke="${AMBER}" stroke-width="2.5" marker-end="url(#arr)"/>`;
  const labels = `
    ${t(60, 136, "Axial fan, seen along the shaft", { size: 17, weight: 700 })}
    ${leader([[468, 640], [440, 640], [Math.round(cx + 230 * Math.cos(0.82)), Math.round(cy + 230 * Math.sin(0.82))]])}${t(476, 636, "Fan ring", { size: 15, weight: 700 })}${t(476, 656, "tip clearance is set here", { size: 14, fill: MUTED })}
    ${leader([[60, 652], [120, 652], [cx - 64, cy + 64]])}${t(60, 676, "Hub and seal disc, by the fan maker", { size: 14, fill: MUTED })}`;

  // Exploded blade, drawn along the page: root fitting, pultruded length, tip cap.
  const y = 236, h = 62, x0 = 640;
  const exploded = `
    ${t(x0, 136, "One blade, taken apart", { size: 17, weight: 700 })}
    <rect x="${x0}" y="${y + 6}" width="58" height="${h - 12}" rx="4" fill="${STEEL}" stroke="${STEEL_DARK}" stroke-width="1.5"/>
    <rect x="${x0 + 58}" y="${y + 19}" width="62" height="${h - 38}" fill="${STEEL_LIGHT}" stroke="${STEEL_DARK}" stroke-width="1.5"/>
    <circle cx="${x0 + 20}" cy="${y + h / 2}" r="6" fill="#ffffff" stroke="${STEEL_DARK}" stroke-width="1.5"/><circle cx="${x0 + 40}" cy="${y + h / 2}" r="6" fill="#ffffff" stroke="${STEEL_DARK}" stroke-width="1.5"/>
    <rect x="${x0 + 104}" y="${y}" width="342" height="${h}" rx="3" fill="${FRP}" stroke="${FRP_DARK}" stroke-width="1.8"/>
    ${[18, 42].map((dy) => `<line x1="${x0 + 104}" y1="${y + dy}" x2="${x0 + 446}" y2="${y + dy}" stroke="${FRP_DARK}" stroke-width="1" opacity="0.45"/>`).join("")}
    ${[x0 + 132, x0 + 150].map((hx) => `<circle cx="${hx}" cy="${y + h / 2}" r="4.5" fill="#ffffff" stroke="${FRP_DARK}" stroke-width="1.2"/>`).join("")}
    <path d="M ${x0 + 464} ${y - 3} h 18 a 14 ${h / 2 + 3} 0 0 1 0 ${h + 6} h -18 z" fill="${MOLD}" stroke="${MOLD_DARK}" stroke-width="1.5"/>
    <line x1="${x0 + 300}" y1="${y - 14}" x2="${x0 + 300}" y2="${y + h + 14}" stroke="${INK}" stroke-width="1.5" stroke-dasharray="9 4 2 4"/>
    ${t(x0 + 292, y - 20, "A", { size: 15, weight: 700, anchor: "end" })}${t(x0 + 292, y + h + 30, "A", { size: 15, weight: 700, anchor: "end" })}`;
  const note = (x, w, colour, title, lines, target) => `
    ${leader([[x + w / 2, 372], [x + w / 2, 340], target])}
    <rect x="${x}" y="372" width="${w}" height="104" rx="6" fill="${PANEL}" stroke="${LINE}"/><rect x="${x}" y="372" width="6" height="104" rx="3" fill="${colour}"/>
    ${t(x + 18, 398, title, { size: 15, weight: 700 })}${lines.map((line, i) => t(x + 18, 420 + i * 20, line, { size: 14, fill: MUTED })).join("")}`;
  const notes = `
    ${note(x0 - 22, 158, STEEL, "Root fitting", ["clamp or insert,", "by the fan maker"], [x0 + 30, y + h - 4])}
    ${note(x0 + 146, 198, FRP_DARK, "Pultruded blade length", ["one section, root to tip,", "cut, drilled and weighed"], [x0 + 236, y + h])}
    ${note(x0 + 354, 158, MOLD_DARK, "Tip cap", ["molded, fitted", "after pultrusion"], [x0 + 476, y + h + 2])}`;
  const sec = hollowSection(FAN, { x: x0 + 40, y: 590, chord: 300, pitch: 0 }, { skin: 0.022 });
  const section = `${t(x0 + 40, 522, "Section A–A", { size: 15, weight: 700 })}${t(x0 + 136, 522, "the same at every station along the blade", { size: 14, fill: MUTED })}${sec.svg}
    ${t(x0 + 360, 584, "skin, webs and", { size: 14, fill: MUTED })}${t(x0 + 360, 604, "cells come out of", { size: 14, fill: MUTED })}${t(x0 + 360, 624, "one die", { size: 14, fill: MUTED })}`;
  return frame("A FAN WITH PULTRUDED BLADES", "Teal: the pultruded blade length. Grey: hub, seal disc and root fitting. Blue-grey: molded tip cap.", `${rotor}${labels}${exploded}${notes}${section}`, "Schematic, not to scale. Blade count, chord, pitch and hub design belong to the fan maker's drawing.");
}

// ---------------------------------------------------------------- FIG: section anatomy
function sectionAnatomy() {
  const opts = { x: 170, y: 410, chord: 860, pitch: 0 };
  const sec = hollowSection(FAN, opts, { skin: 0.017, webs: [0.25, 0.55], strokeWidth: 2 });
  const P = (px, py) => sec.T([px, py]).map((v) => Math.round(v));
  const up = (x) => midline(FAN, x) + halfThicknessAt(FAN, x), lo = (x) => midline(FAN, x) - halfThicknessAt(FAN, x);
  const chordY = 610, [le] = P(0, 0), [te] = P(TE_CUT, 0);
  const tx = 0.285, [thx, thTop] = P(tx, up(tx)), [, thBot] = P(tx, lo(tx));
  const callouts = `
    ${dim(le, chordY, te, chordY)}<line x1="${le}" y1="430" x2="${le}" y2="${chordY + 10}" stroke="${LINE}" stroke-width="1.2"/><line x1="${te}" y1="420" x2="${te}" y2="${chordY + 10}" stroke="${LINE}" stroke-width="1.2"/>
    ${t((le + te) / 2, chordY + 26, "Chord", { size: 16, weight: 700, anchor: "middle" })}${t((le + te) / 2, chordY + 46, "the width of the blade, leading edge to trailing edge", { size: 14, fill: MUTED, anchor: "middle" })}
    ${dim(thx + 34, thTop, thx + 34, thBot)}${t(thx + 46, (thTop + thBot) / 2 - 4, "Thickness", { size: 15, weight: 700 })}${t(thx + 46, (thTop + thBot) / 2 + 16, "stiffness, mandrel size", { size: 13, fill: MUTED })}
    ${leader([[200, 206], [200, 250], P(0.012, 0.03)])}${t(60, 172, "Leading-edge radius", { size: 16, weight: 700 })}${t(60, 192, "glass must turn it inside the die", { size: 14, fill: MUTED })}
    ${leader([[470, 206], [470, 240], P(0.38, up(0.38) - 0.008)])}${t(352, 172, "Skin wall", { size: 16, weight: 700 })}${t(352, 192, "one thickness round the outline", { size: 14, fill: MUTED })}
    ${leader([[716, 206], [716, 250], P(0.55, up(0.55) - 0.05)])}${t(636, 172, "Shear web", { size: 16, weight: 700 })}${t(636, 192, "joins the skins, splits the cells", { size: 14, fill: MUTED })}
    ${leader([[1010, 206], [1010, 330], P(0.93, midline(FAN, 0.93))])}${t(906, 172, "Trailing-edge land", { size: 16, weight: 700 })}${t(906, 192, "solid, with a stated thickness", { size: 14, fill: MUTED })}
    ${leader([[372, 540], [372, 500], P(0.13, midline(FAN, 0.13))])}${t(252, 560, "Cell, formed by a mandrel", { size: 15, weight: 700 })}
    ${leader([[880, 540], [880, 492], P(0.7, lo(0.7) + 0.004)])}${t(760, 560, "Surface veil on the outside face", { size: 15, weight: 700 })}`;
  return frame("ANATOMY OF A HOLLOW PULTRUDED BLADE SECTION", "Every feature on this drawing runs the whole length of the blade, because one die makes one section.", `${sec.svg}${callouts}`, "Schematic, wall drawn thicker than scale. The outline is a NACA 4415 reference shape; your section drawing governs.");
}

// ---------------------------------------------------------------- FIG: pultruded against molded
function pultrudedVsMolded() {
  const x0 = 170, x1 = 800, stations = [0.12, 0.5, 0.88];
  const sx = (f) => x0 + (x1 - x0) * f;
  const cut = (x, y0, y1) => `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="${INK}" stroke-width="1.3" stroke-dasharray="8 4 2 4"/>`;
  // Pultruded: a rectangle in plan.
  const py = 168, pc = 62;
  const pult = `
    ${t(60, 138, "Pultruded", { size: 19, weight: 700, fill: TEAL })}${t(160, 138, "constant chord, no twist", { size: 15, fill: MUTED })}
    <path d="M ${x0 - 6} ${py - 14} C ${x0 + 90} ${py - 20}, ${x0 + 170} ${py - 4}, ${x0 + 236} ${py} L ${x0 + 236} ${py + pc} C ${x0 + 170} ${py + pc + 6}, ${x0 + 90} ${py + pc + 26}, ${x0 - 6} ${py + pc + 24} Z" fill="none" stroke="${MOLD_DARK}" stroke-width="1.6" stroke-dasharray="7 5"/>
    <rect x="${x0}" y="${py}" width="${x1 - x0}" height="${pc}" rx="3" fill="${FRP}" stroke="${FRP_DARK}" stroke-width="1.8"/>
    ${[18, 42].map((dy) => `<line x1="${x0}" y1="${py + dy}" x2="${x1}" y2="${py + dy}" stroke="${FRP_DARK}" stroke-width="1" opacity="0.45"/>`).join("")}
    <path d="M ${x1 + 6} ${py - 3} h 14 a 12 ${pc / 2 + 3} 0 0 1 0 ${pc + 6} h -14 z" fill="${MOLD}" stroke="${MOLD_DARK}" stroke-width="1.5"/>
    <rect x="${x0 - 62}" y="${py + 14}" width="62" height="${pc - 28}" fill="${STEEL}" stroke="${STEEL_DARK}" stroke-width="1.5"/>
    ${stations.map((f) => cut(sx(f), py - 12, py + pc + 12)).join("")}
    ${stations.map((f) => solidSection(FAN, { x: sx(f) - 55, y: py + pc + 50, chord: 110, pitch: 12 })).join("")}
    ${t(60, py + pc + 70, "root", { size: 14, fill: MUTED })}${t(x1 + 50, py + pc + 70, "tip", { size: 14, fill: MUTED })}`;
  // Molded: tapered in plan, sections change chord and angle.
  const my = 432, rootC = 118, tipC = 50;
  const chordAt = (f) => rootC + (tipC - rootC) * f ** 0.8;
  const edge = (sign) => Array.from({ length: 21 }, (_, i) => { const f = i / 20; return [sx(f), my + 40 + sign * chordAt(f) / 2 - (1 - f) * 6]; });
  const molded = `
    ${t(60, my - 38, "Molded", { size: 19, weight: 700, fill: MOLD_DARK })}${t(140, my - 38, "chord and angle change along the blade", { size: 15, fill: MUTED })}
    ${poly([...edge(-1), ...edge(1).reverse()], `fill="${MOLD}" stroke="${MOLD_DARK}" stroke-width="1.8" stroke-linejoin="round"`)}
    <rect x="${x0 - 62}" y="${my + 24}" width="62" height="34" fill="${STEEL}" stroke="${STEEL_DARK}" stroke-width="1.5"/>
    ${stations.map((f) => cut(sx(f), my + 40 - chordAt(f) / 2 - 22, my + 40 + chordAt(f) / 2 + 10)).join("")}
    ${stations.map((f, i) => { const c = [150, 112, 78][i]; return solidSection(FAN, { x: sx(f) - c / 2, y: my + 134, chord: c, pitch: [24, 14, 6][i] }, MOLD, MOLD_DARK); }).join("")}
    ${t(60, my + 164, "root", { size: 14, fill: MUTED })}${t(x1 + 50, my + 164, "tip", { size: 14, fill: MUTED })}`;
  const side = (y, title, lines, colour) => `<rect x="886" y="${y}" width="254" height="${36 + lines.length * 21}" rx="6" fill="${PANEL}" stroke="${LINE}"/><rect x="886" y="${y}" width="6" height="${36 + lines.length * 21}" rx="3" fill="${colour}"/>${t(904, y + 26, title, { size: 15, weight: 700 })}${lines.map((line, i) => t(904, y + 48 + i * 21, line, { size: 14, fill: MUTED })).join("")}`;
  const notes = `
    ${side(126, "What the die fixes", ["One section and one angle", "at every station. Any length", "from the same die."], FRP_DARK)}
    ${side(238, "What is added afterwards", ["Dashed: a root fairing.", "Blue-grey: a tip cap.", "Both are separate parts."], MOLD_DARK)}
    ${side(394, "What a mold allows", ["A wide, steeply pitched root", "and a narrow, flat tip, so every", "station works at its best angle."], MOLD_DARK)}
    ${side(506, "What it costs", ["A mold for each blade length,", "and more labor in each blade."], STEEL_DARK)}`;
  return frame("A PULTRUDED BLADE BESIDE A MOLDED ONE", "Plan view of each blade above, and the section cut at the root, the middle and the tip below.", `${pult}${molded}${notes}`, "Schematic, not to scale. Which blade suits a fan or turbine is the maker's decision, made on measured performance.");
}

// ---------------------------------------------------------------- FIG: where constant-section blades fit
function whereBladesFit() {
  const panel = (x, title, art, notes) => `
    <rect x="${x}" y="116" width="258" height="556" rx="8" fill="${PANEL}" stroke="${LINE}"/>
    ${t(x + 18, 148, title, { size: 17, weight: 700 })}
    <g transform="translate(${x},166)">${art}</g>
    ${notes.map((n, i) => t(x + 18, 578 + i * 21, n, { size: 14, fill: i === 0 ? TEAL : MUTED, weight: i === 0 ? 700 : 400 })).join("")}`;
  const air = (x, y0, y1) => `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="${AMBER}" stroke-width="2.2" marker-end="url(#arr)"/>`;
  const fanLine = (cx, y, half) => `<rect x="${cx - half}" y="${y - 5}" width="${half - 12}" height="10" rx="2" fill="${FRP}" stroke="${FRP_DARK}" stroke-width="1.4"/><rect x="${cx + 12}" y="${y - 5}" width="${half - 12}" height="10" rx="2" fill="${FRP}" stroke="${FRP_DARK}" stroke-width="1.4"/><rect x="${cx - 12}" y="${y - 9}" width="24" height="18" rx="3" fill="${STEEL}" stroke="${STEEL_DARK}" stroke-width="1.2"/>`;
  // 1. Induced-draft cooling tower cell: fan in the stack on top.
  const tower = `
    <path d="M 74 92 C 82 60, 82 40, 70 14 H 188 C 176 40, 176 60, 184 92 Z" fill="#ffffff" stroke="${STEEL_DARK}" stroke-width="1.8"/>
    ${fanLine(129, 70, 50)}
    <rect x="40" y="92" width="178" height="236" fill="#ffffff" stroke="${STEEL_DARK}" stroke-width="1.8"/>
    <rect x="54" y="150" width="150" height="78" fill="#e3e9ec" stroke="${STEEL}" stroke-width="1"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<line x1="${62 + i * 22}" y1="150" x2="${62 + i * 22}" y2="228" stroke="${STEEL}" stroke-width="1"/>`).join("")}
    ${[250, 272, 294].map((yy) => `<line x1="40" y1="${yy}" x2="58" y2="${yy + 12}" stroke="${STEEL_DARK}" stroke-width="1.6"/><line x1="218" y1="${yy}" x2="200" y2="${yy + 12}" stroke="${STEEL_DARK}" stroke-width="1.6"/>`).join("")}
    <rect x="30" y="328" width="198" height="14" fill="#c9d3d9"/>
    ${air(129, 56, 4)}${air(100, 320, 240)}${air(158, 320, 240)}
    ${t(129, 194, "fill", { size: 13, fill: MUTED, anchor: "middle" })}${t(129, 370, "wet, warm air up the stack", { size: 13, fill: MUTED, anchor: "middle" })}`;
  // 2. Air-cooled heat exchanger bay: fan below the tube bundle.
  const ache = `
    <rect x="34" y="70" width="190" height="44" fill="#e3e9ec" stroke="${STEEL_DARK}" stroke-width="1.8"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${48 + i * 15}" cy="84" r="4.5" fill="#ffffff" stroke="${STEEL}" stroke-width="1"/>${i < 11 ? `<circle cx="${55 + i * 15}" cy="100" r="4.5" fill="#ffffff" stroke="${STEEL}" stroke-width="1"/>` : ""}`).join("")}
    <path d="M 34 114 L 70 188 H 188 L 224 114 Z" fill="#ffffff" stroke="${STEEL_DARK}" stroke-width="1.8"/>
    <rect x="66" y="188" width="126" height="26" fill="#ffffff" stroke="${STEEL_DARK}" stroke-width="1.8"/>
    ${fanLine(129, 201, 56)}
    <line x1="44" y1="114" x2="44" y2="330" stroke="${STEEL_DARK}" stroke-width="4"/><line x1="214" y1="114" x2="214" y2="330" stroke="${STEEL_DARK}" stroke-width="4"/>
    <rect x="30" y="328" width="198" height="14" fill="#c9d3d9"/>
    <line x1="129" y1="214" x2="129" y2="286" stroke="${STEEL_DARK}" stroke-width="3"/><rect x="108" y="286" width="42" height="26" rx="3" fill="${STEEL}" stroke="${STEEL_DARK}" stroke-width="1.2"/>
    ${air(84, 300, 236)}${air(174, 300, 236)}${air(129, 62, 14)}
    ${t(129, 370, "dry air through the tube bundle", { size: 13, fill: MUTED, anchor: "middle" })}`;
  // 3. Small horizontal-axis wind rotor, front view.
  const hawt = `
    <line x1="129" y1="150" x2="129" y2="338" stroke="${STEEL_DARK}" stroke-width="6"/>
    <rect x="96" y="328" width="66" height="14" fill="#c9d3d9"/>
    ${[-90, 30, 150].map((a) => `<g transform="rotate(${a} 129 150)"><rect x="141" y="141" width="104" height="18" rx="3" fill="${FRP}" stroke="${FRP_DARK}" stroke-width="1.6"/><line x1="141" y1="147" x2="245" y2="147" stroke="${FRP_DARK}" stroke-width="1" opacity="0.45"/></g>`).join("")}
    <circle cx="129" cy="150" r="17" fill="${STEEL}" stroke="${STEEL_DARK}" stroke-width="1.6"/>
    <circle cx="129" cy="150" r="116" fill="none" stroke="${LINE}" stroke-width="1.2" stroke-dasharray="5 6"/>
    ${t(129, 370, "straight blades on a small rotor", { size: 13, fill: MUTED, anchor: "middle" })}`;
  // 4. Straight-bladed vertical-axis turbine.
  const vawt = `
    <line x1="129" y1="60" x2="129" y2="338" stroke="${STEEL_DARK}" stroke-width="6"/>
    <rect x="96" y="328" width="66" height="14" fill="#c9d3d9"/>
    ${[110, 210].map((yy) => `<line x1="48" y1="${yy}" x2="210" y2="${yy}" stroke="${STEEL}" stroke-width="5"/>`).join("")}
    ${[48, 210].map((xx) => `<rect x="${xx - 8}" y="56" width="16" height="208" rx="5" fill="${FRP}" stroke="${FRP_DARK}" stroke-width="1.6"/><line x1="${xx - 3}" y1="58" x2="${xx - 3}" y2="262" stroke="${FRP_DARK}" stroke-width="1" opacity="0.45"/>`).join("")}
    <ellipse cx="129" cy="160" rx="81" ry="14" fill="none" stroke="${LINE}" stroke-width="1.2" stroke-dasharray="5 6"/>
    <path d="M 84 288 A 60 12 0 0 0 174 288" fill="none" stroke="${AMBER}" stroke-width="2.2" marker-end="url(#arr)"/>
    ${t(129, 370, "blades parallel to the shaft", { size: 13, fill: MUTED, anchor: "middle" })}`;
  const body = `
    ${panel(60, "Cooling tower fan", tower, ["Wet duty", "Blades in saturated air and", "drift: resin and leading", "edge chosen for that."])}
    ${panel(334, "Air-cooled exchanger fan", ache, ["Dry, warm duty", "Blades in ambient or heated", "air: temperature sets the", "resin."])}
    ${panel(608, "Small wind rotor", hawt, ["Fatigue-led", "Gust and start-stop cycles:", "root joint and laminate", "decide the life."])}
    ${panel(882, "Vertical-axis rotor", vawt, ["A natural fit", "Every station of a straight", "blade sees the same flow,", "so one section suits it."])}`;
  return frame("FOUR ROTORS THAT USE A CONSTANT-SECTION BLADE", "Teal: the pultruded blade lengths. Amber: air or rotation. Grey: structure, hub and drive by others.", body, "Schematic, not to scale. Each rotor is designed, rated and released by its maker; the blade length is one component of it.");
}

const figures = { "pultruded-frp-fan-blade-rotor": fanRotor(), "pultruded-airfoil-blade-section-anatomy": sectionAnatomy(), "pultruded-vs-molded-fan-blade": pultrudedVsMolded(), "constant-section-blade-applications": whereBladesFit() };
for (const [name, svg] of Object.entries(figures)) {
  await sharp(Buffer.from(svg), { density: 144 }).resize(1600).webp({ quality: 88 }).toFile(`${OUT}/${name}.webp`);
  console.log(`${name}.webp`);
}
