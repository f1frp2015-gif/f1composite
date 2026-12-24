// node scripts/covers/draw-industrial-handrail-figures.mjs
// Generates two original 1200x750 WebP engineering schematics:
//   1. public/images/covers/technology/industrial-handrail-systems-overview.webp
//   2. public/images/products/frp-handrail-systems/frp-industrial-handrail-configurations-mounting.webp
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import sharp from "sharp";

const W = 1200;
const H = 750;
const TEAL = "#0f766e";
const TEAL_L = "#cfe8e4";
const TEAL_BG = "#eef7f5";
const INK = "#1f2a30";
const MUTED = "#5e6d75";
const LINE = "#d5d9dc";
const AMBER = "#b45309";
const AMBER_FILL = "#f59e0b";
const AMBER_BG = "#fffbeb";
const STEEL = "#475569";
const STEEL_L = "#e2e8f0";
const font = `font-family="DM Sans, Helvetica, Arial, sans-serif"`;

const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const t = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" ${font} font-size="${o.size ?? 14}" font-weight="${o.weight ?? 400}" fill="${o.fill ?? INK}"${o.anchor ? ` text-anchor="${o.anchor}"` : ""}>${esc(s)}</text>`;

const dim = (x1, y1, x2, y2, label, dx = 0, dy = -8) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="1.4" marker-start="url(#d)" marker-end="url(#d)"/>${
    label ? t((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, label, { size: 12.5, weight: 600, anchor: "middle" }) : ""
  }`;

function frame(heading, sub, body, footer) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <marker id="d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="${INK}"/></marker>
    <marker id="a" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L8 4.5L0 9Z" fill="${AMBER}"/></marker>
  </defs>
  <rect width="100%" height="100%" fill="#ffffff"/>
  <rect x="52" y="34" width="5" height="48" rx="2" fill="${TEAL}"/>
  ${t(70, 53, heading, { size: 21, weight: 700, fill: INK })}
  ${t(70, 77, sub, { size: 14.5, fill: MUTED })}
  <line x1="52" y1="98" x2="1148" y2="98" stroke="${LINE}"/>
  ${body}
  <line x1="52" y1="700" x2="1148" y2="700" stroke="${LINE}"/>
  ${t(52, 725, footer, { size: 12.5, fill: MUTED })}
</svg>`;
}

