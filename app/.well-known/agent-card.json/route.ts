import { NextResponse } from "next/server";
import { company, companyStatements } from "@/content/data/company";
import { F1_MCP_ENDPOINT, F1_MCP_SERVER_VERSION, F1_MCP_TOOLS } from "@/lib/mcpCatalog";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

export function GET() {
  return NextResponse.json(
    {
      name: `${company.brand} Engineering & Catalog Agent Interface`,
      description: `${companyStatements.relationship} ${companyStatements.disambiguation}`,
      url: SITE_URL,
      version: F1_MCP_SERVER_VERSION,
      provider: {
        organization: company.legalName,
        parentOrganization: company.parent.name,
        url: SITE_URL,
        contactEmail: company.contact.email,
      },
      authentication: { schemes: ["none"] },
      defaultInputModes: ["application/json", "text/plain"],
      defaultOutputModes: ["application/json", "text/markdown"],
      endpoints: {
        mcpStreamableHttp: F1_MCP_ENDPOINT,
        mcpDiscovery: `${SITE_URL}/.well-known/mcp.json`,
        mcpDocumentation: `${SITE_URL}/mcp-server`,
        aiContextJson: `${SITE_URL}/api/ai-context`,
        llmsIndex: `${SITE_URL}/llms.txt`,
        llmsFullBrief: `${SITE_URL}/llms-full.txt`,
        publishedCatalogJson: `${SITE_URL}/downloads/data/f1-catalog.json`,
        cadDxfGenerator: `${SITE_URL}/api/cad-dxf`,
        profileSpecSheet: `${SITE_URL}/api/spec-sheet`,
        markdownNegotiation: "Send `Accept: text/markdown` or append `.md` to any public HTML route.",
      },
      skills: F1_MCP_TOOLS.map((tool) => ({
        id: tool.name,
        name: tool.title,
        category: tool.category,
        description: tool.description,
      })),
    },
    {
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "X-Robots-Tag": "noindex, follow",
      },
    },
  );
}

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
