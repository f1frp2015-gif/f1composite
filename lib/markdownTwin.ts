/**
 * Deterministic HTML-to-Markdown twin extractor for AI agents and LLM retrieval
 * pipelines requesting `Accept: text/markdown` or `<route>.md`.
 *
 * Extracts `<main>` from the server-rendered HTML, converts semantic headings,
 * KeyFacts definition lists, HTML tables (to GFM pipe tables), lists, links,
 * and code blocks into compact Markdown, and prepends structured YAML
 * frontmatter with F1 Composite's canonical entity & MCP metadata.
 */

import { company, companyStatements, moqText, supplyTerms, weeks } from "@/content/data/company";
import { commercialFacts } from "@/content/data/engineeringEvidence";
import { F1_MCP_ENDPOINT } from "@/lib/mcpCatalog";
import { SITE_URL } from "@/lib/seo";

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&nbsp;": " ",
  "&ndash;": "–",
  "&mdash;": "—",
  "&times;": "×",
  "&divide;": "÷",
  "&plusmn;": "±",
  "&le;": "≤",
  "&ge;": "≥",
  "&deg;": "°",
  "&micro;": "µ",
  "&middot;": "·",
  "&bull;": "•",
  "&rarr;": "→",
  "&sup2;": "²",
  "&sup3;": "³",
};

function decodeHtml(html: string): string {
  return html
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&[a-z0-9]+;/gi, (entity) => ENTITIES[entity.toLowerCase()] ?? entity);
}

function stripTags(html: string): string {
  return decodeHtml(
    html
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<sub>([\s\S]*?)<\/sub>/gi, "$1")
      .replace(/<sup>([\s\S]*?)<\/sup>/gi, "^$1")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
}

function inlineHtmlToMd(html: string): string {
  let out = html
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n");

  // Links -> [label](absoluteUrl)
  out = out.replace(/<a\b[^>]*\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, rawHref: string, inner: string) => {
    const label = stripTags(inner);
    if (!label) return "";
    const href = decodeHtml(rawHref).trim();
    if (href.startsWith("javascript:") || href.startsWith("#")) return label;
    const abs = href.startsWith("/") ? `${SITE_URL}${href}` : href;
    return `[${label}](${abs})`;
  });

  out = out
    .replace(/<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi, (_, t: string) => {
      const clean = stripTags(t);
      return clean ? `**${clean}**` : "";
    })
    .replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, t: string) => {
      const clean = stripTags(t);
      return clean ? `\`${clean}\`` : "";
    })
    .replace(/<sub>([\s\S]*?)<\/sub>/gi, "$1")
    .replace(/<sup>([\s\S]*?)<\/sup>/gi, "^$1")
    .replace(/<[^>]+>/g, " ");

  return decodeHtml(out)
    .replace(/[ \t]+/g, " ")
    .replace(/ +\n/g, "\n")
    .replace(/\n +/g, "\n")
    .trim();
}

function tableToGfm(tableHtml: string): string {
  const rowMatches = [...tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];
  if (!rowMatches.length) return "";

  const rows: string[][] = [];
  for (const rowMatch of rowMatches) {
    const cellMatches = [...rowMatch[1].matchAll(/<(?:th|td)\b[^>]*>([\s\S]*?)<\/(?:th|td)>/gi)];
    if (!cellMatches.length) continue;
    const cells = cellMatches.map((c) =>
      inlineHtmlToMd(c[1])
        .replace(/\n+/g, " ")
        .replace(/\|/g, "\\|")
        .trim(),
    );
    if (cells.some((c) => c.length > 0)) rows.push(cells);
  }
  if (!rows.length) return "";

  const colCount = Math.max(...rows.map((r) => r.length));
  const pad = (r: string[]) => Array.from({ length: colCount }, (_, i) => r[i] ?? "");
  const header = pad(rows[0]);
  const divider = header.map(() => "---");
  const body = rows.slice(1).map(pad);

  return [
    `| ${header.join(" | ")} |`,
    `| ${divider.join(" | ")} |`,
    ...body.map((r) => `| ${r.join(" | ")} |`),
  ].join("\n");
}

