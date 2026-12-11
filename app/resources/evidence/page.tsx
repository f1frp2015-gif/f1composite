import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import InnerCTA from "@/components/sections/InnerCTA";
import RelatedLinks from "@/components/sections/RelatedLinks";
import EvidenceExplorer from "@/components/downloads/EvidenceExplorer";
import {
  EvidenceExplorerWithParams,
  EvidenceSelectionSection,
  type CompactCatalog,
} from "@/components/downloads/EvidenceClientView";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, absoluteUrl } from "@/lib/seo";
import { formatLongDate } from "@/lib/dates";
import { commercialFacts, engineeringEvidence, evidenceRevision, reportedResults } from "@/content/data/engineeringEvidence";
import { e40Reports } from "@/content/data/e40Evidence";
import { getPublishedCatalog } from "@/lib/catalog/published";
import { firstArticleTemplatePath } from "@/lib/catalog/procurement";

// Revalidate hourly so the bare /resources/evidence route is statically
// prerendered and CDN-cached. Query-parameterized configuration review URLs
// receive HTTP `X-Robots-Tag: noindex, follow` from next.config.ts headers().
export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "FRP Test Reports & Product Evidence",
  description:
    "Original FRP test reports and certificates with scope notes: SGS modulus and UL 94 tests, a PHI window certificate, Intertek AS 2047 and TÜV PV frame reports.",
  path: "/resources/evidence",
});

const summary = `F1 Composite publishes ${engineeringEvidence.length} documents: SGS full-section modulus tests of ${e40Reports.map((report) => report.average).join(" and ")} GPa, a Passive House Institute window certificate at Uw 0.78 W/(m²·K), a CABR 3-Star Green Building Material window certificate, Intertek AS 2047 window and door reports, TÜV Rheinland and CPVT PV frame reports, an SGS UL 94 V-0 material test and a CABR profile carbon-footprint report. Each result applies only to the item named in the document.`;

const baseNavItems = [
  { id: "reported-results", label: "Reported results" },
  { id: "documents", label: "All documents" },
  { id: "use-evidence", label: "Use a result correctly" },
];

