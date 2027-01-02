import test from "node:test";
import assert from "node:assert/strict";
import { loadProjectModule } from "./load-project-module.mjs";

const {
  F1_MCP_TOOLS,
  F1_MCP_RESOURCES,
  F1_MCP_PROMPTS,
  F1_MCP_SERVER_NAME,
  F1_MCP_SERVER_VERSION,
  buildMcpDiscoveryManifest,
} = loadProjectModule("lib/mcpCatalog.ts");
const mcpRoute = loadProjectModule("app/api/mcp/route.ts");
const wellKnownMcp = loadProjectModule("app/.well-known/mcp.json/route.ts");
const wellKnownAgent = loadProjectModule("app/.well-known/agent-card.json/route.ts");
const cadDxfRoute = loadProjectModule("app/api/cad-dxf/route.ts");
const specSheetRoute = loadProjectModule("app/api/spec-sheet/route.ts");
const { prefersMarkdown } = loadProjectModule("proxy.ts");
const { convertHtmlToMarkdownTwin } = loadProjectModule("lib/markdownTwin.ts");
const { buildSitemapCitationDirectory, F1_DIRECT_ANSWERS } = loadProjectModule("lib/aiCitationRegistry.ts");
const { buildSitemapEntries } = loadProjectModule("app/sitemap.ts");

async function callRpc(payload, headers = {}) {
  const req = new Request("https://www.f1composite.com/api/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });
  return mcpRoute.POST(req);
}

test("MCP catalog defines 22 read-only tools, 10 resources and 4 prompts", () => {
  assert.equal(F1_MCP_TOOLS.length, 22);
  assert.equal(F1_MCP_RESOURCES.length, 10);
  assert.equal(F1_MCP_PROMPTS.length, 4);
  const names = new Set(F1_MCP_TOOLS.map((t) => t.name));
  assert.equal(names.size, 22, "tool names must be unique");
  for (const tool of F1_MCP_TOOLS) {
    assert.equal(tool.annotations.readOnlyHint, true, `${tool.name} must be readOnlyHint`);
    assert.equal(tool.annotations.destructiveHint, false);
    assert.equal(tool.inputSchema.type, "object");
  }
  for (const res of F1_MCP_RESOURCES) {
    assert.match(res.name, /^f1composite /);
    assert.match(res.uri, /^f1composite:\/\//);
  }
  const manifest = buildMcpDiscoveryManifest();
  assert.equal(manifest.name, F1_MCP_SERVER_NAME);
  assert.equal(manifest.version, F1_MCP_SERVER_VERSION);
  assert.equal(manifest.capabilities.tools.count, 22);
});

test("MCP Streamable HTTP handles initialize, notifications, ping, GET discovery and SSE 405", async () => {
  const initRes = await callRpc(
    {
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "test", version: "1.0" } },
    },
    { "Mcp-Session-Id": "sess-123" },
  );
  assert.equal(initRes.status, 200);
  assert.equal(initRes.headers.get("Mcp-Session-Id"), "sess-123");
  const initJson = await initRes.json();
  assert.equal(initJson.result.protocolVersion, "2025-03-26");
  assert.equal(initJson.result.serverInfo.name, F1_MCP_SERVER_NAME);

  // Notification returns 202 with empty body
  const notifRes = await callRpc({ jsonrpc: "2.0", method: "notifications/initialized" });
  assert.equal(notifRes.status, 202);

  // Batch JSON-RPC
  const batchRes = await callRpc([
    { jsonrpc: "2.0", id: "p1", method: "ping" },
    { jsonrpc: "2.0", id: "t1", method: "tools/list" },
  ]);
  assert.equal(batchRes.status, 200);
  const batchJson = await batchRes.json();
  assert.equal(batchJson.length, 2);
  assert.equal(batchJson[1].result.tools.length, 22);

  // GET discovery vs GET text/event-stream (405 + no-store)
  const getJsonRes = mcpRoute.GET(new Request("https://www.f1composite.com/api/mcp", { headers: { Accept: "application/json" } }));
  assert.equal(getJsonRes.status, 200);
  assert.match(getJsonRes.headers.get("Cache-Control") ?? "", /no-store/);

  const getSseRes = mcpRoute.GET(new Request("https://www.f1composite.com/api/mcp", { headers: { Accept: "text/event-stream" } }));
  assert.equal(getSseRes.status, 405);
  assert.match(getSseRes.headers.get("Cache-Control") ?? "", /no-store/);

  // Well-known manifests
  const wkMcp = await wellKnownMcp.GET().json();
  assert.equal(wkMcp.transport.endpoint, "https://www.f1composite.com/api/mcp");
  const wkAgent = await wellKnownAgent.GET().json();
  assert.equal(wkAgent.skills.length, 22);
});

