// node scripts/covers/draw-priority-5-figures.mjs
// Original engineering schematics (1200x750 WebP) for the 5 priority SEO clusters:
//   1. covers/blog/large-diameter-frp-pipe-processes.webp
//   2. covers/blog/large-diameter-frp-pipe-burial-joints.webp
//   3. covers/blog/phenolic-industrial-applications-map.webp
//   4. products/grating/bunnings-floor-tile-vs-spanning-frp-grating.webp
//   5. products/pultrusion-carbon-fiber/cfrp-laminate-matrix-architecture.webp
//   6. products/grating/catwalk-grating-panel-layout-detailing.webp
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import sharp from "sharp";

const W = 1200, H = 750;
const TEAL = "#0f766e", TEAL_L = "#cfe8e4", TEAL_BG = "#eef7f5";
const INK = "#1f2a30", MUTED = "#5e6d75", LINE = "#d5d9dc";
const AMBER = "#b45309", AMBER_L = "#fef3c7", AMBER_BG = "#fffbeb";
const STEEL = "#64748b", STEEL_L = "#e2e8f0";
const CARBON = "#1e293b", CARBON_M = "#334155";
const font = `font-family="DM Sans, Helvetica, Arial, sans-serif"`;

const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const t = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" ${font} font-size="${o.size ?? 14}" font-weight="${o.weight ?? 400}" fill="${o.fill ?? INK}"${o.anchor ? ` text-anchor="${o.anchor}"` : ""}>${esc(s)}</text>`;
const leader = (x1, y1, x2, y2, color = MUTED) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.4"/><circle cx="${x2}" cy="${y2}" r="3.2" fill="${color}"/>`;
const dim = (x1, y1, x2, y2, label, dx = 0, dy = -8) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="1.4" marker-start="url(#d)" marker-end="url(#d)"/>${label ? t((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, label, { size: 13, weight: 600, anchor: "middle" }) : ""}`;

function frame(heading, sub, body, footer) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <marker id="d" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="${INK}"/></marker>
    <marker id="a" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L8 4.5L0 9Z" fill="${AMBER}"/></marker>
    <marker id="t" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L8 4.5L0 9Z" fill="${TEAL}"/></marker>
  </defs>
  <rect width="100%" height="100%" fill="#ffffff"/>
  <rect x="60" y="38" width="5" height="48" rx="2" fill="${TEAL}"/>
  ${t(78, 56, heading, { size: 20, weight: 700, fill: INK })}
  ${t(78, 80, sub, { size: 15, fill: MUTED })}
  <line x1="60" y1="104" x2="1140" y2="104" stroke="${LINE}"/>
  ${body}
  <line x1="60" y1="696" x2="1140" y2="696" stroke="${LINE}"/>
  ${t(60, 722, footer, { size: 13, fill: MUTED })}
</svg>`;
}