export default async function EvidencePage() {
  const catalog = await getPublishedCatalog();
  const compactCatalog: CompactCatalog = {
    revision: catalog.revision,
    categories: catalog.categories,
    formulations: catalog.formulations,
    profiles: catalog.profiles.map((profile) => ({
      id: profile.product.id,
      model: profile.product.model,
      name: profile.product.name,
      categoryId: profile.category?.id ?? null,
      formulationId: profile.formulation?.id ?? null,
      geometry: profile.product.geometry,
      weightPerM: profile.product.weight_per_m,
      standards: profile.product.standards,
      tolerances: profile.product.tolerances,
      sort: profile.product.sort,
      source: profile.source,
      slug: profile.slug,
      catalogKey: profile.catalogKey,
      sectionId: profile.sectionId,
    })),
  };
  const asOf = new Date().toISOString().slice(0, 10);
  return <>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "FRP product evidence", url: absoluteUrl("/resources/evidence"), dateModified: evidenceRevision, hasPart: engineeringEvidence.map((item) => ({ "@type": "DigitalDocument", name: item.title, url: absoluteUrl(item.file), description: item.scope })) }} />
    <PageHeader tag="Engineering evidence" title="Find the document that matches your product" description={summary} breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Product evidence" }]} updated={evidenceRevision} />
    <Suspense fallback={<PageNav items={baseNavItems} />}>
      <EvidenceSelectionSection compactCatalog={compactCatalog} />
    </Suspense>
    <PageSection id="reported-results" title="Reported results at a glance" count={`${reportedResults.length} reports`} tone="white" intro="One row per test report or certificate, as printed in the original. A result covers the tested specimen or stated configuration only. It is not a design allowable or a certification of other products.">
      <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
        <table className="w-full min-w-[860px] border-collapse text-left text-f14">
          <caption className="sr-only">Results reported in F1 Composite&apos;s published test reports and certificates</caption>
          <thead><tr className="border-b border-border-default bg-bg2">{["Document", "Tested item", "Method", "Reported result", "Date"].map((heading) => <th key={heading} scope="col" className="px-[14px] py-[8px] font-semibold text-t1">{heading}</th>)}</tr></thead>
          <tbody>{reportedResults.map((row) => <tr key={row.id} className="border-b border-border-default align-top last:border-b-0">
            <th scope="row" className="px-[14px] py-[12px] font-semibold"><a href={`#${row.id}`} className="text-teal-text underline underline-offset-4 hover:text-teal">{row.issuer} {row.reference}</a></th>
            <td className="px-[14px] py-[12px] leading-golden text-t2">{row.tested}</td>
            <td className="px-[14px] py-[12px] leading-golden text-t2">{row.method}</td>
            <td className="px-[14px] py-[12px] font-medium leading-golden text-t1">{row.result}</td>
            <td className="px-[14px] py-[12px] leading-golden text-t2">{row.dateLabel} <time dateTime={row.date}>{formatLongDate(row.date)}</time></td>
          </tr>)}</tbody>
        </table>
      </div>
      <p className="mt-[12px] max-w-[860px] text-f14 leading-golden text-t3">Intertek and TÜV Rheinland rows give the conclusion printed in each report, because both laboratories restrict partial reproduction. Open the complete report for the measured values. Data sheets and the window catalog are listed below but not tabulated.</p>
    </PageSection>
    <PageSection id="documents" title="All documents" count={`${engineeringEvidence.length} documents`} tone="muted" intro={<>{commercialFacts.compliance} The original document controls its holder, issue date, validity and scope. Each test report and certificate has a verification page naming its holder, the issuer&apos;s own check and the SHA-256 of the published file. For material or batch-specific records, <Link href="/contact?source=evidence-request&inquiry_type=technical" className="font-semibold text-teal-text underline underline-offset-4">request the applicable evidence</Link>.</>}>
      <Suspense fallback={<EvidenceExplorer target={null} asOf={asOf} />}>
        <EvidenceExplorerWithParams compactCatalog={compactCatalog} asOf={asOf} />
      </Suspense>
    </PageSection>
    <PageSection id="use-evidence" title="Keep the result with its scope" tone="white" intro="When specifying, comparing or quoting a result, keep the tested item and its conditions beside the number.">
      <ol className="grid list-decimal gap-[16px] pl-[22px] text-f16 leading-golden text-t2 md:grid-cols-2">
        <li>Identify the document title, issuer, report number and original issue date. Follow its verification page to the full original; the catalog revision is a separate identifier.</li>
        <li>Name the tested specimen or certificate configuration, method and conditions. Check material, section, thickness, direction, span, coating or complete assembly as applicable.</li>
        <li>Distinguish a reported test result, reference material value, calculated screening result and approved design value. A shared grade or similar dimension does not establish equivalence.</li>
        <li>Keep unknowns visible. An unverified specimen mapping, missing first-article result or expired certificate needs review before project use.</li>
      </ol>
      <p className="mt-[20px] text-f14 leading-golden text-t2">For a new machined part, record the approved drawing revision, functional datums, agreed limits, measurement setup, actual observations and disposition in the <a href={firstArticleTemplatePath} download className="font-semibold text-teal-text underline underline-offset-4">blank first-article record (CSV)</a>. It contains no measured results or automatic acceptance.</p>
    </PageSection>
    <RelatedLinks
      background="white"
      groups={[
        { title: "Documents", links: [{ href: "/resources/downloads", label: "Downloads and CAD" }, { href: "/resources/technical-data", label: "Technical data" }] },
        { title: "How we test", links: [{ href: "/technology/quality-testing", label: "Quality and testing process" }, { href: "/resources/technical-data#e40-test-reports", label: "E40 full-section test reports" }] },
        { title: "People", links: [{ href: "/about/authors", label: "Technical authors" }] },
      ]}
    />
    <InnerCTA title="Need evidence for a specific product?" text="Send the product, configuration and the document your project requires." />
  </>;
}
