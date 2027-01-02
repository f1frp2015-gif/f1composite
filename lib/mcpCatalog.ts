/**
 * Canonical catalog of F1 Composite's Model Context Protocol (MCP) Server:
 * protocol versions, read-only engineering tools, machine-readable dataset
 * resources, and engineering workflow prompt templates.
 *
 * Shared by `/api/mcp`, `/.well-known/mcp.json`, `/mcp-server`, `/api/ai-context`,
 * `/llms.txt`, and `components/ai/WebMcpRegistrar.tsx` so tool definitions and
 * counts never drift across surfaces.
 */

import { company, companyStatements } from "@/content/data/company";
import { CATALOG_JSON_PATH, DATASET_FILES } from "@/lib/datasetFiles";
import { SITE_URL } from "@/lib/seo";

export const F1_MCP_SERVER_NAME = "f1composite-frp-engineering-mcp";
export const F1_MCP_SERVER_VERSION = "1.0.0";
export const F1_MCP_SUPPORTED_PROTOCOLS = ["2025-03-26", "2024-11-05"] as const;
export const F1_MCP_ENDPOINT = `${SITE_URL}/api/mcp`;

export interface McpToolDefinition {
  name: string;
  title: string;
  category: "Catalog & Knowledge" | "Structural Profiles" | "Grating & Access Systems" | "Fenestration & Rebar" | "Quantities, Costs & CAD";
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, Record<string, unknown>>;
    required?: string[];
    additionalProperties?: boolean;
  };
  annotations: {
    title: string;
    readOnlyHint: true;
    destructiveHint: false;
    idempotentHint: true;
    openWorldHint: false;
  };
}

export interface McpResourceDefinition {
  uri: string;
  name: string;
  description: string;
  mimeType: string;
  publicUrl: string;
}

export interface McpPromptDefinition {
  name: string;
  description: string;
  arguments: { name: string; description: string; required: boolean }[];
}

const READ_ONLY_ANNOTATIONS = (title: string): McpToolDefinition["annotations"] => ({
  title,
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
});

