#!/usr/bin/env node
/**
 * End-to-end AI Discoverability, GEO, AEO & MCP Protocol Auditor for f1composite.com.
 *
 * Usage:
 *   node scripts/audit-ai-discoverability.mjs                         # defaults to http://127.0.0.1:3199
 *   node scripts/audit-ai-discoverability.mjs https://www.f1composite.com
 */

const baseArg = (process.argv[2] || "http://127.0.0.1:3199").replace(/\/+$/, "");

async function fetchText(path, init = {}) {
  const res = await fetch(`${baseArg}${path}`, { redirect: "follow", ...init });
  const text = await res.text();
  return { status: res.status, headers: res.headers, text };
}

async function fetchJson(path, init = {}) {
  const res = await fetch(`${baseArg}${path}`, { redirect: "follow", ...init });
  const text = await res.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = null;
  }
  return { status: res.status, headers: res.headers, json, text };
}

async function main() {
  const checks = [];
  const errors = [];
  const record = (id, weight, passed, detail) => {
    checks.push({ id, weight, passed, detail });
    if (!passed) errors.push(`${id}: ${detail}`);
  };

  // 1. robots.txt AI crawlers & machine endpoints
  const robots = await fetchText("/robots.txt");
  record(
    "robots_ai_access",
    10,
    robots.status === 200 &&
      /OAI-SearchBot/.test(robots.text) &&
      /Claude-SearchBot/.test(robots.text) &&
      /PerplexityBot/.test(robots.text) &&
      /Allow:\s*\/api\/ai-context/.test(robots.text) &&
      /Allow:\s*\/api\/mcp/.test(robots.text) &&
      /Allow:\s*\/api\/cad-dxf/.test(robots.text),
    `HTTP ${robots.status}`,
  );

  // 2. sitemap.xml
  const sitemap = await fetchText("/sitemap.xml");
  const sitemapUrls = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  record(
    "sitemap_xml",
    8,
    sitemap.status === 200 && sitemapUrls.length >= 200 && sitemapUrls.some((u) => u.endsWith("/mcp-server")),
    `HTTP ${sitemap.status}, urls=${sitemapUrls.length}`,
  );

  // 3. /llms.txt and /llms-full.txt
  const llms = await fetchText("/llms.txt");
  const llmsFull = await fetchText("/llms-full.txt");
  record(
    "llms_txt_and_full",
    10,
    llms.status === 200 &&
      llmsFull.status === 200 &&
      llms.text.includes("## Preferred citations") &&
      llms.text.includes("/api/mcp") &&
      llmsFull.text.includes("## Direct engineering and procurement answers") &&
      llmsFull.text.includes("## Complete sitemap citation directory") &&
      (llms.headers.get("link") || "").includes("service-desc"),
    `llms=${llms.text.length}B, llms-full=${llmsFull.text.length}B`,
  );

  // 4. /api/ai-context structured knowledge graph
  const aiCtx = await fetchJson("/api/ai-context");
  const citationCoverage = aiCtx.json?.citationDirectory?.coverage ?? "0/0";
  const directAnswersCount = aiCtx.json?.directAnswers?.length ?? 0;
  record(
    "ai_context_graph",
    12,
    aiCtx.status === 200 &&
      aiCtx.json?.entity?.legalName === "Chongqing F1 Composites Co., Ltd." &&
      aiCtx.json?.mcpServer?.toolsCount === 22 &&
      directAnswersCount >= 16 &&
      aiCtx.json?.citationDirectory?.totalPages === sitemapUrls.length,
    `HTTP ${aiCtx.status}, citationCoverage=${citationCoverage}, directAnswers=${directAnswersCount}`,
  );

  // 5. /.well-known/mcp.json & /.well-known/agent-card.json
  const wkMcp = await fetchJson("/.well-known/mcp.json");
  const wkAgent = await fetchJson("/.well-known/agent-card.json");
  record(
    "well_known_manifests",
    8,
    wkMcp.status === 200 &&
      wkAgent.status === 200 &&
      wkMcp.json?.capabilities?.tools?.count === 22 &&
      wkAgent.json?.skills?.length === 22,
    `mcp.json=${wkMcp.status}, agent-card.json=${wkAgent.status}`,
  );

  // 6. MCP JSON-RPC 2.0 Streamable HTTP initialize + tools/list + live tools/call
  const mcpInit = await fetchJson("/api/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "audit", version: "1.0" } },
    }),
  });
  const mcpTools = await fetchJson("/api/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list" }),
  });
  const mcpCall = await fetchJson("/api/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: {
        name: "check_frp_beam",
        arguments: { shape: "i-beam", hMm: 200, bMm: 100, twMm: 10, tfMm: 10, spanMm: 3000, serviceLoad: 5 },
      },
    }),
  });
  const mcpToolsCount = mcpTools.json?.result?.tools?.length ?? 0;
  record(
    "mcp_json_rpc_live",
    14,
    mcpInit.status === 200 &&
      mcpInit.json?.result?.protocolVersion === "2025-03-26" &&
      mcpToolsCount === 22 &&
      mcpCall.status === 200 &&
      mcpCall.json?.result?.isError === false,
    `tools=${mcpToolsCount}, check_frp_beam isError=${mcpCall.json?.result?.isError}`,
  );

  // 7. Markdown Twin (.md URL) & Accept: text/markdown content negotiation
  const htmlSample = await fetchText("/products/fiberglass-structural-shapes/frp-i-beam", {
    headers: { Accept: "text/html" },
  });
  const mdTwin = await fetchText("/products/fiberglass-structural-shapes/frp-i-beam.md");
  const mdNegotiated = await fetchText("/what-is-frp", {
    headers: { Accept: "text/markdown" },
  });
  const reductionPct =
    htmlSample.text.length > 0
      ? Number(((1 - mdTwin.text.length / htmlSample.text.length) * 100).toFixed(1))
      : 0;
  record(
    "markdown_twins_and_negotiation",
    12,
    htmlSample.status === 200 &&
      !(htmlSample.headers.get("x-robots-tag") || "").includes("noindex") &&
      mdTwin.status === 200 &&
      (mdTwin.headers.get("content-type") || "").includes("text/markdown") &&
      (mdTwin.headers.get("x-robots-tag") || "").includes("noindex") &&
      mdTwin.text.startsWith("---\n") &&
      mdNegotiated.status === 200 &&
      (mdNegotiated.headers.get("content-type") || "").includes("text/markdown") &&
      reductionPct >= 75,
    `HTML=${htmlSample.text.length}B -> MD=${mdTwin.text.length}B (${reductionPct}% reduction)`,
  );

  // 8. Dual CSV + JSON open engineering datasets & Dataset JSON-LD
  const spanPage = await fetchText("/frp-span-tables");
  const spanJson = await fetchJson("/downloads/data/span-tables.json");
  record(
    "open_datasets_csv_and_json",
    8,
    spanPage.status === 200 &&
      spanPage.text.includes('"@type":"Dataset"') &&
      spanPage.text.includes("application/json") &&
      spanJson.status === 200 &&
      spanJson.json?.rowCount >= 40,
    `span-tables.json rows=${spanJson.json?.rowCount ?? 0}`,
  );

  // 9. Organization Wikidata Entity Graph & KeyFacts AEO blocks
  const homePage = await fetchText("/");
  record(
    "wikidata_entity_graph_and_aeo",
    8,
    homePage.status === 200 &&
      homePage.text.includes("https://www.wikidata.org/wiki/Q2140481") &&
      htmlSample.text.includes("EN 13706"),
    "Organization knowsAbout Wikidata graph + KeyFacts present",
  );

  // 10. 1:1 AutoCAD DXF & Multi-format Spec Sheet endpoints
  const dxf = await fetchText("/api/cad-dxf?slug=i-200x100x10&unit=in");
  const specHtml = await fetchText("/api/spec-sheet?slug=i-200x100x10&format=html");
  record(
    "cad_dxf_and_spec_sheet",
    10,
    dxf.status === 200 &&
      dxf.text.includes("AC1009") &&
      specHtml.status === 200 &&
      specHtml.text.includes("Pultruded FRP Engineering"),
    `dxf=${dxf.status} (${dxf.text.length}B), spec-sheet=${specHtml.status}`,
  );

  const earned = checks.filter((c) => c.passed).reduce((s, c) => s + c.weight, 0);
  const totalWeight = checks.reduce((s, c) => s + c.weight, 0);
  const aiDiscoverableScore = Math.round((earned / totalWeight) * 100);
  const aiPromptsScore = Number(
    Math.min(
      100,
      (directAnswersCount >= 16 ? 35 : 0) +
        (aiCtx.json?.citationDirectory?.totalPages === sitemapUrls.length ? 30 : 0) +
        (mcpToolsCount === 22 ? 20 : 0) +
        (reductionPct >= 80 ? 15 : 10),
    ).toFixed(1),
  );

  const report = {
    target: baseArg,
    auditedAt: new Date().toISOString(),
    sitemapPages: sitemapUrls.length,
    citationGuideCoverage: citationCoverage,
    directAnswerBlocks: directAnswersCount,
    mcpToolsCount,
    markdownTokenReductionPct: reductionPct,
    aiDiscoverableScore,
    aiPromptsScore,
    errorsCount: errors.length,
    checks,
    errors,
  };

  console.log(JSON.stringify(report, null, 2));
  if (errors.length > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