// Figure 1: Cross-material & functional anatomy for /technology/industrial-handrail-systems
function industrialHandrailOverview() {
  // Left panel: Platform guardrail vs Stair-rail + Separate graspable handrail
  const leftPanel = `
    <rect x="52" y="116" width="532" height="564" rx="10" fill="#ffffff" stroke="${LINE}" stroke-width="1.5"/>
    <rect x="52" y="116" width="532" height="54" rx="10" fill="${TEAL_BG}"/>
    <rect x="52" y="158" width="532" height="12" fill="${TEAL_BG}"/>
    ${t(72, 141, "1. Platform Guardrail vs. Stair-Rail & Separate Handrail", { size: 15.5, weight: 700, fill: TEAL })}
    ${t(72, 160, "OSHA 1910.29 / IBC 1014-1015 / EN ISO 14122-3 functional geometry", { size: 12.5, fill: MUTED })}

    <!-- Platform deck & stringer -->
    <rect x="86" y="378" width="234" height="14" fill="${STEEL}" rx="2"/>
    <polygon points="320,378 524,548 524,564 320,392" fill="${STEEL}"/>
    <!-- Stair treads -->
    ${[0, 1, 2, 3, 4].map((step) => {
      const sx = 338 + step * 36;
      const sy = 404 + step * 30;
      return `<rect x="${sx}" y="${sy}" width="32" height="7" fill="${TEAL}" rx="1"/>`;
    }).join("")}

    <!-- Platform vertical posts -->
    <rect x="104" y="216" width="10" height="162" fill="${AMBER_FILL}" stroke="${AMBER}" stroke-width="1"/>
    <rect x="210" y="216" width="10" height="162" fill="${AMBER_FILL}" stroke="${AMBER}" stroke-width="1"/>
    <rect x="314" y="216" width="10" height="176" fill="${AMBER_FILL}" stroke="${AMBER}" stroke-width="1"/>
    <!-- Stair bottom post -->
    <rect x="504" y="384" width="10" height="176" fill="${AMBER_FILL}" stroke="${AMBER}" stroke-width="1"/>

    <!-- Platform top rail & midrail -->
    <rect x="98" y="216" width="226" height="8" rx="2" fill="${AMBER_FILL}" stroke="${AMBER}" stroke-width="1"/>
    <rect x="104" y="295" width="216" height="7" rx="1.5" fill="${AMBER_FILL}" stroke="${AMBER}" stroke-width="1"/>
    <!-- Kick plate / toe board -->
    <rect x="114" y="352" width="200" height="24" fill="#fde68a" stroke="${AMBER}" stroke-width="1.2"/>
    ${t(214, 368, "Toe board >= 3.5 in / 100 mm", { size: 11, weight: 700, fill: AMBER, anchor: "middle" })}

    <!-- Stair top rail (42 in guard) -->
    <line x1="319" y1="220" x2="509" y2="388" stroke="${AMBER}" stroke-width="8" stroke-linecap="round"/>
    <!-- Separate graspable stair handrail (30-38 in OSHA / 34-38 in IBC) -->
    <line x1="324" y1="262" x2="512" y2="428" stroke="${TEAL}" stroke-width="6" stroke-linecap="round"/>
    <!-- Stair midrail -->
    <line x1="319" y1="302" x2="509" y2="470" stroke="${AMBER}" stroke-width="5"/>

    <!-- Height dimension on platform -->
    ${dim(82, 216, 82, 378, "")}
    ${t(100, 194, "Top rail: 42 +/- 3 in (>= 1,100 mm ISO)", { size: 11.5, weight: 700, fill: INK })}

    <!-- Post spacing dimension -->
    ${dim(109, 410, 319, 410, "Post spacing s <= 1,500 mm (ISO / F1 catalog)", 0, 18)}

    <!-- Callouts for stair handrail & infill -->
    <line x1="426" y1="352" x2="462" y2="262" stroke="${TEAL}" stroke-width="1.5"/>
    <circle cx="426" cy="352" r="3.5" fill="${TEAL}"/>
    ${t(390, 214, "Separate round grab rail", { size: 12, weight: 700, fill: TEAL })}
    ${t(390, 230, "30-38 in OSHA / 34-38 in IBC", { size: 11, fill: MUTED })}
    ${t(390, 245, "Ø32-51 mm + >= 57 mm clearance", { size: 11, fill: MUTED })}

    <!-- Bottom rule summary cards inside left panel -->
    <rect x="72" y="578" width="238" height="84" rx="8" fill="${STEEL_L}"/>
    ${t(86, 599, "Industrial 2-rail opening", { size: 12.5, weight: 700, fill: INK })}
    ${t(86, 617, "OSHA <= 19 in · IBC equip. <= 21 in", { size: 11.5, fill: MUTED })}
    ${t(86, 634, "EN ISO 14122-3 <= 500 mm knee rail", { size: 11.5, fill: MUTED })}
    ${t(86, 651, "Top load: 200 lb (890 N) outward/down", { size: 11.5, weight: 600, fill: INK })}

    <rect x="326" y="578" width="238" height="84" rx="8" fill="${AMBER_BG}" stroke="#fcd34d"/>
    ${t(340, 599, "Public / multi-level IBC guard", { size: 12.5, weight: 700, fill: AMBER })}
    ${t(340, 617, "4 in (102 mm) sphere picket or", { size: 11.5, fill: INK })}
    ${t(340, 634, "FRP grating infill panel required", { size: 11.5, fill: INK })}
    ${t(340, 651, "Line load: 50 lb/ft (0.73 kN/m)", { size: 11.5, weight: 600, fill: AMBER })}
  `;

  // Right panel: Material stiffness & base-moment behavior under OSHA 200 lb (890 N) at 1,067 mm
  const bars = [
    { label: "Steel 1.5 in Sch 40 (E = 200 GPa)", wt: "9.5 kg/m run", defl: 14, color: "#334155", max: 65, note: "14 mm · dry indoor & impact zones" },
    { label: "316 SS 1.5 in Sch 40 (E = 193 GPa)", wt: "9.7 kg/m run", defl: 14, color: "#64748b", max: 65, note: "14 mm · hygienic & high-temp washdown" },
    { label: "Aluminum 6061-T6 (E = 69 GPa)", wt: "3.3 kg/m run", defl: 40, color: "#0284c7", max: 65, note: "40 mm · clean outdoor walkways" },
    { label: "FRP Square 50x50x6.4 (E = 23 GPa)", wt: "5.0 kg/m run", defl: 44, color: TEAL, max: 65, note: "44 mm · acid, salt, HV & no hot work" },
    { label: "FRP Post 60x60x5 + 50x50 Rail", wt: "5.4 kg/m run", defl: 30, color: "#0d9488", max: 65, note: "30 mm · stiffer post for ISO 30 mm check" },
  ];

  const rightPanel = `
    <rect x="612" y="116" width="536" height="564" rx="10" fill="#ffffff" stroke="${LINE}" stroke-width="1.5"/>
    <rect x="612" y="116" width="536" height="54" rx="10" fill="${STEEL_L}"/>
    <rect x="612" y="158" width="536" height="12" fill="${STEEL_L}"/>
    ${t(632, 141, "2. Stiffness, Run Weight & Post-Base Moment (1,500 mm Spacing)", { size: 15.5, weight: 700, fill: INK })}
    ${t(632, 160, "Calculated top-rail deflection under OSHA 200 lb (890 N) at H = 1,067 mm", { size: 12.5, fill: MUTED })}

    ${bars.map((b, i) => {
      const y = 196 + i * 62;
      const w = Math.round((b.defl / b.max) * 320);
      return `
        ${t(632, y, b.label, { size: 13, weight: 700, fill: INK })}
        ${t(1126, y, b.wt, { size: 12.5, weight: 600, fill: MUTED, anchor: "end" })}
        <rect x="632" y="${y + 8}" width="494" height="18" rx="4" fill="#f1f5f9"/>
        <rect x="632" y="${y + 8}" width="${w}" height="18" rx="4" fill="${b.color}"/>
        ${t(632 + w + 10, y + 21, b.note, { size: 11.5, weight: 600, fill: INK })}
      `;
    }).join("")}

    <!-- Base cantilever moment diagram at bottom right -->
    <line x1="632" y1="508" x2="1128" y2="508" stroke="${LINE}"/>
    ${t(632, 532, "Why base fixity and post section govern every material:", { size: 13.5, weight: 700, fill: INK })}
    <rect x="632" y="546" width="236" height="116" rx="8" fill="${TEAL_BG}" stroke="${TEAL_L}"/>
    ${t(648, 569, "Cantilever post reaction", { size: 12.5, weight: 700, fill: TEAL })}
    ${t(648, 589, "F = 890 N at H = 1.067 m", { size: 12, fill: INK })}
    ${t(648, 608, "Service M = 0.95 kN·m", { size: 12.5, weight: 700, fill: INK })}
    ${t(648, 627, "Factored M (1.6x) = 1.52 kN·m", { size: 12, fill: MUTED })}
    ${t(648, 646, "Never anchor posts to grating alone", { size: 11.5, weight: 700, fill: AMBER })}

    <rect x="888" y="546" width="240" height="116" rx="8" fill="#f8fafc" stroke="${LINE}"/>
    ${t(904, 569, "Modular bolted vs. welded", { size: 12.5, weight: 700, fill: INK })}
    ${t(904, 589, "Welded steel: hot-work permit +", { size: 11.5, fill: MUTED })}
    ${t(904, 606, "field zinc/paint touch-up.", { size: 11.5, fill: MUTED })}
    ${t(904, 626, "FRP & clamp kits: cold hand-tool", { size: 11.5, weight: 600, fill: TEAL })}
    ${t(904, 643, "assembly; resin-seal cut FRP ends.", { size: 11.5, weight: 600, fill: TEAL })}
  `;

  return frame(
    "Industrial Handrail Systems: Functional Sub-Types, Stiffness & Base Reactions",
    "Separate graspable handrails from edge guardrails, then size posts, spacing and bases for the governing code",
    leftPanel + rightPanel,
    "Schematic · not to scale. Deflections computed by fixed-base cantilever + simple-span Timoshenko model (lib/handrailMaterialComparison.ts)."
  );
}

