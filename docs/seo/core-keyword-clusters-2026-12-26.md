# Core FRP keyword clusters: Bedford benchmark and page plan (2026-12-26)

Target terms from the owner: pultruded frp, pultrusions, reinforced plastics, fiberglass channel, frp ladder, frp products, frp stairs, frp angle, frp platform. Benchmark: bedfordreinforced.com (PROForms structural shapes, ReadyLadder, ReadyStair, ReadyPlatform, ReadyRail).

## Search Console baseline (2026-09-24 to 2026-12-24, sc-domain:f1composite.com)

| Query | Ranking URL before this change | Impr. | Avg pos. | Problem |
|---|---|---|---|---|
| pultruded frp | `/technology` 45.1, `/pultruded-frp-profiles` 21.6 | 72 | — | Split between an index page and the hub |
| pultrusions / frp pultrusions | `/technology` 38–48 | ~35 | — | Only the technology index ranks |
| reinforced plastics | `/resources/blog/fiberglass-reinforced-plastic` | 136 | 37.4 | Article never names the wider family |
| fiberglass channel / frp channel | `/products/fiberglass-structural-shapes/frp-channel` | 56 / 41 | 44 / 42 | Right page, weak relevance for stair and ladder uses |
| frp ladder | only `frp ladder full form` → `/what-is-frp` | 87 | 9.2 | `/products/frp-ladders` had 2 impressions in 90 days |
| frp products | `/what-is-frp` | 83 | 31.9 | `/products/product-lines` had ~15 impressions; no body copy for the term |
| frp stairs | `/products/frp-access-platforms-stairs` | 52 | 17.9 | One page carrying two head terms |
| frp angle | `/products/fiberglass-structural-shapes/frp-angle` | 43 | 35.6 | Title led with "fiberglass angle" only |
| frp platform | `/applications/frp-chemical-plant-platforms` 36.3 and `/products/frp-access-platforms-stairs` 35.6 | 49 + 45 | 36 | Two pages split the term |

## Ownership after this change

| Cluster | Owner URL | Primary query | Intent | Change |
|---|---|---|---|---|
| Pultruded FRP / pultrusions | `/pultruded-frp-profiles` | pultruded FRP profiles (unchanged) | Commercial | Title adds "Pultrusions"; FAQ "What are pultrusions?"; paragraph on profiles vs finished access systems; `/technology` links to the hub |
| Reinforced plastics | `/resources/blog/fiberglass-reinforced-plastic` | fiberglass reinforced plastic (unchanged) | Informational | New section and table "Reinforced plastics: the wider family" (GFRP, CFRP, AFRP, BFRP, short-fiber thermoplastics; thermoset vs thermoplastic; continuous vs short fiber); description names reinforced plastics |
| Fiberglass channel | `/products/fiberglass-structural-shapes/frp-channel` | fiberglass channel (unchanged) | Commercial | Paragraph on stair stringers and access-structure rails, links to FRP stairs; title unchanged |
| FRP angle | `/products/fiberglass-structural-shapes/frp-angle` | fiberglass angle (unchanged) | Commercial | Title "Fiberglass Angle (FRP Angle)"; access-structure uses; FAQs on FRP vs steel angle and stair/ladder/platform uses |
| FRP ladder | `/products/frp-ladders` | fiberglass fixed ladder (unchanged) | Commercial | Title "FRP Ladders: …"; ladder-type disambiguation table (fixed, caged, safety system, walk-through, cable ladder, portable); OSHA / ISO 14122-4 / AS 1657 rule cards from `lib/accessGeometry.ts`; FAQ "What does FRP ladder mean?" |
| FRP stairs | `/products/frp-stairs` (new) | FRP stairs | Commercial | Five stair types, stair layouts by rise from `lib/frpStairLayout.ts` (each row passes OSHA 1910.25(c), EN ISO 14122-3 and AS 1657, tested), parts table, five-code rule matrix, FRP-or-steel section, FAQ, RFQ |
| FRP platform | `/products/frp-access-platforms-stairs` | FRP access platforms and stairs (unchanged) | Commercial | Title leads with "FRP Platforms"; FAQ "What is an FRP platform?"; hands stair-only intent to `/products/frp-stairs` |
| FRP products | `/products/product-lines` | FRP products (was "F1 Composite product lines", a 15-impression page; owner-requested) | Commercial navigational | New "FRP products by what you are building" table; header copy names FRP products; `/what-is-frp` and the hub link to it |

`/applications/frp-chemical-plant-platforms` keeps the scene term "FRP chemical plant platforms"; it already links to the platforms page.

## Where we beat Bedford, and where we do not

- Bedford product pages are brochures for pre-engineered kits (ReadyStair, ReadyLadder, ReadyPlatform) with few numbers on the page. Our pages publish computed, tested data: stair layouts by rise across three codes, ladder rule cards with clauses, 7 structural shape families with sizes, weights and section properties, span tables and calculators.
- Bedford has a longer domain history, US manufacturing and quick-ship kits. We do not claim stock, quick ship, OSHA-compliant kits or design responsibility. Copy stays inside the existing compliance boundary: compliance belongs to the finished, anchored structure.

## Rules kept

- Traffic pages (GSC impressions in 90 days) only had titles/descriptions reworded, paragraphs, FAQs, tables and links added. No slug, H1 template or primary-query change except `/products/product-lines`, done at the owner's request.
- Every supporting page in `seoQueryTargets.ts` links back to its owner inside `<main>` (`npm run check:owner-links`).
