import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { loadProjectModule } from "./load-project-module.mjs";

const root = resolve(import.meta.dirname, "..");
const read = (rel) => readFileSync(join(root, rel), "utf8");

const { blogPostsBySlug } = loadProjectModule("content/data/blogPosts.ts");
const { getBlogTarget } = loadProjectModule("content/data/blogStrategy.ts");
const { getSeoQueryTarget } = loadProjectModule("content/data/seoQueryTargets.ts");
const { buildLlmsIndex } = loadProjectModule("lib/llmsContent.ts");
const { imagesForRoute } = loadProjectModule("lib/pageImages.ts");

test("all 5 priority SEO targets own their canonical URLs without cannibalization", () => {
  const bunnings = getSeoQueryTarget("/products/frp-grating-bunnings");
  assert.equal(bunnings.primaryQuery, "frp grating bunnings");

  const carbon = getSeoQueryTarget("/products/pultrusion-carbon-fiber");
  assert.equal(carbon.primaryQuery, "pultrusion carbon fiber");

  const catwalk = getSeoQueryTarget("/products/fiberglass-catwalk-grating");
  assert.equal(catwalk.primaryQuery, "fiberglass catwalk grating");

  const phenolic = getBlogTarget("phenolic-resin");
  assert.equal(phenolic?.primaryQuery, "phenolic resin");

  const largePipe = getBlogTarget("large-diameter-fiberglass-pipe");
  assert.equal(largePipe?.primaryQuery, "large diameter fiberglass pipe");
  assert.equal(largePipe?.topic, "infrastructure-and-energy");

  const llms = buildLlmsIndex();
  assert.ok(llms.includes("[frp grating bunnings](https://www.f1composite.com/products/frp-grating-bunnings)"));
  assert.ok(llms.includes("[pultrusion carbon fiber](https://www.f1composite.com/products/pultrusion-carbon-fiber)"));
  assert.ok(llms.includes("[fiberglass catwalk grating](https://www.f1composite.com/products/fiberglass-catwalk-grating)"));
});

test("large-diameter fiberglass pipe guide states accurate standards, SN-to-PS math and honest F1 scope", () => {
  const post = blogPostsBySlug["large-diameter-fiberglass-pipe"];
  assert.ok(post, "large-diameter-fiberglass-pipe post must exist");
  assert.ok((post.seoTitle ?? post.title).length <= 60);
  assert.ok(post.ogDescription.length >= 120 && post.ogDescription.length <= 160);
  assert.ok(post.standards.includes("AWWA C950") && post.standards.includes("ASTM D3517"));
  assert.match(post.content, /SN 5000/);
  assert.match(post.content, /36 psi/);
  assert.match(post.content, /We \*\*do not\*\* manufacture filament-wound or centrifugally cast DN300–DN4000/);
  assert.match(post.content, /\/products\/fiberglass-structural-shapes\/frp-tube/);
  assert.match(post.content, /\/products\/rtrc-fiberglass-conduit/);
});

test("phenolic resin guide covers resole vs novolac, LOI/char benchmarks, inline map and alkali limits", () => {
  const post = blogPostsBySlug["phenolic-resin"];
  assert.ok(post, "phenolic-resin post must exist");
  assert.ok(post.standards.includes("ASTM D2863") && post.standards.includes("EN 45545-2"));
  assert.match(post.content, /\[image:\/images\/covers\/blog\/phenolic-industrial-applications-map\.webp\|/);
  assert.match(post.content, /Limiting Oxygen Index/);
  assert.match(post.content, /pH 9\.5–10/);
});

test("traffic-safe upgraded product pages expose KeyFacts, FAQList schema and registered schematics", () => {
  for (const page of [
    "app/products/frp-grating-bunnings/page.tsx",
    "app/products/pultrusion-carbon-fiber/page.tsx",
    "app/products/fiberglass-catwalk-grating/page.tsx",
  ]) {
    const source = read(page);
    assert.match(source, /<KeyFacts\b/, `${page} should include a KeyFacts direct-answer block`);
    assert.match(source, /<FAQList\b/, `${page} should emit FAQPage structured data via FAQList`);
  }

  for (const [route, expectedAsset] of [
    ["/products/frp-grating-bunnings", "/images/products/grating/bunnings-floor-tile-vs-spanning-frp-grating.webp"],
    ["/products/pultrusion-carbon-fiber", "/images/products/pultrusion-carbon-fiber/cfrp-laminate-matrix-architecture.webp"],
    ["/products/fiberglass-catwalk-grating", "/images/products/grating/catwalk-grating-panel-layout-detailing.webp"],
    ["/resources/blog/phenolic-resin", "/images/covers/blog/phenolic-industrial-applications-map.webp"],
    ["/resources/blog/large-diameter-fiberglass-pipe", "/images/covers/blog/large-diameter-frp-pipe-processes.webp"],
    ["/resources/blog/large-diameter-fiberglass-pipe", "/images/covers/blog/large-diameter-frp-pipe-burial-joints.webp"],
  ]) {
    assert.ok(existsSync(join(root, "public", expectedAsset)), `missing public${expectedAsset}`);
    assert.ok(imagesForRoute(route).includes(expectedAsset), `${route} image sitemap missing ${expectedAsset}`);
  }
});