// ── 1. Large-Diameter Fiberglass Pipe vs Pultruded Structural Tube ──────────
function pipeProcesses() {
  const card = (x, title, badge, ringSvg, specs, color, bg) => `
    <rect x="${x}" y="124" width="344" height="550" rx="10" fill="#ffffff" stroke="${LINE}" stroke-width="1.5"/>
    <rect x="${x}" y="124" width="344" height="62" rx="10" fill="${bg}"/>
    <rect x="${x}" y="174" width="344" height="12" fill="${bg}"/>
    ${t(x + 20, 152, title, { size: 16, weight: 700, fill: color })}
    ${t(x + 20, 174, badge, { size: 13, weight: 600, fill: MUTED })}
    ${ringSvg}
    <line x1="${x + 20}" y1="444" x2="${x + 324}" y2="444" stroke="${LINE}"/>
    ${specs.map(([k, v], idx) => `
      ${t(x + 20, 472 + idx * 40, k, { size: 12, weight: 700, fill: MUTED })}
      ${t(x + 20, 490 + idx * 40, v, { size: 13.5, weight: 500, fill: INK })}
    `).join("")}
  `;

  // Card 1: Filament-wound FRP pipe
  const fwRing = `
    <circle cx="232" cy="312" r="96" fill="${STEEL_L}" stroke="${STEEL}" stroke-width="2"/>
    <circle cx="232" cy="312" r="82" fill="#cbd5e1" stroke="${INK}" stroke-width="1.5" stroke-dasharray="6 4"/>
    <circle cx="232" cy="312" r="72" fill="${AMBER_L}" stroke="${AMBER}" stroke-width="2"/>
    <circle cx="232" cy="312" r="65" fill="#ffffff" stroke="${AMBER}" stroke-width="1.5"/>
    ${t(232, 308, "DN300–DN3000+", { size: 14, weight: 700, anchor: "middle" })}
    ${t(232, 327, "12 to 120+ in", { size: 12, fill: MUTED, anchor: "middle" })}
    ${leader(136, 224, 166, 246, STEEL)}${t(78, 220, "±55° helical / hoop", { size: 12, weight: 600, fill: INK })}
    ${leader(318, 404, 282, 366, AMBER)}${t(266, 422, "resin-rich C-veil liner", { size: 12, weight: 600, fill: AMBER })}
  `;

  // Card 2: Centrifugally cast sand-core GRP pipe
  const ccRing = `
    <circle cx="600" cy="312" r="96" fill="#cbd5e1" stroke="${STEEL}" stroke-width="2"/>
    <circle cx="600" cy="312" r="88" fill="#fef3c7" stroke="${AMBER}" stroke-width="1.5"/>
    <circle cx="600" cy="312" r="68" fill="#cbd5e1" stroke="${STEEL}" stroke-width="1.5"/>
    <circle cx="600" cy="312" r="62" fill="#ffffff" stroke="${INK}" stroke-width="1.5"/>
    ${[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
      const a = (deg * Math.PI) / 180;
      return `<circle cx="${(600 + 78 * Math.cos(a)).toFixed(1)}" cy="${(312 + 78 * Math.sin(a)).toFixed(1)}" r="2.3" fill="${AMBER}"/>`;
    }).join("")}
    ${t(600, 308, "DN300–DN4000", { size: 14, weight: 700, anchor: "middle" })}
    ${t(600, 327, "SN 2500–10000", { size: 12, fill: MUTED, anchor: "middle" })}
    ${leader(508, 214, 544, 256, AMBER)}${t(446, 208, "silica sand core (high I)", { size: 12, weight: 600, fill: AMBER })}
    ${leader(668, 404, 646, 374, STEEL)}${t(568, 422, "chopped glass skins", { size: 12, weight: 600, fill: INK })}
  `;

  // Card 3: Pultruded structural round tube (F1 process)
  const pulRing = `
    <circle cx="968" cy="306" r="68" fill="${TEAL_L}" stroke="${TEAL}" stroke-width="3"/>
    <circle cx="968" cy="306" r="52" fill="#ffffff" stroke="${TEAL}" stroke-width="2"/>
    ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
      const a = (deg * Math.PI) / 180;
      return `<circle cx="${(968 + 60 * Math.cos(a)).toFixed(1)}" cy="${(306 + 60 * Math.sin(a)).toFixed(1)}" r="2" fill="${TEAL}"/>`;
    }).join("")}
    ${t(968, 303, "CHS 25–150 mm", { size: 12.5, weight: 700, fill: TEAL, anchor: "middle" })}
    ${t(968, 320, "1 to 6 in OD", { size: 11.5, fill: MUTED, anchor: "middle" })}
    ${leader(890, 218, 922, 258, TEAL)}${t(818, 212, "0° axial roving + mat", { size: 12, weight: 600, fill: TEAL })}
    <rect x="836" y="392" width="264" height="36" rx="6" fill="${TEAL_BG}" stroke="${TEAL}" stroke-opacity="0.35"/>
    ${t(968, 415, "F1 Composite manufacturing scope", { size: 12.5, weight: 700, fill: TEAL, anchor: "middle" })}
  `;

  const body =
    card(60, "1. Filament-Wound FRP Pipe", "Mandrel-wound pressure & chemical lines", fwRing, [
      ["FIBER PATH & LOAD", "Helical (±55°) & hoop (90°) for internal pressure"],
      ["KEY STANDARDS", "AWWA C950 · ASTM D2996 / D3517 · ISO 10639"],
      ["TYPICAL DUTY", "Desalination intakes, trunklines, headers, risers"],
      ["F1 SUPPLY STATUS", "Not made by F1 (specialist winding plants)"],
    ], INK, "#f1f5f9") +
    card(428, "2. Centrifugally Cast GRP Pipe", "Spun glass-resin-sand high-stiffness pipe", ccRing, [
      ["WALL ARCHITECTURE", "Glass skins + polymer-sand core boosts wall t³"],
      ["KEY STANDARDS", "ASTM D3262 / D3754 · ISO 10467 · EN 14364"],
      ["TYPICAL DUTY", "Deep-burial gravity sewers, culverts, jacking"],
      ["F1 SUPPLY STATUS", "Not made by F1 (centrifugal pipe plants)"],
    ], AMBER, AMBER_BG) +
    card(796, "3. Pultruded Structural Tube", "Heated-die constant hollow section", pulRing, [
      ["FIBER PATH & LOAD", "0° longitudinal roving for bending & axial load"],
      ["KEY STANDARDS", "EN 13706 E23 (tubes) · UL 2515 / NEMA TC 14"],
      ["TYPICAL DUTY", "Handrails, masts, pipe-rack walkways & conduit"],
      ["F1 SUPPLY STATUS", "Supplied by F1 (catalog CHS & custom dies)"],
    ], TEAL, TEAL_BG);

  return frame(
    "COMPOSITE PIPE PROCESSES VS PULTRUDED STRUCTURAL TUBING",
    "Why DN300–DN4000 pressure and sewer pipes use winding or casting, while pultrusion serves structural frames",
    body,
    "Original schematic; wall thicknesses not to scale. Match pipe or tube standard to internal pressure, burial stiffness or structural load.",
  );
}

