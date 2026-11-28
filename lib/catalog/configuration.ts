import type { CategoryRow, FormulationRow, ProductRow } from "./db";
import type { CatalogConfiguration } from "./identity";
import { assessCatalogEvidence } from "@/content/data/evidenceApplicability";

export interface PublishedProfile {
  product: ProductRow;
  category: CategoryRow | null;
  formulation: FormulationRow | null;
  source: "database" | "seed";
  slug: string;
  catalogKey: string;
  sectionId: string | null;
  configuration: CatalogConfiguration;
}

export interface PublishedCatalog {
  revision: string;
  profiles: PublishedProfile[];
  categories: CategoryRow[];
  formulations: FormulationRow[];
}

const finite = (value: unknown): number | null =>
  value == null || !Number.isFinite(Number(value)) ? null : Number(value);

export function configurationFor(
  profile: Omit<PublishedProfile, "configuration">,
  formulation: FormulationRow | null,
  revision: string,
): CatalogConfiguration {
  const isDefault = profile.formulation?.code === formulation?.code;
  return {
    sectionId: profile.sectionId,
    catalogKey: profile.catalogKey,
    model: profile.product.model,
    formulationCode: formulation?.code ?? null,
    catalogRevision: revision,
    dimensionsMm: profile.product.geometry?.kind === "parametric" ? profile.product.geometry.dims : null,
    publishedMassKgPerM: isDefault ? finite(profile.product.weight_per_m) : null,
    massBasis: isDefault
      ? "Published catalog mass for the default dataset; confirm finished-product mass."
      : "No published mass for this section and formulation. Calculated mass is a reference only.",
    evidence: assessCatalogEvidence({
      sectionId: profile.sectionId,
      categorySlug: profile.category?.slug ?? "",
      formulationCode: formulation?.code ?? null,
    }),
    supplyStatus: "confirm-with-engineering",
  };
}
