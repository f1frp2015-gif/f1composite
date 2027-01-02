import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import InnerCTA from "@/components/sections/InnerCTA";
import RelatedLinks from "@/components/sections/RelatedLinks";
import JsonLd from "@/components/seo/JsonLd";
import { FAQList } from "@/components/ui/FAQ";
import { company, companyStatements } from "@/content/data/company";
import { pageDates } from "@/content/data/pageDates";
import { DATASET_FILES, datasetJsonPath } from "@/lib/datasetFiles";
import {
  F1_MCP_ENDPOINT,
  F1_MCP_PROMPTS,
  F1_MCP_RESOURCES,
  F1_MCP_SERVER_NAME,
  F1_MCP_SERVER_VERSION,
  F1_MCP_SUPPORTED_PROTOCOLS,
  F1_MCP_TOOLS,
} from "@/lib/mcpCatalog";
import { absoluteUrl, buildPageMetadata, orgRef, SITE_URL, websiteRef } from "@/lib/seo";

const updatedAt = pageDates["/mcp-server"];
const pagePath = "/mcp-server";
const pageTitle = "F1 Composite MCP Server: FRP Engineering Tools";
const pageDescription =
  "Connect Claude, Cursor, VS Code and AI agents to F1 Composite's 22 read-only FRP structural, grating, window, rebar and 1:1 DXF MCP tools over HTTP.";

export const metadata: Metadata = buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
});

const claudeDesktopConfig = `{
  "mcpServers": {
    "f1composite": {
      "type": "http",
      "url": "${F1_MCP_ENDPOINT}"
    }
  }
}`;

const cursorVsCodeConfig = `{
  "servers": {
    "f1composite-frp": {
      "type": "http",
      "url": "${F1_MCP_ENDPOINT}"
    }
  }
}`;

const curlInitializeExample = `curl -sS -X POST ${F1_MCP_ENDPOINT} \\
  -H "Content-Type: application/json" \\
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "check_frp_beam",
      "arguments": {
        "shape": "i-beam",
        "hMm": 200,
        "bMm": 100,
        "twMm": 10,
        "tfMm": 10,
        "spanMm": 3000,
        "serviceLoad": 5,
        "loadType": "udl",
        "deflectionLimit": 250
      }
    }
  }'`;

const faqs = [
  {
    question: "Does the F1 Composite MCP server require an API key or account?",
    answer:
      "No. All 22 tools and 10 dataset resources on https://www.f1composite.com/api/mcp are public, read-only, and free to call over Streamable HTTP (JSON-RPC 2.0) without authentication or registration.",
  },
  {
    question: "Do the MCP tools use the same equations and data as the calculators on the website?",
    answer:
      "Yes. Every MCP tool imports the exact same TypeScript engineering modules that power F1 Composite's public calculators, span tables, grating selector, window U-value screen, Canadian NAFS performance-grade calculator, and 114-profile catalog.",
  },
  {
    question: "Can an AI agent treat MCP tool outputs as a stamped structural design or formal price quote?",
    answer:
      "No. Tool results are preliminary engineering screens based on nominal cross-sections and reference EN 13706 or code parameters. Final member sizing, bolted connections, local buckling interaction, and compliance belong to the project engineer of record, and formal pricing and lead times come from an RFQ quotation.",
  },
  {
    question: "How can AI crawlers fetch clean Markdown or 1:1 CAD DXF drawings directly?",
    answer:
      "Send an HTTP GET with 'Accept: text/markdown' or append '.md' to any public page URL (for example, /what-is-frp.md) to receive a compact Markdown twin with YAML frontmatter. For 1:1 AutoCAD R12 (.dxf) cross-sections in millimeters or inches, call GET /api/cad-dxf?slug=i-200x100x10&unit=mm or invoke the generate_profile_cad_dxf MCP tool.",
  },
];