// ── 2. Large-Diameter FRP Pipe Burial Mechanics & Field Joints ──────────────
function pipeBurialAndJoints() {
  const body = `
    ${t(60, 138, "A. Buried flexible-pipe ring mechanics (AWWA M45)", { size: 16, weight: 700, fill: INK })}
    <rect x="60" y="154" width="510" height="516" rx="10" fill="#f8fafb" stroke="${LINE}"/>
    <!-- Trench & backfill -->
    <rect x="92" y="186" width="446" height="254" rx="6" fill="#eef2f6" stroke="${STEEL}" stroke-dasharray="5 4"/>
    ${t(315, 206, "Native trench wall + compacted haunch & sidefill (modulus E')", { size: 13, weight: 600, fill: MUTED, anchor: "middle" })}
    <!-- Top earth + live load arrows -->
    ${t(315, 228, "Earth + live load (Wc + WL)", { size: 12.5, weight: 700, fill: AMBER, anchor: "middle" })}
    ${[235, 288, 342, 395].map((ax) => `<line x1="${ax}" y1="234" x2="${ax}" y2="262" stroke="${AMBER}" stroke-width="2.2" marker-end="url(#a)"/>`).join("")}
    <!-- Ovalized flexible pipe -->
    <ellipse cx="315" cy="340" rx="90" ry="70" fill="#ffffff" stroke="${TEAL}" stroke-width="8"/>
    <circle cx="315" cy="340" r="80" fill="none" stroke="${MUTED}" stroke-width="1.3" stroke-dasharray="4 4"/>
    <!-- Passive side soil arrows -->
    ${[320, 340, 360].map((ay) => `
      <line x1="176" y1="${ay}" x2="216" y2="${ay}" stroke="${TEAL}" stroke-width="2.2" marker-end="url(#t)"/>
      <line x1="454" y1="${ay}" x2="414" y2="${ay}" stroke="${TEAL}" stroke-width="2.2" marker-end="url(#t)"/>
    `).join("")}
    ${t(104, 336, "soil passive", { size: 12, weight: 600, fill: TEAL })}
    ${t(104, 352, "support E'", { size: 12, weight: 600, fill: TEAL })}
    ${t(315, 338, "Δy / D ≤ 5%", { size: 15, weight: 700, fill: INK, anchor: "middle" })}
    ${t(315, 358, "long-term ring check", { size: 12, fill: MUTED, anchor: "middle" })}
    <!-- Bedding -->
    <rect x="150" y="414" width="330" height="20" fill="${TEAL_L}" stroke="${TEAL}" stroke-width="1"/>
    ${t(315, 429, "Compacted granular bedding zone (bedding constant K)", { size: 12, weight: 600, fill: TEAL, anchor: "middle" })}

    <!-- Equations box -->
    <rect x="86" y="458" width="458" height="190" rx="8" fill="#ffffff" stroke="${LINE}"/>
    ${t(106, 486, "Stiffness classes & unit conversion:", { size: 14, weight: 700, fill: TEAL })}
    ${t(106, 512, "• ISO / EN Nominal Ring Stiffness:  SN = E · I / D³  (N/m²)", { size: 13.5, weight: 600 })}
    ${t(106, 536, "  Standard classes: SN 1250 · SN 2500 · SN 5000 · SN 10000", { size: 13, fill: MUTED })}
    ${t(106, 564, "• ASTM D2412 Pipe Stiffness:  PS = F / Δy ≈ 6.72 · E · I / r³  (psi)", { size: 13.5, weight: 600 })}
    ${t(106, 588, "  Conversion:  SN 2500 ≈ 18 psi  |  SN 5000 ≈ 36 psi  |  SN 10000 ≈ 72 psi", { size: 13, fill: AMBER, weight: 600 })}
    ${t(106, 618, "• Modified Iowa burial check:  Δy ≈ (DL·K·W·r³) / (E·I + 0.061·E'·r³)", { size: 13, fill: INK })}
    ${t(106, 638, "  Soil modulus E' commonly supplies 70–90% of ring resistance.", { size: 12.5, fill: MUTED })}

    ${t(604, 138, "B. Common large-diameter FRP pipe joints", { size: 16, weight: 700, fill: INK })}

    <!-- Joint 1: Double-gasket bell & spigot -->
    <rect x="604" y="154" width="536" height="160" rx="10" fill="#ffffff" stroke="${LINE}"/>
    ${t(626, 180, "1. Double-gasket bell & spigot (with field test port)", { size: 14.5, weight: 700, fill: TEAL })}
    <rect x="628" y="232" width="210" height="20" fill="${TEAL_L}" stroke="${TEAL}" stroke-width="1.8"/>
    <path d="M810 216 H980 V236 H838 V232 H810 Z" fill="#cbd5e1" stroke="${STEEL}" stroke-width="1.8"/>
    <circle cx="868" cy="233" r="5" fill="${INK}"/>
    <circle cx="922" cy="233" r="5" fill="${INK}"/>
    <line x1="895" y1="206" x2="895" y2="232" stroke="${AMBER}" stroke-width="2"/>
    ${t(895, 201, "hydro-test port", { size: 11.5, weight: 700, fill: AMBER, anchor: "middle" })}
    ${t(626, 276, "• Fast push-on trench assembly; angular deflection 0.5°–2° per joint.", { size: 13, fill: INK })}
    ${t(626, 297, "• Unrestrained axially: requires concrete thrust blocks at bends/tees.", { size: 13, fill: MUTED })}

    <!-- Joint 2: Butt-and-strap wet lay-up -->
    <rect x="604" y="332" width="536" height="160" rx="10" fill="#ffffff" stroke="${LINE}"/>
    ${t(626, 360, "2. Butt-and-strap laminated joint (axially restrained)", { size: 14.5, weight: 700, fill: INK })}
    <rect x="628" y="400" width="176" height="20" fill="${TEAL_L}" stroke="${TEAL}" stroke-width="1.8"/>
    <rect x="810" y="400" width="176" height="20" fill="${TEAL_L}" stroke="${TEAL}" stroke-width="1.8"/>
    <path d="M748 388 L768 382 H846 L866 388 V400 H748 Z" fill="${AMBER_L}" stroke="${AMBER}" stroke-width="1.8"/>
    ${t(807, 376, "tapered glass/resin overwrap", { size: 11.5, weight: 600, fill: AMBER, anchor: "middle" })}
    ${t(626, 446, "• Transfers axial pressure thrust across bends without thrust blocks.", { size: 13, fill: INK })}
    ${t(626, 468, "• Used on above-ground chemical headers, scrubbers & offshore risers.", { size: 13, fill: MUTED })}

    <!-- Joint 3: Flush FWC sleeve for jacking / microtunneling -->
    <rect x="604" y="510" width="536" height="160" rx="10" fill="#ffffff" stroke="${LINE}"/>
    ${t(626, 538, "3. Flush FWC / stainless collar joint (jacking & microtunneling)", { size: 14.5, weight: 700, fill: INK })}
    <rect x="628" y="576" width="174" height="24" fill="#cbd5e1" stroke="${STEEL}" stroke-width="1.8"/>
    <rect x="812" y="576" width="174" height="24" fill="#cbd5e1" stroke="${STEEL}" stroke-width="1.8"/>
    <rect x="766" y="570" width="82" height="10" fill="${CARBON_M}"/>
    <rect x="804" y="576" width="8" height="24" fill="${AMBER}"/>
    ${t(807, 563, "flush OD collar + packer ring", { size: 11.5, weight: 600, fill: INK, anchor: "middle" })}
    ${t(626, 624, "• Zero external bell projection lowers skin friction during pipe jacking.", { size: 13, fill: INK })}
    ${t(626, 646, "• Thick sand-filled wall carries high axial jacking thrust loads.", { size: 13, fill: MUTED })}
  `;

  return frame(
    "LARGE-DIAMETER FRP PIPE: BURIAL STIFFNESS & JOINT SYSTEMS",
    "Why soil embedment modulus E' and joint restraint govern buried and above-ground FRP pipeline design",
    body,
    "Original engineering diagram; proportions illustrative. Design buried flexible FRP pipe to AWWA M45, ISO 10639 or project geotechnical data.",
  );
}

