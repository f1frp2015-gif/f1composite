"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import ConfigurationReview from "@/components/downloads/ConfigurationReview";
import EvidenceExplorer from "@/components/downloads/EvidenceExplorer";
import PageNav from "@/components/layout/PageNav";
import { parseCatalogEvidenceTarget } from "@/content/data/evidenceApplicability";
import { configurationFor, type PublishedCatalog, type PublishedProfile } from "@/lib/catalog/configuration";
import type { CategoryRow, FormulationRow } from "@/lib/catalog/db";
import { resolveProcurementSelection } from "@/lib/catalog/procurement";
import type { Geometry } from "@/lib/catalog/shapes";

export interface CompactCatalogProfile {
  id: number;
  model: string;
  name: string | null;
  categoryId: number | null;
  formulationId: number | null;
  geometry: Geometry | null;
  weightPerM: number | null;
  standards: string | null;
  tolerances: string | null;
  sort: number;
  source: "database" | "seed";
  slug: string;
  catalogKey: string;
  sectionId: string | null;
}

export interface CompactCatalog {
  revision: string;
  categories: CategoryRow[];
  formulations: FormulationRow[];
  profiles: CompactCatalogProfile[];
}

const SELECTION_KEYS = ["category", "profile", "section", "formulation", "revision"] as const;

function expandCatalog(compact: CompactCatalog): PublishedCatalog {
  const categoryById = new Map(compact.categories.map((c) => [c.id, c]));
  const formulationById = new Map(compact.formulations.map((f) => [f.id, f]));
  const profiles: PublishedProfile[] = compact.profiles.map((item) => {
    const category = item.categoryId == null ? null : (categoryById.get(item.categoryId) ?? null);
    const formulation = item.formulationId == null ? null : (formulationById.get(item.formulationId) ?? null);
    const base: Omit<PublishedProfile, "configuration"> = {
      source: item.source,
      slug: item.slug,
      catalogKey: item.catalogKey,
      sectionId: item.sectionId,
      category,
      formulation,
      product: {
        id: item.id,
        model: item.model,
        name: item.name,
        category_id: item.categoryId,
        formulation_id: item.formulationId,
        geometry: item.geometry,
        weight_per_m: item.weightPerM,
        standards: item.standards,
        applications: null,
        tolerances: item.tolerances,
        status: "active",
        sort: item.sort,
      },
    };
    return {
      ...base,
      configuration: configurationFor(base, formulation, compact.revision),
    };
  });
  return {
    revision: compact.revision,
    categories: compact.categories,
    formulations: compact.formulations,
    profiles,
  };
}

function readSelectionParams(searchParams: URLSearchParams): Record<string, string | string[] | undefined> {
  const params: Record<string, string | string[] | undefined> = {};
  for (const key of SELECTION_KEYS) {
    const values = searchParams.getAll(key);
    if (values.length === 1) params[key] = values[0];
    else if (values.length > 1) params[key] = values;
  }
  return params;
}

export function EvidenceSelectionSection({ compactCatalog }: { compactCatalog: CompactCatalog }) {
  const searchParams = useSearchParams();
  const key = searchParams.toString();

  const resolved = useMemo(() => {
    const params = readSelectionParams(new URLSearchParams(key));
    const hasSelection = SELECTION_KEYS.some((param) => param in params);
    if (!hasSelection) return null;
    const catalog = expandCatalog(compactCatalog);
    const selection = resolveProcurementSelection(catalog, params);
    const parsedTarget = parseCatalogEvidenceTarget(params);
    const category = parsedTarget?.categorySlug ?? "";
    return { selection, catalog, category };
  }, [compactCatalog, key]);

  return (
    <>
      <PageNav
        items={[
          ...(resolved ? [{ id: "configuration", label: "Selected configuration" }] : []),
          { id: "reported-results", label: "Reported results" },
          { id: "documents", label: "All documents" },
          { id: "use-evidence", label: "Use a result correctly" },
        ]}
      />
      {resolved && (
        <ConfigurationReview
          selection={resolved.selection}
          catalog={resolved.catalog}
          category={resolved.category}
        />
      )}
    </>
  );
}

export function EvidenceExplorerWithParams({
  compactCatalog,
  asOf,
}: {
  compactCatalog: CompactCatalog;
  asOf: string;
}) {
  const searchParams = useSearchParams();
  const key = searchParams.toString();

  const { target, configuration } = useMemo(() => {
    const params = readSelectionParams(new URLSearchParams(key));
    const hasSelection = SELECTION_KEYS.some((param) => param in params);
    if (!hasSelection) return { target: null, configuration: undefined };
    const catalog = expandCatalog(compactCatalog);
    const selection = resolveProcurementSelection(catalog, params);
    const parsedTarget = parseCatalogEvidenceTarget(params);
    const category = parsedTarget?.categorySlug ?? "";
    const resolvedTarget =
      selection.status === "selected"
        ? {
            categorySlug: category,
            sectionId: selection.configuration.sectionId,
            formulationCode: selection.configuration.formulationCode,
          }
        : parsedTarget
          ? { categorySlug: category, sectionId: null, formulationCode: null }
          : null;
    return {
      target: resolvedTarget,
      configuration: selection.status === "selected" ? selection.configuration : undefined,
    };
  }, [compactCatalog, key]);

  return <EvidenceExplorer target={target} configuration={configuration} asOf={asOf} />;
}