export default function McpServerPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "@id": `${SITE_URL}${pagePath}#app`,
          dateModified: updatedAt,
          name: `${company.brand} FRP Engineering & Catalog MCP Server`,
          alternateName: F1_MCP_SERVER_NAME,
          softwareVersion: F1_MCP_SERVER_VERSION,
          url: absoluteUrl(pagePath),
          description: pageDescription,
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          isPartOf: websiteRef,
          publisher: orgRef,
          provider: orgRef,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebAPI",
          "@id": `${SITE_URL}/api/mcp#webapi`,
          dateModified: updatedAt,
          name: `${company.brand} Streamable HTTP MCP Endpoint`,
          description: `${companyStatements.short} JSON-RPC 2.0 Model Context Protocol endpoint (${F1_MCP_SUPPORTED_PROTOCOLS.join(", ")}) exposing ${F1_MCP_TOOLS.length} deterministic FRP engineering tools and ${F1_MCP_RESOURCES.length} open datasets.`,
          endpointURL: F1_MCP_ENDPOINT,
          documentation: absoluteUrl(pagePath),
          provider: orgRef,
          isPartOf: websiteRef,
        }}
      />

      <PageHeader
        updated={updatedAt}
        tag="Tools"
        title="FRP engineering MCP server"
        description="Connect Claude, Cursor, VS Code, Windsurf, ChatGPT and custom engineering agents directly to F1 Composite's 114-profile catalog, structural calculators, open CSV/JSON datasets and 1:1 AutoCAD DXF generator over Model Context Protocol."
        facts={[
          { label: "Transport", value: "Streamable HTTP (JSON-RPC 2.0)" },
          { label: "Read-only tools", value: `${F1_MCP_TOOLS.length} deterministic tools` },
          { label: "Open resources", value: `${F1_MCP_RESOURCES.length} JSON & Markdown feeds` },
          { label: "Authentication", value: "None (public & CORS-open)" },
        ]}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools" },
          { label: "MCP server" },
        ]}
      />

      <PageNav
        items={[
          { id: "connect", label: "Quick connect" },
          { id: "tools", label: `${F1_MCP_TOOLS.length} tools` },
          { id: "datasets", label: "Resources & datasets" },
          { id: "markdown-cad", label: "Markdown & CAD APIs" },
          { id: "faq", label: "FAQ" },
        ]}
      />

      <PageSection
        id="connect"
        title="Connect an MCP client in under one minute"
        intro="Point any Streamable HTTP MCP client (protocol 2025-03-26 or 2024-11-05) at our production endpoint. Every tool is strictly read-only, deterministic, and side-effect free."
        tone="white"
      >
        <div className="mb-[20px] rounded-card border border-teal-border bg-teal-bg p-[16px]">
          <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Production Streamable HTTP Endpoint</p>
          <p className="mt-[4px] font-mono text-f16 font-bold text-t1">{F1_MCP_ENDPOINT}</p>
          <p className="mt-[6px] text-f14 text-t2">
            Discovery manifests:{" "}
            <a href="/.well-known/mcp.json" className="font-semibold text-teal-text hover:underline">
              /.well-known/mcp.json
            </a>{" "}
            ·{" "}
            <a href="/.well-known/agent-card.json" className="font-semibold text-teal-text hover:underline">
              /.well-known/agent-card.json
            </a>{" "}
            ·{" "}
            <a href="/api/ai-context" className="font-semibold text-teal-text hover:underline">
              /api/ai-context
            </a>{" "}
            ·{" "}
            <a href="/llms.txt" className="font-semibold text-teal-text hover:underline">
              /llms.txt
            </a>
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-2">
          <div className="rounded-card border border-border-default bg-bg2 p-[20px]">
            <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Claude Code / Claude Desktop</p>
            <p className="mt-[4px] text-f14 text-t2">
              Run <code className="font-mono text-f12">claude mcp add --transport http f1composite {F1_MCP_ENDPOINT}</code> or add to your MCP JSON configuration:
            </p>
            <pre className="mt-[12px] overflow-x-auto rounded-control border border-border-default bg-white p-[12px] font-mono text-f12 leading-relaxed text-t1">
              {claudeDesktopConfig}
            </pre>
          </div>

          <div className="rounded-card border border-border-default bg-bg2 p-[20px]">
            <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">VS Code (.vscode/mcp.json) / Cursor</p>
            <p className="mt-[4px] text-f14 text-t2">
              Add the remote HTTP server entry to <code className="font-mono text-f12">.vscode/mcp.json</code> or <code className="font-mono text-f12">.cursor/mcp.json</code>:
            </p>
            <pre className="mt-[12px] overflow-x-auto rounded-control border border-border-default bg-white p-[12px] font-mono text-f12 leading-relaxed text-t1">
              {cursorVsCodeConfig}
            </pre>
          </div>
        </div>

        <div className="mt-[16px] rounded-card border border-border-default bg-bg2 p-[20px]">
          <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Direct JSON-RPC 2.0 cURL Verification</p>
          <pre className="mt-[10px] overflow-x-auto rounded-control border border-border-default bg-white p-[12px] font-mono text-f12 leading-relaxed text-t1">
            {curlInitializeExample}
          </pre>
        </div>
      </PageSection>

      <PageSection
        id="tools"
        title="Deterministic engineering and catalog tools"
        count={`${F1_MCP_TOOLS.length} tools`}
        intro="Every tool executes the same pure TypeScript mechanics, code clauses, and catalog tables used across f1composite.com, returning both human-readable summaries and structured JSON."
        tone="muted"
      >
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th className="px-[14px] py-[8px] font-semibold text-t1">Tool name</th>
                <th className="px-[14px] py-[8px] font-semibold text-t1">Category</th>
                <th className="px-[14px] py-[8px] font-semibold text-t1">Engineering scope &amp; outputs</th>
              </tr>
            </thead>
            <tbody>
              {F1_MCP_TOOLS.map((tool) => (
                <tr key={tool.name} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className="whitespace-nowrap px-[14px] py-[8px] align-top font-mono text-f12 font-semibold text-teal-text">
                    {tool.name}
                  </th>
                  <td className="whitespace-nowrap px-[14px] py-[8px] align-top text-t2">{tool.category}</td>
                  <td className="px-[14px] py-[8px] align-top text-t2">{tool.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-[24px] grid grid-cols-1 gap-[12px] md:grid-cols-2">
          {F1_MCP_PROMPTS.map((prompt) => (
            <div key={prompt.name} className="rounded-card border border-border-default bg-white p-[16px]">
              <p className="font-mono text-f12 uppercase tracking-[0.06em] text-teal-text">Prompt · {prompt.name}</p>
              <p className="mt-[6px] text-f14 text-t2">{prompt.description}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection
        id="datasets"
        title="Machine-readable resources and open engineering datasets"
        count={`${F1_MCP_RESOURCES.length} resources`}
        intro="Read these resources through MCP resources/read or download them directly over HTTPS as UTF-8 CSV or structured JSON under Creative Commons Attribution 4.0 (CC BY 4.0)."
        tone="white"
      >
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th className="px-[14px] py-[8px] font-semibold text-t1">MCP resource URI</th>
                <th className="px-[14px] py-[8px] font-semibold text-t1">Format</th>
                <th className="px-[14px] py-[8px] font-semibold text-t1">Direct HTTPS feed</th>
              </tr>
            </thead>
            <tbody>
              {F1_MCP_RESOURCES.map((res) => (
                <tr key={res.uri} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className="whitespace-nowrap px-[14px] py-[8px] font-mono text-f12 font-semibold text-t1">
                    {res.uri}
                  </th>
                  <td className="whitespace-nowrap px-[14px] py-[8px] text-t2">{res.mimeType}</td>
                  <td className="px-[14px] py-[8px]">
                    <a href={res.publicUrl.replace(SITE_URL, "")} className="font-semibold text-teal-text hover:underline">
                      {res.publicUrl.replace(SITE_URL, "")}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-[20px] relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th className="px-[14px] py-[8px] font-semibold text-t1">Published engineering dataset</th>
                <th className="px-[14px] py-[8px] font-semibold text-t1">Source page</th>
                <th className="px-[14px] py-[8px] font-semibold text-t1">Downloads</th>
              </tr>
            </thead>
            <tbody>
              {DATASET_FILES.map((file) => (
                <tr key={file.id} className="border-b border-border-default last:border-b-0">
                  <th scope="row" className="px-[14px] py-[8px] font-semibold text-t1">
                    {file.name}
                  </th>
                  <td className="whitespace-nowrap px-[14px] py-[8px]">
                    <Link href={file.pagePath} className="text-teal-text hover:underline">
                      {file.pagePath}
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-[14px] py-[8px]">
                    <a href={file.path} className="font-semibold text-teal-text hover:underline">
                      CSV
                    </a>
                    {" · "}
                    <a href={datasetJsonPath(file)} className="font-semibold text-teal-text hover:underline">
                      JSON
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection
        id="markdown-cad"
        title="Markdown twins, 1:1 AutoCAD DXF API, and printable spec briefs"
        intro="In addition to JSON-RPC MCP calls, AI retrieval pipelines and CAD engineers can fetch clean text and drawings directly from deterministic REST endpoints allowed in robots.txt."
        tone="muted"
      >
        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-3">
          <div className="rounded-card border border-border-default bg-white p-[20px]">
            <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Markdown content negotiation</p>
            <h3 className="mt-[6px] text-f18 font-bold text-t1">90%+ lower token overhead</h3>
            <p className="mt-[8px] text-f14 leading-golden text-t2">
              Request any public HTML route with <code className="font-mono text-f12">Accept: text/markdown</code> or append{" "}
              <code className="font-mono text-f12">.md</code> (such as{" "}
              <a href="/what-is-frp.md" className="font-semibold text-teal-text hover:underline">
                /what-is-frp.md
              </a>{" "}
              or{" "}
              <a href="/products/fiberglass-structural-shapes.md" className="font-semibold text-teal-text hover:underline">
                /products/fiberglass-structural-shapes.md
              </a>
              ) to receive YAML frontmatter, GFM tables, and citation rules without page chrome.
            </p>
          </div>

          <div className="rounded-card border border-border-default bg-white p-[20px]">
            <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">1:1 AutoCAD R12 DXF generator</p>
            <h3 className="mt-[6px] text-f18 font-bold text-t1">Catalog &amp; custom sections</h3>
            <p className="mt-[8px] text-f14 leading-golden text-t2">
              Download 1:1 ASCII <code className="font-mono text-f12">.dxf</code> cross-sections in millimeters (<code className="font-mono text-f12">$INSUNITS 4</code>) or inches (<code className="font-mono text-f12">$INSUNITS 1</code>):{" "}
              <a href="/api/cad-dxf?slug=i-200x100x10&unit=mm" className="font-semibold text-teal-text hover:underline">
                I 200×100×10 (mm)
              </a>{" "}
              or{" "}
              <a href="/api/cad-dxf?slug=i-200x100x10&unit=in" className="font-semibold text-teal-text hover:underline">
                I 200×100×10 (in)
              </a>
              , or browse all static files in the{" "}
              <Link href="/resources/cad-library" className="font-semibold text-teal-text hover:underline">
                CAD library
              </Link>
              .
            </p>
          </div>

          <div className="rounded-card border border-border-default bg-white p-[20px]">
            <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Multi-format engineering briefs</p>
            <h3 className="mt-[6px] text-f18 font-bold text-t1">Markdown, JSON &amp; printable HTML</h3>
            <p className="mt-[8px] text-f14 leading-golden text-t2">
              Fetch single-section engineering spec briefs for any of the 114 catalog profiles in{" "}
              <a href="/api/spec-sheet?slug=i-200x100x10&format=md" className="font-semibold text-teal-text hover:underline">
                Markdown
              </a>
              ,{" "}
              <a href="/api/spec-sheet?slug=i-200x100x10&format=json" className="font-semibold text-teal-text hover:underline">
                JSON
              </a>
              , or{" "}
              <a href="/api/spec-sheet?slug=i-200x100x10&format=html" className="font-semibold text-teal-text hover:underline">
                printable RFQ HTML
              </a>{" "}
              with EN 13706 E23 properties, span loads, and supply terms.
            </p>
          </div>
        </div>
      </PageSection>

      <PageSection id="faq" title="Frequently asked questions" tone="white">
        <FAQList items={faqs} />
      </PageSection>

      <RelatedLinks
        title="Interactive tools & documentation"
        groups={[
          {
            title: "Engineering calculators",
            links: [
              { href: "/tools", label: "All FRP engineering tools" },
              { href: "/frp-profile-calculator", label: "FRP profile beam calculator" },
              { href: "/frp-span-tables", label: "Allowable uniform load span tables" },
            ],
          },
          {
            title: "Catalog & CAD data",
            links: [
              { href: "/tools/profile-finder", label: "Standard profile finder (114 sizes)" },
              { href: "/resources/cad-library", label: "1:1 AutoCAD DXF library" },
              { href: "/resources/technical-data", label: "EN 13706 E23 laminate technical data" },
            ],
          },
          {
            title: "Evidence & manuals",
            links: [
              { href: "/resources/evidence", label: "Third-party test reports & verification" },
              { href: "/resources/frp-profile-design-manual", label: "FRP profile design manual (Rev. B)" },
              { href: "/resources/downloads", label: "Document & certificate library" },
            ],
          },
        ]}
      />

      <InnerCTA
        title="Ready to turn a calculation or AI shortlist into a project quotation?"
        quoteHref="/contact?source=mcp-server&inquiry_type=rfq"
        text="Send your selected catalog profiles or custom section drawing, cut lengths, resin environment, and delivery port. Our engineering sales team responds within one business day."
      />
    </>
  );
}
