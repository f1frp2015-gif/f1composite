import type { BlogPost } from "./blogPosts";
import { moqText, supplyTerms, weeks } from "./company";

/**
 * Two deep technical/comparison articles added 2026-12-26:
 * - wood-vs-fiberglass-shovel (material comparison; OEM handle-blank boundary)
 * - ballistic-resistance-composites-guide (physics & standards; non-armor boundary)
 */
export const expansionBlogPosts: BlogPost[] = [
  {
    slug: "wood-vs-fiberglass-shovel",
    title: "Wood vs Fiberglass Shovel Handles: Strength, Shock, Safety & Life",
    seoTitle: "Wood vs Fiberglass Shovel Handle: Strength, Shock & Safety",
    answerBox:
      "Choose a fiberglass shovel handle for wet sites, outdoor fleet storage, consistent bending strength without knots, splinter-free handling, and reduced conductivity near damp soil (when clean and dry). Choose straight-grained ash or hickory wood for lower upfront price, natural vibration damping, comfortable grip in cold weather, and easy field re-handling. Hardware-store fiberglass handles are not ASTM F711-certified live-line electrical tools.",
    category: "Materials Guide",
    date: "2026-12-26",
    updatedAt: "2026-12-26",
    readTime: "10 min",
    excerpt:
      "Compare wood (ash/hickory), pultruded fiberglass and steel shovel handles on flexural consistency, moisture cycling, shock damping, splintering, electrical nuance, repairability and OEM pultruded handle-blank options.",
    authorName: "Haifeng Gong, Ph.D.",
    authorType: "Person",
    authorRole: "R&D Lead for composite materials, pultrusion process development and standards",
    reviewedBy: "F1 Composite engineering team",
    standards: ["ASTM F711", "EN 13706", "ASTM D790", "ASTM D2584"],
    coverImage: "/images/covers/blog/wood-vs-fiberglass-shovel-handle.svg",
    coverAlt:
      "Cross-section comparison diagram of ash or hickory wood, hollow fiberglass tube, and core-reinforced pultruded fiberglass shovel handles",
    coverNote: "Schematic",
    coverImageFit: "contain",
    supportingImage: "/images/covers/blog/bendable-fiberglass-rod-bend-radius-strain.webp",
    supportingAlt: "Diagram illustrating bending strain mechanics in a pultruded fiberglass rod for general composite context",
    supportingImageFit: "contain",
    supportingCaption: "Pultruded glass fibers carry axial bending stress consistently end to end; handle core geometry governs resistance to socket crushing.",
    highlights: [
      "Continuous-fiber pultruded fiberglass handles eliminate natural defects such as knots, pith and grain run-out that cause sudden snapping in low-grade hardwood.",
      "Wood is hygroscopic: repeated wet-dry cycles swell the ferrule socket, loosen rivets and promote rot, while fiberglass does not absorb water, swell or rot.",
      "Fiberglass handles are not all alike: thin hollow tubes feel harsh and can crush at the collar; thick-wall, pullwound or foam/solid-core pultrusions resist prying far better.",
      "Neither consumer fiberglass nor wet wood is rated as a live-line insulated tool; ASTM F711 applies specifically to tested utility FRP-plastic hot-stick poles.",
    ],
    ogDescription:
      "Compare wood vs fiberglass shovel handles: bending strength, moisture rot, shock damping, splinter risk, electrical nuance, UV aging and repairability.",
    ogChips: ["Ash vs pultruded FRP", "Moisture & shock", "ASTM F711 nuance"],
    relatedLinks: [
      { label: "Solid fiberglass round rods (Ø6–50 mm)", href: "/products/fiberglass-structural-shapes/frp-rod" },
      { label: "Pultruded fiberglass round tubes", href: "/products/fiberglass-structural-shapes/frp-tube" },
      { label: "Custom pultrusions for OEM blanks", href: "/products/custom-pultruded-profiles" },
      { label: "FRP vs steel, aluminum, timber and concrete", href: "/technology/frp-vs-traditional-materials" },
      { label: "Aluminum vs fiberglass ladder comparison", href: "/technology/aluminum-vs-fiberglass-ladder" },
    ],
    sourceLinks: [
      { label: "USDA Forest Products Laboratory: Wood Handbook (moisture and mechanical properties)", href: "https://research.fs.usda.gov/treesearch/62200" },
      { label: "ASTM F711: Fiberglass-Reinforced Plastic (FRP) Rod and Tube Used in Live Line Tools", href: "https://store.astm.org/standards/f711" },
      { label: "ASTM D790: Flexural Properties of Unreinforced and Reinforced Plastics", href: "https://store.astm.org/standards/d790" },
      { label: "Strongwell: Fiberglass vs wood tool handle comparison", href: "https://www.strongwell.com/blog/" },
    ],
    faq: {
      title: "Wood vs fiberglass shovel questions",
      items: [
        {
          question: "Which lasts longer: a wood or fiberglass shovel handle?",
          answer:
            "In wet soil, outdoor truck beds and commercial landscaping fleets, a thick-wall pultruded fiberglass handle usually lasts longer because it does not rot, swell, shrink or splinter when left out in the rain. Indoors with periodic linseed-oil care, straight-grained ash or hickory can serve for decades, and a broken wood shaft can be replaced without scrapping the blade.",
        },
        {
          question: "Are fiberglass shovel handles stronger than hickory or ash?",
          answer:
            "Consistency favors fiberglass: pultruded glass roving runs straight from end to end with no knots or grain run-out, while wood varies sharply by species, moisture content and grain slope. However, a cheap thin-walled hollow fiberglass handle can kink or crush inside the shovel socket under hard prying; core design and wall thickness matter as much as the word fiberglass.",
        },
        {
          question: "Is a fiberglass shovel safe around buried electrical lines?",
          answer:
            "Fiberglass is electrically non-conductive when clean, dry and free of conductive dust or carbon fibers, whereas wet or soiled wood conducts unpredictably. Even so, a retail fiberglass shovel is NOT tested or certified as a live-line insulated tool under ASTM F711. Always locate buried utilities before digging and follow utility-company clearance rules.",
        },
        {
          question: "Does wood absorb more shock than fiberglass?",
          answer:
            "Straight-grained hardwood naturally damps sharp vibration when a blade strikes rock or roots. Hollow, stiff fiberglass handles transmit more ring to the user's hands, whereas solid-core, foam-filled or composite-sleeved handles with rubberized grips damp vibration closer to wood.",
        },
        {
          question: "What causes fiberglass handles to itch or splinter over time?",
          answer:
            "UV exposure degrades the outer resin layer if the handle lacks a UV-stabilized coating or polyester surfacing veil, exposing tiny glass fibers on the surface (often called fiber bloom). Wash-down, light sanding and a fresh exterior coating (such as polyurethane or exterior paint) restore the barrier; wear gloves and dust protection if sanding.",
        },
        {
          question: "Does F1 Composite sell finished shovels?",
          answer:
            `No. F1 Composite does not manufacture or retail finished hand shovels. We supply pultruded fiberglass solid rods, round tubes and custom handle-blank profiles to tool manufacturers and OEMs, with a minimum order of ${moqText} and standard production lead time of ${weeks(supplyTerms.catalogLeadTimeWeeks)}.`,
        },
      ],
    },
    content: `Compare a shovel handle in a hardware aisle and the sticker usually offers three choices: ash or hickory wood, yellow or orange fiberglass, or coated steel. The label rarely explains what actually changes inside the shaft when you pry against compacted clay, leave the tool in a wet truck bed, hit a buried root, or dig near damp utility trenches.

F1 Composite does not sell retail shovels. We manufacture pultruded fiberglass rods, tubes and custom profile blanks, so this engineering comparison strips out retail branding and evaluates how wood, pultruded fiberglass and tubular steel behave mechanically, environmentally and economically.

## Side-by-side comparison: wood vs fiberglass vs steel handles

| Factor | Straight-grain wood (ash / hickory) | Pultruded fiberglass (E-glass / thermoset) | Tubular steel handle |
| --- | --- | --- | --- |
| Typical bending consistency | Variable; knots, pith and sloping grain reduce strength sharply | High; continuous longitudinal rovings run full length | High; uniform wall, prone to dent-triggered buckling |
| Moisture & rot | Hygroscopic; absorbs water, swells, loosens at socket, rots | Impervious to rot, mildew, swelling and shrinking | Rusts if paint or plating chips at the collar |
| Shock & vibration damping | High natural damping in dry straight grain | Low in thin hollow tubes; improved with foam/wood core or rubber grip | Low; transmits sharp impact directly to wrists and elbows |
| Failure mode | Abrupt snap with sharp jagged splinters | Delamination, cracking or fiber brooming rather than spear-like splinters | Permanent bend/kink without springing back |
| Electrical behavior | Insulates slightly when bone dry; conducts unpredictably when wet or dirty | Non-conductive when clean, dry and coated (not an ASTM F711 live-line tool unless tested) | Full electrical conductor |
| UV / aging maintenance | Needs dry storage and periodic linseed oil | UV-stabilized resin or veil prevents fiber bloom; coat if faded | Touch up chips to stop rust |
| Cold-weather bare-hand feel | Warmest and least slippery without gloves | Cool unless rubber-sleeved | Coldest; rapid heat loss |
| Field repairability | High; re-handle easily with a replacement wooden shaft | Low; usually replaced as a full handle assembly or tool | Low; bent tubing loses alignment |
| Typical fleet cost pattern | Lowest upfront; higher breakage/replacement in wet outdoor fleets | Higher upfront; lower weather-rot attrition across seasons | Mid-to-high; heavy fatigue load |

## Why pultrusion architecture matters more than the word "fiberglass"

Two fiberglass handles can look identical on the outside and perform completely differently in the dirt. Inside the shaft, buyers and OEM toolmakers encounter three distinct pultruded constructions:

1. **Hollow single-wall E-glass tube:** Lightest and cheapest to run. Good for rakes and snow shovels, but prone to localized crushing or ovalization right where the steel shovel ferrule rivets clamp the shaft during heavy prying.
2. **Foam-filled or polymer-core pultruded tube:** Adds internal hoop support against collar crushing and cuts vibration resonance without adding the mass of a solid bar. Common in contractor-grade round-point shovels.
3. **Solid pultruded rod or thick-wall wood/hybrid core:** Highest prying stiffness and impact resistance for post-hole diggers, trenching spades and pry bars, at noticeably higher mass and material cost.

Ask an OEM supplier for **wall thickness, glass content (ASTM D2584), flexural strength and modulus (ASTM D790), surfacing veil type, and rivet-bearing reinforcement at the ferrule zone** rather than judging a handle only by color.

## Moisture, rot and the loose-head problem

The single most common failure on commercial landscaping and civil crews is moisture cycling at the blade socket rather than mid-shaft fracture. Wood swells in rain and shrinks in summer sun, opening a gap around the ferrule rivets. Dirt and water wick into the end grain, accelerating decay right at the highest bending-moment point.

Pultruded fiberglass eliminates hygroscopic swelling and biological decay. Even when stored flat in a damp flatbed or hose-washed daily, the shaft dimensions hold steady so the ferrule fit remains tight.

## Electrical safety: the ASTM F711 reality check

Marketing copy often claims fiberglass shovels are "insulated" or "dielectric." Engineers and safety managers should draw a sharp line:

- **Relative advantage:** Clean, dry E-glass/thermoset fiberglass is a far poorer conductor than wet hardwood or bare steel.
- **Hard limitation:** Standard commercial shovels are **not** certified live-line tools. Only poles and handles manufactured and periodically tested to standards such as **ASTM F711** (Fiberglass-Reinforced Plastic Rod and Tube Used in Live Line Tools) carry formal dielectric qualification, and surface dirt, damp mud or micro-cracks (fiber bloom) destroy surface resistivity.

For work near buried electrical conduits or energized lines, always complete utility locates, follow safe-digging clearances and use employer-approved insulated equipment where required.

## Which handle fits which job?

| User / duty | Best choice | Why |
| --- | --- | --- |
| Homeowner, dry garage storage, occasional digging | Wood (ash or hickory) | Lowest cost, warm grip, comfortable damping, easy to re-handle |
| Landscaping, drainage or concrete crew (wet outdoor storage) | Heavy-wall / core-reinforced fiberglass | No rot, no swelling at rivets, fewer sudden splinter breaks |
| Utility / trenching near buried lines | Core-reinforced fiberglass + formal locate procedure | Lower risk than conductive steel or damp wood; never treat as a hot stick |
| Heavy demolition prying in rocky clay | Thick-wall solid-core fiberglass or forged solid-shank tool | Thin hollow fiberglass crushes at the socket |
| Cold-climate carpentry or bare-hand gardening | Wood (or rubber-sleeved fiberglass) | Bare resin/glass feels colder than hardwood |

## Sourcing OEM pultruded handle blanks

If you are a tool manufacturer developing a fiberglass handle line, review standard [solid fiberglass round rods](/products/fiberglass-structural-shapes/frp-rod), [pultruded round tubes](/products/fiberglass-structural-shapes/frp-tube) or [custom pultruded profiles](/products/custom-pultruded-profiles) (such as oval or D-grip cross-sections). F1 supplies uncut or cut-to-length pultruded blanks—not finished retail shovels—with a minimum order of ${moqText}.`,
  },
  {
    slug: "ballistic-resistance-composites-guide",
    title: "Ballistic Resistance in Composites: Physics, V50, Steel vs FRP & Standards",
    seoTitle: "Ballistic Resistance: Physics, V50 & Standards Cross-Walk",
    answerBox:
      "Ballistic resistance measures how a barrier absorbs a projectile's kinetic energy (KE = ½mv²) without perforation or hazardous rear-face spall. Steel defeats rounds via ductile plastic flow, ceramics shatter hard cores, and woven FRP, aramid or UHMWPE laminates absorb energy through progressive delamination and yarn tension. F1 Composite does not supply certified ballistic armor; this guide explains the physics and compares UL 752, NIJ 0101.07 / 0108.01, EN 1522/1523 and STANAG 2920.",
    category: "Material Science",
    date: "2026-12-26",
    updatedAt: "2026-12-26",
    readTime: "12 min",
    excerpt:
      "Engineering primer on ballistic resistance: kinetic energy and momentum equations, penetration-defeat mechanisms across steel, ceramic, fiberglass, aramid and UHMWPE, V50 ballistic limit, and how UL 752, NIJ, EN 1522 and STANAG 2920 compare.",
    authorName: "Haifeng Gong, Ph.D.",
    authorType: "Person",
    authorRole: "R&D Lead for composite materials, pultrusion process development and standards",
    reviewedBy: "F1 Composite engineering team",
    standards: ["UL 752", "NIJ 0108.01", "NIJ 0101.07", "EN 1522", "STANAG 2920"],
    coverImage: "/images/covers/blog/ballistic-resistance-ke-standards.svg",
    coverAlt:
      "Computed kinetic energy chart across UL 752 Levels 1 to 8 alongside steel versus woven fiberglass defeat mechanisms and V50 vs zero-penetration notes",
    coverNote: "Schematic",
    coverImageFit: "contain",
    supportingImage: "/images/covers/blog/frp-material-forms.webp",
    supportingAlt: "Overview of fiber-reinforced composite forms contrasting woven fabrics and unidirectional pultrusion",
    supportingImageFit: "contain",
    supportingCaption: "Fiber architecture decides failure mode: high-interlaminar-bond unidirectional pultrusions are structural parts, whereas woven armor laminates are engineered to delaminate progressively.",
    highlights: [
      "Doubling projectile velocity quadruples kinetic energy (KE = ½mv²), which is why light, fast rifle rounds defeat barriers designed only for heavier handgun rounds.",
      "Composite ballistic resistance relies on controlled delamination and transverse fiber strain—the exact opposite of high-interlaminar-bond structural pultrusion.",
      "V50 measures the velocity where 50% of impacts perforate a material (common for military fragment screening); architectural standards like UL 752 require zero penetration and no hazardous spall across the entire framed assembly.",
      "F1 Composite supplies structural pultruded FRP profiles and plates for industrial construction—not UL 752, NIJ or EN 1522 certified ballistic armor.",
    ],
    ogDescription:
      "Understand ballistic resistance in FRP, aramid, UHMWPE, steel and ceramics: KE = ½mv², defeat mechanisms, V50 limits and UL 752 vs NIJ vs EN 1522 standards.",
    ogChips: ["KE = ½mv² physics", "V50 vs no-penetration", "UL 752 / NIJ / EN 1522"],
    relatedLinks: [
      { label: "Architectural fiberglass ballistic panels guide", href: "/technology/fiberglass-ballistic-panels" },
      { label: "Low-velocity impact test: FRP vs steel, aluminum & wood", href: "/resources/blog/frp-impact-resistance-vs-steel-aluminum" },
      { label: "Non-ballistic solid 12.7 mm pultruded FRP plate", href: "/products/thick-pultruded-fiberglass-plate" },
      { label: "FRP vs steel, aluminum, timber and concrete", href: "/technology/frp-vs-traditional-materials" },
    ],
    sourceLinks: [
      { label: "UL 752: Standard for Bullet-Resisting Equipment", href: "https://www.shopulstandards.com/ProductDetail.aspx?productId=UL752" },
      { label: "NIJ Standard 0101.07: Ballistic Resistance of Body Armor (US DOJ / OJP)", href: "https://nij.ojp.gov/topics/articles/specification-nij-ballistic-resistance-body-armor" },
      { label: "NIJ Standard 0108.01: Ballistic Resistant Protective Materials", href: "https://www.ojp.gov/pdffiles1/nij/099859.pdf" },
      { label: "CEN: EN 1522 / EN 1523 Bullet Resistance for Windows, Doors and Shutters", href: "https://standards.cencenelec.eu/" },
    ],
    faq: {
      title: "Ballistic resistance questions",
      items: [
        {
          question: "What is the difference between ballistic resistance and impact resistance?",
          answer:
            "Low-velocity impact (such as a dropped tool, forklift bump or hurricane debris at 10–35 m/s) loads a member over milliseconds so the whole beam or panel bends. Ballistic impact (300–1,000+ m/s) finishes in microseconds right around the bullet diameter before global bending starts, so localized shear, wave propagation, core blunting and delamination govern.",
        },
        {
          question: "What does V50 mean in ballistic testing?",
          answer:
            "V50 is the statistical impact velocity at which a projectile has a 50% probability of completely perforating the test panel and a 50% probability of being stopped. It is widely used in STANAG 2920 and material R&D because it lets engineers compare laminates cleanly per unit areal density (kg/m²). It is not a guarantee of zero penetration at that speed.",
        },
        {
          question: "Why does velocity matter more than bullet weight?",
          answer:
            "Kinetic energy scales linearly with mass (m) but quadratically with velocity (v): KE = ½mv². A 55-grain (3.56 g) 5.56 mm rifle bullet at 3,080 ft/s (939 m/s) carries roughly 1,570 J—more energy than a 240-grain (15.6 g) .44 Magnum handgun bullet at 1,350 ft/s (411 m/s, ~1,317 J)—and concentrates that energy onto a smaller tip area.",
        },
        {
          question: "Can standard pultruded FRP sheets be used as bullet-resistant panels?",
          answer:
            "No. Structural pultruded sheets align most fibers in one direction for bending stiffness and carry no ballistic certification. Real fiberglass ballistic panels use tightly controlled woven roving stacks cured under high pressure specifically to delaminate and trap projectiles. Never substitute a structural FRP plate for a UL 752 or NIJ-listed panel.",
        },
        {
          question: "Are UL 752, NIJ 0108.01 and EN 1522 ratings interchangeable?",
          answer:
            "No. Although several levels test similar calibers, projectile construction (soft-point vs full metal jacket vs steel-core AP), velocity tolerances, shot counts, spacing, distance, environmental conditioning and spall/splinter criteria differ. Specify the exact standard, edition and threat level accepted by the project authority.",
        },
        {
          question: "Does F1 Composite supply ballistic-resistant armor?",
          answer:
            "No. F1 Composite manufactures structural pultruded FRP profiles, grating, window frames and rebar for industrial and building construction. We publish this guide to clarify how ballistic resistance differs from structural FRP engineering and to direct security specifiers toward certified armor testing.",
        },
      ],
    },
    content: `**Ballistic resistance** is frequently confused with ordinary impact strength or toughness. A thick structural plate that shrugs off a dropped wrench can still be perforated effortlessly by a small rifle projectile because the two events operate in completely different time scales and stress regimes.

> **Product boundary:** F1 Composite does **not** manufacture, test or sell UL 752, NIJ or EN 1522 certified ballistic armor. This article is an educational engineering reference explaining ballistic physics, material defeat mechanisms and international test standards. For architectural wall-panel assemblies specifically, see our separate guide to [fiberglass ballistic panels](/technology/fiberglass-ballistic-panels).

## Why ballistic impact behaves differently from low-velocity impact

In a typical structural impact test—such as a dropped weight or [3-point bending drop test](/resources/blog/frp-impact-resistance-vs-steel-aluminum)—the event lasts several milliseconds, giving flexural stress waves time to travel to the supports so the entire beam bends and springs back.

At handgun or rifle velocities (**300 to 1,000+ m/s**), the event is dominated by localized microsecond mechanics:

- **Kinetic energy** governs the total work the barrier must absorb: \`KE = ½ m v²\`, where *m* is projectile mass (kg) and *v* is impact velocity (m/s). Doubling velocity multiplies energy **fourfold**.
- **Momentum** (\`p = m v\`) drives shock impulse into frames, hinges, fasteners and anchor bolts.
- **Sectional density & core hardness** govern penetration: a hard, narrow steel-core rifle round focuses kinetic energy onto a tiny circle of fibers or steel, defeating barriers designed to deform soft lead handgun cores.

To put those numbers in perspective: a **124-grain (8.0 g) 9 mm FMJ** at 1,175 ft/s (358 m/s) delivers roughly **515 J**, while a **55-grain (3.6 g) 5.56 mm rifle round** at 3,080 ft/s (939 m/s) carries roughly **1,570 J**—more than three times the energy with less than half the mass.

## How five material families stop a projectile

| Material family | Primary defeat mechanism | Multi-hit behavior | Spall / ricochet behavior | Trade-offs |
| --- | --- | --- | --- | --- |
| High-hardness steel (AR500 / RHA) | Ductile plastic flow + projectile shatter | Strong | High ricochet and bullet-fragment spall unless lined | Very heavy; rusts unless coated |
| Ceramic strike face + composite backing | Hard ceramic shatters AP core; backing traps fragments | Drops near prior crack unless tiled | Backing captures rear fragments | Light vs AP rifle threats; brittle handling |
| Woven E-glass / S-2 glass armor panel | Controlled interlaminar delamination + yarn tension | Good outside delaminated zone | Traps bullet in delaminated plies; low ricochet | Thicker than aramid/UHMWPE for equal rating |
| Aramid (e.g. Kevlar / Twaron) | High-tenacity transverse stress wave + fiber catching | Good for handguns & fragments | Low ricochet | Higher material cost; UV/moisture sensitive |
| Pressed UHMWPE | Ultra-high specific strength + localized drawing/melt | Strong vs FMJ; needs ceramic for steel-core AP | Low | Very low weight (< 1.0 g/cm³); low heat ceiling |
| Standard pultruded FRP sheet *(not armor)* | Uncertified: unidirectional fibers split along the pull axis | Not rated | Projectile + glass/resin debris risk | Structural liners and framing only |

## Understanding V50 vs V0 (no-penetration) criteria

Engineers reading test reports encounter two distinct pass/fail languages:

1. **V50 ballistic limit (statistical screening):** Used in defense fragment testing (for example STANAG 2920) to estimate the velocity where half of impacts completely perforate a target and half are stopped. Great for comparing areal density (**kg/m²**) across resin/fiber recipes, but **never** a design rating for human protection by itself.
2. **V0 / zero-penetration compliance tests:** Used by architectural and protective standards (UL 752, NIJ 0108.01, EN 1522/1523). A specified number of rounds at controlled velocity bands and shot spacings must be stopped with **zero complete penetration**—and, for architectural rooms, **no hazardous interior spall**.

## International ballistic standard cross-walk

| Standard | Jurisdiction / sector | What is tested | Pass basis | Threat classes |
| --- | --- | --- | --- | --- |
| UL 752 | North America (buildings) | Complete wall, door, window, counter assemblies | Zero penetration + no hazardous interior spall | Levels 1–8 (handgun to multi-shot 7.62 mm); 9–10 for AP / .50 BMG |
| NIJ 0108.01 | United States (materials) | Rigid plates, flexible panels, shields | Zero penetration at specified velocity & shot count | Types I–IIIA (handgun), III (7.62 mm), IV (.30-06 AP) |
| NIJ 0101.07 | United States (body armor) | Personal vests & hard inserts | Zero penetration + ≤ 44 mm backface deformation | HG1–HG2 (handgun), RF1–RF3 (rifle) |
| EN 1522 / 1523 | Europe (fenestration/doors) | Complete windows, doors, shutters & blinds | Complete assembly rating; S (splinter) or NS (no splinter) | FB1–FB7 (.22 LR to 7.62 mm AP) + FSG shotgun |
| STANAG 2920 | NATO / defense | Material coupons with fragment-simulating projectiles | V50 velocity (m/s) at defined areal density | Continuous velocity metric, not fixed levels |

## What engineers should check before writing a specification

- **Name the exact threat, not a generic label:** "Bulletproof" or "ballistic grade" is unenforceable. Specify standard, edition, threat level, shot count, splinter/spall rule and temperature/moisture conditioning.
- **Test the full assembly, not a loose swatch:** Fasteners, mullions, seam battens and frame anchors often fail before the panel center.
- **Separate structural FRP from armor:** When an industrial site needs corrosion-resistant platforms, grating, framing or [12.7 mm solid structural plates](/products/thick-pultruded-fiberglass-plate), standard pultrusion excels. Where ballistic protection is legally or contractually required, procure directly from a supplier holding third-party test reports covering the exact offered assembly.`,
  },
];
