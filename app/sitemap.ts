import { evidenceRevision } from "@/content/data/engineeringEvidence";
import { reportVerifications, verificationPath } from "@/content/data/reportVerification";
import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/data/blogPosts";
import { blogTopics, blogLibraryUpdated, getTopicPosts } from "@/content/data/blogStrategy";
import { customProductUpdated } from "@/content/data/customProductPages";
import { carbonFiberRod } from "@/content/data/carbonFiberRod";
import { applicationPages } from "@/lib/applicationPages";
import { specialistProductIndex } from "@/content/data/pultrusionGuideIndex";
import { pultrusionGuideReviewed, dedicatedProductPages } from "@/content/data/pultrusionGuideTypes";
import { performanceReviewed } from "@/content/data/pultrudedPerformance";
import { INDEXED_DATASHEET_SLUGS, datasheetUpdated } from "@/lib/datasheetContent";
import { imagesForRoute } from "@/lib/pageImages";
import { UNIT_CONVERSION_PAGES, conversionPath, unitConversionPagesUpdated } from "@/lib/unitConversionPages";
import { pageDateFor } from "@/content/data/pageDates";

const BASE = "https://www.f1composite.com";

export function buildSitemapEntries(): MetadataRoute.Sitemap {
  const latestBlogUpdate =
    [...blogPosts]
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0]
      ?.updatedAt ?? blogLibraryUpdated;

  const blogEntries = blogPosts.map((post) => ({
    url: `${BASE}/resources/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Datasheet indexing pilot: only these sizes are indexable (lib/datasheetContent.ts).
  const datasheetEntries = INDEXED_DATASHEET_SLUGS.map((slug) => ({
    url: `${BASE}/datasheets/${slug}`,
    lastModified: datasheetUpdated(slug),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const applicationEntries = applicationPages.map((page) => ({
    url: `${BASE}/applications/${page.slug}`,
    lastModified: page.lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.78,
  }));

  // Every sitemap entry carries a real content-change date: dynamic records use
  // their own update fields, routes in content/data/pageDates.ts inherit their
  // canonical pageDates value (applied at the end), and static routes carry
  // their last substantive content modification date (never deploy time).
  const entries: MetadataRoute.Sitemap = [
    { url: `${BASE}/products/frp-grating-bunnings`, lastModified: "2026-12-06", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/fiberglass-structural-shapes/frp-rod/carbon-fiber-rod`, lastModified: carbonFiberRod.updated, changeFrequency: "monthly", priority: 0.75 },
    ...blogTopics.map((topic) => ({
      url: `${BASE}/resources/blog/topics/${topic.slug}`,
      lastModified: getTopicPosts(topic.slug).reduce((latest, post) => post.updatedAt > latest ? post.updatedAt : latest, blogLibraryUpdated),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...specialistProductIndex.filter((page) => !dedicatedProductPages.includes(page.slug)).map((page) => ({ url: `${BASE}/products/${page.slug}`, lastModified: pultrusionGuideReviewed, changeFrequency: "monthly" as const, priority: 0.75 })),
    // Specialist pages with their own picture-led route (content/data/pultrusionGuideTypes.ts).
    { url: `${BASE}/products/pultruded-cfrp-strengthening-strips`, lastModified: "2026-10-31", changeFrequency: "monthly", priority: 0.78 },
    { url: `${BASE}/products/carbon-fiber-robotic-beams`, lastModified: "2026-11-01", changeFrequency: "monthly", priority: 0.78 },
    { url: `${BASE}/products/carbon-fiber-roller-tubes`, lastModified: "2026-11-01", changeFrequency: "monthly", priority: 0.78 },
    { url: `${BASE}/products/frp-third-rail-coverboards`, lastModified: "2026-11-18", changeFrequency: "monthly", priority: 0.78 },
    { url: `${BASE}/products/pultruded-frp-fan-blades`, lastModified: "2027-01-01", changeFrequency: "monthly", priority: 0.78 },
    { url: `${BASE}/sourcing/materials`, lastModified: "2026-10-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/sourcing/pultrusion-dies`, lastModified: "2026-10-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/sourcing/resin-mixing-injection`, lastModified: "2026-10-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/sourcing/pullwinding-equipment`, lastModified: "2026-10-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/sourcing/smc-production-lines`, lastModified: "2026-10-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/sourcing/bmc-smc-molds`, lastModified: "2026-10-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/sourcing/fiberglass-direct-roving`, lastModified: "2026-10-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/sourcing/fiberglass-mat-veil`, lastModified: "2026-10-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/sourcing/stitched-fiberglass-fabrics`, lastModified: "2026-10-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/sourcing/gelcoat-resins`, lastModified: "2026-10-02", changeFrequency: "monthly", priority: 0.7 },

    { url: `${BASE}/products/fiberglass-square-rods`, lastModified: customProductUpdated, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/fiberglass-t-profiles`, lastModified: customProductUpdated, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/frp-sheet-piling`, lastModified: customProductUpdated, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/frp-rock-bolts`, lastModified: customProductUpdated, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/frp-fencing`, lastModified: customProductUpdated, changeFrequency: "monthly", priority: 0.75 },

    { url: BASE, lastModified: "2026-09-26", changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/technology/pultruded-profile-performance`, lastModified: performanceReviewed, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/pultruded-frp-profiles`, lastModified: "2026-12-26", changeFrequency: "weekly", priority: 0.95 },
    { url: `${BASE}/what-is-frp`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/products/window-door-profiles`, lastModified: "2026-09-12", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/fiberglass-door-thresholds`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/frp-door-frames`, lastModified: "2026-09-27", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/fiberglass-windows-doors`, lastModified: "2026-11-04", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/grating`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/industries/water-wastewater`, lastModified: "2026-09-12", changeFrequency: "monthly", priority: 0.8 },
    // /products permanently redirects to /products/product-lines (see next.config.ts)
    { url: `${BASE}/products/fiberglass-structural-shapes`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/tools`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/tools/profile-finder`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/tools/thermal-expansion-calculator`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/tools/frp-grating-selector`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/tools/handrail-load-calculator`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/tools/access-geometry-checker`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/tools/gfrp-rebar-calculator`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/tools/frp-cut-list-optimizer`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/tools/frp-column-calculator`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/tools/frp-unit-converter`, changeFrequency: "monthly", priority: 0.7 },
    ...UNIT_CONVERSION_PAGES.map((page) => ({ url: `${BASE}${conversionPath(page.slug)}`, lastModified: unitConversionPagesUpdated, changeFrequency: "yearly" as const, priority: 0.5 })),
    { url: `${BASE}/tools/frp-life-cycle-cost-calculator`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/tools/nafs-performance-grade-calculator`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/fiberglass-structural-shapes/frp-i-beam`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/products/fiberglass-structural-shapes/frp-wide-flange-beam`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/products/fiberglass-structural-shapes/frp-angle`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/products/fiberglass-structural-shapes/frp-channel`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/products/fiberglass-structural-shapes/frp-square-tube`, lastModified: "2026-11-25", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/products/fiberglass-structural-shapes/frp-tube`, lastModified: "2026-11-25", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/products/fiberglass-structural-shapes/frp-flat-bar`, lastModified: "2026-11-25", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/products/fiberglass-structural-shapes/frp-rod`, lastModified: "2026-11-25", changeFrequency: "monthly", priority: 0.7 },
    ...datasheetEntries,
    { url: `${BASE}/products/frp-rebar`, lastModified: "2026-11-01", changeFrequency: "monthly", priority: 0.82 },
    { url: `${BASE}/products/basalt-frp-rebar`, lastModified: "2026-11-01", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/resources/gfrp-rebar-applications`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.78 },
    { url: `${BASE}/resources/gfrp-rebar-standards`, lastModified: "2026-10-25", changeFrequency: "monthly", priority: 0.78 },
    { url: `${BASE}/products/frp-fasteners-fittings`, lastModified: "2026-09-21", changeFrequency: "monthly", priority: 0.82 },
    { url: `${BASE}/products/fiberglass-snow-markers`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.82 },
    { url: `${BASE}/products/fiberglass-stakes`, lastModified: "2026-11-25", changeFrequency: "monthly", priority: 0.82 },
    { url: `${BASE}/products/pultruded-carbon-fiber-tubes`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/pultruded-carbon-fiber-plates`, lastModified: "2026-10-25", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/custom-pultruded-profiles`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/pultrusion-carbon-fiber`, lastModified: "2026-12-06", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/products/fiberglass-dog-bone`, lastModified: "2026-10-03", changeFrequency: "monthly", priority: 0.78 },
    { url: `${BASE}/products/frp-pultrusion-manufacturer-factory-direct`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/products/frp-solar-mounting-systems`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/products/frp-window-frames`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/frp-facade-panels`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/frp-window-reinforcement`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/frp-sound-barrier-wall`, lastModified: "2026-09-01", changeFrequency: "monthly", priority: 0.82 },
    { url: `${BASE}/technology/china-alternative-to-tencom-creative-pultrusions-windows`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/products/frp-gratings`, lastModified: "2026-09-20", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/frp-deck-panels`, lastModified: "2026-08-30", changeFrequency: "monthly", priority: 0.82 },
    { url: `${BASE}/products/molded-frp-grating`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.82 },
    { url: `${BASE}/products/phenolic-frp-grating`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.78 },
    { url: `${BASE}/products/fiberglass-planking`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/frp-grating-clips`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/fiberglass-catwalk-grating`, lastModified: "2026-12-06", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/ada-frp-grating`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/frp-access-platforms-stairs`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/frp-stairs`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/rtrc-fiberglass-conduit`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/fiberglass-siding-panels`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/fiberglass-baffles`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/products/frp-stair-treads`, lastModified: "2026-11-04", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/frp-ladders`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.82 },
    { url: `${BASE}/products/frp-handrail-systems`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/fiberglass-sheets`, lastModified: "2026-09-14", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/frp-aquaculture-walkway`, lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/thick-pultruded-fiberglass-plate`, lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/fiberglass-plates`, lastModified: "2026-09-27", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/products/wind-turbine-blade-panels`, lastModified: "2026-09-27", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/products/product-lines`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/technology`, lastModified: "2026-10-26", changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/technology/frp-profile-machining`, lastModified: "2026-10-11", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/technology/pultrusion-process`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/technology/pultrusion-resin-systems`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/technology/frp-vs-traditional-materials`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/technology/frp-vs-aluminum-windows`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/technology/fiberglass-rebar-vs-steel`, lastModified: "2026-09-21", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/technology/frp-vs-steel-gratings`, lastModified: "2026-10-11", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/technology/industrial-handrail-systems`, lastModified: "2026-12-23", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/technology/prefabricated-pedestrian-bridge`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/technology/prefabricated-frp-structures`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/technology/aluminum-vs-fiberglass-ladder`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/technology/fiberglass-ballistic-panels`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/technology/steel-alternatives`, lastModified: "2026-12-26", changeFrequency: "monthly", priority: 0.82 },
    { url: `${BASE}/technology/molded-vs-pultruded-frp-grating`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/technology/frp-vs-pvc-windows`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/technology/china-alternative-to-strongwell-fiberline-exel`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/technology/pultrusion-vs-extrusion-filament-winding`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/technology/polyurethane-pultrusion-windows`, lastModified: "2026-11-04", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/technology/quality-testing`, lastModified: "2026-10-11", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/technology/knowhow-services`, lastModified: "2026-10-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/frp-density-calculator`, lastModified: "2026-09-27", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/frp-profile-calculator`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/frp-profile-calculator/methodology`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/frp-profile-calculator/validation`, lastModified: "2026-07-30", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/frp-span-tables`, lastModified: "2026-11-08", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/fiberglass-pultruded-profile-price`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/technology/frp-u-value-calculator`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/industries`, lastModified: "2026-10-02", changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/industries/construction`, lastModified: "2026-11-24", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/industries/infrastructure`, lastModified: "2026-10-03", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/industries/energy`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/industries/marine`, lastModified: "2026-09-27", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/industries/industrial`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/industries/vehicle`, lastModified: "2026-10-03", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/applications`, lastModified: "2026-10-03", changeFrequency: "monthly", priority: 0.85 },
    ...applicationEntries,
    { url: `${BASE}/case-studies`, lastModified: "2026-11-19", changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/case-studies/beam-bridge`, lastModified: "2026-09-08", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/case-studies/european-bridge-deck`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/case-studies/coastal-marina-walkway`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/case-studies/baotou-industrial-gfrp-pu-windows`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/case-studies/wanhua-yantai-zero-carbon-windows`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/case-studies/chongqing-rooftop-pv-frp-rail`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/case-studies/water-treatment-cable-tray`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/case-studies/qinling-station-antarctic-passive-windows`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/case-studies/yancheng-talent-apartment-fenestration`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/case-studies/factory-access-staircase`, lastModified: "2026-11-19", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/resources`, lastModified: "2026-09-27", changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/resources/evidence`, lastModified: evidenceRevision, changeFrequency: "monthly", priority: 0.8 },
    ...reportVerifications.map((item) => ({ url: `${BASE}${verificationPath(item.slug)}`, lastModified: evidenceRevision, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${BASE}/resources/technical-data`, lastModified: "2026-10-03", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/resources/how-to-choose-frp-pultrusion-supplier`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/resources/frp-windows-guide`, lastModified: "2026-09-27", changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE}/resources/frp-pultrusion-fob-ddp-export-guide`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.78 },
    { url: `${BASE}/resources/design-guides`, lastModified: "2026-11-06", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/resources/frp-profile-design-manual`, lastModified: "2026-11-06", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/resources/cad-library`, lastModified: "2026-11-06", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/resources/glossary`, lastModified: "2026-09-27", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/resources/gfrp-rebar-size-chart`, lastModified: "2026-10-23", changeFrequency: "monthly", priority: 0.75 },
    { url: `${BASE}/resources/blog`, lastModified: latestBlogUpdate > blogLibraryUpdated ? latestBlogUpdate : blogLibraryUpdated, changeFrequency: "weekly", priority: 0.7 },
    ...blogEntries,
    { url: `${BASE}/resources/downloads`, lastModified: "2026-11-06", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/about`, lastModified: "2026-11-06", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/about/authors`, lastModified: "2026-09-27", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/about/photos`, lastModified: "2026-11-06", changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/about/authors/yifan-liu`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.65 },
    { url: `${BASE}/about/authors/haifeng-gong`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.65 },
    { url: `${BASE}/about/authors/duowei-wang`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.65 },
    { url: `${BASE}/ask`, lastModified: "2026-09-27", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/ai/sourcing`, lastModified: "2026-09-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/ai/passive-house`, lastModified: "2026-10-26", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/mcp-server`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/regions`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/regions/frp-supplier-los-angeles-usa`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/regions/frp-supplier-australia`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/regions/frp-grating-supplier-saudi-arabia`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/regions/pultruded-frp-solar-mounting-australia`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/regions/frp-cable-tray-uae-oil-gas`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE}/regions/frp-pultrusion-supplier-usa`, changeFrequency: "monthly", priority: 0.92 },
    { url: `${BASE}/regions/frp-passive-house-windows-canada`, changeFrequency: "monthly", priority: 0.92 },
    { url: `${BASE}/regions/frp-passive-house-windows-germany`, changeFrequency: "monthly", priority: 0.92 },
    { url: `${BASE}/regions/grp-windows-uk`, changeFrequency: "monthly", priority: 0.92 },
    { url: `${BASE}/contact`, lastModified: "2026-10-26", changeFrequency: "yearly", priority: 0.8 },
  ];

  // Image sitemap: each page lists the static images it claims
  // (lib/pageImages.ts), so Google Images ties the image to this page and
  // links the result here. Absolute URLs, as the protocol requires.
  return entries.map((entry) => {
    const images = imagesForRoute(entry.url.replace(BASE, "") || "/").map((src) => `${BASE}${src}`);
    const lastModified = pageDateFor(entry.url.replace(BASE, "") || "/");
    return {
      ...entry,
      ...(lastModified ? { lastModified } : {}),
      ...(images.length ? { images } : {}),
    };
  });
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return buildSitemapEntries();
}