test("every one of the 22 MCP engineering and catalog tools executes deterministically", async () => {
  const cases = [
    ["search_f1_knowledge", { query: "I 200x100x10", limit: 4 }],
    ["find_standard_profiles", { shape: "i_beam", minDepthMm: 150, maxMassKgPerM: 15 }],
    ["get_profile_spec_sheet", { slugOrModel: "i-200x100x10" }],
    ["get_evidence_and_supply_terms", { productFilter: "window" }],
    ["get_profile_section_properties", { shape: "i_beam", dimsMm: { H: 200, B: 100, tf: 10, tw: 10 } }],
    ["check_frp_beam", { shape: "i-beam", hMm: 200, bMm: 100, twMm: 10, tfMm: 10, spanMm: 3000, serviceLoad: 4.5 }],
    ["find_metal_to_frp_equivalence", { shape: "i-beam", hMm: 150, bMm: 75, twMm: 6, tfMm: 8, sourceMaterialId: "steel-s235" }],
    ["check_frp_column_buckling", { shape: "rect-tube", hMm: 100, bMm: 100, tfMm: 8, lengthMm: 3000, loadKn: 45 }],
    ["lookup_frp_span_table", { family: "i-beam", spanM: 3, minLoadKnPerM: 3 }],
    ["select_frp_grating", { family: "molded", depthMinMm: 25, openingMaxMm: 35, floorAreaM2: 40 }],
    ["estimate_grating_clips", { family: "molded", panels: 12, widthAlongSupportMm: 1220, supportLinesPerPanel: 3, jointLengthMm: 18000 }],
    ["check_guardrail_loads", { caseId: "us-osha", spacingMm: 1200, heightMm: 1067, postSizeMm: 50, postWallMm: 6.4 }],
    ["check_access_geometry", { system: "stair-layout-by-rise", riseMm: 2700 }],
    ["calculate_window_u_value", { widthMm: 1230, heightMm: 1480, ufWPerM2K: 0.85, ugWPerM2K: 0.53, psiGWPerMK: 0.032 }],
    ["calculate_canada_nafs_pg", { province: "ON", city: "Toronto (City Hall)", heightM: 12, performanceClass: "CW" }],
    ["calculate_gfrp_rebar", { diameterMm: 16, guaranteedStrengthMPa: 950, modulusGPa: 52 }],
    ["calculate_thermal_expansion", { lengthMm: 6000, substrateId: "steel-carbon", installC: 20, minC: -20, maxC: 55, sealantCapability: 0.25 }],
    ["calculate_frp_density_weight", { shape: "i-beam", hMm: 200, bMm: 100, tMm: 10, tfMm: 10, lengthM: 6, quantity: 20 }],
    ["optimize_profile_cut_list", { stockLengthMm: 11800, kerfMm: 3, trimMm: 5, pieces: [{ label: "P1", lengthMm: 2350, qty: 14 }, { label: "R1", lengthMm: 1500, qty: 10 }] }],
    ["compare_frp_steel_lifecycle_cost", { studyYears: 30, corrosivityCategory: "C4", frpInitialCost: 125, steelInitialCost: 100 }],
    ["convert_frp_engineering_units", { inchProfile: { shape: "i-beam", depthIn: "6", widthIn: "3", thicknessIn: "1/4" } }],
    ["generate_profile_cad_dxf", { slug: "i-200x100x10", unit: "in", includeAsciiDxf: true }],
  ];

  const calledTools = new Set(cases.map(([name]) => name));
  assert.equal(calledTools.size, 22, "must test all 22 MCP tools");

  for (const [name, args] of cases) {
    const res = await callRpc({
      jsonrpc: "2.0",
      id: `call-${name}`,
      method: "tools/call",
      params: { name, arguments: args },
    });
    assert.equal(res.status, 200, `${name} HTTP status`);
    const body = await res.json();
    assert.equal(body.error, undefined, `${name} JSON-RPC error: ${JSON.stringify(body.error)}`);
    assert.equal(body.result.isError, false, `${name} tool error: ${body.result.content?.[0]?.text}`);
    assert.ok(body.result.structuredContent, `${name} missing structuredContent`);
  }
});

