"use client";

import { useEffect } from "react";

interface BrowserModelContext {
  registerTool?: (tool: {
    name: string;
    description: string;
    inputSchema: Record<string, unknown>;
    annotations?: { readOnlyHint?: boolean };
    execute: (args: Record<string, unknown>) => Promise<unknown>;
  }) => void | (() => void);
}

const WEBMCP_TOOLS: readonly {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}[] = [
  {
    name: "search_f1_knowledge",
    description: "Search F1 Composite's 114 standard FRP profiles, product pages, guides, test reports, and tools.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string" }, kind: { type: "string" }, limit: { type: "integer" } },
      required: ["query"],
    },
  },
  {
    name: "find_standard_profiles",
    description: "Filter F1-STRUX standard pultruded FRP sections by shape, depth, max kg/m, and min Ix (cm4).",
    inputSchema: {
      type: "object",
      properties: {
        shape: { type: "string" },
        minDepthMm: { type: "number" },
        maxDepthMm: { type: "number" },
        maxMassKgPerM: { type: "number" },
        minIxCm4: { type: "number" },
      },
    },
  },
  {
    name: "get_profile_spec_sheet",
    description: "Get complete dimensions, section properties, EN 13706 E23 data, span loads, and DXF links for a catalog profile.",
    inputSchema: {
      type: "object",
      properties: { slugOrModel: { type: "string" } },
      required: ["slugOrModel"],
    },
  },
  {
    name: "get_evidence_and_supply_terms",
    description: "Retrieve F1 Composite supply terms (MOQ 1,000 m, lead times, die cost bands) and third-party test reports.",
    inputSchema: {
      type: "object",
      properties: { productFilter: { type: "string" } },
    },
  },
  {
    name: "check_frp_beam",
    description: "Run pultruded FRP beam bending, shear, and Timoshenko shear-corrected deflection screening.",
    inputSchema: {
      type: "object",
      properties: {
        shape: { type: "string" },
        hMm: { type: "number" },
        bMm: { type: "number" },
        twMm: { type: "number" },
        tfMm: { type: "number" },
        spanMm: { type: "number" },
        serviceLoad: { type: "number" },
        loadType: { type: "string" },
        deflectionLimit: { type: "number" },
      },
      required: ["shape", "hMm", "twMm", "spanMm", "serviceLoad"],
    },
  },
  {
    name: "find_metal_to_frp_equivalence",
    description: "Convert a steel or aluminum section to stiffness- and strength-equivalent pultruded FRP dimensions.",
    inputSchema: {
      type: "object",
      properties: {
        shape: { type: "string" },
        hMm: { type: "number" },
        bMm: { type: "number" },
        twMm: { type: "number" },
        sourceMaterialId: { type: "string" },
      },
      required: ["shape", "hMm", "twMm"],
    },
  },
  {
    name: "check_frp_column_buckling",
    description: "Check concentric axial column global/local buckling and find the lightest passing F1 catalog profiles.",
    inputSchema: {
      type: "object",
      properties: {
        shape: { type: "string" },
        hMm: { type: "number" },
        bMm: { type: "number" },
        tfMm: { type: "number" },
        lengthMm: { type: "number" },
        loadKn: { type: "number" },
      },
      required: ["shape", "hMm", "tfMm", "lengthMm", "loadKn"],
    },
  },
  {
    name: "lookup_frp_span_table",
    description: "Query published EN 13706 E23 allowable uniform load tables across 1.0 to 6.0 m spans.",
    inputSchema: {
      type: "object",
      properties: { family: { type: "string" }, spanM: { type: "number" }, minLoadKnPerM: { type: "number" } },
    },
  },
  {
    name: "select_frp_grating",
    description: "Filter F1-GRID molded and pultruded FRP grating panels by depth, open area, ball opening, and weight.",
    inputSchema: {
      type: "object",
      properties: {
        family: { type: "string" },
        depthMinMm: { type: "number" },
        openingMaxMm: { type: "number" },
        floorAreaM2: { type: "number" },
      },
    },
  },
  {
    name: "check_guardrail_loads",
    description: "Check FRP handrail posts and rails against OSHA 1910.29, IBC 2024, EN ISO 14122-3, and AS 1657.",
    inputSchema: {
      type: "object",
      properties: {
        caseId: { type: "string" },
        spacingMm: { type: "number" },
        heightMm: { type: "number" },
        postSizeMm: { type: "number" },
        postWallMm: { type: "number" },
      },
      required: ["spacingMm", "heightMm"],
    },
  },
  {
    name: "calculate_window_u_value",
    description: "Calculate whole-window thermal transmittance Uw (W/m2K) by EN ISO 10077-1 for FRP frames.",
    inputSchema: {
      type: "object",
      properties: {
        widthMm: { type: "number" },
        heightMm: { type: "number" },
        ufWPerM2K: { type: "number" },
        ugWPerM2K: { type: "number" },
        psiGWPerMK: { type: "number" },
      },
      required: ["ufWPerM2K", "ugWPerM2K"],
    },
  },
  {
    name: "generate_profile_cad_dxf",
    description: "Generate a 1:1 AutoCAD R12 (.dxf) cross-section download link for any catalog slug or custom section.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string" },
        shape: { type: "string" },
        dims: { type: "object" },
        unit: { type: "string" },
      },
    },
  },
];

async function invokeServerMcpTool(name: string, args: Record<string, unknown>) {
  const response = await fetch("/api/mcp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: `webmcp-${Date.now()}`,
      method: "tools/call",
      params: { name, arguments: args ?? {} },
    }),
  });
  const payload = (await response.json()) as { result?: unknown; error?: { message?: string } };
  if (payload.error) {
    throw new Error(payload.error.message ?? "MCP tool execution failed");
  }
  return payload.result;
}

/**
 * Registers 12 read-only F1 Composite engineering & catalog tools via the
 * browser WebMCP (`navigator.modelContext`) API when supported by agentic
 * browsers, delegating execution to `/api/mcp` with zero extra client bundle bloat.
 */
export default function WebMcpRegistrar() {
  useEffect(() => {
    if (typeof navigator === "undefined") return;
    const mc = (navigator as Navigator & { modelContext?: BrowserModelContext }).modelContext;
    if (!mc || typeof mc.registerTool !== "function") return;

    const cleanups: (() => void)[] = [];
    for (const tool of WEBMCP_TOOLS) {
      try {
        const dispose = mc.registerTool({
          name: tool.name,
          description: tool.description,
          inputSchema: tool.inputSchema,
          annotations: { readOnlyHint: true },
          execute: (args) => invokeServerMcpTool(tool.name, args),
        });
        if (typeof dispose === "function") cleanups.push(dispose);
      } catch {
        // Ignore duplicate registration across client soft-navigations
      }
    }

    return () => {
      for (const fn of cleanups) {
        try {
          fn();
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  return null;
}
