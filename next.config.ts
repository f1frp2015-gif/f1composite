import type { NextConfig } from "next";

// Content-Security-Policy. Allowlist is the full set of origins the site loads:
//   - 'self'                       app pages, /api/* (incl. AI streaming), images, self-hosted next/font
//   - googletagmanager / *-analytics / doubleclick   Google Analytics 4 (gtag)
//   - googleadservices / *.google.com / pagead2 / td.doubleclick   Google Ads
//     conversion and remarketing pings sent by the same gtag (Google's tag CSP
//     guide). Without them the Ads conversion after an RFQ is blocked. Regional
//     www.google.<TLD> hosts cover remarketing pings from the main export markets.
//   - analytics.ahrefs.com         Ahrefs Web Analytics loader + beacon
// script-src/style-src keep 'unsafe-inline' because Next injects inline bootstrap
// scripts and the GA component an inline gtag-config block; removing it requires a
// per-request nonce via middleware (future hardening). Even so, object-src 'none',
// base-uri/form-action 'self' and frame-ancestors 'none' close large attack classes.
const GOOGLE_REGIONAL_HOSTS = ["ca", "de", "co.uk", "com.au", "ae", "com.sa"]
  .map((tld) => `https://www.google.${tld}`)
  .join(" ");

const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://www.google.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://analytics.ahrefs.com",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com https://*.g.doubleclick.net https://ad.doubleclick.net https://www.googleadservices.com https://pagead2.googlesyndication.com https://*.google.com ${GOOGLE_REGIONAL_HOSTS}`,
  "font-src 'self'",
  `connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://ad.doubleclick.net https://www.googleadservices.com https://*.google.com https://pagead2.googlesyndication.com ${GOOGLE_REGIONAL_HOSTS} https://analytics.ahrefs.com`,
  "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://td.doubleclick.net https://bid.g.doubleclick.net https://www.googletagmanager.com",
  "manifest-src 'self'",
  // Keep local HTTP previews usable while preserving automatic upgrades on the
  // production HTTPS deployment.
  process.env.NODE_ENV === "production" ? "upgrade-insecure-requests" : "",
]
  .filter(Boolean)
  .join("; ");

// Only purpose-built, noindex tool routes may be framed. Every normal
// page keeps frame-ancestors 'none' and X-Frame-Options: DENY.
const EMBED_CONTENT_SECURITY_POLICY = CONTENT_SECURITY_POLICY.replace(
  "frame-ancestors 'none'",
  "frame-ancestors *",
);

const CANONICAL_ORIGIN = "https://www.f1composite.com";
const APEX_HOST = "f1composite.com";

// 2026-07-30 keyword-path migration. Keep this mapping in one place so the
// apex-host shortcut and the canonical-host path redirect cannot drift apart.
const KEYWORD_PATH_REDIRECTS = [
  ["/products/gratings", "/products/frp-gratings"],
  ["/products/standard-profiles", "/products/fiberglass-structural-shapes"],
  [
    "/products/standard-profiles/i-beam",
    "/products/fiberglass-structural-shapes/frp-i-beam",
  ],
  [
    "/products/standard-profiles/angle",
    "/products/fiberglass-structural-shapes/frp-angle",
  ],
  [
    "/products/standard-profiles/channel",
    "/products/fiberglass-structural-shapes/frp-channel",
  ],
  [
    "/products/standard-profiles/square-tube",
    "/products/fiberglass-structural-shapes/frp-square-tube",
  ],
  [
    "/products/standard-profiles/tube",
    "/products/fiberglass-structural-shapes/frp-tube",
  ],
  [
    "/products/standard-profiles/flat-bar",
    "/products/fiberglass-structural-shapes/frp-flat-bar",
  ],
  [
    "/products/standard-profiles/rod",
    "/products/fiberglass-structural-shapes/frp-rod",
  ],
  ["/products/custom-pultrusions", "/products/custom-pultruded-profiles"],
  ["/products/solar-mounting-systems", "/products/frp-solar-mounting-systems"],
  ["/products/fenestration-systems", "/products/frp-window-frames"],
  ["/products/facade-sunshade-panels", "/products/frp-facade-panels"],
  ["/products/window-reinforcement-profiles", "/products/frp-window-reinforcement"],
  ["/products/sound-barrier-wall", "/products/frp-sound-barrier-wall"],
  ["/products/stair-tread-covers", "/products/frp-stair-treads"],
  ["/products/handrail-systems", "/products/frp-handrail-systems"],
  ["/products/snow-markers", "/products/fiberglass-snow-markers"],
  ["/products/snow-stakes", "/products/fiberglass-snow-markers"],
  ["/technology/u-value-calculator", "/technology/frp-u-value-calculator"],
] as const;