// ── 3. Phenolic Resin Synthesis & Industrial Applications Map ───────────────
function phenolicApplicationsMap() {
  const box = (x, y, w, h, title, lines, accent, bg) => `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${bg}" stroke="${accent}" stroke-width="1.5"/>
    ${t(x + 16, y + 26, title, { size: 14.5, weight: 700, fill: accent })}
    ${lines.map((l, idx) => t(x + 16, y + 50 + idx * 22, l, { size: 13, fill: INK })).join("")}
  `;

  const body = `
    <!-- Top precursor node -->
    <rect x="380" y="124" width="440" height="64" rx="10" fill="#f8fafb" stroke="${INK}" stroke-width="1.8"/>
    ${t(600, 151, "Phenol (C₆H₅OH) + Formaldehyde (CH₂O)", { size: 16, weight: 700, anchor: "middle" })}
    ${t(600, 173, "Step-growth polycondensation · molar F:P ratio + catalyst pH split the family", { size: 12.5, fill: MUTED, anchor: "middle" })}

    <!-- Split arrows -->
    <path d="M490 188 V212 H300 V236" fill="none" stroke="${TEAL}" stroke-width="2.2" marker-end="url(#t)"/>
    <path d="M710 188 V212 H900 V236" fill="none" stroke="${AMBER}" stroke-width="2.2" marker-end="url(#a)"/>

    <!-- Left branch: Resoles -->
    ${box(60, 242, 490, 148, "RESOLE ROUTE  (F:P > 1.0 · Alkaline catalyst)", [
      "• Liquid aqueous or alcohol solution with active –CH₂OH groups",
      "• Self-cures with heat or acid catalyst (releases H₂O vapor)",
      "• High char yield (50–60%), LOI ~35–55%, ultra-low smoke",
      "• Primary matrix for FRP composites, prepregs & laminates",
    ], TEAL, TEAL_BG)}

    <!-- Right branch: Novolacs -->
    ${box(650, 242, 490, 148, "NOVOLAC ROUTE  (F:P < 1.0 · Acid catalyst)", [
      "• Solid thermoplastic flakes/powder lacking methylol bridges",
      "• Stable in storage; cross-links when heated with HMTA (hexa)",
      "• High dimensional stability, heat resistance & hardness",
      "• Epoxy-novolac (EPN) backbone boosts vinyl ester HDT",
    ], AMBER, AMBER_BG)}

    <!-- Downstream arrows -->
    <line x1="305" y1="390" x2="305" y2="424" stroke="${TEAL}" stroke-width="2" marker-end="url(#t)"/>
    <line x1="895" y1="390" x2="895" y2="424" stroke="${AMBER}" stroke-width="2" marker-end="url(#a)"/>

    <!-- Resole downstream cards -->
    <rect x="60" y="432" width="490" height="242" rx="10" fill="#ffffff" stroke="${TEAL}" stroke-width="1.5"/>
    ${t(80, 460, "Where resole phenolics are specified", { size: 15, weight: 700, fill: TEAL })}
    ${t(80, 490, "1. Rail & tunnel FRP profiles (EN 45545-2 HL2/HL3, NFPA 130)", { size: 13.5, weight: 600 })}
    ${t(96, 510, "Interior panels, cable ducts, barriers & third-rail shields", { size: 12.5, fill: MUTED })}
    ${t(80, 540, "2. Offshore & marine grating (IMO FTP Code / USCG PFM 2-98)", { size: 13.5, weight: 600 })}
    ${t(96, 560, "Escape walkways & muster decks needing low-smoke char integrity", { size: 12.5, fill: MUTED })}
    ${t(80, 590, "3. High-pressure NEMA laminates & aerospace prepregs", { size: 13.5, weight: 600 })}
    ${t(96, 610, "NEMA XX/CE/LE paper/cotton electrical sheet & cabin honeycomb", { size: 12.5, fill: MUTED })}
    <rect x="80" y="628" width="450" height="32" rx="5" fill="${TEAL_BG}"/>
    ${t(305, 649, "F1 scope: project-qualified phenolic pultrusion review per drawing", { size: 12.5, weight: 700, fill: TEAL, anchor: "middle" })}

    <!-- Novolac downstream cards -->
    <rect x="650" y="432" width="490" height="242" rx="10" fill="#ffffff" stroke="${AMBER}" stroke-width="1.5"/>
    ${t(670, 460, "Where novolac & modified phenolics are used", { size: 15, weight: 700, fill: AMBER })}
    ${t(670, 490, "1. Friction & abrasive binders", { size: 13.5, weight: 600 })}
    ${t(686, 510, "Automotive brake pads, clutch facings & bonded grinding wheels", { size: 12.5, fill: MUTED })}
    ${t(670, 540, "2. Foundry sand cores & compression molding (Bakelite PF)", { size: 13.5, weight: 600 })}
    ${t(686, 560, "Shell-molding coated sand, switchgear housings & pot handles", { size: 12.5, fill: MUTED })}
    ${t(670, 590, "3. Novolac epoxy vinyl ester (high-temp corrosion FRP)", { size: 13.5, weight: 600 })}
    ${t(686, 610, "Addition-curable pultrusion resin for hot flue gas & strong acids", { size: 12.5, fill: MUTED })}
    <rect x="670" y="628" width="450" height="32" rx="5" fill="${AMBER_BG}"/>
    ${t(895, 649, "Note: strong alkalis (NaOH, pH > 10) attack pure phenolic networks", { size: 12.5, weight: 700, fill: AMBER, anchor: "middle" })}
  `;

  return frame(
    "PHENOLIC RESIN FAMILY: RESOLE VS NOVOLAC CHEMISTRY & USES",
    "How formaldehyde-to-phenol stoichiometry separates FRP fire-smoke laminates from molding and friction grades",
    body,
    "Original chemistry & application diagram. Fire, smoke and chemical ratings apply only to a tested laminate configuration.",
  );
}