// Figure 2: FRP square vs round connection, top-mount vs side-mount & kit architecture for /products/frp-handrail-systems
function frpHandrailConfigurations() {
  const card = (x, title, sub, content, headerBg, headerColor) => `
    <rect x="${x}" y="116" width="352" height="564" rx="10" fill="#ffffff" stroke="${LINE}" stroke-width="1.5"/>
    <rect x="${x}" y="116" width="352" height="56" rx="10" fill="${headerBg}"/>
    <rect x="${x}" y="160" width="352" height="12" fill="${headerBg}"/>
    ${t(x + 18, 141, title, { size: 15, weight: 700, fill: headerColor })}
    ${t(x + 18, 160, sub, { size: 12, fill: MUTED })}
    ${content}
  `;

  // Card 1: Square vs Round Joint Architecture
  const c1 = card(
    52,
    "1. Square vs. Round Joint Architecture",
    "Catalog profiles & connection hardware",
    `
      <!-- Square internal splice diagram -->
      ${t(70, 198, "Square system (50 x 50 x 6.4 mm)", { size: 13, weight: 700, fill: INK })}
      <rect x="70" y="212" width="132" height="32" fill="#fde68a" stroke="${AMBER}" stroke-width="1.8"/>
      <rect x="210" y="212" width="132" height="32" fill="#fde68a" stroke="${AMBER}" stroke-width="1.8"/>
      <!-- Internal 38x38x6.4 insert splice -->
      <rect x="158" y="218" width="96" height="20" fill="${TEAL_L}" stroke="${TEAL}" stroke-width="1.6" stroke-dasharray="4 2"/>
      <circle cx="178" cy="228" r="3" fill="${INK}"/>
      <circle cx="234" cy="228" r="3" fill="${INK}"/>
      ${t(70, 263, "Internal 38 x 38 x 6.4 mm insert splice,", { size: 11.5, fill: MUTED })}
      ${t(70, 279, "bonded + pinned; 39°-180° stair connector.", { size: 11.5, fill: MUTED })}

      <line x1="70" y1="300" x2="386" y2="300" stroke="${LINE}"/>

      <!-- Round BMC molded tee diagram -->
      ${t(70, 324, "Round system (50 x 5 mm notation)", { size: 13, weight: 700, fill: INK })}
      <rect x="70" y="344" width="312" height="24" rx="10" fill="#fde68a" stroke="${AMBER}" stroke-width="1.8"/>
      <rect x="214" y="368" width="24" height="74" rx="8" fill="#fde68a" stroke="${AMBER}" stroke-width="1.8"/>
      <!-- Molded BMC Tee collar -->
      <path d="M186 338 H266 V374 H244 V402 H208 V374 H186 Z" fill="${TEAL_L}" stroke="${TEAL}" stroke-width="2"/>
      <circle cx="198" cy="356" r="2.8" fill="${INK}"/>
      <circle cx="254" cy="356" r="2.8" fill="${INK}"/>
      <circle cx="226" cy="390" r="2.8" fill="${INK}"/>
      ${t(70, 462, "Molded BMC tee, elbow, cross & foot base", { size: 11.5, fill: MUTED })}
      ${t(70, 478, "with M5 x 55 screws + structural adhesive.", { size: 11.5, fill: MUTED })}

      <rect x="70" y="502" width="316" height="158" rx="8" fill="${AMBER_BG}" stroke="#fcd34d"/>
      ${t(84, 524, "Field-cut & cold-bolted rule", { size: 12.5, weight: 700, fill: AMBER })}
      ${t(84, 544, "• Zero welding or hot-work permits on site", { size: 11.5, fill: INK })}
      ${t(84, 563, "• Cut with carbide/diamond blade + dust hood", { size: 11.5, fill: INK })}
      ${t(84, 582, "• Coat every cut & hole with vinyl ester resin", { size: 11.5, fill: INK })}
      ${t(84, 601, "• Cure bonding adhesive before loading rail", { size: 11.5, fill: INK })}
      ${t(84, 622, "• Do not mix square & round parts off-BOM", { size: 11.5, weight: 600, fill: AMBER })}
    `,
    TEAL_BG,
    TEAL
  );

  // Card 2: Top-Mount vs Side-Mount Post Fixing
  const c2 = card(
    424,
    "2. Top-Mount vs. Side-Mount Fixing",
    "Deck clearance, edge distance & load path",
    `
      <!-- Top-mount foot base -->
      ${t(442, 198, "A. Top-mounted foot base (concrete / flange)", { size: 12.5, weight: 700, fill: INK })}
      <rect x="454" y="302" width="290" height="36" fill="${STEEL_L}" stroke="${STEEL}" stroke-width="1.5"/>
      ${t(646, 325, "Concrete curb or beam flange", { size: 11.5, fill: STEEL, anchor: "middle" })}
      <rect x="514" y="210" width="16" height="92" fill="#fde68a" stroke="${AMBER}" stroke-width="1.6"/>
      <rect x="492" y="288" width="60" height="14" rx="2" fill="${TEAL}" stroke="${INK}" stroke-width="1"/>
      <line x1="502" y1="284" x2="502" y2="328" stroke="${INK}" stroke-width="2.4"/>
      <line x1="542" y1="284" x2="542" y2="328" stroke="${INK}" stroke-width="2.4"/>
      ${dim(454, 354, 502, 354, "edge dist.", 0, 15)}
      ${t(574, 242, "Check slab edge distance &", { size: 11.5, fill: MUTED })}
      ${t(574, 258, "embedment (ASTM E488 4x", { size: 11.5, fill: MUTED })}
      ${t(574, 274, "in concrete per UFGS).", { size: 11.5, fill: MUTED })}

      <line x1="442" y1="384" x2="758" y2="384" stroke="${LINE}"/>

      <!-- Side-mount fascia on stringer web -->
      ${t(442, 408, "B. Side-mounted post (channel / I-beam web)", { size: 12.5, weight: 700, fill: INK })}
      <!-- Grating deck -->
      <rect x="514" y="484" width="230" height="14" fill="${TEAL}" rx="1"/>
      ${t(634, 476, "Full clear walkway width preserved", { size: 11.5, weight: 700, fill: TEAL, anchor: "middle" })}
      <!-- Channel stringer -->
      <path d="M514 498 H554 V506 H524 V566 H554 V574 H514 Z" fill="${STEEL}" stroke="${INK}" stroke-width="1"/>
      <!-- Side-mounted FRP post -->
      <rect x="494" y="422" width="18" height="156" fill="#fde68a" stroke="${AMBER}" stroke-width="1.6"/>
      <!-- Two vertical bolts through web -->
      <line x1="488" y1="514" x2="532" y2="514" stroke="${INK}" stroke-width="2.6"/>
      <line x1="488" y1="556" x2="532" y2="556" stroke="${INK}" stroke-width="2.6"/>
      ${dim(474, 514, 474, 556, "d", -10, 4)}
      ${t(566, 524, "Vertical bolt spacing d", { size: 11.5, weight: 700, fill: INK })}
      ${t(566, 540, "resists M = F · H;", { size: 11.5, fill: MUTED })}
      ${t(566, 556, "backing plate / washer", { size: 11.5, fill: MUTED })}
      ${t(566, 572, "stops web pull-through.", { size: 11.5, fill: MUTED })}

      <rect x="442" y="600" width="316" height="60" rx="8" fill="#fef2f2" stroke="#fecaca"/>
      ${t(456, 622, "Critical rule: Never bolt posts to grating alone.", { size: 12, weight: 700, fill: "#991b1b" })}
      ${t(456, 642, "Posts must tie into concrete, steel or FRP beams.", { size: 11.5, fill: INK })}
    `,
    STEEL_L,
    INK
  );

  // Card 3: Three Export Supply Scopes & Environment Fit
  const c3 = card(
    796,
    "3. Export Supply Scopes & Resin Selection",
    "Match kit format and laminate to plant service",
    `
      <rect x="814" y="188" width="316" height="84" rx="8" fill="#f8fafc" stroke="${LINE}"/>
      ${t(828, 210, "Scope A · 6 m stock lengths & fittings", { size: 12.5, weight: 700, fill: INK })}
      ${t(828, 229, "Pultruded square/round tubes, kick plates,", { size: 11.5, fill: MUTED })}
      ${t(828, 246, "splices & BMC fittings for shop/site cutting.", { size: 11.5, fill: MUTED })}

      <rect x="814" y="284" width="316" height="92" rx="8" fill="${TEAL_BG}" stroke="${TEAL_L}"/>
      ${t(828, 306, "Scope B · Cut-and-drilled marked run kits", { size: 12.5, weight: 700, fill: TEAL })}
      ${t(828, 325, "Pre-cut rails/posts, drilled holes & hardware", { size: 11.5, fill: INK })}
      ${t(828, 342, "part-marked to approved layout BOM for fast", { size: 11.5, fill: INK })}
      ${t(828, 359, "bolted assembly without hot-work permits.", { size: 11.5, weight: 600, fill: TEAL })}

      <rect x="814" y="388" width="316" height="84" rx="8" fill="#f8fafc" stroke="${LINE}"/>
      ${t(828, 410, "Scope C · Coordinated access package", { size: 12.5, weight: 700, fill: INK })}
      ${t(828, 429, "Handrails shipped with F1-STRUX framing,", { size: 11.5, fill: MUTED })}
      ${t(828, 446, "F1-GRID grating, clips, treads & fixed ladders.", { size: 11.5, fill: MUTED })}

      <line x1="814" y1="488" x2="1130" y2="488" stroke="${LINE}"/>
      ${t(814, 512, "Laminate & hardware by exposure:", { size: 13, weight: 700, fill: INK })}
      ${t(814, 535, "• Outdoor / water: E23 Iso-PE + UV veil + 316SS", { size: 11.5, fill: INK })}
      ${t(814, 556, "• Acid / chlorine: Vinyl ester + C-veil + 316SS/C276", { size: 11.5, fill: INK })}
      ${t(814, 577, "• Substation / HV: E23 FRP + non-metallic fasteners", { size: 11.5, fill: INK })}
      ${t(814, 598, "• Fire-rated zones: FR formulation; ASTM E84 or", { size: 11.5, fill: INK })}
      ${t(824, 615, "UL 94 report confirmed per specified order", { size: 11.5, fill: MUTED })}
      ${t(814, 644, "Lead time: 4-8 weeks (confirmed with BOM)", { size: 11.5, weight: 700, fill: TEAL })}
    `,
    AMBER_BG,
    AMBER
  );

  return frame(
    "FRP Industrial Handrail Systems: Joint Types, Post Mounting & Supply Kits",
    "Configure square or round tubes, base fixings, resin matrices and marked bolted kits on one approved BOM",
    c1 + c2 + c3,
    "Schematic · not to scale. Final tube dimensions, splice details, fasteners and anchor design are governed by the approved project drawing."
  );
}

const outputs = [
  ["public/images/covers/technology/industrial-handrail-systems-overview.webp", industrialHandrailOverview()],
  ["public/images/products/frp-handrail-systems/frp-industrial-handrail-configurations-mounting.webp", frpHandrailConfigurations()],
];

for (const [out, svg] of outputs) {
  mkdirSync(dirname(out), { recursive: true });
  const info = await sharp(Buffer.from(svg), { density: 144 })
    .resize(W, H)
    .webp({ quality: 84, effort: 6 })
    .toFile(out);
  console.log(`${out}: ${info.width}x${info.height}, ${info.size} bytes`);
}
