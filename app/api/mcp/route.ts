/**
 * F1 Composite Model Context Protocol (MCP) Server — Streamable HTTP Transport
 * Supports MCP protocol versions "2025-03-26" and "2024-11-05" over JSON-RPC 2.0.
 *
 * Read-only engineering & catalog tools (22 tools, 10 dataset/knowledge resources,
 * 4 engineering workflow prompts) with open CORS and zero authentication required.
 */

import { NextResponse } from "next/server";
import { company, companyStatements } from "@/content/data/company";
import {
  buildMcpDiscoveryManifest,
  F1_MCP_PROMPTS,
  F1_MCP_RESOURCES,
  F1_MCP_SERVER_NAME,
  F1_MCP_SERVER_VERSION,
  F1_MCP_SUPPORTED_PROTOCOLS,
  F1_MCP_TOOLS,
} from "@/lib/mcpCatalog";
import { executeF1McpTool, getF1McpPrompt, readF1McpResource } from "@/lib/mcpTools";
import { SITE_URL } from "@/lib/seo";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Authorization, Mcp-Session-Id, MCP-Protocol-Version",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, MCP-Protocol-Version, Link",
  Link: `<${SITE_URL}/.well-known/mcp.json>; rel="service-desc", <${SITE_URL}/mcp-server>; rel="service-doc", <${SITE_URL}/llms.txt>; rel="describedby"`,
};

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

interface JsonRpcResponse {
  jsonrpc: "2.0";
  id: string | number | null;
  result?: unknown;
  error?: { code: number; message: string; data?: unknown };
}

function rpcOk(id: string | number | null, result: unknown): JsonRpcResponse {
  return { jsonrpc: "2.0", id, result };
}

function rpcErr(id: string | number | null, code: number, message: string, data?: unknown): JsonRpcResponse {
  return {
    jsonrpc: "2.0",
    id,
    error: { code, message, ...(data !== undefined ? { data } : {}) },
  };
}