// ── 4. Bunnings Retail Floor Tile vs Spanning Structural FRP Grating ────────
function bunningsVsSpanningGrating() {
  const body = `
    <!-- Left panel: Retail ground-supported plastic floor tile -->
    <rect x="60" y="126" width="510" height="546" rx="10" fill="#ffffff" stroke="${LINE}" stroke-width="1.5"/>
    <rect x="60" y="126" width="510" height="58" rx="10" fill="#f1f5f9"/>
    <rect x="60" y="172" width="510" height="12" fill="#f1f5f9"/>
    ${t(84, 152, "A. Retail Modular Floor Panel (Ground-Supported)", { size: 16, weight: 700, fill: INK })}
    ${t(84, 173, "Example: recycled plastic utility floor tile (1200 × 400 × 40 mm)", { size: 13, fill: MUTED })}

    <!-- Ground-supported diagram -->
    <rect x="96" y="294" width="438" height="44" fill="#cbd5e1" stroke="${STEEL}" stroke-width="1.5"/>
    ${t(315, 321, "Prepared continuous flat base (concrete slab / compacted gravel)", { size: 12.5, weight: 600, fill: INK, anchor: "middle" })}
    <!-- Plastic tile sitting flat -->
    <rect x="136" y="268" width="358" height="26" fill="#475569" stroke="${INK}" stroke-width="1.5"/>
    ${Array.from({ length: 14 }, (_, i) => `<rect x="${146 + i * 25}" y="268" width="12" height="18" fill="#ffffff"/>`).join("")}
    <!-- Foot / load arrow -->
    <line x1="315" y1="214" x2="315" y2="262" stroke="${INK}" stroke-width="2.2" marker-end="url(#d)"/>
    ${t(315, 204, "Load passes straight into the ground below", { size: 13, weight: 600, fill: INK, anchor: "middle" })}
    ${dim(136, 362, 494, 362, "Zero clear span — continuous base support required", 0, 20)}

    <!-- Warning callout -->
    <rect x="88" y="404" width="454" height="244" rx="8" fill="${AMBER_BG}" stroke="${AMBER}" stroke-opacity="0.4"/>
    ${t(108, 432, "When hardware-store floor panels fit:", { size: 14, weight: 700, fill: AMBER })}
    ${t(108, 458, "• Shed floors, garage mats & utility pads on a flat slab.", { size: 13.5 })}
    ${t(108, 482, "• Immediate 1–4 piece local pickup for domestic DIY jobs.", { size: 13.5 })}
    ${t(108, 518, "Where they do NOT substitute for FRP grating:", { size: 14, weight: 700, fill: INK })}
    ${t(108, 544, "• Open spans between bearers, trenches, pits or elevated platforms.", { size: 13.5 })}
    ${t(108, 568, "• Industrial walkways governed by AS 1657 load & deflection checks.", { size: 13.5 })}
    ${t(108, 592, "• Wet/oily ramps needing AS 4586 P4/P5 or R11–R13 gritted slip data.", { size: 13.5 })}
    ${t(108, 616, "• Chemical washdown, marine salt spray or corrosive plant fumes.", { size: 13.5 })}

    <!-- Right panel: Structural spanning FRP grating -->
    <rect x="630" y="126" width="510" height="546" rx="10" fill="#ffffff" stroke="${TEAL}" stroke-width="1.8"/>
    <rect x="630" y="126" width="510" height="58" rx="10" fill="${TEAL_BG}"/>
    <rect x="630" y="172" width="510" height="12" fill="${TEAL_BG}"/>
    ${t(654, 152, "B. Structural FRP Grating Panel (Clear-Span Deck)", { size: 16, weight: 700, fill: TEAL })}
    ${t(654, 173, "Moulded mesh or pultruded I/T-bar (1220 × 2440 or 1220 × 3660 mm)", { size: 13, fill: MUTED })}

    <!-- Spanning grating diagram -->
    <!-- Two steel/FRP bearers -->
    ${[696, 1036].map((bx) => `
      <rect x="${bx}" y="294" width="44" height="8" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
      <rect x="${bx + 17}" y="302" width="10" height="44" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
      <rect x="${bx}" y="346" width="44" height="8" fill="${STEEL}" stroke="${INK}" stroke-width="1.2"/>
    `).join("")}
    <!-- Spanning FRP grating -->
    <rect x="692" y="268" width="392" height="26" fill="${TEAL}" stroke="${INK}" stroke-width="1.5"/>
    ${Array.from({ length: 14 }, (_, i) => `<rect x="${706 + i * 27}" y="268" width="11" height="26" fill="#eef7f5"/>`).join("")}
    <!-- M-clips -->
    ${[718, 1058].map((cx) => `<line x1="${cx}" y1="262" x2="${cx}" y2="306" stroke="${AMBER}" stroke-width="3"/>`).join("")}
    <!-- Point load -->
    <line x1="888" y1="214" x2="888" y2="262" stroke="${TEAL}" stroke-width="2.4" marker-end="url(#t)"/>
    ${t(888, 204, "Carries bending & shear across open span L", { size: 13, weight: 700, fill: TEAL, anchor: "middle" })}
    ${dim(740, 326, 1036, 326, "Clear span L (sized by load & deflection table)", 0, -8)}
    ${t(742, 372, "≥38 mm bearing + 316SS clip", { size: 12, weight: 600, fill: AMBER, anchor: "middle" })}

    <!-- Spec summary -->
    <rect x="658" y="404" width="454" height="244" rx="8" fill="${TEAL_BG}" stroke="${TEAL}" stroke-opacity="0.35"/>
    ${t(678, 432, "Project-specified FRP grating parameters (Australia):", { size: 14, weight: 700, fill: TEAL })}
    ${t(678, 458, "• Stock sheet formats: 1220 × 2440 mm, 1220 × 3660 mm or cut plan.", { size: 13.5 })}
    ${t(678, 482, "• Common depths: 25, 30, 38 & 50 mm (38×38 square or 19×19 mini).", { size: 13.5 })}
    ${t(678, 506, "• Resins: isophthalic polyester, vinyl ester or fire-rated grades.", { size: 13.5 })}
    ${t(678, 530, "• Surface & fixings: quartz-gritted meniscus top + 316SS M/C/J clips.", { size: 13.5 })}
    ${t(678, 554, "• Design review: check span table against AS 1657 walkway actions.", { size: 13.5 })}
    ${t(678, 586, "Australian enquiry route:", { size: 13.5, weight: 700, fill: INK })}
    ${t(678, 610, "Send panel schedule & delivery postcode (QLD, NSW, VIC, WA, SA).", { size: 13, fill: MUTED })}
    ${t(678, 630, "F1 Composite is independent of Bunnings and Matrix.", { size: 12.5, fill: MUTED })}
  `;

  return frame(
    "RETAIL GROUND PANELS VS STRUCTURAL SPANNING FRP GRATING",
    "Check whether your panel sits on a continuous slab or spans open supports before comparing prices",
    body,
    "Original buying comparison diagram; not to scale. Verify retail specifications with Bunnings and project load tables with your engineer.",
  );
}

