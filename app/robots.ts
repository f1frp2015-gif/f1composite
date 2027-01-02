import type { MetadataRoute } from "next";

// Preserve crawler permissions across search retrieval, user-triggered agent
// fetching, and LLM knowledge indexing. Public machine-readable API twins
// (/api/ai-context, /api/mcp, /api/markdown, /api/cad-dxf, /api/spec-sheet) are
// explicitly allowed while interactive/rate-limited /api/ endpoints remain disallowed.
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
  "Google-CloudVertexBot",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "Amazonbot",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "cohere-ai",
  "DuckAssistBot",
  "MistralAI-User",
  "GrokBot",
  "xAI-Bot",
  "DeepSeekBot",
  "ExaBot",
  "GensparkBot",
  "YouBot",
];

const PUBLIC_AI_API_ALLOWLIST = [
  "/",
  "/api/ai-context",
  "/api/mcp",
  "/api/markdown",
  "/api/cad-dxf",
  "/api/spec-sheet",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: PUBLIC_AI_API_ALLOWLIST,
        // Legal pages intentionally remain crawlable: their page metadata uses
        // noindex, follow, which a crawler cannot see if robots.txt blocks them.
        disallow: ["/api/"],
      },
      {
        userAgent: AI_CRAWLERS,
        allow: PUBLIC_AI_API_ALLOWLIST,
        disallow: ["/api/"],
      },
    ],
    sitemap: "https://www.f1composite.com/sitemap.xml",
    host: "https://www.f1composite.com",
  };
}
