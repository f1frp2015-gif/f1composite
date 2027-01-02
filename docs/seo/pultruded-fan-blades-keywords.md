# Pultruded FRP fan blades and small rotor blades: keywords (2027-01-01)

Page: `/products/pultruded-frp-fan-blades`. Primary query: **pultruded fan blades**.
Owner request 2027-01-01: a specialist page for the pultrusion of small blades and cooling tower fan blades.

Search Console, 92 days to 2026-12-30: no query containing "fan", "airfoil", "aerofoil", "rotor" or "vawt" reached the site (one long-tail impression for "fiberglass fan manufacturers"), and "blade" queries (10 impressions) were all wind-blade spar-cap terms. "Cooling tower" queries (207 impressions, 0 clicks) all land on `/applications/frp-cooling-tower-profiles` and are about tower structures, so the new page takes nothing from an existing page. No volume tool was used; clusters come from the SERP and from public supplier pages. Review in Search Console after four to six weeks.

| Tier | Cluster | Terms | Placement |
|---|---|---|---|
| 1 | A. Head | pultruded fan blades, pultruded FRP fan blades, FRP fan blades | Title, H1, URL, intro, first FAQ |
| 1 | B. Cooling tower | cooling tower fan blades, FRP cooling tower fan blades, fiberglass fan blades for cooling tower, air-cooled heat exchanger fan blades | Description, header, blade-types table, cooling-tower FAQ |
| 2 | C. Section | hollow airfoil profile, pultruded airfoil, airfoil pultrusion, FRP airfoil section, constant-chord blade | Section-design block, Figure 4, mass table |
| 2 | D. Small rotors | pultruded wind turbine blades, small wind turbine blades, vertical axis wind turbine blades, straight VAWT blades | Blade-types table, guide sections, wind FAQ |
| 2 | E. Comparison | pultruded vs molded fan blades, FRP vs aluminum fan blades, constant chord vs twisted blade | Figure 3, constant-section section, cooling-tower FAQ |
| 3 | F. Engineering | fan tip speed, blade root centrifugal force, blade mass per meter, fan blade balancing, blade natural frequency | Speed and root-pull tables, root and dynamics section |
| 3 | G. Commercial | custom fan blade manufacturer, fan blade profile supplier, replacement cooling tower fan blades, blade die, MOQ | Header facts, supply steps, quote block, FAQ |

Competing terms left elsewhere: "wind turbine blade panels" and spar caps (`/products/wind-turbine-blade-panels`), "FRP cooling tower" and tower structure (`/applications/frp-cooling-tower-profiles`), aerofoil louver and sunshade blades (`/products/frp-facade-panels`), "custom pultruded profiles" (`/products/custom-pultruded-profiles`).

## Evidence rules
- F1 holds no blade die: the die master (833 dies) has no blade or airfoil section. The page offers a custom section to the maker's drawing and says there is no stock blade.
- No F1 blade has been fatigue tested, rated on a fan or certified on a turbine. The page states no efficiency, noise, fatigue life, temperature rating or balance grade.
- Published figures (blade lengths, fan diameters, laminate shares, coupon strengths, the 12 to 13% energy penalty) are quoted from NREL/CP-500-27506, NREL/SR-500-25949, two Strongwell case studies and a Cofimco data sheet, and are labelled as those organizations' results.
- The mass, rotor-speed and root-pull tables are calculated in `lib/bladeSection.ts` (NACA 4415 reference outline, 1.9 g/cm³) and tested in `scripts/pultruded-fan-blades-page.test.mjs`.
- API 661 / ISO 13706 tip-speed and blade-temperature clauses could not be read from the standard, so no figure from them is printed.
- IEC 61400-2:2013 is cited for its published scope only; ISO 21940-11, ASTM D3917 and D4385 reuse source entries already checked for other specialist pages.
- Section envelope (600 x 300 mm), wall range, lengths, MOQ, lead times and die cost come from `content/data/company.ts` and the custom pultruded profiles page.
- Figures are F1's own schematics (`scripts/covers/draw-pultruded-fan-blade-figures.mjs`). No supplier photo is used.

## Open points for the owner
- A photo of a real pultruded blade section would strengthen the page; none owned by the group was found.
- Whether finished blades (with root fitting and tip cap) should ever be offered, and through which fan maker.
