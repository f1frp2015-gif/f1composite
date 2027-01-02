/**
 * Deterministic execution handlers for F1 Composite's 22 MCP engineering &
 * catalog tools, 10 machine-readable resources, and 4 workflow prompts.
 *
 * Every calculation calls the exact same pure TypeScript modules used by the
 * public pages and CI tests — zero duplicated formulas or drifting numbers.
 */

import { company, companyStatements, moqText, supplyTerms, usdRange, weeks } from "@/content/data/company";
import { commercialFacts, engineeringEvidence, reportedResults } from "@/content/data/engineeringEvidence";
import { verificationForEvidence, verificationPath } from "@/content/data/reportVerification";
import {
  checkLadder,
  checkStair,
  checkWalkway,
  ladderInputError,
  stairInputError,
  WALKWAY_LOADS,
  type FallProtection,
  type LadderCode,
  type StairCode,
} from "@/lib/accessGeometry";
import { generateProfileDxf, normalizeDxfShape, type DxfUnit } from "@/lib/cadDxf";
import { catalogPublicPayload } from "@/lib/catalog/publicPayload";
import { getPublishedCatalog } from "@/lib/catalog/published";
import { sectionRow } from "@/lib/catalog/sectionRows";
import { computeProperties, designation, SHAPES, validateGeometry, type ShapeId } from "@/lib/catalog/shapes";
import { buildProducts, nearestStandardProfile, type StandardSection } from "@/lib/catalog/standardProfiles";
import { calculateCutList, cutListError, STOCK_OPTIONS, type CutPiece } from "@/lib/cutList";
import { datasheetHrefForModel } from "@/lib/datasheetContent";
import { datasetJsonPayload } from "@/lib/datasetFiles";
import {
  CANADA_LOCATIONS,
  climateValues,
  DEFAULT_CITY,
  findLocation,
  nbcClimateZone,
  type ClimateEdition,
  type ProvinceCode,
} from "@/lib/fenestration/canadaClimate";
import {
  nafsRequirements,
  type BuildingType,
  type PerformanceClass,
  type Terrain,
} from "@/lib/fenestration/nafsCanada";
import {
  checkColumn,
  columnInputError,
  END_CONDITIONS,
  lightestPassing,
  maxColumnLength,
  type ColumnInput,
  type ColumnShape,
} from "@/lib/frpColumn";
import { calculateDensity, type DensityShape } from "@/lib/frpDensity";
import type { DesignMethod } from "@/lib/frpDesignBasis";
import type { FrpSectionShape } from "@/lib/frpSectionProperties";
import { layoutStair } from "@/lib/frpStairLayout";
import { ACI_440_11, GFRP_STANDARDS_BY_MARKET, gfrpDesignValues, gfrpUnitMass, matchGfrpSize } from "@/lib/gfrpRebar";
import { estimateGratingClips } from "@/lib/gratingClipEstimate";
import { buildGratingRows, filterGratingRows, gratingAreaWeight } from "@/lib/gratingSelector";
import { checkGuardrail, guardInputError, type GuardInput } from "@/lib/guardrailLoads";
import { calculateLcc, galvanizingLife, lccInputError, type CorrosivityId, type LccInput } from "@/lib/lifeCycleCost";
import { buildLlmsContent, buildLlmsIndex } from "@/lib/llmsContent";
import { F1_MCP_PROMPTS, F1_MCP_RESOURCES, F1_MCP_TOOLS } from "@/lib/mcpCatalog";
import {
  calculateBeam,
  calculateEquivalence,
  METHOD_MATERIALS,
  profileInputError,
  type BeamInputs,
  type EquivalenceInputs,
  type ProfileLoadType,
} from "@/lib/profileCalculation";
import { buildPublicKnowledge } from "@/lib/publicKnowledge";
import { buildRfqHref } from "@/lib/rfq";
import { buildSearchIndex } from "@/lib/search/buildIndex";
import { prepareIndex, search } from "@/lib/search/query";
import type { SearchKind } from "@/lib/search/types";
import { SITE_URL } from "@/lib/seo";
import { buildSpanTables, DESIGN_BASIS, SPANS_MM } from "@/lib/spanTables";
import { buildProfileSpecData, buildProfileSpecMarkdown } from "@/lib/specSheet";
import { calculateThermalMovement, thermalMovementError } from "@/lib/thermalMovement";
import { convertAll, formatValue, inchSizeToCatalog, parseInches, quantity, type InchShape } from "@/lib/unitConverter";
import { calcWindowUw } from "@/lib/windowUValue";

export interface McpToolCallResult {
  content: { type: "text"; text: string }[];
  structuredContent?: Record<string, unknown>;
  isError?: boolean;
}

let cachedPreparedIndex: ReturnType<typeof prepareIndex> | null = null;
function getPreparedSearchIndex() {
  if (!cachedPreparedIndex) {
    cachedPreparedIndex = prepareIndex(buildSearchIndex());
  }
  return cachedPreparedIndex;
}

function okResult(summary: string, data: Record<string, unknown>): McpToolCallResult {
  return {
    content: [{ type: "text", text: `${summary}\n\n${JSON.stringify(data, null, 2)}` }],
    structuredContent: data,
    isError: false,
  };
}

function errResult(message: string): McpToolCallResult {
  return {
    content: [{ type: "text", text: `Error: ${message}` }],
    isError: true,
  };
}