// Preserve indexed image URLs when an asset moves to lossless WebP or gets a
// new name. Internal references point directly to the new descriptive paths.
const IMAGE_ASSET_REDIRECTS = [
  ["/images/blog/pultruded-thermal-break-aluminum-sliding-section.png", "/images/blog/pultruded-thermal-break-aluminum-sliding-section.webp"],
  ["/images/products/channel/frp-channel-profile-200x60x12mm.png", "/images/products/channel/frp-channel-profile-200x60x12mm.webp"],
  ["/images/products/i-beam/frp-i-beam-profile-200x100x10mm.png", "/images/products/i-beam/frp-i-beam-profile-200x100x10mm.webp"],
  ["/images/products/flat-bar/frp-flat-bar-photo.png", "/images/products/flat-bar/frp-flat-bar-photo.webp"],
  ["/images/products/i-beam/frp-i-beam-photo.png", "/images/products/i-beam/frp-i-beam-photo.webp"],
  ["/images/products/round-tube/frp-round-tube-photo.png", "/images/products/round-tube/frp-round-tube-photo.webp"],
  ["/images/products/round-tube/frp-round-tube-48x42mm.png", "/images/products/round-tube/frp-round-tube-photo.webp"],
  ["/images/blog/frp-electrical-insulation-substation.jpg", "/images/industries/frp-electric-power-substation-infrastructure.jpg"],
  ["/images/regions/frp-cable-tray-uae-oil-gas.jpg", "/images/industries/frp-electric-power-substation-infrastructure.jpg"],
  ["/images/blog/frp-fenestration-passivhaus-cover.jpg", "/images/regions/frp-passive-house-windows-germany.jpg"],
  ["/images/regions/frp-solar-mounting-australia.jpg", "/images/industries/frp-energy-solar-power-installation.jpg"],
  ["/images/products/fenestration/frp-window-frame-140-series-sliding.webp", "/images/products/window-door/frp-window-door-frame-140-series-sliding.webp"],
  ["/images/products/fenestration/frp-window-frame-80-series-tilt-turn.webp", "/images/products/window-door/frp-window-door-frame-80-series-tilt-turn.webp"],
  ["/images/products/angle/frp-angle-section-100x100x10mm.webp", "/images/products/angle/frp-angle-photo.webp"],
  // 2026-09-28: file names describe what the image shows, not how it was made.
  ["/images/technology/frp-profile-engineering-drawing-3d-render.jpg", "/images/technology/frp-profile-engineering-drawing-3d-view.jpg"],
  ["/images/products/custom-frp-profile-drawing-render.webp", "/images/products/custom-frp-profile-drawing-3d-view.webp"],
  ["/images/products/custom-frp-profile-engineering-drawing-3d-render.jpg", "/images/products/custom-frp-profile-engineering-drawing-3d-view.jpg"],
  ["/images/industries/industrial-plating-line-concept.webp", "/images/industries/industrial-plating-line-walkway.webp"],
  ["/images/industries/industrial-chemical-platform-concept.webp", "/images/industries/industrial-chemical-tank-platform.webp"],
  ["/images/industries/vehicle-bus-body-concept.webp", "/images/industries/vehicle-bus-body-profiles.webp"],
  ["/images/industries/marine-marina-access-concept.webp", "/images/industries/marine-marina-access-grating.webp"],
  ["/images/industries/industrial-cooling-tower-concept.webp", "/images/industries/industrial-cooling-tower-walkway.webp"],
  ["/images/industries/industrial-cable-support-concept.webp", "/images/industries/industrial-cable-ladder-support.webp"],
  ["/images/industries/frp-building-applications-concept.webp", "/images/industries/frp-building-applications-overview.webp"],
  ["/images/industries/vehicle-specialty-body-concept.webp", "/images/industries/vehicle-specialty-body-compartment.webp"],
  ["/images/industries/vehicle-reefer-body-concept.webp", "/images/industries/vehicle-reefer-body-cutaway.webp"],
  ["/images/industries/vehicle-rail-interior-concept.webp", "/images/industries/vehicle-rail-interior-rails.webp"],
  ["/images/industries/marine-seawater-pump-platform-concept.webp", "/images/industries/marine-seawater-pump-platform.webp"],
  ["/images/industries/marine-offshore-access-concept.webp", "/images/industries/marine-offshore-access-platform.webp"],
  ["/images/industries/marine-coastal-boardwalk-concept.webp", "/images/industries/marine-coastal-boardwalk.webp"],
  ["/images/industries/frp-pultruded-profiles-water-treatment-rendering.webp", "/images/industries/frp-pultruded-profiles-water-treatment-platform.webp"],
  ["/images/industries/frp-infrastructure-pultruded-profiles-rendering.webp", "/images/industries/frp-infrastructure-pedestrian-bridge.webp"],
  ["/images/covers/blog/frp-i-beam-render.webp", "/images/covers/blog/frp-i-beam-section.webp"],
  ["/images/case-studies/frp-baotou-industrial-park-aerial-rendering.webp", "/images/case-studies/frp-baotou-industrial-park-aerial.webp"],
  // The group's own photos, re-issued with the f1composite.com mark and
  // copyright metadata (content/data/ownedPhotos.ts).
  ["/images/technology/f1-composite-pultrusion-hall-krauss-maffei-lines.webp", "/images/f1-photos/f1-composite-pultrusion-hall-krauss-maffei-lines.webp"],
  ["/images/technology/f1-composite-pultrusion-plant-floor.webp", "/images/f1-photos/f1-composite-pultrusion-plant-floor.webp"],
  ["/images/technology/f1-composite-pultrusion-production-line-aerial.webp", "/images/f1-photos/f1-composite-pultrusion-production-line-aerial.webp"],
  ["/images/technology/f1-composite-pultrusion-hall-krauss-maffei-rows.jpg", "/images/f1-photos/f1-composite-pultrusion-hall-krauss-maffei-rows.webp"],
  ["/images/case-studies/frp-factory-access-staircase-hero.webp", "/images/f1-photos/frp-factory-access-staircase-hero.webp"],
  ["/images/case-studies/frp-factory-staircase-assembly-detail.webp", "/images/f1-photos/frp-factory-staircase-assembly-detail.webp"],
  ["/images/case-studies/frp-factory-staircase-grating-treads.webp", "/images/f1-photos/frp-factory-staircase-grating-treads.webp"],
  ["/images/case-studies/frp-factory-staircase-platform-handrail.webp", "/images/f1-photos/frp-factory-staircase-platform-handrail.webp"],
  ["/images/case-studies/frp-factory-staircase-structural-view.webp", "/images/f1-photos/frp-factory-staircase-structural-view.webp"],
  ["/images/products/fiberglass-sheets/pultruded-fiberglass-sheet-black-surface.webp", "/images/f1-photos/pultruded-fiberglass-sheet-black-surface.webp"],
  ["/images/products/fiberglass-sheets/pultruded-frp-sheet-formed-edge-sample.webp", "/images/f1-photos/pultruded-frp-sheet-formed-edge-sample.webp"],
  ["/images/products/facade-sunshade/pultruded-frp-sunshade-plate-multilayer-fabric-e40.webp", "/images/f1-photos/pultruded-frp-sunshade-plate-multilayer-fabric-e40.webp"],
  ["/images/products/thick-pultruded-fiberglass-plate/thick-pultruded-fiberglass-plate-surface.webp", "/images/f1-photos/thick-pultruded-fiberglass-plate-surface.webp"],
  ["/images/products/thick-pultruded-fiberglass-plate/thick-pultruded-fiberglass-plate-test-coupons.webp", "/images/f1-photos/thick-pultruded-fiberglass-plate-test-coupons.webp"],
  ["/images/products/thick-pultruded-fiberglass-plate/thick-pultruded-fiberglass-plate-machined-hole-slot.webp", "/images/f1-photos/thick-pultruded-fiberglass-plate-machined-hole-slot.webp"],
  ["/images/products/aquaculture-walkway-plank/hollow-pultruded-fiberglass-plank-360x27-stack.webp", "/images/f1-photos/hollow-pultruded-fiberglass-plank-360x27-stack.webp"],
  ["/images/products/aquaculture-walkway-plank/oyster-raft-fiberglass-walkway-grid-aerial.webp", "/images/f1-photos/oyster-raft-fiberglass-walkway-grid-aerial.webp"],
  ["/images/products/aquaculture-walkway-plank/oyster-raft-drum-floats-fiberglass-grid-aerial.webp", "/images/f1-photos/oyster-raft-drum-floats-fiberglass-grid-aerial.webp"],
  ["/images/products/aquaculture-walkway-plank/oyster-raft-fiberglass-walkway-grid-perspective.webp", "/images/f1-photos/oyster-raft-fiberglass-walkway-grid-perspective.webp"],
] as const;