test("MCP resources/read and prompts/get resolve all 10 resources and 4 workflow prompts", async () => {
  for (const resDef of F1_MCP_RESOURCES) {
    const res = await callRpc({
      jsonrpc: "2.0",
      id: `res-${resDef.uri}`,
      method: "resources/read",
      params: { uri: resDef.uri },
    });
    const body = await res.json();
    assert.equal(body.error, undefined, `failed reading ${resDef.uri}`);
    assert.equal(body.result.contents[0].uri, resDef.uri);
    assert.ok(body.result.contents[0].text.length > 200, `${resDef.uri} content too short`);
  }

  for (const promptDef of F1_MCP_PROMPTS) {
    const res = await callRpc({
      jsonrpc: "2.0",
      id: `prompt-${promptDef.name}`,
      method: "prompts/get",
      params: { name: promptDef.name, arguments: {} },
    });
    const body = await res.json();
    assert.equal(body.error, undefined, `failed prompt ${promptDef.name}`);
    assert.equal(body.result.messages.length, 1);
  }
});

test("CAD DXF endpoint, multi-format spec sheet endpoint, Markdown twins and 100% sitemap citation coverage work", async () => {
  // 1. /api/cad-dxf metric & custom inch
  const dxfCatalogRes = cadDxfRoute.GET(new Request("https://www.f1composite.com/api/cad-dxf?slug=i-200x100x10&unit=mm"));
  assert.equal(dxfCatalogRes.status, 200);
  const dxfCatalogText = await dxfCatalogRes.text();
  assert.match(dxfCatalogText, /AC1009/);
  assert.match(dxfCatalogText, /\$INSUNITS\n70\n4/);
  assert.match(dxfCatalogText, /F1_OUTER/);

  const dxfInchRes = cadDxfRoute.GET(new Request("https://www.f1composite.com/api/cad-dxf?shape=tube&unit=in&OD=2&t=0.25"));
  assert.equal(dxfInchRes.status, 200);
  const dxfInchText = await dxfInchRes.text();
  assert.match(dxfInchText, /\$INSUNITS\n70\n1/);
  assert.match(dxfInchText, /\n0\nCIRCLE\n8\nF1_OUTER/);

  // 2. /api/spec-sheet across md, json, txt, html
  for (const [fmt, contentType] of [
    ["md", "text/markdown"],
    ["json", "application/json"],
    ["txt", "text/plain"],
    ["html", "text/html"],
  ]) {
    const res = specSheetRoute.GET(new Request(`https://www.f1composite.com/api/spec-sheet?slug=shs-100x100x8&format=${fmt}`));
    assert.equal(res.status, 200);
    assert.match(res.headers.get("Content-Type") ?? "", new RegExp(contentType));
    assert.match(res.headers.get("X-Robots-Tag") ?? "", /noindex/);
  }

  // 3. Accept header negotiation & HTML -> Markdown conversion
  assert.equal(prefersMarkdown("text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"), false);
  assert.equal(prefersMarkdown("text/markdown"), true);
  assert.equal(prefersMarkdown("text/markdown, text/html;q=0.5"), true);
  assert.equal(prefersMarkdown("text/html, text/markdown;q=0.5"), false);

  const sampleHtml = `<!doctype html><html><head><title>FRP I-Beam | F1 Composite</title><meta name="description" content="Pultruded fiberglass I-beam dimensions and loads."><script type="application/ld+json">{"dateModified":"2026-11-24"}</script></head><body><nav>Skip menu</nav><main><h1>Fiberglass I-beams</h1><dl><dt>Grade</dt><dd>EN 13706 E23</dd></dl><table><tr><th>Model</th><th>Mass</th></tr><tr><td><a href="/datasheets/i-200x100x10">I 200x100x10</a></td><td>5.8 kg/m</td></tr></table></main><footer>Footer</footer></body></html>`;
  const md = convertHtmlToMarkdownTwin(sampleHtml, "/products/fiberglass-structural-shapes/frp-i-beam");
  assert.match(md, /^---\ntitle: "FRP I-Beam \| F1 Composite"/);
  assert.match(md, /dateModified: "2026-11-24"/);
  assert.match(md, /- \*\*Grade\*\*: EN 13706 E23/);
  assert.match(md, /\| Model \| Mass \|/);
  assert.match(md, /\[I 200x100x10\]\(https:\/\/www\.f1composite\.com\/datasheets\/i-200x100x10\)/);
  assert.doesNotMatch(md, /Skip menu/);

  // 4. 100% 1-to-1 sitemap citation coverage & direct answers
  const sitemapEntries = buildSitemapEntries();
  const citations = buildSitemapCitationDirectory();
  assert.equal(citations.length, sitemapEntries.length, "citation directory must match sitemap 1-to-1");
  assert.ok(F1_DIRECT_ANSWERS.length >= 16);
});
