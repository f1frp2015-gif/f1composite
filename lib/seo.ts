import type { Metadata } from "next";
import { customerReviews } from "@/content/data/reviews";
import { company, companyStatements } from "@/content/data/company";
import { authorSlugByName, authorsBySlug } from "@/lib/authors";
import { primaryImageObject } from "@/lib/imageSeo";

/**
 * Robots directives for every indexable page. Without max-image-preview:large
 * Google may only show a small thumbnail in results and keeps the page out of
 * large-image surfaces such as Discover; max-snippet:-1 lets it quote as much
 * of the answer text as it needs. A page that sets its own `robots` replaces
 * this object, so an indexable page that does so should spread it.
 */
export const indexableRobots: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
  "max-image-preview": "large",
  "max-snippet": -1,
  "max-video-preview": -1,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
};

export const SITE_URL = "https://www.f1composite.com";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Canonical JSON-LD reference to the single sitewide Organization node. */
export const orgRef = { "@id": ORGANIZATION_ID } as const;

/** Canonical JSON-LD reference to the single sitewide WebSite node. */
export const websiteRef = { "@id": WEBSITE_ID } as const;

/**
 * Canonical JSON-LD Person reference tied to `/about/authors/<slug>#person`.
 * Accepts a registered author slug or printed byline so every article, guide
 * and product page merges into the same Person node as its ProfilePage.
 */