// Additional legacy paths whose apex-host requests must also resolve in a
// single 301 hop to their final www destination before the catch-all rule.
const LEGACY_PATH_REDIRECTS = [
  [
    "/downloads/f1composite-frp-profile-design-manual-2026.pdf",
    "/downloads/f1composite-frp-profile-design-manual-2026-rev-b.pdf",
  ],
  [
    "/downloads/f1composite-3star-green-building-cert-frp-windows-2025.pdf",
    "/downloads/cabr-3star-green-building-certificate-gfrp-windows-cgp-035-original-zh.pdf",
  ],
  [
    "/downloads/f1composite-epd-carbon-footprint-frp-profiles-2025.pdf",
    "/downloads/cabr-epd-carbon-footprint-gfrp-profiles-202532001-original-zh.pdf",
  ],
  ["/products", "/products/product-lines"],
  ["/products/frp-stake", "/products/fiberglass-stakes"],
  ["/products/frp-stakes", "/products/fiberglass-stakes"],
  ["/products/fiberglass-stake", "/products/fiberglass-stakes"],
  ["/products/frp-cable-tray", "/applications/frp-cable-tray-supports"],
  ["/products/frp-cable-trays", "/applications/frp-cable-tray-supports"],
  ["/products/fiberglass-cable-tray", "/applications/frp-cable-tray-supports"],
  ["/products/grp-cable-tray", "/applications/frp-cable-tray-supports"],
  ["/price-estimator", "/fiberglass-pultruded-profile-price"],
  ["/applications/cable-tray-supports", "/applications/frp-cable-tray-supports"],
  ["/applications/cooling-tower-profiles", "/applications/frp-cooling-tower-profiles"],
  ["/applications/bridge-deck-panels", "/applications/frp-bridge-deck-panels"],
  ["/applications/solar-mounting-profiles", "/applications/frp-solar-mounting-profiles"],
  ["/applications/chemical-plant-platforms", "/applications/frp-chemical-plant-platforms"],
  [
    "/applications/pedestrian-bridge-superstructures",
    "/applications/frp-pedestrian-bridge-superstructures",
  ],
  [
    "/case-studies/chemical-plant-platform",
    "/case-studies/baotou-industrial-gfrp-pu-windows",
  ],
  [
    "/case-studies/fenestration-residential",
    "/case-studies/wanhua-yantai-zero-carbon-windows",
  ],
  [
    "/case-studies/solar-farm-mounting",
    "/case-studies/chongqing-rooftop-pv-frp-rail",
  ],
  ["/technology/calculator", "/frp-profile-calculator"],
  ["/frp-calculator", "/frp-profile-calculator"],
  [
    "/resources/ddp-tariff-hs-code-guide",
    "/resources/frp-pultrusion-fob-ddp-export-guide",
  ],
  [
    "/resources/blog/pultruded-spar-cap-laminates-wind-blades-gfrp-cfrp",
    "/resources/blog/gfrp-pultruded-spar-cap-fatigue-wind-blade",
  ],
  ["/resources/blog/what-is-pultrusion", "/technology/pultrusion-process"],
  [
    "/resources/blog/frp-window-profiles-powder-coating-aluminium-finish",
    "/resources/blog/frp-window-profiles-powder-coating-aluminum-finish",
  ],
  [
    "/resources/blog/frp-vs-aluminium-window-frames-comparison",
    "/technology/frp-vs-aluminum-windows",
  ],
  [
    "/resources/blog/frp-vs-aluminum-window-frames-comparison",
    "/technology/frp-vs-aluminum-windows",
  ],
  [
    "/resources/blog/what-leading-pultrusion-peers-are-signaling-2026",
    "/resources/blog/pultrusion-industry-trends-2026",
  ],
  [
    "/resources/blog/what-industry-associations-are-prioritizing-pultrusion-2026",
    "/resources/blog/pultrusion-industry-trends-2026",
  ],
  [
    "/resources/blog/what-jec-world-and-camx-reveal-about-pultrusion-2026",
    "/resources/blog/pultrusion-industry-trends-2026",
  ],
  [
    "/resources/blog/what-high-end-technical-forums-reveal-about-pultrusion-2026",
    "/resources/blog/pultrusion-industry-trends-2026",
  ],
  [
    "/resources/blog/recent-pultrusion-patents-and-new-technology-paths-2026",
    "/resources/blog/pultrusion-industry-trends-2026",
  ],
] as const;

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    // 31-day TTL on the Vercel image optimizer cache. Our images use
    // descriptive content-based filenames, so a new image gets a new path
    // and there is no need to invalidate the optimizer cache between
    // deploys for the same path.
    minimumCacheTTL: 2_678_400,
    // Allowlist of <Image quality={...}> values. Required from Next 16.
    qualities: [60, 75, 85],
  },
  async redirects() {
    return [
      // Resolve every migrated apex-host URL directly to its final canonical
      // www URL in a single 301 hop. These specific rules must precede the
      // catch-all host normalization rule below.
      ...[
        ...KEYWORD_PATH_REDIRECTS,
        ...IMAGE_ASSET_REDIRECTS,
        ...LEGACY_PATH_REDIRECTS,
      ].map(([source, destination]) => ({
        source,
        has: [{ type: "host" as const, value: APEX_HOST }],
        destination: `${CANONICAL_ORIGIN}${destination}`,
        statusCode: 301 as const,
      })),
      // Bing reported these two URLs as 404 (2026-11-08). Neither page ever
      // existed in this repo; send them to the pages they were reaching for.
      {
        source: "/downloads",
        destination: `${CANONICAL_ORIGIN}/resources/downloads`,
        statusCode: 301,
      },
      {
        source: "/resources/blog/frp-vs-steel-grating-lifecycle-cost",
        destination: `${CANONICAL_ORIGIN}/resources/blog/frp-grating-vs-steel-grating-cost-comparison`,
        statusCode: 301,
      },
      // Normalize every other apex-host URL to www in one 301 hop. Vercel's
      // production domain must also use www as primary so HTTP apex requests
      // do not receive an additional platform-level HTTPS hop in front.
      {
        source: "/:path*",
        has: [{ type: "host", value: APEX_HOST }],
        destination: `${CANONICAL_ORIGIN}/:path*`,
        statusCode: 301,
      },
      // The withdrawn design manual Rev. A (April 2026) is replaced by Rev. B;
      // links already sent land on the current edition.
      {
        source: "/downloads/f1composite-frp-profile-design-manual-2026.pdf",
        destination: "/downloads/f1composite-frp-profile-design-manual-2026-rev-b.pdf",
        statusCode: 301,
      },
      // Replaced unofficial English summaries (December 2026) with the authentic
      // CABR Chinese certificate (2026-09-01 surveillance reissue) and carbon-footprint scan.
      {
        source: "/downloads/f1composite-3star-green-building-cert-frp-windows-2025.pdf",
        destination: "/downloads/cabr-3star-green-building-certificate-gfrp-windows-cgp-035-original-zh.pdf",
        statusCode: 301,
      },
      {
        source: "/downloads/f1composite-epd-carbon-footprint-frp-profiles-2025.pdf",
        destination: "/downloads/cabr-epd-carbon-footprint-gfrp-profiles-202532001-original-zh.pdf",
        statusCode: 301,
      },
      // /products lands on the all-products hub the main navigation uses;
      // /pultruded-frp-profiles stays the profile-family hub.
      {
        source: "/products",
        destination: "/products/product-lines",
        statusCode: 301,
      },
      // Consolidate common singular and FRP-name variants into the commercial
      // query owner. These are aliases only; the canonical plural keyword path
      // is the page advertised in navigation, metadata and sitemap.
      ...[
        "/products/frp-stake",
        "/products/frp-stakes",
        "/products/fiberglass-stake",
      ].map((source) => ({
        source,
        destination: "/products/fiberglass-stakes",
        statusCode: 301 as const,
      })),
      // Product-style cable tray URLs (guessable, and used as ad destinations)
      // consolidate into the single cable management owner page.
      ...[
        "/products/frp-cable-tray",
        "/products/frp-cable-trays",
        "/products/fiberglass-cable-tray",
        "/products/grp-cable-tray",
      ].map((source) => ({
        source,
        destination: "/applications/frp-cable-tray-supports",
        permanent: true,
      })),
      // Preserve the legacy name used in older audits and external links. The
      // live, indexable estimator owns the more specific commercial query.
      {
        source: "/price-estimator",
        destination: "/fiberglass-pultruded-profile-price",
        statusCode: 301,
      },
      // 2026-07-30 keyword-path migration. Keep every previously published
      // product/tool URL as a permanent 301 redirect while all internal signals
      // point directly at the new canonical route.
      ...KEYWORD_PATH_REDIRECTS.map(([source, destination]) => ({
        source,
        destination,
        statusCode: 301 as const,
      })),
      ...IMAGE_ASSET_REDIRECTS.map(([source, destination]) => ({
        source,
        destination,
        statusCode: 301 as const,
      })),
      // Normalize the original short application slugs to the descriptive,
      // query-owned canonical routes generated from lib/applicationPages.ts.
      ...[
        "cable-tray-supports",
        "cooling-tower-profiles",
        "bridge-deck-panels",
        "solar-mounting-profiles",
        "chemical-plant-platforms",
        "pedestrian-bridge-superstructures",
      ].map((slug) => ({
        source: `/applications/${slug}`,
        destination: `/applications/frp-${slug}`,
        statusCode: 301 as const,
      })),
      // 2026-09-24: case-study slugs renamed to match their content.
      ...[
        ["chemical-plant-platform", "baotou-industrial-gfrp-pu-windows"],
        ["fenestration-residential", "wanhua-yantai-zero-carbon-windows"],
        ["solar-farm-mounting", "chongqing-rooftop-pv-frp-rail"],
      ].map(([from, to]) => ({
        source: `/case-studies/${from}`,
        destination: `/case-studies/${to}`,
        statusCode: 301 as const,
      })),
      {
        source: "/technology/calculator",
        destination: "/frp-profile-calculator",
        statusCode: 301,
      },
      // Legacy URL → current URL (resolves GSC "Redirect error" / "Discovered-not-indexed" backlog)
      { source: "/products/i-beam", destination: "/products/standard-profiles/i-beam", permanent: true },
      { source: "/products/grating", destination: "/products/gratings", permanent: true },
      { source: "/i-beam", destination: "/products/standard-profiles/i-beam", permanent: true },
      { source: "/grating", destination: "/products/gratings", permanent: true },
      { source: "/window", destination: "/products/fenestration-systems", permanent: true },
      { source: "/calculator", destination: "/technology/calculator", permanent: true },
      { source: "/u-value", destination: "/technology/u-value-calculator", permanent: true },
      { source: "/saudi-arabia", destination: "/regions/frp-grating-supplier-saudi-arabia", permanent: true },
      { source: "/australia", destination: "/regions/pultruded-frp-solar-mounting-australia", permanent: true },
      { source: "/uae", destination: "/regions/frp-cable-tray-uae-oil-gas", permanent: true },
      { source: "/regions", destination: "/", permanent: true },
      { source: "/blog", destination: "/resources/blog", permanent: true },
      { source: "/blog/:slug", destination: "/resources/blog/:slug", permanent: true },
      { source: "/case-study", destination: "/case-studies", permanent: true },
      { source: "/case-study/:slug", destination: "/case-studies/:slug", permanent: true },
      { source: "/passive-house", destination: "/ai/passive-house", permanent: true },
      { source: "/sourcing", destination: "/ai/sourcing", permanent: true },
      {
        source: "/frp-calculator",
        destination: "/frp-profile-calculator",
        statusCode: 301,
      },
      {
        source: "/resources/ddp-tariff-hs-code-guide",
        destination: "/resources/frp-pultrusion-fob-ddp-export-guide",
        statusCode: 301,
      },
      {
        source: "/resources/blog/pultruded-spar-cap-laminates-wind-blades-gfrp-cfrp",
        destination: "/resources/blog/gfrp-pultruded-spar-cap-fatigue-wind-blade",
        statusCode: 301,
      },
      // Consolidated into the deeper process owner to remove same-intent
      // keyword competition while preserving backlinks to the old article.
      {
        source: "/resources/blog/what-is-pultrusion",
        destination: "/technology/pultrusion-process",
        statusCode: 301,
      },
      // British → American slug normalization (commit 835a240) renamed these
      // posts. Preserve the indexed URLs so Google's links don't 404.
      {
        source: "/resources/blog/frp-window-profiles-powder-coating-aluminium-finish",
        destination: "/resources/blog/frp-window-profiles-powder-coating-aluminum-finish",
        statusCode: 301,
      },
      {
        source: "/resources/blog/frp-vs-aluminium-window-frames-comparison",
        destination: "/technology/frp-vs-aluminum-windows",
        statusCode: 301,
      },
      // 2026-09-24: the FRP-vs-aluminum post duplicated the master comparison
      // page's head query and structure; consolidate into the master page.
      {
        source: "/resources/blog/frp-vs-aluminum-window-frames-comparison",
        destination: "/technology/frp-vs-aluminum-windows",
        statusCode: 301,
      },
      // 2026-06-02: consolidated 5 thin "2026 signal" observation posts into a
      // single trends briefing. Preserve the indexed URLs.
      {
        source: "/resources/blog/what-leading-pultrusion-peers-are-signaling-2026",
        destination: "/resources/blog/pultrusion-industry-trends-2026",
        statusCode: 301,
      },
      {
        source: "/resources/blog/what-industry-associations-are-prioritizing-pultrusion-2026",
        destination: "/resources/blog/pultrusion-industry-trends-2026",
        statusCode: 301,
      },
      {
        source: "/resources/blog/what-jec-world-and-camx-reveal-about-pultrusion-2026",
        destination: "/resources/blog/pultrusion-industry-trends-2026",
        statusCode: 301,
      },
      {
        source: "/resources/blog/what-high-end-technical-forums-reveal-about-pultrusion-2026",
        destination: "/resources/blog/pultrusion-industry-trends-2026",
        statusCode: 301,
      },
      {
        source: "/resources/blog/recent-pultrusion-patents-and-new-technology-paths-2026",
        destination: "/resources/blog/pultrusion-industry-trends-2026",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          // "0" disables the legacy XSS auditor, which could itself be abused;
          // the CSP above is the XSS defence (OWASP / MDN recommendation).
          { key: "X-XSS-Protection", value: "0" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
      // Static public assets use descriptive / versioned paths; cache them
      // aggressively at browsers and CDN edges to avoid ETag roundtrips.
      ...[
        "/images/:path*",
        "/brand/:path*",
        "/cad/:path*",
        "/downloads/:path*",
        "/videos/:path*",
      ].map((source) => ({
        source,
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      })),
      // Keep parameterized tool/evidence/advisor URLs out of search indexes
      // at the HTTP header level (including non-JS crawlers) while bare routes
      // stay static/ISR and indexable.
      ...["shape", "dmin", "dmax", "kg", "ix", "sort", "cmp"].map((key) => ({
        source: "/tools/profile-finder",
        has: [{ type: "query" as const, key }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      })),
      ...["category", "profile", "section", "formulation", "revision"].map(
        (key) => ({
          source: "/resources/evidence",
          has: [{ type: "query" as const, key }],
          headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
        }),
      ),
      ...["prefill", "q"].map((key) => ({
        source: "/ask",
        has: [{ type: "query" as const, key }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, follow" }],
      })),
      ...[
        "/frp-profile-calculator/embed",
        "/frp-span-tables/embed",
        "/ai/passive-house/embed",
      ].map((source) => ({
        source,
        headers: [
          { key: "Content-Security-Policy", value: EMBED_CONTENT_SECURITY_POLICY },
          // Override the global DENY header. Modern browsers enforce the more
          // expressive CSP frame-ancestors directive above.
          { key: "X-Frame-Options", value: "ALLOWALL" },
          { key: "X-Robots-Tag", value: "noindex, follow" },
        ],
      })),
      {
        // Build assets are required for rendering, so keep them crawlable, but
        // they are not search-result documents. Vercel/Next deployment skew
        // protection gives these URLs a short-lived `?dpl=` version marker;
        // explicitly exclude the resources from the search index while they
        // are live so stale deployment URLs do not compete with real pages.
        source: "/_next/static/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