// ── 5. Pultrusion Carbon Fiber: Laminate & Surface Architecture ─────────────
function cfrpLaminateArchitecture() {
  const body = `
    ${t(60, 138, "Cross-section & surface layers of an engineered CFRP pultrusion", { size: 16, weight: 700, fill: INK })}
    <rect x="60" y="156" width="600" height="514" rx="10" fill="#f8fafb" stroke="${LINE}"/>

    <!-- Exploded laminate stack -->
    <!-- Top sacrificial peel ply (peeling up on right) -->
    <path d="M120 218 H430 Q475 218 515 184 L527 198 Q480 238 430 238 H120 Z" fill="${AMBER_L}" stroke="${AMBER}" stroke-width="1.8"/>
    ${t(275, 233, "Optional sacrificial peel-ply strip (textured bond face)", { size: 11.5, weight: 700, fill: AMBER, anchor: "middle" })}
    ${t(534, 194, "peel before", { size: 12, weight: 700, fill: AMBER })}
    ${t(534, 210, "epoxy bonding", { size: 12, weight: 700, fill: AMBER })}

    <!-- Optional stitched mat / veil -->
    <rect x="120" y="250" width="410" height="24" fill="${TEAL_L}" stroke="${TEAL}" stroke-width="1.5"/>
    ${t(325, 267, "Optional ±45°/90° stitched fabric (clamp & split resistance)", { size: 12, weight: 600, fill: TEAL, anchor: "middle" })}

    <!-- Core 0 deg unidirectional carbon tow -->
    <rect x="120" y="282" width="410" height="128" fill="${CARBON}" stroke="${INK}" stroke-width="2"/>
    ${Array.from({ length: 7 }, (_, r) =>
      Array.from({ length: 18 }, (_, c) =>
        `<circle cx="${138 + c * 22}" cy="${298 + r * 16}" r="4.2" fill="#64748b"/>`,
      ).join(""),
    ).join("")}
    <rect x="175" y="322" width="300" height="48" rx="6" fill="#0f172a" fill-opacity="0.88" stroke="#94a3b8"/>
    ${t(325, 343, "0° Continuous PAN Carbon Tow Core", { size: 14, weight: 700, fill: "#ffffff", anchor: "middle" })}
    ${t(325, 362, "60–68% fiber volume (12K / 24K / 48K tow)", { size: 12, fill: "#cbd5e1", anchor: "middle" })}

    <!-- Bottom galvanic barrier veil -->
    <rect x="120" y="418" width="410" height="24" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
    ${t(325, 435, "Optional 0.15 mm E-glass veil (galvanic isolation vs Al / steel)", { size: 12, weight: 600, fill: "#0369a1", anchor: "middle" })}

    <!-- Aluminum / steel substrate with adhesive line -->
    <rect x="120" y="450" width="410" height="20" fill="#fef3c7" stroke="${AMBER}" stroke-width="1.2" stroke-dasharray="4 3"/>
    ${t(325, 464, "Controlled structural adhesive bondline (0.2–1.0 mm)", { size: 11.5, fill: AMBER, weight: 600, anchor: "middle" })}
    <rect x="120" y="476" width="410" height="32" fill="${STEEL_L}" stroke="${STEEL}" stroke-width="1.5"/>
    ${t(325, 497, "Mating aluminium, steel, concrete or timber member", { size: 12.5, weight: 600, fill: INK, anchor: "middle" })}

    <!-- Dimensional tolerance notes -->
    <rect x="92" y="528" width="536" height="120" rx="8" fill="#ffffff" stroke="${LINE}"/>
    ${t(112, 554, "Drawing checkpoints before tooling release:", { size: 13.5, weight: 700, fill: INK })}
    ${t(112, 578, "• Specify fiber modulus class (standard ~230–240 GPa vs intermediate ~290 GPa).", { size: 12.5 })}
    ${t(112, 600, "• Define thickness, width/OD, bow/camber straightness & cut-length tolerances.", { size: 12.5 })}
    ${t(112, 622, "• Mark bonded faces (peel-ply vs sanded) and clamped/bolted end zones.", { size: 12.5 })}

    <!-- Right side: Resin matrix comparison for carbon pultrusion -->
    ${t(690, 138, "Choosing the resin matrix in CFRP pultrusion", { size: 16, weight: 700, fill: INK })}

    <rect x="690" y="156" width="450" height="162" rx="10" fill="${TEAL_BG}" stroke="${TEAL}" stroke-width="1.5"/>
    ${t(712, 184, "1. Epoxy Matrix (benchmark CFRP binder)", { size: 15, weight: 700, fill: TEAL })}
    ${t(712, 210, "• Highest interlaminar shear strength (ILSS) & fatigue life.", { size: 13 })}
    ${t(712, 232, "• Strongest wet-out on carbon sizing; minimal cure shrinkage.", { size: 13 })}
    ${t(712, 254, "• High Tg options (110–150+ °C after cure schedule).", { size: 13 })}
    ${t(712, 280, "Typical use: wind spar caps, concrete strips, robot beams, tubes.", { size: 12.5, weight: 600, fill: TEAL })}

    <rect x="690" y="334" width="450" height="160" rx="10" fill="#ffffff" stroke="${LINE}" stroke-width="1.5"/>
    ${t(712, 362, "2. Epoxy Vinyl Ester Matrix", { size: 15, weight: 700, fill: INK })}
    ${t(712, 388, "• Faster addition cure & cleaner die release than epoxy.", { size: 13 })}
    ${t(712, 410, "• Superior resistance to acids, chlorides & wet washdown.", { size: 13 })}
    ${t(712, 432, "• Good toughness (4–6% neat elongation) at lower line cost.", { size: 13 })}
    ${t(712, 458, "Typical use: chemical-process rollers, marine & corrosive struts.", { size: 12.5, weight: 600, fill: MUTED })}

    <rect x="690" y="510" width="450" height="160" rx="10" fill="#ffffff" stroke="${LINE}" stroke-width="1.5"/>
    ${t(712, 538, "3. Two-Part Polyurethane (PU) Matrix", { size: 15, weight: 700, fill: INK })}
    ${t(712, 564, "• High transverse tensile & bolt-bearing toughness.", { size: 13 })}
    ${t(712, 586, "• Injection-box processing allows high fiber volume fractions.", { size: 13 })}
    ${t(712, 608, "• Resists micro-cracking under impact and thin-wall flexing.", { size: 13 })}
    ${t(712, 634, "Typical use: thin-wall profiles, bolted frames & impact zones.", { size: 12.5, weight: 600, fill: MUTED })}
  `;

  return frame(
    "CARBON FIBER PULTRUSION: LAMINATE & MATRIX ARCHITECTURE",
    "How carbon tow grade, resin chemistry, peel-ply surfaces and glass veils are combined in a custom profile",
    body,
    "Original engineering schematic; layer thicknesses exaggerated for clarity. Properties depend on the qualified laminate report.",
  );
}