export function personRef(
  slugOrName: string,
  overrides?: { name?: string; jobTitle?: string; path?: string },
) {
  const pathSlug = overrides?.path?.match(/\/about\/authors\/([^/?#]+)/)?.[1];
  const resolvedSlug = authorsBySlug[slugOrName]
    ? slugOrName
    : pathSlug ?? authorSlugByName(slugOrName);
  const record = resolvedSlug ? authorsBySlug[resolvedSlug] : undefined;
  const profilePath = overrides?.path ?? (record ? `/about/authors/${record.slug}` : undefined);
  const profileUrl = profilePath ? absoluteUrl(profilePath) : undefined;
  const name = overrides?.name ?? record?.name ?? slugOrName;
  const jobTitle = overrides?.jobTitle ?? record?.jobTitle;

  return {
    "@type": "Person" as const,
    ...(profileUrl ? { "@id": `${profileUrl}#person`, url: profileUrl } : {}),
    name,
    ...(record?.credentials === "Ph.D." ? { honorificSuffix: "Ph.D." } : {}),
    ...(jobTitle ? { jobTitle } : {}),
    worksFor: orgRef,
  };
}

type KnowsAboutTopic = (typeof company.knowsAbout)[number];

interface KnowsAboutEntity {
  "@type": "Thing" | "DefinedTerm";
  name: string;
  url: string;
  sameAs: string | string[];
  termCode?: string;
  inDefinedTermSet?: string;
}

const KNOWS_ABOUT_METADATA: Record<
  KnowsAboutTopic,
  { type: "Thing" | "DefinedTerm"; path: string; sameAs: string | string[]; termCode?: string; inDefinedTermSet?: string }
> = {
  Pultrusion: {
    type: "Thing",
    path: "/technology/pultrusion-process",
    sameAs: "https://www.wikidata.org/wiki/Q2140481",
  },
  "Pultruded FRP profiles": {
    type: "DefinedTerm",
    path: "/pultruded-frp-profiles",
    sameAs: ["https://www.wikidata.org/wiki/Q263125", "https://www.wikidata.org/wiki/Q2140481"],
  },
  "Fiberglass structural shapes": {
    type: "DefinedTerm",
    path: "/products/fiberglass-structural-shapes",
    sameAs: ["https://www.wikidata.org/wiki/Q7224880", "https://www.wikidata.org/wiki/Q1780087"],
  },
  "Custom pultruded profiles": {
    type: "DefinedTerm",
    path: "/products/custom-pultruded-profiles",
    sameAs: "https://www.wikidata.org/wiki/Q2140481",
  },
  "FRP grating": {
    type: "DefinedTerm",
    path: "/products/grating",
    sameAs: "https://www.wikidata.org/wiki/Q1527816",
  },
  "FRP window and door profiles": {
    type: "DefinedTerm",
    path: "/products/frp-window-frames",
    sameAs: "https://www.wikidata.org/wiki/Q35473",
  },
  "GFRP rebar": {
    type: "DefinedTerm",
    path: "/products/frp-rebar",
    sameAs: "https://www.wikidata.org/wiki/Q150425",
  },
  "FRP fasteners": {
    type: "DefinedTerm",
    path: "/products/frp-fasteners-fittings",
    sameAs: "https://www.wikidata.org/wiki/Q2002016",
  },
  "FRP profile machining": {
    type: "DefinedTerm",
    path: "/technology/frp-profile-machining",
    sameAs: "https://www.wikidata.org/wiki/Q192047",
  },
  "EN 13706": {
    type: "DefinedTerm",
    path: "/resources/technical-data",
    sameAs: "https://www.wikidata.org/wiki/Q263125",
    termCode: "EN 13706",
    inDefinedTermSet: "European Committee for Standardization (CEN)",
  },
  "ASTM D3917": {
    type: "DefinedTerm",
    path: "/resources/technical-data",
    sameAs: "https://www.wikidata.org/wiki/Q263125",
    termCode: "ASTM D3917",
    inDefinedTermSet: "ASTM International",
  },
};

export function buildKnowsAbout(): KnowsAboutEntity[] {
  return company.knowsAbout.map((topic) => {
    const meta = KNOWS_ABOUT_METADATA[topic];
    return {
      "@type": meta.type,
      name: topic,
      url: `${SITE_URL}${meta.path}`,
      sameAs: meta.sameAs,
      ...(meta.termCode ? { termCode: meta.termCode } : {}),
      ...(meta.inDefinedTermSet ? { inDefinedTermSet: meta.inDefinedTermSet } : {}),
    };
  });
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: company.brand,
  alternateName: [...company.alternateNames],
  legalName: company.legalName,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/brand/f1-logo-square.png`,
    width: 512,
    height: 512,
  },
  description: companyStatements.relationship,
  disambiguatingDescription: companyStatements.disambiguation,
  foundingDate: company.foundingYear,
  parentOrganization: {
    "@type": "Organization",
    "@id": `${SITE_URL}/#fengdu-new-material`,
    name: company.parent.name,
    subOrganization: {
      "@type": "Organization",
      name: company.manufacturer.name,
    },
  },
  address: {
    "@type": "PostalAddress",
    ...company.address,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: company.contact.email,
    telephone: company.contact.phone,
    availableLanguage: [...company.contact.languages],
    areaServed: "Worldwide",
  },
  naics: "326199",
  areaServed: "Worldwide",
  knowsAbout: buildKnowsAbout(),
  sameAs: [...company.sameAs],
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Natural dimensions for a supplied photo; generated social cards use the default size. */
  imageSize?: { width: number; height: number };
  /** Emits og:type "article" with article:* tags (blog posts and case studies). */
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    authors?: string[];
    section?: string;
  };
}

interface ProductFamilyPageSchemaOptions {
  name: string;
  description: string;
  path: string;
  image: string;
  /** The lead figure's alt text, so the ImageObject caption matches the markup; defaults to the page name. */
  imageAlt?: string;
  /** The lead figure's caption, when the page shows one. */
  imageCaption?: string;
  category: string;
  material?: string | string[];
  additionalProperty?: Array<{ name: string; value: string }>;
  /**
   * Branded product-line token (the F1 Composite equivalent of Strongwell's
   * EXTREN®). Surfaces as schema.org `model` + a "Product line" property so AI
   * engines bind the generic product to a citeable, ownable brand name.
   */
  productLine?: string;
  /**
   * Real catalog price band for THIS product family (per linear meter unless
   * overridden). Omit only when no defensible number exists — an absent
   * `offers` (and no review/aggregateRating) fails Google's Product
   * structured-data check ("Either 'offers', 'review', or 'aggregateRating'
   * should be specified"). Never invent one flat price and reuse it across
   * different profile families — derive it from real per-SKU data instead,
   * e.g. via `priceRangeFromWeights()` below.
   */
  priceRange?: {
    lowPrice: string;
    highPrice: string;
    offerCount?: string;
    unitText?: string;
  };
  /**
   * Real measured properties for THIS specific product. Omit unless the value
   * is genuinely representative — do not assert one density / conductivity
   * across every product family.
   */
  measurements?: Array<{ propertyID: string; value: string; unitText: string }>;
  schemaType?: "WebPage" | "CollectionPage" | "ItemPage";
  datePublished?: string;
  dateModified?: string;
  author?: {
    name: string;
    jobTitle?: string;
    path?: string;
  };
  reviewedBy?: {
    name: string;
    jobTitle?: string;
    path?: string;
  };
}

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

const SEO_LENIENT = process.env.SEO_LENIENT === "1";

function enforceSeoLimits(
  path: string,
  title: string,
  description: string,
) {
  const violations: string[] = [];
  if (title.length > 60) {
    violations.push(
      `title is ${title.length} chars (max 60): "${title}"`,
    );
  }
  if (description.length < 120) {
    violations.push(
      `description is ${description.length} chars (min 120): "${description.slice(0, 80)}..."`,
    );
  }
  if (description.length > 160) {
    violations.push(
      `description is ${description.length} chars (max 160): "${description.slice(0, 80)}..."`,
    );
  }
  if (violations.length === 0) return;
  const msg = `[seo] ${path}\n  - ${violations.join("\n  - ")}`;
  if (SEO_LENIENT) {
    console.warn(msg);
    return;
  }
  throw new Error(
    `${msg}\n\nSet SEO_LENIENT=1 to downgrade to warning (use only as a temporary escape hatch).`,
  );
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/opengraph-image",
  imageSize = { width: 1200, height: 630 },
  article,
}: PageMetadataOptions): Metadata {
  enforceSeoLimits(path, title, description);
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  return {
    // Emit as `absolute` so the root layout's "%s | F1 Composite" template is
    // NOT appended. That +15-char suffix pushed many titles past Google's
    // ~60-char SERP limit; with `absolute`, the rendered <title> equals the
    // string validated above, so the 60-char guard reflects the real SERP title.
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
    },
    openGraph: article
      ? {
          title,
          description,
          url,
          type: "article",
          images: [{ url: imageUrl, ...imageSize }],
          ...(article.publishedTime && { publishedTime: article.publishedTime }),
          ...(article.modifiedTime && { modifiedTime: article.modifiedTime }),
          ...(article.authors?.length && { authors: article.authors }),
          ...(article.section && { section: article.section }),
        }
      : {
          title,
          description,
          url,
          type: "website",
          images: [{ url: imageUrl, ...imageSize }],
        },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function buildProductFamilyPageSchema({
  name,
  description,
  path,
  image,
  imageAlt,
  imageCaption,
  category,
  material,
  additionalProperty,
  productLine,
  priceRange,
  measurements,
  schemaType = "WebPage",
  datePublished,
  dateModified,
  author,
  reviewedBy,
}: ProductFamilyPageSchemaOptions) {
  const materials = Array.isArray(material) ? material : material ? [material] : [];
  const pageUrl = absoluteUrl(path);
  const productId = `${pageUrl}#product`;

  const propertyValues: Array<Record<string, unknown>> = [
    ...(productLine
      ? [{ "@type": "PropertyValue", name: "Product line", value: productLine }]
      : []),
    ...(additionalProperty ?? []).map((prop) => ({
      "@type": "PropertyValue",
      name: prop.name,
      value: prop.value,
    })),
    ...(measurements ?? []).map((measurement) => ({
      "@type": "PropertyValue",
      propertyID: measurement.propertyID,
      name: measurement.propertyID,
      value: measurement.value,
      unitText: measurement.unitText,
    })),
    ...(priceRange
      ? [
          {
            "@type": "PropertyValue",
            propertyID: "indicativeFobPriceBand",
            name: "Indicative FOB China planning price band (quote confirmed per drawing)",
            minValue: Number(priceRange.lowPrice),
            maxValue: Number(priceRange.highPrice),
            unitText: priceRange.unitText ?? "USD per linear meter",
            ...(priceRange.offerCount
              ? {
                  description: `Derived from ${priceRange.offerCount} published catalog configurations; not a binding retail offer.`,
                }
              : {}),
          },
        ]
      : []),
  ];

  // The site sells configurable B2B families and quote-only line items, not
  // checkout-ready retail SKUs. Emit the page wrapper alongside a canonical
  // Product mainEntity carrying verified technical properties without
  // fabricating retail Offer prices.
  const productEntity: Record<string, unknown> = {
    "@type": "Product",
    "@id": productId,
    name,
    description,
    url: pageUrl,
    image: primaryImageObject({ src: image, alt: imageAlt ?? name, caption: imageCaption, pagePath: path }),
    category,
    brand: orgRef,
    manufacturer: orgRef,
    ...(productLine && { model: productLine, alternateName: productLine }),
    ...(materials.length > 0 && {
      material: materials.length === 1 ? materials[0] : materials,
    }),
    ...(propertyValues.length > 0 && { additionalProperty: propertyValues }),
  };

  return {
    "@context": "https://schema.org",
    "@type": schemaType,
    "@id": `${pageUrl}#webpage`,
    name,
    description,
    url: pageUrl,
    // Full ImageObject (contentUrl, caption, licensing for the group's own
    // photos) so Google Images ties the lead picture to this page.
    primaryImageOfPage: primaryImageObject({ src: image, alt: imageAlt ?? name, caption: imageCaption, pagePath: path }),
    isPartOf: websiteRef,
    mainEntity: productEntity,
    about: { "@id": productId },
    provider: orgRef,
    publisher: orgRef,
    ...(datePublished && { datePublished }),
    ...(dateModified && { dateModified, lastReviewed: dateModified }),
    ...(author && {
      author: personRef(author.name, {
        name: author.name,
        jobTitle: author.jobTitle,
        path: author.path,
      }),
    }),
    ...(reviewedBy && {
      reviewedBy: personRef(reviewedBy.name, {
        name: reviewedBy.name,
        jobTitle: reviewedBy.jobTitle,
        path: reviewedBy.path,
      }),
    }),
    keywords: [category, productLine, ...materials].filter(Boolean).join(", "),
  };
}

/**
 * Derive a defensible per-linear-meter price band from real per-SKU weights
 * (kg/m, straight off the page's own spec table or DB row) and the internal
 * FOB-China USD/kg quoting tier for that product category — the tier already
 * spans the full OEM-to-project channel range, so multiplying by the
 * lightest and heaviest real SKU on the page gives a real, non-uniform band
 * instead of one flat price copy-pasted across every profile family.
 */
export function priceRangeFromWeights(
  weightsKgPerM: number[],
  kgPriceLow: number,
  kgPriceHigh: number,
): { lowPrice: string; highPrice: string; offerCount: string } | null {
  if (weightsKgPerM.length === 0) return null;
  const wMin = Math.min(...weightsKgPerM);
  const wMax = Math.max(...weightsKgPerM);
  const lowPrice = (Math.floor(wMin * kgPriceLow * 10) / 10).toString();
  const highPrice = Math.ceil(wMax * kgPriceHigh).toString();
  return { lowPrice, highPrice, offerCount: String(weightsKgPerM.length) };
}

/**
 * Build a schema.org aggregateRating + review fragment from REAL, verifiable
 * reviews in content/data/reviews.ts. Returns null when there are no reviews,
 * so we never emit an empty or fabricated AggregateRating — doing so is a Google
 * structured-data policy violation and risks a manual action. Once you add ≥1
 * genuine review, spread the result into an Organization or (better, for SERP
 * stars) a Product node.
 */
export function buildAggregateRating() {
  if (!customerReviews.length) return null;
  const count = customerReviews.length;
  const avg =
    customerReviews.reduce((sum, r) => sum + r.rating, 0) / count;
  return {
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: avg.toFixed(1),
      reviewCount: String(count),
      bestRating: "5",
      worstRating: "1",
    },
    review: customerReviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Organization", name: r.author },
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(r.rating),
        bestRating: "5",
        worstRating: "1",
      },
      reviewBody: r.body,
      datePublished: r.datePublished,
    })),
  };
}
