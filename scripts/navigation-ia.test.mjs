import { loadProjectModule } from "./load-project-module.mjs";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDirectory, "..");
const read = (relativePath) => readFile(path.join(root, relativePath), "utf8");

function extractHrefs(source) {
  return [...source.matchAll(/href: "([^"]+)"/g)].map((match) => match[1]);
}

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

test("six menus separate product families, applications and industries", async () => {
  const { mainNav, pultrudedOverviewLink, productShortcuts } = loadProjectModule("content/data/navigation.ts");
  assert.equal(pultrudedOverviewLink.href, "/pultruded-frp-profiles");
  assert.deepEqual(mainNav.map(item => item.label), ["Products", "Applications", "Industries", "Tools", "Resources", "Company"]);
  assert.equal(mainNav[0].href, "/products/product-lines");
  // Families in the order buyers look for them (Search Console, 12 months to 2026-10-25; docs/seo/navigation-priority-2026-10-31.md).
  assert.deepEqual(mainNav[0].sections.map(section => section.label), ["Standard profiles", "Windows & doors", "Grating, handrails & ladders", "Custom & carbon fiber profiles", "FRP rebar & mesh", "Fasteners & fittings", "Solar mounting systems", "Site & civil works", "Specialist components"]);
  const destinations = (sections) => sections.flatMap(section => [...(section.href ? [section.href] : []), ...section.links.map(link => link.href)]);
  const productLinks = destinations(mainNav[0].sections);
  for (const route of ["/products/frp-rebar", "/products/window-door-profiles", "/products/frp-door-frames", "/products/fiberglass-windows-doors", "/products/frp-gratings", "/products/molded-frp-grating", "/products/fiberglass-structural-shapes/frp-rod", "/products/frp-handrail-systems", "/products/frp-ladders", "/products/frp-solar-mounting-systems", "/products/fiberglass-structural-shapes/frp-rod/carbon-fiber-rod", "/products/fiberglass-stakes"]) assert.ok(productLinks.includes(route), `${route} is a product buyers look for by name`);
  // Every family heading is a link and the three best-converting families come first.
  for (const section of mainNav[0].sections) assert.ok(section.href, `${section.id} needs a page`);
  assert.deepEqual(mainNav[0].sections.slice(1, 4).map(section => section.id), ["windows-doors", "grating-access", "custom-profiles"]);
  assert.ok(mainNav[0].sections[0].links.every(link => link.glyph), "every standard profile shows its section glyph");
  const allLinks = [pultrudedOverviewLink.href, ...mainNav.flatMap(item => [item.href, ...destinations(item.sections)])];
  assert.equal(new Set(allLinks).size, allLinks.length, "menu destinations should not repeat");
  // Bound each menu while giving every application a named, grouped entry.
  assert.ok(allLinks.length <= 125, "keep a bounded desktop and mobile menu");
  for (const item of mainNav) assert.ok(destinations(item.sections).length <= 40, item.id);
  // The Products side panel repeats a few libraries as shortcuts; they must also have their own place.
  for (const shortcut of [productShortcuts.finder, ...productShortcuts.tools, ...productShortcuts.links]) assert.ok(allLinks.includes(shortcut.href), `${shortcut.href} is a shortcut to a page the menus list`);
  const tools = mainNav.find(item => item.id === "tools").sections.flatMap(section => section.links.map(link => link.href));
  for (const route of ["/frp-span-tables", "/frp-profile-calculator", "/tools/profile-finder", "/frp-density-calculator", "/tools/gfrp-rebar-calculator", "/tools/frp-column-calculator", "/tools/frp-life-cycle-cost-calculator"]) assert.ok(tools.includes(route), `${route} is a live tool`);
  assert.deepEqual(tools.slice(0, 2), ["/frp-span-tables", "/frp-profile-calculator"], "the two most-clicked tools lead the Tools menu");
  const resources = destinations(mainNav.find(item => item.id === "resources").sections);
  for (const route of ["/technology/pultrusion-process", "/resources/blog", "/resources/evidence"]) assert.ok(resources.includes(route), `${route} belongs in Resources`);
});