// ── 6. Fiberglass Catwalk Grating: Panel Layout & Penetration Detailing ─────
function catwalkLayoutDetailing() {
  const body = `
    ${t(60, 138, "A. Plan view: catwalk bearing-bar orientation, clips & pipe cut-out", { size: 16, weight: 700, fill: INK })}
    <rect x="60" y="156" width="660" height="514" rx="10" fill="#f8fafb" stroke="${LINE}"/>

    <!-- Top & bottom stringers in plan -->
    <rect x="100" y="210" width="580" height="28" fill="${STEEL_L}" stroke="${STEEL}" stroke-width="1.5"/>
    <rect x="100" y="452" width="580" height="28" fill="${STEEL_L}" stroke="${STEEL}" stroke-width="1.5"/>
    ${t(390, 200, "Longitudinal catwalk stringers (FRP channel / I-beam or steel)", { size: 12.5, weight: 600, fill: MUTED, anchor: "middle" })}

    <!-- Grating panel 1 & panel 2 with 3-6 mm joint -->
    <rect x="116" y="216" width="268" height="258" fill="${TEAL_BG}" stroke="${TEAL}" stroke-width="2"/>
    <rect x="392" y="216" width="272" height="258" fill="${TEAL_BG}" stroke="${TEAL}" stroke-width="2"/>

    <!-- Vertical bearing bars spanning between stringers -->
    ${Array.from({ length: 11 }, (_, i) => `<line x1="${136 + i * 23}" y1="218" x2="${136 + i * 23}" y2="472" stroke="${TEAL}" stroke-width="2" opacity="0.55"/>`).join("")}
    ${Array.from({ length: 11 }, (_, i) => `<line x1="${412 + i * 23}" y1="218" x2="${412 + i * 23}" y2="472" stroke="${TEAL}" stroke-width="2" opacity="0.55"/>`).join("")}

    <!-- Bearing bar direction arrow on panel 1 -->
    <line x1="250" y1="274" x2="250" y2="416" stroke="${INK}" stroke-width="2.6" marker-start="url(#d)" marker-end="url(#d)"/>
    <rect x="164" y="324" width="172" height="42" rx="5" fill="#ffffff" stroke="${INK}"/>
    ${t(250, 342, "BEARING BARS", { size: 12, weight: 700, anchor: "middle" })}
    ${t(250, 358, "span perpendicular to stringers", { size: 11, fill: MUTED, anchor: "middle" })}

    <!-- Pipe cutout with secondary collar on panel 2 -->
    <rect x="476" y="294" width="104" height="104" fill="#fef3c7" stroke="${AMBER}" stroke-width="2" stroke-dasharray="5 3"/>
    <circle cx="528" cy="346" r="36" fill="#ffffff" stroke="${INK}" stroke-width="2"/>
    ${t(528, 344, "Pipe Ø", { size: 12, weight: 700, anchor: "middle" })}
    ${t(528, 360, ">150 mm", { size: 11, fill: MUTED, anchor: "middle" })}
    ${leader(528, 424, 528, 398, AMBER)}
    <rect x="404" y="424" width="248" height="22" rx="4" fill="#ffffff" stroke="${AMBER}" stroke-opacity="0.45"/>
    ${t(528, 439, "trimmer kerb collar + resin-sealed cut", { size: 11.5, weight: 700, fill: AMBER, anchor: "middle" })}

    <!-- Hold-down clips (4+ per panel) -->
    ${[
      [146, 227], [354, 227], [146, 463], [354, 463],
      [422, 227], [634, 227], [422, 463], [634, 463],
      [482, 298], [574, 394],
    ].map(([cx, cy]) => `<rect x="${cx - 6}" y="${cy - 6}" width="12" height="12" rx="2" fill="${AMBER}" stroke="#ffffff" stroke-width="1.5"/>`).join("")}

    <!-- Legend & rules -->
    <rect x="92" y="506" width="596" height="142" rx="8" fill="#ffffff" stroke="${LINE}"/>
    <rect x="112" y="526" width="12" height="12" rx="2" fill="${AMBER}"/>
    ${t(132, 537, "316SS M / C clip: ≥ 4 per panel, ≤ 1,200 mm along stringers, plus around cutouts.", { size: 12.5, weight: 600 })}
    ${t(112, 564, "• Minimum bearing width on stringer flange: 38 mm (1.5 in) at every panel end.", { size: 12.5 })}
    ${t(112, 588, "• Panel-to-panel & panel-to-curb clearance: 3–6 mm gap; band open cut ends in high-traffic lanes.", { size: 12.5 })}
    ${t(112, 612, "• Seal every field cut and drilled hole with compatible catalyzed resin before wet/chemical service.", { size: 12.5 })}
    ${t(112, 636, "• Never orient pultruded I-bar cross-rods across the span — cross-rods are spacers, not beams.", { size: 12.5, weight: 700, fill: AMBER })}

    <!-- Right side: Deflection comfort & environment selector -->
    ${t(750, 138, "B. Deflection & mesh selection guide", { size: 16, weight: 700, fill: INK })}

    <rect x="750" y="156" width="390" height="238" rx="10" fill="${TEAL_BG}" stroke="${TEAL}" stroke-width="1.5"/>
    ${t(772, 184, "Why deflection governs catwalk depth", { size: 15, weight: 700, fill: TEAL })}
    ${t(772, 212, "FRP grating has high ultimate strength (~5–8×", { size: 13 })}
    ${t(772, 232, "working load) yet lower modulus than steel,", { size: 13 })}
    ${t(772, 252, "so foot bounce controls support spacing:", { size: 13 })}
    ${t(772, 282, "• Comfort target:  Δ ≤ L / 200  or  ≤ 6.4 mm (¼ in)", { size: 13, weight: 700 })}
    ${t(772, 304, "• EN ISO 14122-2:  Δ ≤ 1/200 span & ≤ 4 mm step", { size: 13, weight: 600 })}
    ${t(772, 326, "  difference between loaded & adjacent panel.", { size: 12.5, fill: MUTED })}
    ${t(772, 356, "• Concentrated check: 300 lb (1.33 kN, ASCE 7)", { size: 13, weight: 600 })}
    ${t(772, 376, "  or 1.5 kN on 200 × 200 mm pad (ISO 14122-2).", { size: 12.5, fill: MUTED })}

    <rect x="750" y="412" width="390" height="258" rx="10" fill="#ffffff" stroke="${LINE}" stroke-width="1.5"/>
    ${t(772, 440, "Match catwalk series to site duty", { size: 15, weight: 700, fill: INK })}
    ${t(772, 468, "1. Tank-top & pipe-penetrated walkways", { size: 13.5, weight: 700, fill: TEAL })}
    ${t(772, 488, "   Molded 38×38 mesh (25–38 mm), two-way span.", { size: 12.5, fill: MUTED })}
    ${t(772, 518, "2. Long conveyor & pipe-rack runs", { size: 13.5, weight: 700, fill: TEAL })}
    ${t(772, 538, "   Pultruded I-bar (30–38 mm) for wider bent spacing.", { size: 12.5, fill: MUTED })}
    ${t(772, 568, "3. Elevated catwalks over workers/equipment", { size: 13.5, weight: 700, fill: TEAL })}
    ${t(772, 588, "   19×19 mini or 13 mm mesh blocks dropped tools.", { size: 12.5, fill: MUTED })}
    ${t(772, 618, "4. Rooftop service walkways (HVAC / PV)", { size: 13.5, weight: 700, fill: TEAL })}
    ${t(772, 638, "   UV-veil molded panels on sleeper pads.", { size: 12.5, fill: MUTED })}
  `;

  return frame(
    "FIBERGLASS CATWALK GRATING: LAYOUT, CUT-OUTS & DEFLECTION",
    "Span orientation, 38 mm stringer bearing, clip spacing and pedestrian bounce criteria for elevated walkways",
    body,
    "Original layout schematic; not to scale. Final span, clip pattern and penetration framing must follow the project engineer's drawing.",
  );
}

const jobs = [
  ["public/images/covers/blog/large-diameter-frp-pipe-processes.webp", pipeProcesses],
  ["public/images/covers/blog/large-diameter-frp-pipe-burial-joints.webp", pipeBurialAndJoints],
  ["public/images/covers/blog/phenolic-industrial-applications-map.webp", phenolicApplicationsMap],
  ["public/images/products/grating/bunnings-floor-tile-vs-spanning-frp-grating.webp", bunningsVsSpanningGrating],
  ["public/images/products/pultrusion-carbon-fiber/cfrp-laminate-matrix-architecture.webp", cfrpLaminateArchitecture],
  ["public/images/products/grating/catwalk-grating-panel-layout-detailing.webp", catwalkLayoutDetailing],
];

for (const [out, fn] of jobs) {
  mkdirSync(dirname(out), { recursive: true });
  await sharp(Buffer.from(fn())).webp({ quality: 90 }).toFile(out);
  console.log("wrote", out);
}