function num(v: unknown, fallback?: number): number | undefined {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string" && v.trim() !== "") {
    const parsed = Number(v);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function str(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v.trim() : fallback;
}

export async function executeF1McpTool(
  name: string,
  rawArgs: Record<string, unknown> = {},
): Promise<McpToolCallResult> {
  const known = F1_MCP_TOOLS.some((t) => t.name === name);
  if (!known) {
    return errResult(`Unknown tool "${name}". Call tools/list to see all ${F1_MCP_TOOLS.length} F1 Composite tools.`);
  }

  try {
    switch (name) {
      case "search_f1_knowledge": {
        const q = str(rawArgs.query);
        if (!q) return errResult("`query` is required.");
        const limit = Math.min(25, Math.max(1, Math.trunc(num(rawArgs.limit, 6) ?? 6)));
        const kindFilter = str(rawArgs.kind, "all");
        const res = search(getPreparedSearchIndex(), q, limit);
        const groups = res.groups
          .filter((g) => kindFilter === "all" || g.kind === (kindFilter as SearchKind))
          .map((g) => ({
            kind: g.kind,
            label: g.label,
            totalMatches: g.total,
            items: g.hits.map((h) => ({
              title: h.entry.title,
              url: h.entry.url.startsWith("http") ? h.entry.url : `${SITE_URL}${h.entry.url}`,
              summary: h.entry.summary,
              ...(h.entry.badge ? { badge: h.entry.badge } : {}),
              ...(h.entry.size?.dxf ? { dxfUrl: `${SITE_URL}${h.entry.size.dxf}` } : {}),
            })),
          }));
        return okResult(
          `Found ${res.total} match(es) across ${groups.length} category group(s) for "${q}".`,
          { query: q, closestSizeFallback: res.closest, totalMatches: res.total, groups },
        );
      }

      case "find_standard_profiles": {
        const shapeFilter = str(rawArgs.shape, "all");
        const minDepth = num(rawArgs.minDepthMm);
        const maxDepth = num(rawArgs.maxDepthMm);
        const maxMass = num(rawArgs.maxMassKgPerM);
        const minIx = num(rawArgs.minIxCm4);
        const limit = Math.min(114, Math.max(1, Math.trunc(num(rawArgs.limit, 20) ?? 20)));

        const rows = buildProducts()
          .map((p) => sectionRow(p.model, p.geometry.shape as ShapeId, p.geometry.dims, p.weight))
          .filter((r): r is NonNullable<typeof r> => r !== null)
          .filter((r) => {
            if (shapeFilter !== "all" && r.shape !== shapeFilter) return false;
            if (minDepth != null && r.d < minDepth) return false;
            if (maxDepth != null && r.d > maxDepth) return false;
            if (maxMass != null && r.mass != null && r.mass > maxMass) return false;
            if (minIx != null && r.Ix < minIx) return false;
            return true;
          });

        const items = rows.slice(0, limit).map((r) => ({
          slug: r.slug,
          model: r.model,
          shape: r.shape,
          dimsMm: r.dims,
          publishedMassKgPerM: r.mass,
          areaMm2: r.A,
          ixCm4: r.Ix,
          iyCm4: r.Iy,
          wxCm3: r.Wx,
          wyCm3: r.Wy,
          datasheetUrl: `${SITE_URL}${datasheetHrefForModel(r.model) ?? `/datasheets/${r.slug}`}`,
          specSheetUrl: `${SITE_URL}/api/spec-sheet?slug=${r.slug}&format=md`,
          dxfUrl: r.dxf ? `${SITE_URL}/cad/${r.slug}.dxf` : `${SITE_URL}/api/cad-dxf?slug=${r.slug}`,
        }));

        return okResult(
          `Matched ${rows.length} F1-STRUX standard profile(s); showing ${items.length}.`,
          {
            totalMatched: rows.length,
            returned: items.length,
            moq: moqText,
            catalogLeadTime: weeks(supplyTerms.catalogLeadTimeWeeks),
            profiles: items,
          },
        );
      }

      case "get_profile_spec_sheet": {
        const query = str(rawArgs.slugOrModel);
        if (!query) return errResult("`slugOrModel` is required (e.g. 'i-200x100x10' or 'I 200x100x10').");
        const spec = buildProfileSpecData(query);
        if (!spec) {
          return errResult(`No published F1 catalog profile matched "${query}". Call find_standard_profiles to list valid slugs.`);
        }
        return {
          content: [{ type: "text", text: buildProfileSpecMarkdown(spec) }],
          structuredContent: spec as unknown as Record<string, unknown>,
          isError: false,
        };
      }

      case "get_evidence_and_supply_terms": {
        const filter = str(rawArgs.productFilter).toLowerCase();
        const docs = engineeringEvidence
          .filter((doc) => {
            if (!filter) return true;
            const hay = `${doc.id} ${doc.reference} ${doc.title} ${doc.scope} ${doc.product}`.toLowerCase();
            return hay.includes(filter);
          })
          .map((doc) => {
            const ver = verificationForEvidence(doc.id);
            const resultSummary = reportedResults.filter((r) => r.id === doc.id).map((r) => ({
              tested: r.tested,
              result: r.result,
              standard: r.method,
              date: r.date,
            }));
            return {
              id: doc.id,
              reference: doc.reference,
              title: doc.title,
              productRoute: `${SITE_URL}${doc.product}`,
              pdfUrl: `${SITE_URL}${doc.file}`,
              verificationUrl: ver ? `${SITE_URL}${verificationPath(ver.slug)}` : `${SITE_URL}/resources/evidence`,
              scope: doc.scope,
              reportedConclusions: resultSummary,
            };
          });

        return okResult(
          `Returned F1 Composite corporate profile, supply terms, and ${docs.length} published third-party evidence record(s).`,
          {
            company: {
              brand: company.brand,
              legalName: company.legalName,
              disambiguation: companyStatements.disambiguation,
              relationship: companyStatements.relationship,
              production: companyStatements.production,
              upstreamParent: company.upstream,
              manufacturingLocations: company.production.locations,
              contact: {
                salesDirector: company.contact.salesName,
                email: company.contact.email,
                phone: company.contact.phone,
                rfqUrl: `${SITE_URL}/contact?utm_source=mcp`,
              },
            },
            supplyTerms: {
              moq: moqText,
              standardLengthM: supplyTerms.standardLengthM,
              catalogLeadTime: weeks(supplyTerms.catalogLeadTimeWeeks),
              existingDieVariantLeadTime: weeks(supplyTerms.existingDieVariantLeadTimeWeeks),
              newCustomDieLeadTime: weeks(supplyTerms.newDieLeadTimeWeeks),
              dieManufactureLeadTime: weeks(supplyTerms.dieManufactureWeeks),
              fenestrationLeadTime: weeks(supplyTerms.fenestrationLeadTimeWeeks),
              dieCostSingleCavityUsd: usdRange(supplyTerms.dieCostUsd.singleCavity),
              dieCostLargeOrMultiCavityUsd: usdRange(supplyTerms.dieCostUsd.largeOrMultiCavity),
              samplePolicy: supplyTerms.samplePolicy,
              responseTime: supplyTerms.responseTime,
            },
            boundaries: {
              pricing: commercialFacts.pricing,
              availability: commercialFacts.availability,
              compliance: commercialFacts.compliance,
              certificates: companyStatements.certificates,
              planningPriceEstimatorUrl: `${SITE_URL}/fiberglass-pultruded-profile-price`,
              evidenceIndexUrl: `${SITE_URL}/resources/evidence`,
            },
            evidenceDocuments: docs,
          },
        );
      }

      case "get_profile_section_properties": {
        const shape = normalizeDxfShape(str(rawArgs.shape));
        if (!shape || !(shape in SHAPES)) {
          return errResult("Valid `shape` is required (i_beam, channel, angle, shs, rhs, tube, rod, flat).");
        }
        const rawDims = (rawArgs.dimsMm && typeof rawArgs.dimsMm === "object" ? rawArgs.dimsMm : {}) as Record<string, unknown>;
        const dims: Record<string, number> = {};
        for (const [k, v] of Object.entries(rawDims)) {
          const n = num(v);
          if (n != null) dims[k] = n;
        }
        const geo = { kind: "parametric" as const, shape, dims };
        const validationErr = validateGeometry(geo);
        if (validationErr) return errResult(validationErr);
        const density = num(rawArgs.densityKgM3, 1900) ?? 1900;
        if (density <= 0) return errResult("`densityKgM3` must be positive.");
        const props = computeProperties(geo, density);
        const label = designation(geo);

        return okResult(
          `Computed 2D section properties for ${label}: A=${props.A.toFixed(1)} mm², Ix=${(props.Ix / 1e4).toFixed(2)} cm⁴, mass=${(props.massPerMetre ?? 0).toFixed(2)} kg/m.`,
          {
            designation: label,
            shape,
            dimsMm: dims,
            densityKgM3: density,
            areaMm2: Number(props.A.toFixed(2)),
            ixMm4: Number(props.Ix.toFixed(1)),
            ixCm4: Number((props.Ix / 1e4).toFixed(2)),
            iyMm4: Number(props.Iy.toFixed(1)),
            iyCm4: Number((props.Iy / 1e4).toFixed(2)),
            sxCm3: Number((props.Sx / 1e3).toFixed(2)),
            syCm3: Number((props.Sy / 1e3).toFixed(2)),
            rxMm: Number(props.rx.toFixed(2)),
            ryMm: Number(props.ry.toFixed(2)),
            torsionJcm4: props.J != null ? Number((props.J / 1e4).toFixed(3)) : null,
            nominalMassKgPerM: Number((props.massPerMetre ?? 0).toFixed(3)),
            note: "Nominal sharp-cornered section calculation; mechanical strength and modulus values come from EN 13706 laminate data or specimen test reports.",
          },
        );
      }

      case "check_frp_beam": {
        const shape = str(rawArgs.shape) as FrpSectionShape;
        const h = num(rawArgs.hMm) ?? NaN;
        const tw = num(rawArgs.twMm) ?? NaN;
        const b = num(rawArgs.bMm, shape === "round-tube" ? h : NaN) ?? NaN;
        const tf = num(rawArgs.tfMm, tw) ?? tw;
        const spanMm = num(rawArgs.spanMm) ?? NaN;
        const serviceLoad = num(rawArgs.serviceLoad) ?? NaN;
        const loadType = (str(rawArgs.loadType, "udl") || "udl") as ProfileLoadType;
        const deflectionLimit = num(rawArgs.deflectionLimit, 250) ?? 250;
        const method = (str(rawArgs.method, "lrfd-asce") || "lrfd-asce") as DesignMethod;
        const defaultMat = METHOD_MATERIALS[method]?.includes("frp-e23")
          ? "frp-e23"
          : (METHOD_MATERIALS[method]?.[0] ?? "frp-e23");
        const materialId = str(rawArgs.materialId, defaultMat) || defaultMat;
        const environmentId = str(rawArgs.environmentId, "outdoor") || "outdoor";
        const durationId = str(rawArgs.durationId, "occupancy") || "occupancy";

        const input: BeamInputs = {
          mode: "beam",
          geometry: { shape, h, b, tw, tf },
          materialId,
          method,
          environmentId,
          durationId,
          loadType,
          spanMm,
          serviceLoad,
          deflectionLimit,
        };
        const err = profileInputError(input);
        if (err) return errResult(err);
        const res = calculateBeam(input);
        const passesAll = res.stressOk && res.shearOk && res.deflOk;

        return okResult(
          `Beam check (${passesAll ? "PASS" : "EXCEEDS LIMIT"}): deflection=${res.defl.toFixed(2)} mm (L/${Math.round(res.deflRatio)} vs L/${deflectionLimit}), bending=${res.sigma_max.toFixed(1)}/${res.F_b_allow.toFixed(1)} MPa, shear=${res.tau_max.toFixed(1)}/${res.F_v_allow.toFixed(1)} MPa.`,
          {
            passesAll,
            checks: {
              bendingOk: res.stressOk,
              shearOk: res.shearOk,
              deflectionOk: res.deflOk,
              slendernessWarning: res.slenderWarn,
            },
            deflectionMm: Number(res.defl.toFixed(2)),
            bendingOnlyDeflectionMm: Number(res.defl_bending.toFixed(2)),
            shearDeflectionIncreasePct: Number(res.deflShearPct.toFixed(1)),
            deflectionRatioLOver: Number(res.deflRatio.toFixed(0)),
            factoredBendingStressMPa: Number(res.sigma_max.toFixed(2)),
            allowableBendingStressMPa: Number(res.F_b_allow.toFixed(2)),
            factoredShearStressMPa: Number(res.tau_max.toFixed(2)),
            allowableShearStressMPa: Number(res.F_v_allow.toFixed(2)),
            slenderness: res.slender,
            massKgPerM: Number(res.weightPerM.toFixed(2)),
            calculatorUrl: `${SITE_URL}/frp-profile-calculator`,
            disclaimer: "Preliminary engineering screen; lateral-torsional buckling, web crippling, and bolted connections require verification by the project engineer of record.",
          },
        );
      }

      case "find_metal_to_frp_equivalence": {
        const shape = str(rawArgs.shape) as FrpSectionShape;
        const h = num(rawArgs.hMm) ?? NaN;
        const tw = num(rawArgs.twMm) ?? NaN;
        const b = num(rawArgs.bMm, shape === "round-tube" ? h : NaN) ?? NaN;
        const tf = num(rawArgs.tfMm, tw) ?? tw;
        const sourceMaterialId = str(rawArgs.sourceMaterialId, "steel-s235") || "steel-s235";
        const targetMaterialId = str(rawArgs.targetMaterialId, "frp-e23") || "frp-e23";

        const input: EquivalenceInputs = {
          mode: "equivalence",
          geometry: { shape, h, b, tw, tf },
          sourceMaterialId,
          targetMaterialId,
          targetWallMm: "auto",
        };
        const err = profileInputError(input);
        if (err) return errResult(err);
        const res = calculateEquivalence(input);
        const closest = nearestStandardProfile(shape as StandardSection["shape"], res.eqFrpH, res.eqFrpB, res.eqFrpWall);

        return okResult(
          `Governing criterion: ${res.governingCriterion}. Recommended FRP envelope: ${res.eqFrpH}x${res.eqFrpB}x${res.eqFrpWall} mm (${res.weightSaving.toFixed(1)}% lighter than source metal).${closest ? ` Closest F1 catalog profile: ${closest.model}.` : ""}`,
          {
            governingCriterion: res.governingCriterion,
            equivalentSectionMm: { h: res.eqFrpH, b: res.eqFrpB, tw: res.eqFrpWall, tf: res.eqFrpTf },
            stiffnessMatchSectionMm: { h: res.stiffH, b: res.stiffB, tw: res.stiffTw, tf: res.stiffTf },
            strengthMatchSectionMm: { h: res.strengthH, b: res.strengthB, tw: res.strengthTw, tf: res.strengthTf },
            sourceMassKgPerM: Number(res.srcWeight.toFixed(2)),
            targetFrpMassKgPerM: Number(res.tgtWeight.toFixed(2)),
            weightSavingPct: Number(res.weightSaving.toFixed(1)),
            closestF1CatalogProfile: closest
              ? {
                  model: closest.model,
                  publishedMassKgPerM: closest.weight,
                  datasheetUrl: `${SITE_URL}${datasheetHrefForModel(closest.model)}`,
                }
              : null,
            calculatorUrl: `${SITE_URL}/frp-profile-calculator`,
            note: "Characteristic EI and sigma*W screen without resistance factors; re-verify selected catalog section under actual span and loads using check_frp_beam.",
          },
        );
      }

      case "check_frp_column_buckling": {
        const shape = str(rawArgs.shape) as ColumnShape;
        const h = num(rawArgs.hMm) ?? NaN;
        const tf = num(rawArgs.tfMm) ?? NaN;
        const b = num(rawArgs.bMm, shape === "round-tube" ? h : NaN) ?? NaN;
        const tw = num(rawArgs.twMm, tf) ?? tf;
        const lengthMm = num(rawArgs.lengthMm) ?? NaN;
        const loadKn = num(rawArgs.loadKn) ?? NaN;
        const endId = str(rawArgs.endCondition, "pinned-pinned");
        const K = END_CONDITIONS.find((e) => e.id === endId)?.K ?? 1.0;
        const weakAxisDivisor = Math.max(1, Math.min(3, Math.trunc(num(rawArgs.weakAxisDivisor, 1) ?? 1)));
        const materialId = str(rawArgs.materialId, "frp-e23") || "frp-e23";
        const method = (str(rawArgs.method, "lrfd-asce") || "lrfd-asce") as DesignMethod;
        const envId = str(rawArgs.environmentId, "outdoor") || "outdoor";

        const colInput: ColumnInput = {
          section: { shape, h, b, tf, tw },
          lengthMm,
          K,
          weakAxisDivisor,
          loadKn,
          materialId,
          method,
          envId,
          durationId: "occupancy",
        };
        const err = columnInputError(colInput);
        if (err) return errResult(err);
        const res = checkColumn(colInput)!;
        const maxLen = maxColumnLength(colInput);
        const candidates = lightestPassing(
          {
            lengthMm,
            K,
            weakAxisDivisor,
            loadKn,
            materialId,
            method,
            envId,
            durationId: "occupancy",
          },
          4,
          [shape],
        );

        return okResult(
          `Column check (${res.utilisation <= 1 ? "PASS" : "EXCEEDS CAPACITY"}): utilisation=${(res.utilisation * 100).toFixed(1)}%, governing mode=${res.governing.label} (design capacity ${res.governing.designKn.toFixed(1)} kN vs factored load ${res.factoredLoadKn.toFixed(1)} kN).`,
          {
            passes: res.utilisation <= 1,
            utilisation: Number(res.utilisation.toFixed(3)),
            factoredLoadKn: Number(res.factoredLoadKn.toFixed(2)),
            governingMode: {
              mode: res.governing.mode,
              label: res.governing.label,
              criticalStressMPa: Number(res.governing.stressMPa.toFixed(2)),
              nominalCapacityKn: Number(res.governing.nominalKn.toFixed(2)),
              designCapacityKn: Number(res.governing.designKn.toFixed(2)),
            },
            allModes: res.modes.map((m) => ({
              mode: m.mode,
              label: m.label,
              designCapacityKn: Number(m.designKn.toFixed(2)),
            })),
            slendernessKLOverR: {
              x: Number(res.slenderness.x.toFixed(1)),
              y: Number(res.slenderness.y.toFixed(1)),
            },
            maxPassingLengthMm: maxLen != null ? Math.round(maxLen) : null,
            flags: res.flags,
            lightestPassingCatalogProfiles: candidates.map((c) => ({
              model: c.product.model,
              publishedMassKgPerM: c.product.weight,
              utilisation: Number(c.utilisation.toFixed(3)),
              datasheetUrl: `${SITE_URL}${datasheetHrefForModel(c.product.model)}`,
            })),
            calculatorUrl: `${SITE_URL}/tools/frp-column-calculator`,
          },
        );
      }

      case "lookup_frp_span_table": {
        const familyFilter = str(rawArgs.family, "all");
        const spanM = num(rawArgs.spanM);
        const minLoad = num(rawArgs.minLoadKnPerM);
        const spanIdx = spanM != null ? SPANS_MM.findIndex((mm) => Math.abs(mm / 1000 - spanM) < 0.01) : -1;
        if (spanM != null && spanIdx === -1) {
          return errResult("`spanM` must be one of: 1, 1.5, 2, 2.5, 3, 4, 5, 6.");
        }

        const families = buildSpanTables()
          .filter((f) => familyFilter === "all" || f.id === familyFilter)
          .map((f) => {
            const matchingRows = f.rows
              .filter((r) => {
                if (spanIdx >= 0 && minLoad != null) {
                  return r.cells[spanIdx].w >= minLoad;
                }
                return true;
              })
              .map((r) => ({
                model: r.model,
                publishedMassKgPerM: r.weightKgPerM,
                ixCm4: Number((r.IxMm4 / 1e4).toFixed(1)),
                wxCm3: Number((r.WxMm3 / 1e3).toFixed(2)),
                ...(spanIdx >= 0
                  ? {
                      spanM,
                      allowableUdlKnPerM: Number(r.cells[spanIdx].w.toFixed(2)),
                      governs: r.cells[spanIdx].governs,
                    }
                  : {
                      spans: Object.fromEntries(
                        r.cells.map((c, idx) => [
                          `${(SPANS_MM[idx] / 1000).toFixed(1)}m`,
                          { allowableUdlKnPerM: Number(c.w.toFixed(2)), governs: c.governs },
                        ]),
                      ),
                    }),
              }));
            return { family: f.id, label: f.title, count: matchingRows.length, rows: matchingRows };
          })
          .filter((f) => f.count > 0);

        const totalRows = families.reduce((sum, f) => sum + f.count, 0);
        return okResult(
          `Returned ${totalRows} span-table section(s) across ${families.length} family group(s).`,
          {
            designBasis: DESIGN_BASIS,
            spanTablesUrl: `${SITE_URL}/frp-span-tables`,
            csvDatasetUrl: `${SITE_URL}/downloads/data/f1-frp-span-tables-allowable-uniform-load.csv`,
            jsonDatasetUrl: `${SITE_URL}/downloads/data/span-tables.json`,
            families,
          },
        );
      }

      case "select_frp_grating": {
        const family = (str(rawArgs.family, "all") || "all") as "all" | "molded" | "pultruded";
        const filtered = filterGratingRows(buildGratingRows("mcp-grating-selector"), {
          family,
          depthMin: num(rawArgs.depthMinMm),
          depthMax: num(rawArgs.depthMaxMm),
          openMin: num(rawArgs.openMinPct),
          openingMax: num(rawArgs.openingMaxMm),
          weightMax: num(rawArgs.weightMaxKgM2),
          includeUnknownOpening: false,
        });
        const areaM2 = num(rawArgs.floorAreaM2);
        const rows = filtered.map((r) => ({
          id: r.id,
          family: r.family,
          seriesOrMesh: r.group,
          ...(r.type ? { pultrudedType: r.type } : {}),
          depthMm: r.depthMm,
          openAreaPct: r.openAreaPct,
          weightKgM2: r.weightKgM2,
          clearTopOpeningMm: r.clearOpeningMm,
          bearingBarCenterMm: r.bearingBarCenterMm,
          panelSizes: r.panelSizes || "By project layout",
          ...(areaM2 != null && areaM2 > 0
            ? { totalFloorWeight: gratingAreaWeight(r.weightKgM2, areaM2) }
            : {}),
          rfqUrl: `${SITE_URL}${r.quoteHref}`,
        }));

        return okResult(
          `Matched ${rows.length} F1-GRID grating configuration(s).`,
          {
            count: rows.length,
            gratingSelectorUrl: `${SITE_URL}/tools/frp-grating-selector`,
            gratingHubUrl: `${SITE_URL}/products/grating`,
            note: "Selection data (depth, mesh, open area, nominal mass); span load tables depend on resin and bar series and are confirmed with the project quotation.",
            configurations: rows,
          },
        );
      }

      case "estimate_grating_clips": {
        const family = str(rawArgs.family) as "molded" | "pultruded";
        if (family !== "molded" && family !== "pultruded") {
          return errResult("`family` must be 'molded' or 'pultruded'.");
        }
        const panels = Math.trunc(num(rawArgs.panels) ?? 0);
        const widthAlongSupportMm = num(rawArgs.widthAlongSupportMm) ?? 0;
        const supportLinesPerPanel = Math.trunc(num(rawArgs.supportLinesPerPanel) ?? 0);
        const jointLengthMm = num(rawArgs.jointLengthMm, 0) ?? 0;

        const est = estimateGratingClips({
          family,
          panels,
          widthAlongSupportMm,
          supportLinesPerPanel,
          jointLengthMm,
        });
        if (!est) {
          return errResult("Provide positive `panels`, `widthAlongSupportMm`, and `supportLinesPerPanel`.");
        }
        return okResult(
          `Estimated ${est.holdDownsTotal} 316SS hold-down clips (${est.holdDownsPerPanel}/panel)${est.connectors ? ` plus ${est.connectors.low}-${est.connectors.high} C-clips for molded panel joints` : ""}.`,
          {
            family,
            holdDownsPerSupportLine: est.holdDownsPerSupportLine,
            holdDownsPerPanel: est.holdDownsPerPanel,
            holdDownsTotal: est.holdDownsTotal,
            moldedEdgeConnectors: est.connectors,
            recommendedClipTypes: family === "molded" ? ["M clip", "J clip", "C connector (joints)"] : ["M clip", "J clip", "T clip (series-specific)"],
            cadDxfUrl:
              family === "molded"
                ? `${SITE_URL}/cad/f1-molded-grating-clips-m-c-j-316ss.dxf`
                : `${SITE_URL}/cad/f1-pultruded-grating-clips-m-j-t-316ss.dxf`,
            guideUrl: `${SITE_URL}/products/frp-grating-clips`,
          },
        );
      }

      case "check_guardrail_loads": {
        const caseId = str(rawArgs.caseId, "us-osha") || "us-osha";
        const spacingMm = num(rawArgs.spacingMm) ?? NaN;
        const heightMm = num(rawArgs.heightMm) ?? NaN;
        const postShape = (str(rawArgs.postShape, "square-tube") || "square-tube") as "square-tube" | "round-tube";
        const postSizeMm = num(rawArgs.postSizeMm, 50) ?? 50;
        const postWallMm = num(rawArgs.postWallMm, 6.4) ?? 6.4;
        const railShape = (str(rawArgs.railShape, "square-tube") || "square-tube") as "square-tube" | "round-tube";
        const railSizeMm = num(rawArgs.railSizeMm, 50) ?? 50;
        const railWallMm = num(rawArgs.railWallMm, 5) ?? 5;
        const envId = str(rawArgs.environmentId, "outdoor") || "outdoor";

        const guardInput: GuardInput = {
          caseId,
          spacingMm,
          heightMm,
          endPost: false,
          post: { shape: postShape, d: postSizeMm, t: postWallMm },
          rail: { shape: railShape, d: railSizeMm, t: railWallMm },
          materialId: "frp-e23",
          method: caseId.startsWith("eu-") || caseId.startsWith("uk-") ? "lrfd-cents19101" : "lrfd-asce",
          envId,
        };
        const err = guardInputError(guardInput);
        if (err) return errResult(err);
        const res = checkGuardrail(guardInput)!;
        const anyFlag = Object.values(res.flags).some(Boolean);
        const passes = res.post.utilisation <= 1 && res.rail.utilisation <= 1 && !anyFlag;

        return okResult(
          `Guardrail check under ${res.loadCase.label} (${passes ? "PASS" : "REVIEW REQUIRED"}): post utilisation=${(res.post.utilisation * 100).toFixed(1)}%, rail utilisation=${(res.rail.utilisation * 100).toFixed(1)}%, top deflection=${res.deflectionMm.toFixed(1)} mm.`,
          {
            passes,
            rule: { label: res.loadCase.label, clause: res.loadCase.clause },
            postUtilisation: Number(res.post.utilisation.toFixed(3)),
            railUtilisation: Number(res.rail.utilisation.toFixed(3)),
            topDeflectionMm: Number(res.deflectionMm.toFixed(1)),
            deflectionGoverningCase: res.deflectionCase,
            baseAnchorReactions: {
              serviceShearKn: Number(res.base.serviceShearKn.toFixed(2)),
              serviceMomentKnm: Number(res.base.serviceMomentKnm.toFixed(3)),
              factoredShearKn: Number(res.base.factoredShearKn.toFixed(2)),
              factoredMomentKnm: Number(res.base.factoredMomentKnm.toFixed(3)),
            },
            flags: res.flags,
            calculatorUrl: `${SITE_URL}/tools/handrail-load-calculator`,
            productUrl: `${SITE_URL}/products/frp-handrail-systems`,
          },
        );
      }

      case "check_access_geometry": {
        const system = str(rawArgs.system);
        if (system === "stair-layout-by-rise") {
          const riseMm = num(rawArgs.riseMm) ?? NaN;
          if (!Number.isFinite(riseMm) || riseMm <= 0) return errResult("Positive `riseMm` is required for 'stair-layout-by-rise'.");
          const layout = layoutStair(riseMm);
          return okResult(
            `Multi-code stair layout for ${riseMm} mm rise: ${layout.risers} risers @ ${layout.riserMm.toFixed(1)} mm, going ${layout.goingMm} mm (${layout.angleDeg.toFixed(1)} deg, ${layout.flights.length} flight(s)).`,
            {
              ...layout,
              riserMm: Number(layout.riserMm.toFixed(2)),
              angleDeg: Number(layout.angleDeg.toFixed(2)),
              stairsProductUrl: `${SITE_URL}/products/frp-stairs`,
              checkerUrl: `${SITE_URL}/tools/access-geometry-checker`,
            },
          );
        }
        if (system === "ladder") {
          const input = {
            code: (str(rawArgs.code, "osha") || "osha") as LadderCode,
            rungPitchMm: num(rawArgs.rungPitchMm, 300) ?? 300,
            clearWidthMm: num(rawArgs.clearWidthMm, 420) ?? 420,
            toeClearanceMm: num(rawArgs.toeClearanceMm, 200) ?? 200,
            heightMm: num(rawArgs.riseMm, 4500) ?? 4500,
            railExtensionMm: num(rawArgs.railExtensionMm, 1100) ?? 1100,
            fallProtection: (str(rawArgs.fallProtection, "ladder-safety-system") || "ladder-safety-system") as FallProtection,
            newInstallation: true,
          };
          const err = ladderInputError(input);
          if (err) return errResult(err);
          const checks = checkLadder(input);
          return okResult(
            `Fixed ladder check (${input.code}): ${checks.filter((c) => c.status === "fail").length === 0 ? "0 failures" : "has failed items"}.`,
            { system: "ladder", code: input.code, checks, productUrl: `${SITE_URL}/products/frp-ladders` },
          );
        }
        if (system === "stair") {
          const input = {
            code: (str(rawArgs.code, "osha-standard") || "osha-standard") as StairCode,
            riserMm: num(rawArgs.riserMm, 185) ?? 185,
            goingMm: num(rawArgs.goingMm, 260) ?? 260,
            widthMm: num(rawArgs.clearWidthMm, 900) ?? 900,
            headroomMm: num(rawArgs.headroomMm, 2300) ?? 2300,
            flightRiseMm: num(rawArgs.riseMm, 2500) ?? 2500,
          };
          const err = stairInputError(input);
          if (err) return errResult(err);
          const checks = checkStair(input);
          return okResult(
            `Stair geometry check (${input.code}): ${checks.filter((c) => c.status === "fail").length === 0 ? "0 failures" : "has failed items"}.`,
            { system: "stair", code: input.code, checks, productUrl: `${SITE_URL}/products/frp-stairs` },
          );
        }
        if (system === "walkway") {
          const input = {
            widthMm: num(rawArgs.clearWidthMm, 900) ?? 900,
            headroomMm: num(rawArgs.headroomMm, 2200) ?? 2200,
            clearOpeningMm: num(rawArgs.clearOpeningMm, 19) ?? 19,
            peopleBelow: Boolean(rawArgs.peopleBelow),
          };
          const checks = checkWalkway(input);
          if (!checks.length) return errResult("Provide positive `clearWidthMm`, `headroomMm`, and `clearOpeningMm`.");
          return okResult(
            `Walkway geometry check: ${checks.filter((c) => c.status === "fail").length === 0 ? "0 failures" : "has failed items"}.`,
            { system: "walkway", checks, referenceWalkwayLoads: WALKWAY_LOADS, checkerUrl: `${SITE_URL}/tools/access-geometry-checker` },
          );
        }
        return errResult("`system` must be 'ladder', 'stair', 'walkway', or 'stair-layout-by-rise'.");
      }

      case "calculate_window_u_value": {
        const width = num(rawArgs.widthMm, 1230) ?? 1230;
        const height = num(rawArgs.heightMm, 1480) ?? 1480;
        const faceWidth = num(rawArgs.frameFaceWidthMm, 72) ?? 72;
        const sashWidth = num(rawArgs.sashFaceWidthMm, 42) ?? 42;
        const Uf = num(rawArgs.ufWPerM2K) ?? NaN;
        const Ug = num(rawArgs.ugWPerM2K) ?? NaN;
        const psi = num(rawArgs.psiGWPerMK, 0.032) ?? 0.032;

        const res = calcWindowUw(width, height, faceWidth, Uf, Ug, psi, sashWidth);
        if (!res) {
          return errResult("Invalid window dimensions or thermal inputs (ensure positive width, height, Uf, Ug, and non-zero glass opening).");
        }
        const uwBtu = Number((res.Uw * 0.17611).toFixed(3));
        return okResult(
          `Whole-window Uw = ${res.Uw.toFixed(2)} W/(m²·K) (${uwBtu} Btu/(h·ft²·°F)), glazing ratio ${res.glassRatio}%.`,
          {
            method: "EN ISO 10077-1 simplified area-and-perimeter calculation",
            uwWPerM2K: res.Uw,
            uFactorBtuPerHFt2F: uwBtu,
            totalAreaM2: Number(res.Aw.toFixed(3)),
            glazingAreaM2: Number(res.Ag.toFixed(3)),
            frameAreaM2: Number(res.Af.toFixed(3)),
            glazingRatioPct: res.glassRatio,
            glazingPerimeterM: Number(res.lg.toFixed(3)),
            heatLossSharesPct: {
              glazing: Number(((res.qGlass / res.L) * 100).toFixed(1)),
              frame: Number(((res.qFrame / res.L) * 100).toFixed(1)),
              spacerEdge: Number(((res.qEdge / res.L) * 100).toFixed(1)),
            },
            evidenceNote: commercialFacts.thermal,
            phiCertificateUrl: `${SITE_URL}/resources/evidence/phi-2491wi03`,
            calculatorUrl: `${SITE_URL}/technology/frp-u-value-calculator`,
          },
        );
      }

      case "calculate_canada_nafs_pg": {
        const edition = (str(rawArgs.edition, "nbc2020") || "nbc2020") as ClimateEdition;
        const province = str(rawArgs.province) as ProvinceCode | "";
        let q50 = num(rawArgs.q50Kpa);
        let drwp5 = num(rawArgs.drwp5Pa);
        let matchedLocation: { city: string; province: string; hdd18: number; nbcEnergyZone: string } | null = null;

        if (province) {
          const requestedCity = str(rawArgs.city) || DEFAULT_CITY[province];
          const loc =
            findLocation(province, requestedCity) ??
            CANADA_LOCATIONS.find(
              (l) => l.province === province && l.name.toLowerCase().includes(requestedCity.toLowerCase()),
            );
          if (!loc) {
            return errResult(`Could not match Canadian city "${requestedCity}" in ${province}.`);
          }
          const clim = climateValues(loc, edition) ?? loc.nbc2020;
          q50 = q50 ?? clim.q50;
          drwp5 = drwp5 ?? clim.drwp5;
          matchedLocation = {
            city: loc.name,
            province: loc.province,
            hdd18: clim.hdd,
            nbcEnergyZone: nbcClimateZone(clim.hdd),
          };
        }

        if (q50 == null || drwp5 == null || q50 <= 0 || drwp5 < 0) {
          return errResult("Supply either `province` (and optional `city`) or positive `q50Kpa` and `drwp5Pa`.");
        }

        const heightM = num(rawArgs.heightM, 10) ?? 10;
        const terrain = (str(rawArgs.terrain, "rough") || "rough") as Terrain;
        const buildingType = (str(rawArgs.buildingType, "part9") || "part9") as BuildingType;
        const performanceClass = (str(rawArgs.performanceClass, "CW") || "CW") as PerformanceClass;

        const res = nafsRequirements({
          q50,
          drwp5,
          heightM,
          terrain,
          buildingType,
          performanceClass,
        });

        return okResult(
          `Canadian NAFS / CSA A440S1 result: Class ${performanceClass}-PG${res.step?.pg ?? "Exceeds table"}, DP=${res.step?.designPressure ?? Math.round(res.designPressureRequired)} Pa, Water=${res.waterPressure ?? "Exceeds table"} Pa, Air=${res.air}.`,
          {
            location: matchedLocation,
            edition,
            performanceClass,
            performanceGrade: res.step ? `${performanceClass}-PG${res.step.pg}` : "Exceeds NAFS PG100 table",
            designWindPressurePa: res.step?.designPressure ?? null,
            unroundedDesignPressurePa: Math.round(res.designPressureRequired),
            waterPenetrationTestPressurePa: res.waterPressure,
            waterGovernedBy: res.waterGovernedBy,
            minimumAirLeakageLevel: res.air,
            exceedsTable: res.exceedsTable,
            calculatorUrl: `${SITE_URL}/tools/nafs-performance-grade-calculator`,
            canadaMarketUrl: `${SITE_URL}/regions/frp-passive-house-windows-canada`,
          },
        );
      }

      case "calculate_gfrp_rebar": {
        const diameterMm = num(rawArgs.diameterMm) ?? NaN;
        const matched = matchGfrpSize(diameterMm);
        if (!matched) return errResult("`diameterMm` must be a positive number.");
        const gfrpKgPerM = gfrpUnitMass(matched.f1AreaMm2, 1.9);
        const steelKgPerM = gfrpUnitMass(matched.f1AreaMm2, 7.85);
        const fStar = num(rawArgs.guaranteedStrengthMPa);
        const mod = num(rawArgs.modulusGPa);
        const aci =
          fStar != null && mod != null
            ? gfrpDesignValues({ guaranteedStrengthMPa: fStar, modulusGPa: mod, areaMm2: matched.f1AreaMm2 })
            : null;

        return okResult(
          `Closest F1 inquiry bar: Ø${matched.f1DiameterMm} mm (${matched.f1AreaMm2} mm², ${gfrpKgPerM.toFixed(3)} kg/m vs steel ${steelKgPerM.toFixed(3)} kg/m); closest ASTM D7957 bar: ${matched.astm.designation}.`,
          {
            inputDiameterMm: diameterMm,
            closestF1MetricDiameterMm: matched.f1DiameterMm,
            nominalAreaMm2: matched.f1AreaMm2,
            gfrpMassKgPerM: Number(gfrpKgPerM.toFixed(3)),
            steelMassKgPerM: Number(steelKgPerM.toFixed(3)),
            closestAstmD7957Bar: matched.astm,
            ...(aci
              ? {
                  aci440_11_22: {
                    environmentalFactorCE: ACI_440_11.environmentalFactor,
                    designTensileStrengthMPa: Number(aci.designStrengthMPa.toFixed(1)),
                    designTensileForceKn: Number(aci.designForceKn.toFixed(1)),
                    sustainedStressLimitMPa: Number(aci.sustainedLimitMPa.toFixed(1)),
                    sustainedLoadLimitKn: Number(aci.sustainedForceKn.toFixed(1)),
                    ruptureStrain: Number(aci.ruptureStrain.toFixed(5)),
                  },
                }
              : {}),
            standardsByMarket: GFRP_STANDARDS_BY_MARKET,
            sizeChartUrl: `${SITE_URL}/resources/gfrp-rebar-size-chart`,
            calculatorUrl: `${SITE_URL}/tools/gfrp-rebar-calculator`,
          },
        );
      }

      case "calculate_thermal_expansion": {
        const input = {
          lengthMm: num(rawArgs.lengthMm) ?? NaN,
          memberId: str(rawArgs.memberId, "gfrp-pultruded-longitudinal") || "gfrp-pultruded-longitudinal",
          ...(rawArgs.substrateId ? { substrateId: str(rawArgs.substrateId) } : {}),
          installC: num(rawArgs.installC, 20) ?? 20,
          minC: num(rawArgs.minC) ?? NaN,
          maxC: num(rawArgs.maxC) ?? NaN,
          ...(rawArgs.sealantCapability != null ? { sealantCapability: num(rawArgs.sealantCapability) } : {}),
        };
        const err = thermalMovementError(input);
        if (err) return errResult(err);
        const res = calculateThermalMovement(input)!;

        return okResult(
          `Thermal movement over ${input.lengthMm} mm: +${res.expansionMm.toFixed(2)} mm expansion, -${res.contractionMm.toFixed(2)} mm contraction (total range ${res.totalRangeMm.toFixed(2)} mm).`,
          {
            memberMaterial: res.member.label,
            alphaPerK: res.member.alpha * 1e-6,
            expansionMm: Number(res.expansionMm.toFixed(2)),
            contractionMm: Number(res.contractionMm.toFixed(2)),
            totalRangeMm: Number(res.totalRangeMm.toFixed(2)),
            ...(res.substrate
              ? {
                  substrateMaterial: res.substrate.label,
                  differentialHotMm: Number((res.differentialHotMm ?? 0).toFixed(2)),
                  differentialColdMm: Number((res.differentialColdMm ?? 0).toFixed(2)),
                }
              : {}),
            fullyRestrainedHotStressMPa: Number(res.restrainedHotMPa.toFixed(1)),
            fullyRestrainedColdStressMPa: Number(res.restrainedColdMPa.toFixed(1)),
            ...(res.sealantJointMm != null ? { minimumSealantJointWidthMm: Number(res.sealantJointMm.toFixed(1)) } : {}),
            calculatorUrl: `${SITE_URL}/tools/thermal-expansion-calculator`,
          },
        );
      }

      case "calculate_frp_density_weight": {
        const shape = str(rawArgs.shape) as DensityShape;
        const h = num(rawArgs.hMm) ?? NaN;
        const b = num(rawArgs.bMm, h) ?? h;
        const t = num(rawArgs.tMm, 5) ?? 5;
        const tf = num(rawArgs.tfMm, t) ?? t;
        const length = num(rawArgs.lengthM, 6) ?? 6;
        const qty = Math.trunc(num(rawArgs.quantity, 1) ?? 1);
        const density = num(rawArgs.densityGcm3, 1.9) ?? 1.9;

        const res = calculateDensity({
          shape,
          h,
          b,
          t,
          tf,
          area: 100,
          length,
          quantity: qty,
          mode: "weight",
          density,
          densityUnit: "g/cm³",
          mass: 1,
        });
        if ("error" in res) return errResult(res.error ?? "Invalid density calculation input.");
        const lbPerFt = res.kgPerM * (0.3048 / 0.45359237);
        const totalLb = res.totalKg / 0.45359237;

        return okResult(
          `Section area=${res.area.toFixed(1)} mm², linear mass=${res.kgPerM.toFixed(3)} kg/m (${lbPerFt.toFixed(3)} lb/ft), total batch mass=${res.totalKg.toFixed(2)} kg for ${qty} pcs x ${length} m.`,
          {
            shape,
            areaMm2: Number(res.area.toFixed(2)),
            densityGcm3: density,
            kgPerMeter: Number(res.kgPerM.toFixed(3)),
            lbPerFoot: Number(lbPerFt.toFixed(3)),
            pieceKg: Number(res.pieceKg.toFixed(3)),
            totalKg: Number(res.totalKg.toFixed(2)),
            totalLb: Number(totalLb.toFixed(2)),
            calculatorUrl: `${SITE_URL}/frp-density-calculator`,
          },
        );
      }

      case "optimize_profile_cut_list": {
        const stockLengthMm = num(rawArgs.stockLengthMm, 6000) ?? 6000;
        const kerfMm = num(rawArgs.kerfMm, 3) ?? 3;
        const trimMm = num(rawArgs.trimMm, 0) ?? 0;
        const rawPieces = Array.isArray(rawArgs.pieces) ? rawArgs.pieces : [];
        const pieces: CutPiece[] = rawPieces.map((item) => {
          const rec = (item && typeof item === "object" ? item : {}) as Record<string, unknown>;
          return {
            ...(typeof rec.label === "string" ? { label: rec.label } : {}),
            lengthMm: num(rec.lengthMm) ?? NaN,
            qty: Math.trunc(num(rec.qty) ?? 0),
          };
        });
        const input = { stockLengthMm, kerfMm, trimMm, pieces };
        const err = cutListError(input);
        if (err) return errResult(err);
        const res = calculateCutList(input)!;

        return okResult(
          `Cut-list plan: order ${res.bars} bar(s) of ${stockLengthMm} mm (${res.provenMinimum ? "proven minimum" : `lower bound ${res.lowerBound}`}), waste ${res.wastePercent.toFixed(1)}%.`,
          {
            stockLengthMm,
            barsToOrder: res.bars,
            theoreticalLowerBound: res.lowerBound,
            provenMinimum: res.provenMinimum,
            pieceCount: res.pieceCount,
            requiredPieceLengthM: Number((res.requiredMm / 1000).toFixed(2)),
            orderedBarLengthM: Number((res.orderedMm / 1000).toFixed(2)),
            wastePercent: Number(res.wastePercent.toFixed(2)),
            patterns: res.patterns,
            standardContainerStockLengths: STOCK_OPTIONS,
            optimizerUrl: `${SITE_URL}/tools/frp-cut-list-optimizer`,
          },
        );
      }

      case "compare_frp_steel_lifecycle_cost": {
        const studyYears = Math.trunc(num(rawArgs.studyYears, 30) ?? 30);
        const discountPercent = num(rawArgs.discountPercent, 4) ?? 4;
        const corr = (str(rawArgs.corrosivityCategory, "C4") || "C4") as CorrosivityId;
        const galv = galvanizingLife(corr, 85);
        const firstMaint = Math.max(1, Math.round(galv.midYears));

        const lccInput: LccInput = {
          studyYears,
          discountPercent,
          downtimePerEvent: num(rawArgs.downtimePerEvent, 15) ?? 15,
          residualValue: true,
          frp: {
            label: "Pultruded FRP",
            initial: num(rawArgs.frpInitialCost, 125) ?? 125,
            firstMaintenanceYear: 0,
            maintenanceInterval: 0,
            maintenanceCost: 0,
            annualCost: 0.5,
            serviceLife: 0,
          },
          steel: {
            label: `Hot-dip galvanized steel (${corr})`,
            initial: num(rawArgs.steelInitialCost, 100) ?? 100,
            firstMaintenanceYear: firstMaint,
            maintenanceInterval: Math.max(5, Math.round(firstMaint * 0.65)),
            maintenanceCost: num(rawArgs.steelMaintenanceCost, 35) ?? 35,
            annualCost: 1,
            serviceLife: 0,
          },
        };
        const err = lccInputError(lccInput);
        if (err) return errResult(err);
        const res = calculateLcc(lccInput)!;

        return okResult(
          `ISO 15686-5 ${studyYears}-year present-value comparison (${corr}): FRP PV=${res.frp.total.toFixed(1)} vs Steel PV=${res.steel.total.toFixed(1)} (${res.saving >= 0 ? `FRP saves ${res.saving.toFixed(1)}, break-even year ${res.breakEvenYear}` : `Steel lower by ${Math.abs(res.saving).toFixed(1)} in mild exposure`}).`,
          {
            studyYears,
            discountPercent,
            iso9223Corrosivity: galv.category,
            estimatedGalvanizingFirstMaintenanceYear: firstMaint,
            frpPresentValue: Number(res.frp.total.toFixed(2)),
            steelPresentValue: Number(res.steel.total.toFixed(2)),
            netPresentValueSavingFrpVsSteel: Number(res.saving.toFixed(2)),
            breakEvenYear: res.breakEvenYear,
            calculatorUrl: `${SITE_URL}/tools/frp-life-cycle-cost-calculator`,
          },
        );
      }

      case "convert_frp_engineering_units": {
        if (rawArgs.inchProfile && typeof rawArgs.inchProfile === "object") {
          const ip = rawArgs.inchProfile as Record<string, unknown>;
          const shape = str(ip.shape) as InchShape;
          const dIn = typeof ip.depthIn === "number" ? ip.depthIn : parseInches(String(ip.depthIn ?? ""));
          const wIn =
            shape === "round-tube"
              ? dIn
              : typeof ip.widthIn === "number"
                ? ip.widthIn
                : parseInches(String(ip.widthIn ?? ip.depthIn ?? ""));
          const tIn = typeof ip.thicknessIn === "number" ? ip.thicknessIn : parseInches(String(ip.thicknessIn ?? ""));
          if (dIn == null || wIn == null || tIn == null) {
            return errResult("Provide valid `inchProfile` dimensions (`depthIn`, `widthIn`, `thicknessIn`), e.g. '1-1/2' or 0.25.");
          }
          const match = inchSizeToCatalog(shape, dIn, wIn, tIn);
          if (!match) return errResult("Invalid `inchProfile` shape or non-positive dimensions.");
          return okResult(
            match.product
              ? `Closest F1 metric catalog section: ${match.product.model} (${match.product.weight} kg/m, max dimensional deviation ${(match.maxDeviation * 100).toFixed(1)}%).`
              : "No matching standard shape family.",
            {
              requestedInchSection: { shape, depthIn: dIn, widthIn: wIn, thicknessIn: tIn },
              exactMetricEquivalentMm: {
                h: Number(match.mm.h.toFixed(2)),
                b: Number(match.mm.b.toFixed(2)),
                t: Number(match.mm.t.toFixed(2)),
              },
              closestF1CatalogProfile: match.product
                ? {
                    model: match.product.model,
                    publishedMassKgPerM: match.product.weight,
                    withinTwoPercentExactMatch: match.exact,
                    maxRelativeDeviationPct: Number((match.maxDeviation * 100).toFixed(2)),
                    datasheetUrl: `${SITE_URL}${datasheetHrefForModel(match.product.model)}`,
                  }
                : null,
              converterUrl: `${SITE_URL}/tools/frp-unit-converter`,
            },
          );
        }

        const qId = str(rawArgs.quantityId);
        const val = num(rawArgs.value);
        const fromId = str(rawArgs.fromUnit);
        const q = quantity(qId);
        if (!q || val == null || !fromId) {
          return errResult("Provide either `inchProfile` or (`quantityId`, `value`, `fromUnit`).");
        }
        const converted = convertAll(qId, val, fromId);
        if (!converted.length) {
          return errResult(`Unit "${fromId}" is not valid for "${qId}". Valid units: ${q.units.map((u) => u.id).join(", ")}.`);
        }
        return okResult(
          `Converted ${val} ${fromId} across ${converted.length} ${q.label.toLowerCase()} units.`,
          {
            quantity: q.id,
            label: q.label,
            conversions: converted.map((c) => ({
              unit: c.unit.id,
              label: c.unit.label,
              value: c.value,
              formatted: formatValue(c.value),
            })),
            converterUrl: `${SITE_URL}/tools/frp-unit-converter`,
          },
        );
      }

      case "generate_profile_cad_dxf": {
        const unit: DxfUnit = str(rawArgs.unit) === "in" ? "in" : "mm";
        const slug = str(rawArgs.slug) || undefined;
        const shape = normalizeDxfShape(str(rawArgs.shape)) ?? undefined;
        const rawDims = (rawArgs.dims && typeof rawArgs.dims === "object" ? rawArgs.dims : {}) as Record<string, unknown>;
        const dims: Record<string, number> = {};
        for (const [k, v] of Object.entries(rawDims)) {
          const n = num(v);
          if (n != null) dims[k] = n;
        }
        const generated = generateProfileDxf({ slug, shape, dims, unit });
        const queryParams = new URLSearchParams({ unit });
        if (generated.catalogSlug) {
          queryParams.set("slug", generated.catalogSlug);
        } else {
          queryParams.set("shape", generated.shape);
          for (const [k, v] of Object.entries(generated.dimsOutput)) queryParams.set(k, String(v));
        }
        const downloadUrl = `${SITE_URL}/api/cad-dxf?${queryParams.toString()}`;
        const includeBody = Boolean(rawArgs.includeAsciiDxf);

        return okResult(
          `Generated 1:1 AutoCAD R12 DXF for ${generated.label} in ${unit.toUpperCase()} (${generated.filename}). Download: ${downloadUrl}`,
          {
            filename: generated.filename,
            label: generated.label,
            shape: generated.shape,
            unit: generated.unit,
            dimsOutput: generated.dimsOutput,
            propertiesMm: generated.propertiesMm,
            dynamicDxfDownloadUrl: downloadUrl,
            ...(generated.publishedStaticDxfPath
              ? { staticCatalogDxfUrl: `${SITE_URL}${generated.publishedStaticDxfPath}` }
              : {}),
            rfqUrl: `${SITE_URL}${buildRfqHref({
              source: "mcp-cad-dxf",
              product: "Pultruded FRP Profile",
              specification: `${generated.label} (${unit})`,
            })}`,
            ...(includeBody ? { dxfAscii: generated.dxf } : {}),
          },
        );
      }

      default:
        return errResult(`Unhandled tool "${name}".`);
    }
  } catch (err) {
    return errResult(err instanceof Error ? err.message : String(err));
  }
}

export async function readF1McpResource(uri: string): Promise<{
  uri: string;
  mimeType: string;
  text: string;
} | null> {
  const def = F1_MCP_RESOURCES.find((r) => r.uri === uri);
  if (!def) return null;

  if (uri === "f1composite://knowledge/ai-context.json") {
    const catalog = await getPublishedCatalog();
    return {
      uri,
      mimeType: "application/json",
      text: JSON.stringify(buildPublicKnowledge(catalog), null, 2),
    };
  }
  if (uri === "f1composite://knowledge/llms.txt") {
    return { uri, mimeType: "text/markdown", text: buildLlmsIndex() };
  }
  if (uri === "f1composite://knowledge/llms-full.txt") {
    return { uri, mimeType: "text/markdown", text: buildLlmsContent() };
  }
  if (uri === "f1composite://catalog/f1-catalog.json") {
    const catalog = await getPublishedCatalog();
    return {
      uri,
      mimeType: "application/json",
      text: JSON.stringify(catalogPublicPayload(catalog), null, 2),
    };
  }
  const datasetMatch = uri.match(/^f1composite:\/\/datasets\/([a-z0-9-]+)\.json$/);
  if (datasetMatch) {
    return {
      uri,
      mimeType: "application/json",
      text: JSON.stringify(datasetJsonPayload(datasetMatch[1]), null, 2),
    };
  }
  return null;
}

export function getF1McpPrompt(name: string, args: Record<string, string> = {}) {
  const def = F1_MCP_PROMPTS.find((p) => p.name === name);
  if (!def) return null;

  const instructions: Record<string, string> = {
    size_structural_frp_member: `Size a pultruded FRP ${args.memberType ?? "beam"} for a span/height of ${args.spanOrLengthMm ?? "3000"} mm under a service load of ${args.serviceLoad ?? "5"} (${args.environment ?? "outdoor"} exposure):
1. Call \`lookup_frp_span_table\` or \`find_standard_profiles\` to shortlist F1-STRUX catalog profiles.
2. Verify governing limit states using \`check_frp_beam\` (for beams) or \`check_frp_column_buckling\` (for columns).
3. Call \`get_profile_spec_sheet\` and \`generate_profile_cad_dxf\` for the selected section.
4. State F1 Composite's supply terms (MOQ ${moqText}, lead time ${weeks(supplyTerms.catalogLeadTimeWeeks)}) and include the RFQ link.`,

    replace_corroded_steel_access_system: `Design an FRP industrial access package for jurisdiction=${args.jurisdiction ?? "US"}, floor area=${args.platformAreaM2 ?? "50"} m²${args.stairRiseMm ? `, stair rise=${args.stairRiseMm} mm` : ""}:
1. Call \`select_frp_grating\` and \`estimate_grating_clips\` to select F1-GRID grating panels and 316SS hold-down clips.
2. Call \`check_guardrail_loads\` to screen FRP handrail posts and top rails under the local guard rule.
3. Call \`check_access_geometry\` (${args.stairRiseMm ? `system='stair-layout-by-rise', riseMm=${args.stairRiseMm}` : "system='walkway'"}) to verify dimensional compliance.
4. Call \`compare_frp_steel_lifecycle_cost\` (C4 or C5 exposure) to quantify 30-year present-value comparison against hot-dip galvanized steel.`,

    specify_passive_house_frp_windows: `Evaluate F1-THERM pultruded FRP fenestration for ${args.countryOrClimate ?? "Canada / Cool-Temperate"}${args.targetUw ? ` targeting Uw <= ${args.targetUw} W/(m²·K)` : ""}:
1. Call \`calculate_window_u_value\` using EN ISO 10077-1 to check whole-window Uw with triple glazing.
2. If located in Canada, call \`calculate_canada_nafs_pg\` to determine minimum NAFS Performance Grade and water resistance pressure.
3. Call \`get_evidence_and_supply_terms\` with productFilter='window' to cite PHI certificate 2491wi03 and Intertek 240821010SHF-001/002 accurately within their specimen scopes.`,

    prepare_f1_rfq_package: `Prepare a complete F1 Composite export quotation request for: ${args.productSummary ?? "pultruded FRP structural profiles"}${args.totalQuantityMeters ? ` (${args.totalQuantityMeters} m)` : ""}${args.destinationCountry ? `, destination ${args.destinationCountry}` : ""}:
1. Call \`get_evidence_and_supply_terms\` to confirm MOQ (${moqText}), lead times, and certificate boundaries.
2. If cut lengths are involved, call \`optimize_profile_cut_list\` comparing 5.8 m (20 ft container) vs 11.8 m (40 ft container) stock bars.
3. Provide a structured RFQ summary ready to submit at ${SITE_URL}/contact.`,
  };

  return {
    description: def.description,
    messages: [
      {
        role: "user" as const,
        content: {
          type: "text" as const,
          text: instructions[name] ?? def.description,
        },
      },
    ],
  };
}
