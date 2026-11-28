import type { MetadataRoute } from "next";

// Preserve the existing crawler permissions. Search retrieval (OAI-SearchBot),
// user-triggered fetching and training controls (GPTBot / Google-Extended) have
// different purposes; allowing training is not required for search inclusion.
// robots permission alone does not guarantee crawling, indexing or citation.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "Amazonbot",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "cohere-ai",
  "DuckAssistBot",
  "MistralAI-User",
  "Google-CloudVertexBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        // /api/ai-context is a cached (revalidate = 3600), CORS-open JSON twin
        // built for AI/LLM retrieval and advertised by llms.txt. Public CSV
        // datasets and the cached catalog feed live under /downloads/data/
        // (allowed by "/"), while interactive /api/ routes stay disallowed. A
        // more specific allow wins over the broader /api/ disallow.
        allow: ["/", "/api/ai-context"],
        // Legal pages intentionally remain crawlable: their page metadata uses
        // noindex, follow, which a crawler cannot see if robots.txt blocks them.
        disallow: ["/api/"],
      },
      {
        userAgent: AI_CRAWLERS,
        allow: ["/", "/api/ai-context"],
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://www.f1composite.com/sitemap.xml",
    host: "https://www.f1composite.com",
  };
}
