import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadProjectModule } from "./load-project-module.mjs";

const ds = loadProjectModule("lib/datasheetContent.ts");
const { buildProducts } = loadProjectModule("lib/catalog/standardProfiles.ts");
const { modelToSlug } = loadProjectModule("lib/catalog/public.ts");
const { CAD_SLUGS } = loadProjectModule("lib/cadManifest.ts");
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const productsBySlug = new Map(buildProducts().map((product) => [modelToSlug(product.model), product]));

// Sizes indexed without a span table (third batch, 2026-11-09).
const WITHOUT_SPAN_TABLE = new Set(["l-50x50x6", "fb-200x15", "fb-100x6"]);

test("the indexed list is 18 traffic-proven sizes with a CAD drawing; all but the third batch have a span table", () => {
  assert.equal(ds.INDEXED_DATASHEET_SLUGS.length, 18);
  assert.equal(new Set(ds.INDEXED_DATASHEET_SLUGS).size, 18);
  for (const slug of ds.INDEXED_DATASHEET_SLUGS) {
    const product = productsBySlug.get(slug);
    assert.ok(product, `${slug} is not in the catalog`);
    if (WITHOUT_SPAN_TABLE.has(slug)) {
      assert.equal(ds.spanRowForModel(product.model), null, `${slug} now has a span row; move it to the span-table batches`);
    } else {
      assert.ok(ds.spanRowForModel(product.model), `${slug} has no span-table row`);
      assert.ok(ds.spanLoads(ds.spanRowForModel(product.model)).length > 0, `${slug} has no usable span load`);
    }
    assert.ok(CAD_SLUGS.has(slug), `${slug} has no DXF`);
    assert.ok(ds.isIndexedDatasheet(slug));
  }
  assert.equal(ds.isIndexedDatasheet("l-50x50x5"), false);
  assert.equal(ds.isIndexedDatasheet("i-100x50x6"), false);
});

test("pilot titles and descriptions meet the SEO length limits", () => {
  for (const slug of ds.INDEXED_DATASHEET_SLUGS) {
    const product = productsBySlug.get(slug);
    const title = ds.datasheetSeoTitle(product.model, product.geometry.shape);
    const description = ds.datasheetSeoDescription(product.model, product.geometry.shape, product.weight, true);
    assert.ok(title.length <= 60, `${slug} title is ${title.length} chars`);
    assert.ok(description.length >= 120 && description.length <= 160, `${slug} description is ${description.length} chars`);
    if (WITHOUT_SPAN_TABLE.has(slug)) {
      assert.match(title, /mm: Specs, Weight & DXF Drawing$/);
      assert.doesNotMatch(description, /span/i);
    } else {
      assert.match(title, /mm: Specs, Weight & Span Loads$/);
    }
  }
});

test("size helpers convert units and link only published models", () => {
  assert.equal(ds.dimensionLabel("I 152×76×6.4"), "152×76×6.4");
  assert.equal(ds.approximateInchSize("I 152×76×6.4"), "5.984 × 2.992 × 0.252");
  assert.equal(ds.approximateInchSize("Rod Ø12"), "0.472");
  assert.equal(ds.datasheetHrefForModel("I 152×76×6.4"), "/datasheets/i-152x76x6-4");
  assert.equal(ds.datasheetHrefForModel("I 999×1×1"), null);
  const rhs = ds.relatedSizes("rhs").map((size) => size.model);
  assert.ok(rhs.includes("SHS 50×50×5") && rhs.includes("RHS 120×60×5"), "square and rectangular tubes share one list");
});

test("answers come from the size's own data and the supply terms", () => {
  const product = productsBySlug.get("i-152x76x6-4");
  const row = ds.spanRowForModel(product.model);
  const withCad = ds.datasheetFaq({ model: product.model, shape: "i_beam", weightKgPerM: product.weight, hasCad: true, row });
  assert.match(withCad[0].answer, /2\.9 kg per meter \(about 1\.95 lb\/ft\), so a standard 6 m length weighs about 17\.4 kg/);
  assert.ok(withCad.some((item) => /kN\/m over a simply supported 1 m span/.test(item.answer)));
  assert.ok(withCad.some((item) => /4–8 weeks/.test(item.answer)));
  const withoutCad = ds.datasheetFaq({ model: product.model, shape: "i_beam", weightKgPerM: product.weight, hasCad: false, row });
  assert.ok(!withoutCad.some((item) => /CAD/.test(item.question)));
});

test("only the pilot overrides the datasheet noindex, and the sitemap lists the pilot", () => {
  const page = read("app/datasheets/[slug]/page.tsx");
  assert.match(page, /if \(isIndexedDatasheet\(slug\)\) \{[\s\S]*robots: indexableRobots/);
  assert.match(read("app/datasheets/layout.tsx"), /index: false/);
  const sitemap = read("app/sitemap.ts");
  assert.match(sitemap, /INDEXED_DATASHEET_SLUGS\.map\(\(slug\) => \(\{\s*url: `\$\{BASE\}\/datasheets\/\$\{slug\}`/);
  assert.match(sitemap, /\.\.\.datasheetEntries/);
});

test("family size tables and the span tables link sizes to their datasheets", () => {
  for (const family of ["frp-angle", "frp-channel", "frp-flat-bar", "frp-i-beam", "frp-rod", "frp-square-tube", "frp-tube"]) {
    const page = read(`app/products/fiberglass-structural-shapes/${family}/page.tsx`);
    assert.match(page, /await loadFamilySizes\("[a-z-]+"\)/, `${family} loads its sizes with loadFamilySizes`);
    assert.match(page, /<FamilySizeTable\b/, `${family} shows its sizes in FamilySizeTable`);
  }
  assert.match(read("lib/catalog/familySizes.ts"), /datasheet: `\/datasheets\/\$\{slug\}`/);
  assert.match(read("components/products/FamilySizeTable.tsx"), /<Link href=\{row\.datasheet\}/);
  assert.match(read("app/frp-span-tables/page.tsx"), /datasheetHrefs=\{datasheetHrefs\}/);
});