async function handleRpcMessage(msg: unknown): Promise<JsonRpcResponse | null> {
  if (!msg || typeof msg !== "object" || Array.isArray(msg)) {
    return rpcErr(null, -32600, "Invalid JSON-RPC 2.0 request object.");
  }
  const req = msg as JsonRpcRequest;
  const hasId = Object.prototype.hasOwnProperty.call(req, "id");
  const id = req.id ?? null;

  if (req.jsonrpc !== "2.0" || typeof req.method !== "string" || !req.method) {
    return rpcErr(hasId ? id : null, -32600, "Invalid JSON-RPC 2.0 envelope (`jsonrpc: '2.0'` and string `method` required).");
  }

  // Notifications carry no `id` and expect no response object.
  if (!hasId) {
    return null;
  }

  const params = (req.params && typeof req.params === "object" && !Array.isArray(req.params) ? req.params : {}) as Record<string, unknown>;

  switch (req.method) {
    case "initialize": {
      const requestedVersion = typeof params.protocolVersion === "string" ? params.protocolVersion : "";
      const negotiated = (F1_MCP_SUPPORTED_PROTOCOLS as readonly string[]).includes(requestedVersion)
        ? requestedVersion
        : F1_MCP_SUPPORTED_PROTOCOLS[0];

      return rpcOk(id, {
        protocolVersion: negotiated,
        capabilities: {
          tools: { listChanged: false },
          resources: { subscribe: false, listChanged: false },
          prompts: { listChanged: false },
        },
        serverInfo: {
          name: F1_MCP_SERVER_NAME,
          title: `${company.brand} FRP Engineering & Catalog MCP Server`,
          version: F1_MCP_SERVER_VERSION,
        },
        instructions: `${companyStatements.relationship} ${companyStatements.disambiguation} Use these deterministic tools to search F1 Composite's 114 standard FRP profiles, run structural beam/column/span/guardrail/access/thermal/cut-list/rebar/window-Uw/NAFS/LCC screens, download 1:1 AutoCAD DXF drawings, and verify third-party test report scopes (${SITE_URL}/resources/evidence).`,
      });
    }

    case "ping":
      return rpcOk(id, {});

    case "tools/list":
      return rpcOk(id, {
        tools: F1_MCP_TOOLS.map((tool) => ({
          name: tool.name,
          title: tool.title,
          description: tool.description,
          inputSchema: tool.inputSchema,
          annotations: tool.annotations,
        })),
      });

    case "tools/call": {
      const toolName = typeof params.name === "string" ? params.name : "";
      if (!toolName) {
        return rpcErr(id, -32602, "Missing `params.name` for tools/call.");
      }
      const toolArgs =
        params.arguments && typeof params.arguments === "object" && !Array.isArray(params.arguments)
          ? (params.arguments as Record<string, unknown>)
          : {};
      const result = await executeF1McpTool(toolName, toolArgs);
      return rpcOk(id, result);
    }

    case "resources/list":
      return rpcOk(id, {
        resources: F1_MCP_RESOURCES.map((r) => ({
          uri: r.uri,
          name: r.name,
          description: r.description,
          mimeType: r.mimeType,
        })),
      });

    case "resources/templates/list":
      return rpcOk(id, {
        resourceTemplates: [
          {
            uriTemplate: "f1composite://datasets/{datasetId}.json",
            name: "f1composite open engineering dataset (JSON)",
            description: "Read any of F1 Composite's 6 published engineering datasets by ID (span-tables, gfrp-rebar-size-chart, molded-grating, pultruded-grating, e23-laminate-properties, calculator-validation-benchmarks).",
            mimeType: "application/json",
          },
        ],
      });

    case "resources/read": {
      const uri = typeof params.uri === "string" ? params.uri : "";
      if (!uri) return rpcErr(id, -32602, "Missing `params.uri` for resources/read.");
      const content = await readF1McpResource(uri);
      if (!content) {
        return rpcErr(id, -32002, `Resource not found: "${uri}".`);
      }
      return rpcOk(id, { contents: [content] });
    }

    case "prompts/list":
      return rpcOk(id, {
        prompts: F1_MCP_PROMPTS,
      });

    case "prompts/get": {
      const promptName = typeof params.name === "string" ? params.name : "";
      if (!promptName) return rpcErr(id, -32602, "Missing `params.name` for prompts/get.");
      const promptArgs: Record<string, string> = {};
      if (params.arguments && typeof params.arguments === "object" && !Array.isArray(params.arguments)) {
        for (const [k, v] of Object.entries(params.arguments as Record<string, unknown>)) {
          if (v != null) promptArgs[k] = String(v);
        }
      }
      const prompt = getF1McpPrompt(promptName, promptArgs);
      if (!prompt) return rpcErr(id, -32602, `Unknown prompt "${promptName}".`);
      return rpcOk(id, prompt);
    }

    default:
      return rpcErr(id, -32601, `Method not found: "${req.method}".`);
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(rpcErr(null, -32700, "Parse error: invalid JSON body."), {
      status: 400,
      headers: { ...CORS_HEADERS, "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
    });
  }

  const sessionId = request.headers.get("mcp-session-id");
  const responseHeaders: Record<string, string> = {
    ...CORS_HEADERS,
    "Cache-Control": "no-store",
    "X-Robots-Tag": "noindex",
    ...(sessionId ? { "Mcp-Session-Id": sessionId } : {}),
  };

  if (Array.isArray(body)) {
    if (body.length === 0) {
      return NextResponse.json(rpcErr(null, -32600, "Invalid Request: empty JSON-RPC batch."), {
        status: 400,
        headers: responseHeaders,
      });
    }
    const responses = (await Promise.all(body.map((item) => handleRpcMessage(item)))).filter(
      (res): res is JsonRpcResponse => res !== null,
    );
    if (responses.length === 0) {
      return new Response(null, { status: 202, headers: responseHeaders });
    }
    return NextResponse.json(responses, { status: 200, headers: responseHeaders });
  }

  const response = await handleRpcMessage(body);
  if (response === null) {
    return new Response(null, { status: 202, headers: responseHeaders });
  }
  return NextResponse.json(response, { status: 200, headers: responseHeaders });
}

export function GET(request: Request) {
  const accept = (request.headers.get("accept") ?? "").toLowerCase();
  // Streamable HTTP 2025-03-26: stateless servers without server-initiated SSE
  // return 405 Method Not Allowed when a client probes GET with text/event-stream.
  // Use `private, no-store` so edge CDNs never cache a 200 JSON response across Accept headers.
  if (accept.includes("text/event-stream") && !accept.includes("application/json")) {
    return new Response("Stateless MCP Streamable HTTP endpoint: send JSON-RPC 2.0 POST requests to /api/mcp.", {
      status: 405,
      headers: {
        ...CORS_HEADERS,
        Allow: "POST, GET, OPTIONS, DELETE",
        "Cache-Control": "private, no-store",
        Vary: "Accept",
        "X-Robots-Tag": "noindex",
      },
    });
  }

  return NextResponse.json(buildMcpDiscoveryManifest(), {
    status: 200,
    headers: {
      ...CORS_HEADERS,
      "Cache-Control": "private, no-store",
      Vary: "Accept",
      "X-Robots-Tag": "noindex",
    },
  });
}

export function DELETE() {
  // Stateless server does not persist server-side sessions; acknowledge cleanly.
  return new Response(null, {
    status: 204,
    headers: { ...CORS_HEADERS, "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}
