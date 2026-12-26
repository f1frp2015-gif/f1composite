import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { loadProjectModule } from "./load-project-module.mjs";

const { ul752Table, kineticEnergyJoules, kineticEnergyFtLb, momentumNs } = loadProjectModule("lib/ballisticStandards.ts");
const { seoQueryTargets } = loadProjectModule("content/data/seoQueryTargets.ts");
const { blogKeywordTargets } = loadProjectModule("content/data/blogStrategy.ts");
const { blogPosts, blogPostsBySlug } = loadProjectModule("content/data/blogPosts.ts");

test("UL 752 kinetic energy and momentum calculations match textbook physics", () => {
  const rows = ul752Table();
  assert.equal(rows.length, 8);
  // 124 gr 9 mm at 1175 ft/s ≈ 515 J / 380 ft-lb
  assert.ok(Math.abs(kineticEnergyJoules(124, 1175) - 515.3) < 1.0);
  assert.ok(Math.abs(kineticEnergyFtLb(124, 1175) - 380.1) < 1.0);
  assert.ok(Math.abs(momentumNs(124, 1175) - 2.88) < 0.05);
  // 150 gr 7.62x51 at 2750 ft/s ≈ 3414 J
  assert.ok(Math.abs(kineticEnergyJoules(150, 2750) - 3414.5) < 1.5);
  for (const row of rows) {
    assert.ok(row.maxVelocityFps > row.minVelocityFps);
    assert.ok(row.maxEnergyJ > row.minEnergyJ);
    assert.ok(row.shots >= 1);
  }
});

test("all 13 new keyword concepts resolve to distinct canonical owners with valid metadata", () => {
  const expectedRoutes = [
    ["/products/custom-pultruded-profiles", "custom pultrusion manufacturer"],
    ["/products/frp-handrail-systems", "fiberglass handrail systems"],
    ["/products/molded-frp-grating", "molded FRP grating"],
    ["/products/ada-frp-grating", "ADA fiberglass grating"],
    ["/products/frp-pultrusion-manufacturer-factory-direct", "FRP pultrusion manufacturing capabilities"],
    ["/products/fiberglass-planking", "fiberglass planking"],
    ["/products/phenolic-frp-grating", "phenolic grating"],
    ["/technology/aluminum-vs-fiberglass-ladder", "aluminum vs fiberglass ladder"],
    ["/technology/fiberglass-ballistic-panels", "ballistic panels"],
    ["/technology/prefabricated-frp-structures", "prefab structure"],
    ["/technology/steel-alternatives", "steel alternatives"],
  ];

  for (const [route, query] of expectedRoutes) {
    const target = seoQueryTargets.find((item) => item.targetUrl === route);
    assert.ok(target, `missing seoQueryTarget for ${route}`);
    assert.equal(target.primaryQuery, query);
    assert.ok(target.title.length <= 60, `${route} title too long (${target.title.length})`);
    assert.ok(target.description.length >= 120 && target.description.length <= 160, `${route} desc out of range (${target.description.length})`);
  }

  const blogSlugs = ["wood-vs-fiberglass-shovel", "ballistic-resistance-composites-guide"];
  for (const slug of blogSlugs) {
    const target = blogKeywordTargets.find((item) => item.slug === slug);
    const post = blogPosts.find((item) => item.slug === slug);
    assert.ok(target && post, `missing blog post or keyword target for ${slug}`);
    assert.ok((post.seoTitle ?? post.title).length <= 60);
    assert.ok(post.ogDescription.length >= 120 && post.ogDescription.length <= 160);
  }
  assert.equal(blogPostsBySlug["wood-vs-fiberglass-shovel"]?.slug, "wood-vs-fiberglass-shovel");
});

test("new pages preserve compliance and product-boundary honesty", () => {
  const ballistic = readFileSync("app/technology/fiberglass-ballistic-panels/page.tsx", "utf8");
  assert.match(ballistic, /does NOT supply UL 752/i);
  const phenolic = readFileSync("app/products/phenolic-frp-grating/page.tsx", "utf8");
  assert.match(phenolic, /does NOT stock phenolic grating/i);
  const planking = readFileSync("app/products/fiberglass-planking/page.tsx", "utf8");
  assert.match(planking, /1926\.451/);
  const ladder = readFileSync("app/technology/aluminum-vs-fiberglass-ladder/page.tsx", "utf8");
  assert.match(ladder, /1926\.1053\(b\)\(12\)/);
  assert.doesNotMatch(ladder, /maintenance-free|ships from stock/i);
  const sitemap = readFileSync("app/sitemap.ts", "utf8");
  for (const route of [
    "/products/fiberglass-planking",
    "/products/phenolic-frp-grating",
    "/technology/aluminum-vs-fiberglass-ladder",
    "/technology/fiberglass-ballistic-panels",
    "/technology/prefabricated-frp-structures",
    "/technology/steel-alternatives",
  ]) {
    assert.ok(sitemap.includes(route), `sitemap missing ${route}`);
  }
});