test("footer is a concise set of hubs instead of a second mega menu", async () => {
  const [navigation, footer] = await Promise.all([
    read("content/data/navigation.ts"),
    read("components/layout/Footer.tsx"),
  ]);
  const footerNavigation = navigation.slice(navigation.indexOf("export const footerNav"));
  const hrefs = extractHrefs(footerNavigation);

  for (const key of ["products", "industries", "tools", "resources", "company"]) {
    assert.match(footerNavigation, new RegExp(`  ${key}: \\[`));
  }
  for (const title of ["Products", "Applications & industries", "Tools", "Resources", "Company"]) {
    assert.match(footer, new RegExp(`title: "${title}"`));
  }

  assert.equal(new Set(hrefs).size, hrefs.length, "footer routes should be unique");
  assert.ok(hrefs.length <= 22, `footer should stay at 22 navigation links or fewer, found ${hrefs.length}`);
  for (const route of [
    "/products/product-lines",
    "/applications",
    "/industries",
    "/tools",
    "/case-studies",
    "/resources",
    "/resources/technical-data",
    "/resources/evidence",
    "/about",
    "/contact",
  ]) {
    assert.match(footerNavigation, new RegExp(route.replaceAll("/", "\\/")));
  }

  assert.doesNotMatch(footer, /^"use client"/);
  assert.doesNotMatch(footer, /useState|FooterAccordion|ISO 9001:2015|EN 13706|ASTM D3917|CE Marking/);
  assert.doesNotMatch(footer, /href="\/sitemap\.xml"|href="tel:/);
  assert.match(footer, /source=footer-cta&inquiry_type=rfq/);
  assert.match(footer, /mailto:inquiry@f1composite\.com/);
  assert.match(footer, /WhatsApp sales/);
  assert.match(footer, /Customer login/);
  assert.match(footer, /prefetch=\{false\}/);
  assert.match(footer, /grid grid-cols-2/);
  assert.match(footer, /lg:grid-cols-\[1\.4fr_repeat\(5,minmax\(0,1fr\)\)\]/);
});

test("desktop and mobile navigation use controlled, route-aware disclosures", async () => {
  const navbar = await read("components/layout/Navbar.tsx");

  assert.match(navbar, /usePathname/);
  assert.match(navbar, /aria-current=/);
  assert.match(navbar, /aria-expanded=\{expanded\}/);
  assert.match(navbar, /aria-controls=\{menuId\}/);
  assert.match(navbar, /aria-controls=\{sectionId\}/);
  assert.match(navbar, /event\.key !== "Escape"/);
  assert.match(navbar, /document\.addEventListener\("pointerdown"/);
  assert.match(navbar, /document\.body\.style\.overflow = "hidden"/);
  assert.equal([...navbar.matchAll(/hidden=\{!expanded\}/g)].length, 2);
  assert.doesNotMatch(navbar, /item\.sections && expanded &&/);
  // Collapsed desktop menus render only slim CoreHubLinks (no hidden SectionGlyph SVGs);
  // full ProductsMenu / SectionsMenu mount on demand once expanded.
  assert.match(navbar, /\{expanded \? \(/);
  assert.match(navbar, /<CoreHubLinks item=\{item\} \/>/);
  const { mainNav } = loadProjectModule("content/data/navigation.ts");
  const { coreHubLinksFor } = loadProjectModule("components/layout/Navbar.tsx");
  const ssrHubLinks = mainNav.flatMap((item) => coreHubLinksFor(item));
  // 9 top-bar links (logo, 6 primaries, desktop+mobile quote) + slim hub links stay <= 60 total.
  assert.ok(ssrHubLinks.length + 9 <= 60, `SSR header links (${ssrHubLinks.length + 9}) should stay <= 60`);
  assert.ok(ssrHubLinks.length >= 30, `SSR header should retain core hubs, found ${ssrHubLinks.length}`);
  for (const required of [
    "/pultruded-frp-profiles",
    "/products/fiberglass-structural-shapes",
    "/products/frp-window-frames",
    "/products/grating",
    "/frp-span-tables",
    "/frp-profile-calculator",
    "/resources/evidence",
    "/resources/downloads",
  ]) {
    assert.ok(ssrHubLinks.some((link) => link.href === required), `SSR hub links missing ${required}`);
  }
  assert.match(navbar, /prefetch=\{false\}/);
  assert.match(navbar, /pointerType !== "mouse"/);
  assert.match(navbar, /desktopOpenCauseRef\.current === "hover"/);
  assert.match(navbar, /hoverSuppressedForRef\.current = itemId/);
  assert.match(navbar, /max-h-\[calc\(100dvh-96px\)\]/);
  assert.match(navbar, /max-h-\[calc\(100dvh-72px\)\] overflow-y-auto overscroll-contain/);
  assert.match(navbar, /f1-mark\.png[\s\S]{0,80}width=\{59\}[\s\S]{0,80}height=\{36\}/);
  assert.doesNotMatch(navbar, /onFocus=\{\(\) => setDesktopOpen/);
  assert.doesNotMatch(navbar, /onMouseEnter|onMouseLeave/);
  assert.doesNotMatch(navbar, /invisible absolute|group-hover:visible|group-focus-within:visible/);
  // Search opens from the desktop bar, the phone header and the top of the phone menu.
  for (const variant of ["header", "icon", "field"]) assert.match(navbar, new RegExp(`<SearchButton variant="${variant}"`));
});

test("every navigation data route resolves to a real page or registered application", async () => {
  const { mainNav, footerNav } = loadProjectModule("content/data/navigation.ts");
  const { applicationPages } = loadProjectModule("lib/applicationPages.ts");
  const { specialistProductIndex } = loadProjectModule("content/data/pultrusionGuideIndex.ts");
  const dynamicRoutes = new Set([
    ...applicationPages.map(page => `/applications/${page.slug}`),
    ...specialistProductIndex.map(page => `/products/${page.slug}`),
  ]);
  const routes = [...new Set([
    ...mainNav.flatMap(item => [item.href, ...item.sections.flatMap(section => [...(section.href ? [section.href] : []), ...section.links.map(link => link.href)])]),
    ...Object.values(footerNav).flat().map(link => link.href),
  ])];

  for (const route of routes) {
    assert.match(route, /^\/[a-z0-9/?=&#.-]+$/i, `unexpected navigation route format: ${route}`);
    const pathname = route.split(/[?#]/)[0];
    const directPage = path.join(root, "app", pathname.slice(1), "page.tsx");
    if (await fileExists(directPage)) continue;

    if (dynamicRoutes.has(pathname)) continue;

    assert.fail(`navigation route has no page: ${route}`);
  }
});

// Product sublinks must be reachable on phones, as well as desktop mega menus.
test("mobile product families expose their child destinations", async () => {
  const navbar = await read("components/layout/Navbar.tsx");
  const mobile = navbar.slice(navbar.indexOf("function MobileProducts"), navbar.indexOf("export default function Navbar"));
  assert.match(mobile, /section\.links\.map/);
  assert.match(mobile, /<details/);
  assert.match(mobile, /<summary/);
  assert.match(mobile, /onClick=\{onNavigate\}/);
});