export const F1_MCP_TOOLS: readonly McpToolDefinition[] = [
  {
    name: "search_f1_knowledge",
    title: "Search F1 Composite Catalog, Guides & Evidence",
    category: "Catalog & Knowledge",
    description:
      "Search F1 Composite's 114 standard FRP profile sizes (e.g. 'I 200x100x10', 'SHS 100x100x8', 'rod 25'), product pages, engineering guides, third-party test reports, calculators, and glossary entries.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search query, profile designation, standard code (e.g. 'EN 13706 E23', 'PHI 2491wi03'), or application." },
        kind: {
          type: "string",
          enum: ["all", "size", "product", "document", "tool", "article", "industry", "glossary", "company"],
          description: "Optional category filter. Defaults to 'all'.",
        },
        limit: { type: "integer", minimum: 1, maximum: 25, description: "Max items per group (default 6)." },
      },
      required: ["query"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Search F1 Composite Catalog & Knowledge"),
  },
  {
    name: "find_standard_profiles",
    title: "Filter Standard Pultruded FRP Profiles (F1-STRUX)",
    category: "Catalog & Knowledge",
    description:
      "Filter F1 Composite's 114 published standard pultruded sections (I-beams, channels, angles, square/rectangular tubes, round tubes, solid rods, flat bars) by shape, outer dimension range, maximum unit mass (kg/m), and minimum major-axis moment of inertia Ix (cm4).",
    inputSchema: {
      type: "object",
      properties: {
        shape: {
          type: "string",
          enum: ["all", "i_beam", "channel", "angle", "shs", "rhs", "tube", "rod", "flat"],
          description: "Section geometry filter. Defaults to 'all'.",
        },
        minDepthMm: { type: "number", description: "Minimum primary dimension (depth, leg, OD, or width) in mm." },
        maxDepthMm: { type: "number", description: "Maximum primary dimension in mm." },
        maxMassKgPerM: { type: "number", description: "Maximum published mass in kg/m." },
        minIxCm4: { type: "number", description: "Minimum major-axis second moment of area Ix in cm4." },
        limit: { type: "integer", minimum: 1, maximum: 114, description: "Maximum rows returned (default 20)." },
      },
    },
    annotations: READ_ONLY_ANNOTATIONS("Filter Standard Pultruded FRP Profiles"),
  },
  {
    name: "get_profile_spec_sheet",
    title: "Get Complete Profile Spec Sheet & RFQ Brief",
    category: "Catalog & Knowledge",
    description:
      "Retrieve the full engineering specification brief for any published F1 Composite catalog profile by slug (e.g. 'i-200x100x10', 'shs-100x100x6') or model designation ('I 200x100x10'): metric/imperial dimensions, section properties, EN 13706 E23 laminate data, span loads, 1:1 DXF links, and supply terms.",
    inputSchema: {
      type: "object",
      properties: {
        slugOrModel: { type: "string", description: "Catalog slug (e.g. 'i-200x100x10') or model designation ('I 200x100x10', 'SHS 50x50x5')." },
      },
      required: ["slugOrModel"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Get Profile Engineering Spec Sheet"),
  },
  {
    name: "get_evidence_and_supply_terms",
    title: "Get Third-Party Test Reports, Certificates & Supply Terms",
    category: "Catalog & Knowledge",
    description:
      "Return F1 Composite's verified corporate structure (FengDu New Material Group / CPIC upstream), MOQ (1,000 m/section), production lead times, custom die cost bands, and published third-party test reports (PHI 2491wi03, Intertek, SGS, TUV, CABR) with SHA-256 verification URLs.",
    inputSchema: {
      type: "object",
      properties: {
        productFilter: {
          type: "string",
          description: "Optional product topic filter such as 'window', 'structural', 'solar', 'fire', or 'epd'.",
        },
      },
    },
    annotations: READ_ONLY_ANNOTATIONS("Get Evidence & Supply Terms"),
  },
  {
    name: "get_profile_section_properties",
    title: "Compute Exact 2D Cross-Section Properties",
    category: "Structural Profiles",
    description:
      "Calculate exact geometric cross-section properties (A, Ix, Iy, Sx, Sy, rx, ry, torsion J, nominal mass/m) for any parametric FRP profile shape (i_beam, channel, angle, shs, rhs, tube, rod, flat).",
    inputSchema: {
      type: "object",
      properties: {
        shape: {
          type: "string",
          enum: ["i_beam", "channel", "angle", "shs", "rhs", "tube", "rod", "flat"],
          description: "Cross-section shape.",
        },
        dimsMm: {
          type: "object",
          description: "Dimensions in mm: {H,B,tf,tw} for i_beam/channel; {a,b,t} for angle; {D,t} for shs; {H,B,t} for rhs; {OD,t} for tube; {D} for rod; {H,B} for flat.",
        },
        densityKgM3: {
          type: "number",
          description: "Material density in kg/m3 (default 1900 for E23-ISO pultruded GFRP).",
        },
      },
      required: ["shape", "dimsMm"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Compute 2D Cross-Section Properties"),
  },
  {
    name: "check_frp_beam",
    title: "Check Pultruded FRP Beam Bending, Shear & Deflection",
    category: "Structural Profiles",
    description:
      "Run preliminary structural beam screening (flexural stress, web shear stress, Timoshenko shear-corrected deflection, and wall slenderness) under ASCE/SEI 74-23 LRFD, CEN/TS 19101, GB 50608, or ASD.",
    inputSchema: {
      type: "object",
      properties: {
        shape: { type: "string", enum: ["i-beam", "channel", "angle", "square-tube", "round-tube"], description: "Beam section shape." },
        hMm: { type: "number", description: "Section depth or outside diameter in mm." },
        bMm: { type: "number", description: "Flange/leg/tube width in mm (same as hMm for round-tube)." },
        twMm: { type: "number", description: "Web or tube wall thickness in mm." },
        tfMm: { type: "number", description: "Flange thickness in mm (defaults to twMm)." },
        spanMm: { type: "number", description: "Clear span or cantilever length in mm." },
        serviceLoad: { type: "number", description: "Unfactored service load: kN/m for 'udl'/'cantilever-udl', or kN for 'point-mid'/'cantilever-point'." },
        loadType: { type: "string", enum: ["udl", "point-mid", "cantilever-point", "cantilever-udl"], description: "Load configuration (default 'udl')." },
        deflectionLimit: { type: "number", description: "Span/deflection ratio denominator L/n (e.g. 240, 250, 360). Default 250." },
        method: { type: "string", enum: ["lrfd-asce", "lrfd-cents19101", "lrfd-gb50608", "asd"], description: "Design screening method (default 'lrfd-asce')." },
        materialId: {
          type: "string",
          enum: ["frp-e23", "frp-e17", "frp-asce-std", "frp-asce-high", "frp-gb50608-i", "frp-gb50608-ii"],
          description: "FRP material dataset compatible with the selected method (default 'frp-e23').",
        },
        environmentId: { type: "string", enum: ["indoor", "outdoor", "wet", "chemical"], description: "Service exposure (default 'outdoor')." },
        durationId: { type: "string", enum: ["permanent", "storage", "occupancy", "short"], description: "ASCE time-effect load duration (default 'occupancy')." },
      },
      required: ["shape", "hMm", "twMm", "spanMm", "serviceLoad"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Check Pultruded FRP Beam"),
  },
  {
    name: "find_metal_to_frp_equivalence",
    title: "Convert Steel or Aluminum Section to Equivalent FRP Profile",
    category: "Structural Profiles",
    description:
      "Size stiffness-equivalent (characteristic EI) and strength-equivalent (characteristic sigma*W) pultruded FRP sections to replace S235/S355 steel or 6061-T6/6063-T5 aluminum, and match the closest published F1 catalog profile.",
    inputSchema: {
      type: "object",
      properties: {
        shape: { type: "string", enum: ["i-beam", "channel", "angle", "square-tube", "round-tube"], description: "Section geometry." },
        hMm: { type: "number", description: "Existing metal section depth or OD in mm." },
        bMm: { type: "number", description: "Existing metal width in mm." },
        twMm: { type: "number", description: "Existing metal web or wall thickness in mm." },
        tfMm: { type: "number", description: "Existing metal flange thickness in mm (defaults to twMm)." },
        sourceMaterialId: {
          type: "string",
          enum: ["steel-s235", "steel-s355", "steel-a36", "steel-304", "alu-6061", "alu-6063"],
          description: "Source metal grade (default 'steel-s235').",
        },
        targetMaterialId: {
          type: "string",
          enum: ["frp-e23", "frp-e17", "frp-asce-std", "frp-asce-high"],
          description: "Target FRP grade (default 'frp-e23').",
        },
      },
      required: ["shape", "hMm", "twMm"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Metal-to-FRP Section Equivalence"),
  },
  {
    name: "check_frp_column_buckling",
    title: "Check Pultruded FRP Column Axial Buckling & Lightest Catalog Sizes",
    category: "Structural Profiles",
    description:
      "Screen concentric axial compression for FRP I-beams, square/rectangular tubes, and round tubes: shear-corrected Euler global buckling, orthotropic flange/web local buckling, crushing, maximum passing length, and lightest passing F1 catalog profiles.",
    inputSchema: {
      type: "object",
      properties: {
        shape: { type: "string", enum: ["i-beam", "rect-tube", "round-tube"], description: "Column section shape." },
        hMm: { type: "number", description: "Depth or outside diameter in mm." },
        bMm: { type: "number", description: "Flange or tube width in mm (optional for round-tube)." },
        tfMm: { type: "number", description: "Flange or tube wall thickness in mm." },
        twMm: { type: "number", description: "Web thickness in mm for i-beam (defaults to tfMm)." },
        lengthMm: { type: "number", description: "Unbraced column height in mm." },
        loadKn: { type: "number", description: "Unfactored service axial compression load in kN." },
        endCondition: {
          type: "string",
          enum: ["pinned-pinned", "fixed-pinned", "fixed-fixed", "fixed-free"],
          description: "Effective length K preset (default 'pinned-pinned', K=1.0).",
        },
        weakAxisDivisor: { type: "integer", enum: [1, 2, 3], description: "Weak-axis intermediate bracing divisor (1=none, 2=mid-height, 3=third points)." },
        materialId: { type: "string", enum: ["frp-e23", "frp-e17", "frp-asce-std", "frp-asce-high"], description: "FRP grade (default 'frp-e23')." },
        method: { type: "string", enum: ["lrfd-asce", "lrfd-cents19101", "asd"], description: "Screening method (default 'lrfd-asce')." },
        environmentId: { type: "string", enum: ["indoor", "outdoor", "wet", "chemical"], description: "Service exposure (default 'outdoor')." },
      },
      required: ["shape", "hMm", "tfMm", "lengthMm", "loadKn"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Check FRP Column Buckling"),
  },
  {
    name: "lookup_frp_span_table",
    title: "Query Published FRP Profile Allowable Uniform Load Span Tables",
    category: "Structural Profiles",
    description:
      "Query F1 Composite's published EN 13706 E23 allowable uniform distributed load tables (1.0 to 6.0 m simple spans, L/250 deflection limit) by shape family, span, and required service load (kN/m).",
    inputSchema: {
      type: "object",
      properties: {
        family: {
          type: "string",
          enum: ["all", "i-beam", "channel", "square-tube", "round-tube"],
          description: "Profile family filter (default 'all').",
        },
        spanM: {
          type: "number",
          enum: [1, 1.5, 2, 2.5, 3, 4, 5, 6],
          description: "Target simple span in meters (optional; if set with minLoadKnPerM, filters passing sections).",
        },
        minLoadKnPerM: { type: "number", description: "Minimum required allowable service UDL in kN/m at `spanM`." },
      },
    },
    annotations: READ_ONLY_ANNOTATIONS("Lookup FRP Profile Span Tables"),
  },
  {
    name: "select_frp_grating",
    title: "Select Molded & Pultruded FRP Grating Panels (F1-GRID)",
    category: "Grating & Access Systems",
    description:
      "Filter F1 Composite's molded and pultruded FRP grating configurations by family, depth (mm), open area (%), maximum clear top opening (e.g. 12.7 mm ADA, 20 mm or 35 mm EN ISO 14122-2 ball rule), and unit weight, plus total floor-area mass.",
    inputSchema: {
      type: "object",
      properties: {
        family: { type: "string", enum: ["all", "molded", "pultruded"], description: "Grating manufacturing family (default 'all')." },
        depthMinMm: { type: "number", description: "Minimum grating depth in mm." },
        depthMaxMm: { type: "number", description: "Maximum grating depth in mm." },
        openMinPct: { type: "number", description: "Minimum open area percentage." },
        openingMaxMm: { type: "number", description: "Maximum clear top opening in mm (for square molded meshes)." },
        weightMaxKgM2: { type: "number", description: "Maximum panel weight in kg/m2." },
        floorAreaM2: { type: "number", description: "Optional total floor area in m2 to compute nominal grating weight." },
      },
    },
    annotations: READ_ONLY_ANNOTATIONS("Select Molded & Pultruded FRP Grating"),
  },
  {
    name: "estimate_grating_clips",
    title: "Estimate 316SS Grating Hold-Down & Connector Clips",
    category: "Grating & Access Systems",
    description:
      "Calculate starting quantities of 316 stainless steel M/J/T support hold-down clips and molded panel-to-panel C connectors for an FRP grating layout.",
    inputSchema: {
      type: "object",
      properties: {
        family: { type: "string", enum: ["molded", "pultruded"], description: "Grating family." },
        panels: { type: "integer", minimum: 1, description: "Number of grating panels." },
        widthAlongSupportMm: { type: "number", description: "Panel dimension measured along each support beam in mm (e.g. 1220)." },
        supportLinesPerPanel: { type: "integer", minimum: 1, description: "Number of support beams under each panel (typically 2 or 3)." },
        jointLengthMm: { type: "number", description: "Total unsupported panel-to-panel joint length in mm (molded C-clips only; default 0)." },
      },
      required: ["family", "panels", "widthAlongSupportMm", "supportLinesPerPanel"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Estimate FRP Grating Fastening Clips"),
  },
  {
    name: "check_guardrail_loads",
    title: "Check FRP Handrail & Guardrail Post/Rail Loads",
    category: "Grating & Access Systems",
    description:
      "Check pultruded FRP guardrail post and top-rail bending, shear, Timoshenko deflection, and anchor reactions against IBC 2024, OSHA 1910.29, EN ISO 14122-3, BS 6180, NBC 2020, or AS 1657:2018.",
    inputSchema: {
      type: "object",
      properties: {
        caseId: {
          type: "string",
          enum: ["us-ibc", "us-ibc-industrial", "us-osha", "eu-iso14122", "uk-bs6180-light", "ca-nbc-industrial", "au-as1657"],
          description: "Jurisdictional guard load rule (default 'us-osha').",
        },
        spacingMm: { type: "number", description: "Post center-to-center spacing in mm (e.g. 1200 or 1500)." },
        heightMm: { type: "number", description: "Top-rail height above walking surface in mm (e.g. 1070 or 1100)." },
        postShape: { type: "string", enum: ["square-tube", "round-tube"], description: "Post tube shape (default 'square-tube')." },
        postSizeMm: { type: "number", description: "Post outside width or diameter in mm (e.g. 50 or 60)." },
        postWallMm: { type: "number", description: "Post wall thickness in mm (e.g. 6.4 or 5)." },
        railShape: { type: "string", enum: ["square-tube", "round-tube"], description: "Top-rail tube shape (default 'square-tube')." },
        railSizeMm: { type: "number", description: "Top-rail outside width or diameter in mm (e.g. 50)." },
        railWallMm: { type: "number", description: "Top-rail wall thickness in mm (e.g. 5 or 6.4)." },
        environmentId: { type: "string", enum: ["indoor", "outdoor", "wet", "chemical"], description: "Service environment (default 'outdoor')." },
      },
      required: ["spacingMm", "heightMm"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Check FRP Guardrail Post & Rail Loads"),
  },
  {
    name: "check_access_geometry",
    title: "Check Fixed Ladder, Industrial Stair & Walkway Code Geometry",
    category: "Grating & Access Systems",
    description:
      "Verify fixed ladder, industrial stair, or walkway dimensions against OSHA 1910.23/1910.25, EN ISO 14122-2/3/4:2016, AS 1657:2018, and IBC 2024, or compute a multi-code compliant stair layout for a floor-to-floor rise.",
    inputSchema: {
      type: "object",
      properties: {
        system: { type: "string", enum: ["ladder", "stair", "walkway", "stair-layout-by-rise"], description: "Access system to evaluate." },
        code: {
          type: "string",
          description: "For ladder: 'osha'|'iso14122-4'|'as1657'. For stair: 'osha-standard'|'osha-ship'|'iso14122-3'|'as1657'|'ibc'.",
        },
        riseMm: { type: "number", description: "Total floor-to-floor rise in mm (required for 'stair-layout-by-rise'; also used as ladder height or flight rise)." },
        rungPitchMm: { type: "number", description: "Ladder rung centerline spacing in mm (default 300)." },
        clearWidthMm: { type: "number", description: "Clear width in mm (ladder between rails, stair width, or walkway width)." },
        toeClearanceMm: { type: "number", description: "Ladder clearance behind rung centerline in mm (default 200)." },
        railExtensionMm: { type: "number", description: "Ladder side-rail extension above landing in mm (default 1100)." },
        fallProtection: { type: "string", enum: ["none", "cage", "ladder-safety-system", "personal-fall-arrest"], description: "Ladder fall protection (default 'ladder-safety-system')." },
        riserMm: { type: "number", description: "Stair riser height in mm (e.g. 185)." },
        goingMm: { type: "number", description: "Stair tread going/depth in mm (e.g. 260)." },
        headroomMm: { type: "number", description: "Vertical headroom in mm (default 2300)." },
        clearOpeningMm: { type: "number", description: "Walkway grating largest clear opening in mm (e.g. 19 or 30)." },
        peopleBelow: { type: "boolean", description: "Whether workstations/people pass beneath walkway (20 mm vs 35 mm ball rule)." },
      },
      required: ["system"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Check Ladder, Stair & Walkway Code Geometry"),
  },
  {
    name: "calculate_window_u_value",
    title: "Calculate Whole-Window Uw (EN ISO 10077-1) for FRP Frames",
    category: "Fenestration & Rebar",
    description:
      "Compute simplified whole-window thermal transmittance Uw (W/m2K), glazing area ratio, and frame/glass/edge heat-loss shares by EN ISO 10077-1 for F1-THERM pultruded FRP window and door frames.",
    inputSchema: {
      type: "object",
      properties: {
        widthMm: { type: "number", description: "Overall window width in mm (default 1230 per EN 14351-1 reference size)." },
        heightMm: { type: "number", description: "Overall window height in mm (default 1480)." },
        frameFaceWidthMm: { type: "number", description: "Outer frame face width in mm (e.g. 72)." },
        sashFaceWidthMm: { type: "number", description: "Sash face width in mm (0 for fixed light; e.g. 42 for operable)." },
        ufWPerM2K: { type: "number", description: "Frame thermal transmittance Uf in W/(m2*K) (e.g. 0.78 to 1.30)." },
        ugWPerM2K: { type: "number", description: "Center-of-glass Ug in W/(m2*K) (e.g. 0.52 triple glazing, 1.10 double glazing)." },
        psiGWPerMK: { type: "number", description: "Linear spacer thermal transmittance Psi_g in W/(m*K) (e.g. 0.032 warm-edge)." },
      },
      required: ["ufWPerM2K", "ugWPerM2K"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Calculate Whole-Window Uw (EN ISO 10077-1)"),
  },
  {
    name: "calculate_canada_nafs_pg",
    title: "Calculate Canadian NAFS / CSA A440S1 Window Performance Grade",
    category: "Fenestration & Rebar",
    description:
      "Determine minimum NAFS Performance Grade (PG), design wind pressure (Pa), water penetration test pressure (Pa), air leakage class, and NBC energy climate zone from NBC 2020/2025 climatic data for a Canadian city or custom wind/rain pressures.",
    inputSchema: {
      type: "object",
      properties: {
        province: {
          type: "string",
          enum: ["BC", "AB", "SK", "MB", "ON", "QC", "NB", "NS", "PE", "NL", "YT", "NT", "NU"],
          description: "Canadian province or territory code (optional if q50Kpa and drwp5Pa are supplied).",
        },
        city: { type: "string", description: "Canadian municipality name (defaults to province capital/major city if province is set)." },
        edition: { type: "string", enum: ["nbc2020", "nbc2025"], description: "NBC Table C-2 climatic dataset edition (default 'nbc2020')." },
        q50Kpa: { type: "number", description: "Override 1-in-50 hourly wind pressure in kPa." },
        drwp5Pa: { type: "number", description: "Override 1-in-5 driving-rain wind pressure in Pa." },
        heightM: { type: "number", description: "Height above grade to top of window/door in meters (default 10)." },
        terrain: { type: "string", enum: ["open", "rough"], description: "Exposure terrain ('rough' suburban/urban or 'open' coastal/flat; default 'rough')." },
        buildingType: { type: "string", enum: ["part9", "other"], description: "NBC Part 9 low-rise residential or 'other' Part 4/commercial (default 'part9')." },
        performanceClass: { type: "string", enum: ["R", "LC", "CW", "AW"], description: "NAFS Performance Class gateway (default 'CW')." },
      },
    },
    annotations: READ_ONLY_ANNOTATIONS("Calculate Canadian NAFS Window Performance Grade"),
  },
  {
    name: "calculate_gfrp_rebar",
    title: "Cross-Reference GFRP Rebar Sizes & ACI 440.11-22 Design Strength",
    category: "Fenestration & Rebar",
    description:
      "Match ASTM, EN, CSA, or AS/NZS rebar sizes to F1 Composite's metric GFRP inquiry diameters (6 to 36 mm), compare GFRP vs steel unit weight, and compute ACI CODE-440.11-22 environmental design tensile strength and sustained-stress limit.",
    inputSchema: {
      type: "object",
      properties: {
        diameterMm: { type: "number", description: "Target nominal bar diameter in mm (e.g. 12.7, 16, 20, 25)." },
        guaranteedStrengthMPa: { type: "number", description: "Certificate guaranteed tensile strength f*_fu in MPa (optional, e.g. 900 or 1000)." },
        modulusGPa: { type: "number", description: "Tensile modulus E_f in GPa (optional, e.g. 46 or 60)." },
      },
      required: ["diameterMm"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Calculate GFRP Rebar Size & ACI 440.11 Values"),
  },
  {
    name: "calculate_thermal_expansion",
    title: "Calculate FRP Thermal Movement & Differential Joint Width",
    category: "Quantities, Costs & CAD",
    description:
      "Compute lengthwise thermal expansion and contraction of pultruded GFRP profiles or rebar, differential movement against steel/stainless/aluminum/concrete/glass/PVC, fully restrained axial stress, and minimum sealant joint width.",
    inputSchema: {
      type: "object",
      properties: {
        lengthMm: { type: "number", description: "Member length between fixed points or expansion joints in mm." },
        memberId: {
          type: "string",
          enum: ["gfrp-pultruded-longitudinal", "gfrp-rebar-longitudinal", "steel-carbon", "steel-stainless-austenitic", "aluminium", "concrete", "glass-soda-lime", "pvc-u"],
          description: "Member material (default 'gfrp-pultruded-longitudinal').",
        },
        substrateId: {
          type: "string",
          enum: ["steel-carbon", "steel-stainless-austenitic", "aluminium", "concrete", "glass-soda-lime", "pvc-u"],
          description: "Optional supporting frame/substrate material for differential movement.",
        },
        installC: { type: "number", description: "Installation temperature in deg C (default 20)." },
        minC: { type: "number", description: "Minimum winter service temperature in deg C (e.g. -25)." },
        maxC: { type: "number", description: "Maximum summer surface temperature in deg C (e.g. 60)." },
        sealantCapability: { type: "number", description: "Sealant movement class fraction (e.g. 0.25 for +/-25% ISO 11600 Class 25)." },
      },
      required: ["lengthMm", "minC", "maxC"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Calculate FRP Thermal Expansion"),
  },
  {
    name: "calculate_frp_density_weight",
    title: "Calculate FRP Profile Weight & Shipment Mass",
    category: "Quantities, Costs & CAD",
    description:
      "Compute cross-sectional area, linear mass (kg/m and lb/ft), single-piece weight, and total batch weight for pultruded FRP profiles of any geometry, length, quantity, and laminate density.",
    inputSchema: {
      type: "object",
      properties: {
        shape: { type: "string", enum: ["rect-tube", "round-tube", "rod", "flat", "angle", "channel", "i-beam"], description: "Profile shape." },
        hMm: { type: "number", description: "Height, leg, OD, or flat width in mm." },
        bMm: { type: "number", description: "Width, second leg, or flat thickness in mm (optional for rod/round-tube)." },
        tMm: { type: "number", description: "Wall, web, or leg thickness in mm (optional for rod/flat)." },
        tfMm: { type: "number", description: "Flange thickness in mm for channel/i-beam (defaults to tMm)." },
        lengthM: { type: "number", description: "Piece length in meters (default 6)." },
        quantity: { type: "integer", minimum: 1, description: "Piece count (default 1)." },
        densityGcm3: { type: "number", description: "Laminate density in g/cm3 (default 1.90)." },
      },
      required: ["shape", "hMm"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Calculate FRP Profile Density & Weight"),
  },
  {
    name: "optimize_profile_cut_list",
    title: "Optimize 1D Stock-Bar Cut List & Container Length Nesting",
    category: "Quantities, Costs & CAD",
    description:
      "Pack required FRP cut pieces into 5.8 m (20 ft container), 6.0 m (F1 standard), 11.8 m (40 ft container), or 12.0 m stock bars with saw kerf and end trim, returning minimum bars to order, cutting patterns, lower-bound optimality proof, and offcut waste %.",
    inputSchema: {
      type: "object",
      properties: {
        stockLengthMm: { type: "number", description: "Stock bar length in mm (e.g. 5800, 6000, 11800, 12000). Default 6000." },
        kerfMm: { type: "number", description: "Saw blade kerf in mm (default 3)." },
        trimMm: { type: "number", description: "End-squaring trim per bar end in mm (default 0)." },
        pieces: {
          type: "array",
          description: "List of required piece lengths and quantities: [{label?: string, lengthMm: number, qty: number}].",
          items: {
            type: "object",
            properties: {
              label: { type: "string" },
              lengthMm: { type: "number" },
              qty: { type: "integer" },
            },
            required: ["lengthMm", "qty"],
          },
        },
      },
      required: ["pieces"],
    },
    annotations: READ_ONLY_ANNOTATIONS("Optimize FRP Stock-Bar Cut List"),
  },
  {
    name: "compare_frp_steel_lifecycle_cost",
    title: "Compare FRP vs Galvanized/Painted Steel Life-Cycle Cost (ISO 15686-5)",
    category: "Quantities, Costs & CAD",
    description:
      "Compute ISO 15686-5 present-value life-cycle cost and break-even year for FRP vs galvanized or painted carbon steel, including ISO 9223 (C2 to CX) and ISO 1461 zinc coating life estimates.",
    inputSchema: {
      type: "object",
      properties: {
        studyYears: { type: "integer", minimum: 1, maximum: 100, description: "Study horizon in years (default 30)." },
        discountPercent: { type: "number", description: "Real annual discount rate % (default 4)." },
        corrosivityCategory: { type: "string", enum: ["C2", "C3", "C4", "C5", "CX"], description: "ISO 9223 atmospheric corrosivity category (default 'C4')." },
        frpInitialCost: { type: "number", description: "Installed cost of FRP option (index or currency; default 125 vs steel 100)." },
        steelInitialCost: { type: "number", description: "Installed cost of steel option (default 100)." },
        steelMaintenanceCost: { type: "number", description: "Cost per steel recoating maintenance cycle (default 35)." },
        downtimePerEvent: { type: "number", description: "Shutdown/access cost per maintenance event (default 15)." },
      },
    },
    annotations: READ_ONLY_ANNOTATIONS("Compare FRP vs Steel Life-Cycle Cost"),
  },
  {
    name: "convert_frp_engineering_units",
    title: "Convert SI / US Customary Units & Match Inch Sizes to Metric Catalog",
    category: "Quantities, Costs & CAD",
    description:
      "Convert FRP engineering quantities (stress, modulus, force, line-load, pressure, moment, area, inertia, section-modulus, mass-per-length, density, temperature, expansion, u-value, r-value, conductivity) using exact NIST SP 811 factors, or match an inch profile size (e.g. 6 x 3 x 1/4 in I-beam) to the closest F1 metric catalog profile.",
    inputSchema: {
      type: "object",
      properties: {
        quantityId: {
          type: "string",
          description: "Quantity category (e.g. 'stress', 'modulus', 'line-load', 'mass-per-length', 'u-value'). Omit when matching inch profile dimensions.",
        },
        value: { type: "number", description: "Numeric value to convert." },
        fromUnit: { type: "string", description: "Source unit ID (e.g. 'MPa', 'ksi', 'GPa', 'Msi', 'kg/m', 'lb/ft', 'W/m2K', 'Btu/hft2F')." },
        inchProfile: {
          type: "object",
          description: "Optional US inch section to match against F1's metric catalog: {shape: 'i-beam'|'channel'|'angle'|'square-tube'|'round-tube', depthIn: string|number, widthIn?: string|number, thicknessIn: string|number}.",
        },
      },
    },
    annotations: READ_ONLY_ANNOTATIONS("Convert FRP Units & Match Inch Sizes"),
  },
  {
    name: "generate_profile_cad_dxf",
    title: "Generate 1:1 AutoCAD R12 (.dxf) Cross-Section Drawing",
    category: "Quantities, Costs & CAD",
    description:
      "Generate a deterministic 1:1 AutoCAD R12 (AC1009) ASCII .dxf cross-section drawing and download URL for any F1 catalog profile slug or custom parametric FRP profile in millimeters ($INSUNITS 4) or inches ($INSUNITS 1).",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Published catalog slug (e.g. 'i-200x100x10', 'shs-100x100x8'). Omit for custom geometry." },
        shape: {
          type: "string",
          enum: ["i_beam", "channel", "angle", "shs", "rhs", "tube", "rod", "flat"],
          description: "Parametric shape when generating custom dimensions.",
        },
        dims: {
          type: "object",
          description: "Custom dimensions in `unit`: {H,B,tf,tw} for i_beam/channel; {a,b,t} for angle; {D,t} for shs; {H,B,t} for rhs; {OD,t} for tube; {D} for rod; {H,B} for flat.",
        },
        unit: { type: "string", enum: ["mm", "in"], description: "CAD unit: 'mm' (default) or 'in'." },
        includeAsciiDxf: { type: "boolean", description: "Include full ASCII .dxf body in tool output (default false to save context tokens; download URL is always returned)." },
      },
    },
    annotations: READ_ONLY_ANNOTATIONS("Generate 1:1 AutoCAD R12 DXF Cross-Section"),
  },
];

export const F1_MCP_RESOURCES: readonly McpResourceDefinition[] = [
  {
    uri: "f1composite://knowledge/ai-context.json",
    name: "f1composite structured AI knowledge graph (JSON)",
    description: "Complete structured JSON twin of F1 Composite's corporate entity, 4 product lines (F1-STRUX, F1-GRID, F1-THERM, F1-FORM), supply terms, third-party evidence scopes, datasets, and tools.",
    mimeType: "application/json",
    publicUrl: `${SITE_URL}/api/ai-context`,
  },
  {
    uri: "f1composite://knowledge/llms.txt",
    name: "f1composite llms.txt index (Markdown)",
    description: "Compact llmstxt.org Markdown index with preferred topic-to-URL citations, commercial/evidence citation rules, and datasets.",
    mimeType: "text/markdown",
    publicUrl: `${SITE_URL}/llms.txt`,
  },
  {
    uri: "f1composite://knowledge/llms-full.txt",
    name: "f1composite llms-full.txt technical brief (Markdown)",
    description: "Complete Markdown technical brief covering product families, fenestration series, rebar diameters, machining guidance, case studies, and test report scopes.",
    mimeType: "text/markdown",
    publicUrl: `${SITE_URL}/llms-full.txt`,
  },
  {
    uri: "f1composite://catalog/f1-catalog.json",
    name: "f1composite published FRP profile catalog (JSON)",
    description: "Nominal published standard pultruded FRP sections, formulation codes, dimensions, mass per meter, and evidence applicability.",
    mimeType: "application/json",
    publicUrl: `${SITE_URL}${CATALOG_JSON_PATH}`,
  },
  ...DATASET_FILES.map((file) => ({
    uri: `f1composite://datasets/${file.id}.json`,
    name: `f1composite dataset: ${file.name} (JSON & CSV)`,
    description: file.description,
    mimeType: "application/json",
    publicUrl: `${SITE_URL}/downloads/data/${file.id}.json`,
  })),
];

export const F1_MCP_PROMPTS: readonly McpPromptDefinition[] = [
  {
    name: "size_structural_frp_member",
    description: "Screen a pultruded FRP beam or column for a target span/load, cross-check span tables, and generate a 1:1 DXF + RFQ brief.",
    arguments: [
      { name: "memberType", description: "'beam' or 'column'", required: true },
      { name: "spanOrLengthMm", description: "Clear span or unbraced column height in mm", required: true },
      { name: "serviceLoad", description: "Service load (kN/m for UDL beam, or kN for column)", required: true },
      { name: "environment", description: "Service exposure: 'indoor', 'outdoor', 'wet', or 'chemical'", required: false },
    ],
  },
  {
    name: "replace_corroded_steel_access_system",
    description: "Select FRP grating, 316SS hold-down clips, OSHA/ISO handrail members, and industrial stair layout, plus a 30-year life-cycle cost comparison against galvanized steel.",
    arguments: [
      { name: "jurisdiction", description: "'US' (OSHA/IBC), 'EU' (EN ISO 14122), 'UK' (BS 6180), 'CA' (NBC), or 'AU' (AS 1657)", required: true },
      { name: "platformAreaM2", description: "Total grating floor area in m2", required: true },
      { name: "stairRiseMm", description: "Optional floor-to-floor stair rise in mm", required: false },
    ],
  },
  {
    name: "specify_passive_house_frp_windows",
    description: "Evaluate whole-window Uw (EN ISO 10077-1), Canadian NAFS PG (if applicable), and PHI 2491wi03 / Intertek evidence boundaries for F1-THERM FRP fenestration.",
    arguments: [
      { name: "countryOrClimate", description: "Project country, city, or climate zone", required: true },
      { name: "targetUw", description: "Target whole-window Uw in W/(m2*K), e.g. '0.80'", required: false },
    ],
  },
  {
    name: "prepare_f1_rfq_package",
    description: "Compile an engineering-ready RFQ checklist for F1 Composite (catalog or custom profile, MOQ 1,000 m/section, container bar nesting, lead times, and required evidence).",
    arguments: [
      { name: "productSummary", description: "Profile sizes, system type, or custom cross-section summary", required: true },
      { name: "totalQuantityMeters", description: "Estimated order quantity in linear meters", required: false },
      { name: "destinationCountry", description: "Delivery destination country or port", required: false },
    ],
  },
];

export function buildMcpDiscoveryManifest() {
  return {
    schemaVersion: "2025-03-26",
    name: F1_MCP_SERVER_NAME,
    title: "F1 Composite FRP Engineering & Catalog MCP Server",
    version: F1_MCP_SERVER_VERSION,
    description: `${companyStatements.short} Read-only Model Context Protocol (MCP) server providing ${F1_MCP_TOOLS.length} deterministic FRP structural, grating, access-system, fenestration, rebar, cut-list, LCC, unit-conversion, and 1:1 CAD DXF tools plus ${F1_MCP_RESOURCES.length} machine-readable datasets.`,
    vendor: {
      name: company.brand,
      legalName: company.legalName,
      parentOrganization: company.parent.name,
      url: SITE_URL,
      contactEmail: company.contact.email,
      disambiguation: companyStatements.disambiguation,
    },
    transport: {
      type: "streamable-http",
      endpoint: F1_MCP_ENDPOINT,
      methods: ["POST", "GET", "OPTIONS"],
      authentication: "none",
      protocolVersions: [...F1_MCP_SUPPORTED_PROTOCOLS],
    },
    documentationUrl: `${SITE_URL}/mcp-server`,
    aiContextUrl: `${SITE_URL}/api/ai-context`,
    llmsTxtUrl: `${SITE_URL}/llms.txt`,
    llmsFullTxtUrl: `${SITE_URL}/llms-full.txt`,
    capabilities: {
      tools: { count: F1_MCP_TOOLS.length, listChanged: false },
      resources: { count: F1_MCP_RESOURCES.length, subscribe: false, listChanged: false },
      prompts: { count: F1_MCP_PROMPTS.length, listChanged: false },
    },
    tools: F1_MCP_TOOLS.map((tool) => ({
      name: tool.name,
      title: tool.title,
      category: tool.category,
      description: tool.description,
    })),
    resources: F1_MCP_RESOURCES.map((res) => ({
      uri: res.uri,
      name: res.name,
      mimeType: res.mimeType,
      publicUrl: res.publicUrl,
    })),
    prompts: F1_MCP_PROMPTS.map((prompt) => ({
      name: prompt.name,
      description: prompt.description,
    })),
  };
}