function extractMeta(fullHtml: string, canonicalPath: string) {
  const titleMatch = fullHtml.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const descMatch =
    fullHtml.match(/<meta\b[^>]*\bname="description"[^>]*\bcontent="([^"]*)"/i) ??
    fullHtml.match(/<meta\b[^>]*\bcontent="([^"]*)"[^>]*\bname="description"/i);
  const dateModMatch = fullHtml.match(/"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})"/);

  return {
    title: titleMatch ? stripTags(titleMatch[1]) : `${company.brand} — ${canonicalPath}`,
    description: descMatch ? decodeHtml(descMatch[1]).trim() : companyStatements.short,
    dateModified: dateModMatch?.[1] ?? null,
  };
}

export function convertHtmlToMarkdownTwin(fullHtml: string, canonicalPath: string): string {
  const normalizedPath = canonicalPath === "" ? "/" : canonicalPath;
  const canonicalUrl = `${SITE_URL}${normalizedPath === "/" ? "" : normalizedPath}`;
  const meta = extractMeta(fullHtml, normalizedPath);

  const mainRaw = fullHtml.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? fullHtml;

  // Strip chrome, interactive widgets, hidden elements, forms, SVGs, and scripts
  let body = mainRaw
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, "")
    .replace(/<svg[\s\S]*?<\/svg>/gi, "")
    .replace(/<nav\b[^>]*>[\s\S]*?<\/nav>/gi, "")
    .replace(/<form\b[^>]*>[\s\S]*?<\/form>/gi, "")
    .replace(/<button\b[^>]*>[\s\S]*?<\/button>/gi, "")
    .replace(/<(?:span|div|a)\b[^>]*\bclass="[^"]*\bsr-only\b[^"]*"[^>]*>[\s\S]*?<\/(?:span|div|a)>/gi, "");

  // Convert tables first with sentinel placeholders so inner tags don't fragment
  const tables: string[] = [];
  body = body.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (tbl) => {
    const gfm = tableToGfm(tbl);
    if (!gfm) return "";
    const idx = tables.push(gfm) - 1;
    return `\n\n@@F1_TABLE_${idx}@@\n\n`;
  });

  // Convert <pre> code blocks
  const pres: string[] = [];
  body = body.replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/gi, (_, inner: string) => {
    const code = decodeHtml(inner.replace(/<[^>]+>/g, "")).trim();
    if (!code) return "";
    const idx = pres.push(`\`\`\`\n${code}\n\`\`\``) - 1;
    return `\n\n@@F1_PRE_${idx}@@\n\n`;
  });

  // Convert definition lists (<dl><dt>Label</dt><dd>Value</dd></dl>, used in PageHeader & KeyFacts)
  body = body.replace(/<dl\b[^>]*>([\s\S]*?)<\/dl>/gi, (_, dlInner: string) => {
    const pairs: string[] = [];
    const dtDd = [...dlInner.matchAll(/<dt\b[^>]*>([\s\S]*?)<\/dt>\s*<dd\b[^>]*>([\s\S]*?)<\/dd>/gi)];
    for (const [, dt, dd] of dtDd) {
      const k = stripTags(dt);
      const v = inlineHtmlToMd(dd).replace(/\n+/g, " ");
      if (k && v) pairs.push(`- **${k}**: ${v}`);
    }
    return pairs.length ? `\n\n${pairs.join("\n")}\n\n` : "";
  });

  // Convert headings h1-h4
  for (const [tag, hashes] of [
    ["h1", "#"],
    ["h2", "##"],
    ["h3", "###"],
    ["h4", "####"],
  ] as const) {
    const re = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi");
    body = body.replace(re, (_, inner: string) => {
      const text = stripTags(inner);
      return text ? `\n\n${hashes} ${text}\n\n` : "";
    });
  }

  // Convert list items, paragraphs, blockquotes, figcaptions
  body = body
    .replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, inner: string) => {
      const text = inlineHtmlToMd(inner).replace(/\n+/g, " ");
      return text ? `\n- ${text}` : "";
    })
    .replace(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/gi, (_, inner: string) => {
      const text = inlineHtmlToMd(inner).replace(/\n+/g, " ");
      return text ? `\n\n*Figure: ${text}*\n\n` : "";
    })
    .replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, inner: string) => {
      const text = inlineHtmlToMd(inner).replace(/\n+/g, " ");
      return text ? `\n\n> ${text}\n\n` : "";
    })
    .replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, (_, inner: string) => {
      const text = inlineHtmlToMd(inner);
      return text ? `\n\n${text}\n\n` : "";
    });

  // Convert remaining inline links and strip residual container tags
  body = body
    .replace(/<a\b[^>]*\bhref="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, rawHref: string, inner: string) => {
      const label = stripTags(inner);
      if (!label) return "";
      const href = decodeHtml(rawHref).trim();
      if (href.startsWith("javascript:") || href.startsWith("#")) return label;
      const abs = href.startsWith("/") ? `${SITE_URL}${href}` : href;
      return `[${label}](${abs})`;
    })
    .replace(/<\/(?:section|article|div|ul|ol|details|summary|header|aside)>/gi, "\n")
    .replace(/<[^>]+>/g, " ");

  body = decodeHtml(body)
    .replace(/[ \t]+/g, " ")
    .replace(/^ +| +$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  // Restore tables and pre blocks
  body = body.replace(/@@F1_TABLE_(\d+)@@/g, (_, idx) => `\n${tables[Number(idx)] ?? ""}\n`);
  body = body.replace(/@@F1_PRE_(\d+)@@/g, (_, idx) => `\n${pres[Number(idx)] ?? ""}\n`);
  body = body.replace(/\n{3,}/g, "\n\n").trim();

  const yamlSafe = (v: string) => JSON.stringify(v);
  const frontmatter = [
    "---",
    `title: ${yamlSafe(meta.title)}`,
    `description: ${yamlSafe(meta.description)}`,
    `canonical: ${yamlSafe(canonicalUrl)}`,
    ...(meta.dateModified ? [`dateModified: ${yamlSafe(meta.dateModified)}`] : []),
    `organization: ${yamlSafe(`${company.brand} (${company.legalName})`)}`,
    `parentGroup: ${yamlSafe(company.parent.name)}`,
    `mcpEndpoint: ${yamlSafe(F1_MCP_ENDPOINT)}`,
    `aiContext: ${yamlSafe(`${SITE_URL}/api/ai-context`)}`,
    `llmsIndex: ${yamlSafe(`${SITE_URL}/llms.txt`)}`,
    "---",
  ].join("\n");

  const footerBlock = [
    "## Machine-Readable Interfaces & Citation Boundaries",
    `- **Canonical HTML**: ${canonicalUrl}`,
    `- **Entity**: ${companyStatements.relationship} ${companyStatements.disambiguation}`,
    `- **Supply terms**: MOQ ${moqText}; catalog lead time ${weeks(supplyTerms.catalogLeadTimeWeeks)}; new custom die ${weeks(supplyTerms.newDieLeadTimeWeeks)}; inquiry response within ${supplyTerms.responseTime}.`,
    `- **Quotation & evidence boundary**: ${commercialFacts.pricing} ${commercialFacts.compliance}`,
    `- **MCP Server (Streamable HTTP)**: \`POST ${F1_MCP_ENDPOINT}\` · [Documentation](${SITE_URL}/mcp-server) · [Manifest](${SITE_URL}/.well-known/mcp.json)`,
    `- **Structured Knowledge Graph**: [${SITE_URL}/api/ai-context](${SITE_URL}/api/ai-context) · [llms.txt](${SITE_URL}/llms.txt) · [llms-full.txt](${SITE_URL}/llms-full.txt)`,
  ].join("\n");

  return `${frontmatter}\n\n${body}\n\n${footerBlock}\n`;
}
