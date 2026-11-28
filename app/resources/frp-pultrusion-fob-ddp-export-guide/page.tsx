import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import PageNav from "@/components/layout/PageNav";
import PageSection from "@/components/layout/PageSection";
import InnerCTA from "@/components/sections/InnerCTA";
import RelatedLinks from "@/components/sections/RelatedLinks";
import { FAQList } from "@/components/ui/FAQ";
import JsonLd from "@/components/seo/JsonLd";
import { authorsBySlug, reviewerCredit } from "@/lib/authors";
import { buildPageMetadata, absoluteUrl, orgRef, personRef, websiteRef } from "@/lib/seo";
import { citationMetaTags, type CitationInput } from "@/lib/citation";
import ArticleCitationBlock from "@/components/sections/ArticleCitationBlock";

const pageTitle = "FRP Pultrusion FOB & DDP Export Guide — HS Codes";
const pageDescription =
  "Compare FOB, CIF, DAP and DDP for pultruded FRP exports, including freight ownership, HS/HTSUS classification, Section 301 exposure and landed-cost checks.";
const pagePath = "/resources/frp-pultrusion-fob-ddp-export-guide";
const publishedAt = "2026-07-03";
const updatedAt = "2026-10-26";
const authorName = "Duowei Wang, Ph.D.";
const reviewedBy = "Yifan Liu, Application Engineer";
const referencedStandards = ["HTSUS 3916.90", "HTSUS 3925", "HTSUS 3926.90", "HTSUS 7019", "Section 301 (USTR)", "Incoterms® 2020"];

const citation: CitationInput = {
  title: "FRP pultrusion FOB and DDP export guide",
  path: pagePath,
  authorName: authorName,
  publishedAt: publishedAt,
};

export const metadata: Metadata = {
  ...buildPageMetadata({
  title: pageTitle,
  description: pageDescription,
  path: pagePath,
  image: `${pagePath}/opengraph-image`,
}),
  other: citationMetaTags(citation),
};

interface IncotermRow {
  term: string;
  freight: string;
  customsClearance: string;
  dutyPaidBy: string;
  bestFor: string;
}

const incoterms: IncotermRow[] = [
  {
    term: "FOB (Free on Board)",
    freight: "Buyer books and pays ocean freight from the loading port (FOB is a sea-freight rule; use FCA for air freight or a container handed over at a terminal)",
    customsClearance: "Buyer clears import customs at destination",
    dutyPaidBy: "Buyer",
    bestFor: "Buyers with an existing customs broker and freight forwarder who want direct control over the import leg",
  },
  {
    term: "CIF (Cost, Insurance & Freight)",
    freight: "Seller books ocean freight and minimum insurance cover to the destination port; risk passes to the buyer once the goods are on board at origin",
    customsClearance: "Buyer clears import customs at destination",
    dutyPaidBy: "Buyer",
    bestFor: "Buyers who want one seller-arranged freight leg but still handle their own import clearance",
  },
  {
    term: "DAP (Delivered at Place)",
    freight: "Seller arranges freight door-to-door",
    customsClearance: "Buyer clears import customs (duty/tax not prepaid by seller)",
    dutyPaidBy: "Buyer",
    bestFor: "Buyers who want door delivery but prefer to self-file duty for tax-recovery or bonded-warehouse reasons",
  },
  {
    term: "DDP (Delivered Duty Paid)",
    freight: "Seller arranges freight door-to-door",
    customsClearance: "Seller clears both export and import customs",
    dutyPaidBy: "Seller: duty and tariff are built into the quoted price",
    bestFor: "Buyers who want one landed-cost number with no customs surprise, and no in-house import compliance team",
  },
];

const hsCandidates = [
  {
    application: "Structural pultruded profile (I-beam, channel, angle, tube, flat bar), cut to length but not otherwise worked",
    heading: "HTSUS 3916.90 (or 7019 in some rulings)",
    logic: "Heading 3916 covers rods, sticks and profile shapes of plastics, whether or not surface-worked but not otherwise worked. Recent CBP rulings place glass-reinforced pultruded profiles there: NY N353644 (2025, pultruded struts) and NY N357163 (2026, a glass-fiber-reinforced hollow profile from China, where CBP rejected the proposed 3926 classification). Importers sometimes argue for 7019 (glass fibers and articles made from them) when the glass content gives the article its essential character, so the importing country's rulings decide.",
  },
  {
    application: "Window / door frame profile (finished fenestration component)",
    heading: "HTSUS 3925 (in some rulings)",
    logic: "Builders' ware of plastics for windows and doors is its own heading; a finished fenestration profile can be classified here instead of 3926.90 depending on how the importing customs authority treats the finished-component function versus the raw-profile form.",
  },
  {
    application: "Drilled, punched or fabricated profile parts",
    heading: "HTSUS 3925.90 or 3926.90",
    logic: "Once a profile is worked beyond cutting and surface finishing, it leaves heading 3916. In NY N353644 CBP classified the same pultruded struts with punched slots as builders' ware of plastics (3925.90); fabricated parts that are not builders' ware fall to 3926.90 (other articles of plastics).",
  },
];

const faqs = [
  {
    question: "What HS code applies to pultruded FRP profiles?",
    answer:
      "There is no single universal HS code for pultruded FRP. Classification depends on the profile's composition, finishing, and end use under the General Rules of Interpretation (GRI) essential-character test. Recent CBP rulings place standard structural profiles that are cut to length but not otherwise worked under HTSUS 3916.90 (profile shapes of plastics); drilled or punched parts move to 3925 (builders' ware) or 3926.90 (other articles of plastics), finished window and door frames fall under 3925.20, and some importers argue for 7019 (glass fibers and articles made from them) where the glass content dominates. The only reliable answer is a binding ruling for your specific profile from the destination country's customs authority, such as a CBP Binding Ruling in the United States.",
  },
  {
    question: "Does Section 301 apply to all FRP profiles imported from China?",
    answer:
      "Section 301 tariffs are applied by HTSUS heading against China-origin goods broadly, not against \"FRP\" as a product category — so if your profile's HTSUS heading is on an active Section 301 list, the tariff applies regardless of whether it is a bulk commodity shape or an engineered custom section. This is distinct from anti-dumping/countervailing duty (AD/CVD) measures, which are written for named products. In the United States, AD/CVD orders on fiberglass door panels from China took effect in 2026 (91 FR 50797); in the EU, anti-dumping and anti-subsidy duties apply to Chinese glass-fiber inputs such as continuous filament glass fiber and woven or stitched glass fiber fabrics. Neither targets pultruded structural profiles as a category. Because both regimes are HS-code and origin specific and change over time, always confirm current exposure for your exact classification and shipment date via your customs broker or the current USTR/CBP published lists rather than assuming a blanket rate.",
  },
  {
    question: "What is DDP and why does it matter when importing FRP profiles?",
    answer:
      "DDP (Delivered Duty Paid) is an Incoterms® 2020 rule where the seller handles export clearance, freight, import clearance, and duty payment, delivering to your named destination at one all-in price. For FRP buyers, the practical value is eliminating landed-cost surprises: HS classification disputes, Section 301 tariff exposure, and customs broker fees are the seller's problem to solve before quoting, not a variable the buyer discovers at the port. The trade-off is that DDP pricing embeds the seller's assumptions about classification and duty rate — a buyer who wants to control that assumption directly, or who can recover duty through their own bonded-warehouse or FTZ arrangement, may prefer FOB or CIF instead.",
  },
  {
    question: "How do I get a binding customs ruling for my FRP profile?",
    answer:
      "In the United States, importers or their customs brokers can request a Binding Ruling from US Customs and Border Protection (CBP) via the Customs Rulings Online Search System (CROSS), submitting the profile's technical drawing, material composition (resin type and glass content by weight), and intended use. Processing typically takes several weeks. Canada and the EU have equivalent National Customs Ruling / Binding Tariff Information (BTI) systems. For a recurring import program, a binding ruling removes classification risk for every future shipment of that exact profile.",
  },
  {
    question: "Can I avoid Section 301 tariffs on FRP sourced from China?",
    answer:
      "Not by misclassifying the goods. That is a compliance risk rather than a saving, and correcting an under-declared classification afterwards usually costs far more than the original duty. Legitimate levers are: (1) confirming your profile is classified under its correct, lowest-applicable heading rather than a higher-duty default; (2) checking whether your specific HTSUS subheading currently holds an active USTR exclusion; (3) longer term, Foreign Trade Zone (FTZ) delivery or a non-China production step that changes country of origin under substantial-transformation rules. There is no shortcut that avoids a correctly-classified, currently-tariffed heading.",
  },
  {
    question: "Is DDP more expensive than FOB in total landed cost?",
    answer:
      "Not necessarily. DDP pricing bundles freight, customs brokerage, and duty into one number, which can carry a margin for the seller's risk-taking on classification and duty accuracy. FOB/CIF shift that same freight, brokerage, and duty cost onto the buyer directly, plus the buyer's own broker fees and the risk of a classification dispute. For buyers without an existing import compliance function, DDP is frequently cost-neutral or cheaper once broker fees and classification risk are counted — the real difference is who carries the compliance risk, not just which number is larger.",
  },
];

export default function DdpTariffHsCodeGuidePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${absoluteUrl(pagePath)}#article`,
    headline: pageTitle,
    description: pageDescription,
    url: absoluteUrl(pagePath),
    mainEntityOfPage: absoluteUrl(pagePath),
    image: absoluteUrl(`${pagePath}/opengraph-image`),
    datePublished: publishedAt,
    dateModified: updatedAt,
    isPartOf: websiteRef,
    author: personRef(authorName),
    editor: personRef(reviewedBy),
    publisher: orgRef,
    about: [
      { "@type": "Thing", name: "Incoterms" },
      { "@type": "Thing", name: "HS / HTSUS tariff classification" },
      { "@type": "Thing", name: "Section 301 tariffs" },
      { "@type": "Thing", name: "DDP import pricing" },
    ],
    citation: referencedStandards,
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <PageHeader
        tag="Import & Trade Compliance"
        title="FRP pultrusion FOB and DDP export guide"
        description="A practical guide to Incoterms, HS/HTSUS classification, and Section 301 tariff exposure for buyers importing pultruded FRP profiles, so the price you are quoted is the price that lands at your jobsite."
        updated={updatedAt}
        reviewer={reviewerCredit(authorsBySlug["yifan-liu"])}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "DDP, Tariffs & HS Codes" },
        ]}
      />
      <PageNav items={[{ id: "landed-cost", label: "Landed cost" }, { id: "incoterms", label: "Incoterms" }, { id: "hs-classification", label: "HS codes" }, { id: "section-301", label: "Section 301" }, { id: "faq", label: "FAQ" }]} />

      <PageSection id="landed-cost" title="Three variables, quoted separately, that should be quoted together" tone="white">
        <div className="max-w-[860px] space-y-[12px] text-f16 leading-golden text-t2">
          <p>
            A landed-cost surprise on an FRP import almost always traces back to one of three things being left out of the initial quote: which Incoterm applies (who pays freight and duty, and when risk transfers), which HS/HTSUS heading the profile is classified under, and whether that heading currently carries Section 301 or other trade-remedy exposure. Leave any one of them unstated and a clean FOB unit price becomes a landed cost well above it once the shipment clears customs.
          </p>
          <p>
            This page lays out all three in one place. For country-specific detail already worked through for real projects, see the{" "}
            <Link href="/regions/frp-pultrusion-supplier-usa" className="font-semibold text-teal-text hover:underline">
              United States sourcing page
            </Link>{" "}
            and the{" "}
            <Link href="/regions/frp-passive-house-windows-canada" className="font-semibold text-teal-text hover:underline">
              Canada passive house window page
            </Link>
            .
          </p>
        </div>
      </PageSection>

      <PageSection id="incoterms" title="FOB, CIF, DAP and DDP: who does what" tone="muted" intro="Ordered by how much the seller takes on, from the origin port to your door with duty paid.">
        <div className="relative overflow-x-auto rounded-card border border-border-default bg-white">
          <table className="w-full min-w-[900px] border-collapse text-left text-f14">
            <thead>
              <tr className="border-b border-border-default bg-bg2">
                <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">Incoterm</th>
                <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">Freight</th>
                <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">Import clearance</th>
                <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">Duty paid by</th>
                <th scope="col" className="px-[14px] py-[8px] font-semibold text-t1">Best for</th>
              </tr>
            </thead>
            <tbody>
              {incoterms.map((row) => (
                <tr key={row.term} className="border-b border-border-default align-top last:border-b-0">
                  <th scope="row" className="px-[14px] py-[12px] font-semibold text-t1">{row.term}</th>
                  <td className="px-[14px] py-[12px] leading-golden text-t2">{row.freight}</td>
                  <td className="px-[14px] py-[12px] leading-golden text-t2">{row.customsClearance}</td>
                  <td className="px-[14px] py-[12px] leading-golden text-t2">{row.dutyPaidBy}</td>
                  <td className="px-[14px] py-[12px] leading-golden text-t2">{row.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-[16px] max-w-[860px] text-f16 leading-golden text-t2">
          F1 Composite quotes FOB, CIF and DDP on request. DDP USA and DDP Canada quotes carry the current Section 301 or GST exposure inline, so the number in the quote is the number that lands at the jobsite.
        </p>
      </PageSection>

      <PageSection id="hs-classification" title="One profile, more than one possible heading" tone="white" intro={<>Pultruded FRP has no single dedicated HS heading. Classification runs on the General Rules of Interpretation (GRI) &ldquo;essential character&rdquo; test: is the article defined by its resin matrix, or by its glass-fiber content and form? The headings below are the candidates that show up in practice; they are not exhaustive and do not replace a binding ruling on your exact profile.</>}>
        <ul className="grid gap-[12px] lg:grid-cols-3">
          {hsCandidates.map((row) => (
            <li key={row.application} className="rounded-card border border-border-default bg-bg2 p-[20px] sm:p-[24px]">
              <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">{row.heading}</p>
              <h3 className="mt-[4px] text-f18 font-bold text-t1">{row.application}</h3>
              <p className="mt-[8px] text-f14 leading-golden text-t2">{row.logic}</p>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection id="section-301" title="Two different regimes, often conflated" tone="muted">
        <div className="max-w-[860px] space-y-[12px] text-f16 leading-golden text-t2">
          <p>
            Section 301 tariffs apply by HTSUS heading against China-origin goods on the active USTR lists: if your profile&rsquo;s heading is listed, the tariff applies to the shipment regardless of what the part is used for. Anti-dumping and countervailing duty (AD/CVD) measures are a separate regime written for named products. In the United States, orders on fiberglass door panels and sidelites from China took effect in 2026 (91 FR 50797); in the EU, duties apply to Chinese glass-fiber inputs such as continuous filament glass fiber and woven or stitched fabrics. Neither covers pultruded structural profiles as a category.
          </p>
          <p>
            In practice: assume Section 301 exposure applies to most China-origin FRP profile headings, and check AD/CVD exposure for your specific HS classification and origin rather than assuming it applies to every FRP product. Both lists change, so confirm current rates for your exact heading and shipment date with your customs broker or the current USTR and CBP publications before you finalize a purchase order.
          </p>
        </div>
      </PageSection>

      <PageSection id="faq" title="Frequently asked questions" tone="white">
        <FAQList items={faqs} />
      </PageSection>

      <ArticleCitationBlock variant="standalone" {...citation} />
      <RelatedLinks
        background="bg2"
        groups={[
          {
            title: "Country-specific sourcing pages",
            links: [
              { href: "/regions/frp-pultrusion-supplier-usa", label: "FRP sourcing for US projects (Section 301 detail)" },
              { href: "/regions/frp-passive-house-windows-canada", label: "FRP passive house windows for Canada (HS and GST detail)" },
            ],
          },
          {
            title: "Sourcing & supplier vetting",
            links: [
              { href: "/resources/how-to-choose-frp-pultrusion-supplier", label: "How to choose an FRP pultrusion supplier" },
              { href: "/technology/china-alternative-to-strongwell-fiberline-exel", label: "China alternative to Strongwell and Exel" },
              { href: "/products/custom-pultruded-profiles", label: "Custom pultrusion capability" },
              { href: "/products/frp-pultrusion-manufacturer-factory-direct", label: "Factory-direct FRP pultrusion supply" },
            ],
          },
          {
            title: "Explore further",
            links: [
              { href: "/pultruded-frp-profiles", label: "All pultruded FRP profiles" },
              { href: "/fiberglass-pultruded-profile-price", label: "Fiberglass profile price estimator (FOB baseline)" },
              { href: "/resources/glossary", label: "FRP & pultrusion glossary" },
              { href: "/resources/technical-data", label: "Technical data" },
            ],
          },
        ]}
      />

      <InnerCTA title="Need a DDP quote with tariffs pre-disclosed?" />
    </>
  );
}
