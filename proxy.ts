import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const EXCLUDED_PREFIXES = [
  "/api/",
  "/_next/",
  "/.well-known/",
  "/downloads/",
  "/cad/",
  "/images/",
  "/brand/",
  "/videos/",
  "/og/",
];

const EXCLUDED_EXACT = new Set([
  "/llms.txt",
  "/llms-full.txt",
  "/robots.txt",
  "/sitemap.xml",
  "/search-index.json",
  "/favicon.ico",
  "/icon.png",
  "/apple-icon.png",
  "/opengraph-image",
]);

/**
 * RFC 9110 Accept header check: returns true only when the client explicitly
 * requests `text/markdown` (or `text/x-markdown`) with higher or equal weight
 * than `text/html`. Standard browser requests (`text/html,...`) always return false.
 */
export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) return false;
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes("text/markdown") && !lower.includes("text/x-markdown")) {
    return false;
  }

  let mdQ = -1;
  let htmlQ = -1;

  for (const part of lower.split(",")) {
    const [mediaRaw, ...params] = part.trim().split(";");
    const media = mediaRaw.trim();
    let q = 1;
    for (const p of params) {
      const [k, v] = p.trim().split("=");
      if (k === "q" && v !== undefined) {
        const parsed = Number(v);
        if (Number.isFinite(parsed)) q = parsed;
      }
    }
    if (media === "text/markdown" || media === "text/x-markdown") {
      mdQ = Math.max(mdQ, q);
    } else if (media === "text/html" || media === "application/xhtml+xml") {
      htmlQ = Math.max(htmlQ, q);
    }
  }

  return mdQ > 0 && mdQ >= htmlQ;
}

export function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  // Skip internal HTML extraction fetches and RSC flight / prefetch requests.
  if (
    request.headers.get("x-f1-internal-html") === "1" ||
    request.headers.get("rsc") ||
    request.headers.get("next-router-prefetch") ||
    request.headers.get("purpose") === "prefetch" ||
    request.nextUrl.searchParams.has("_rsc") ||
    (request.headers.get("accept") ?? "").includes("text/x-component")
  ) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  if (
    EXCLUDED_EXACT.has(pathname) ||
    EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  ) {
    return NextResponse.next();
  }

  // 1. Explicit `.md` twin URLs (e.g. /index.md, /what-is-frp.md, /products/grating.md)
  if (pathname.endsWith(".md")) {
    const base = pathname === "/index.md" ? "/" : pathname.slice(0, -3) || "/";
    const url = request.nextUrl.clone();
    url.pathname = "/api/markdown";
    url.search = `?path=${encodeURIComponent(base)}`;
    return NextResponse.rewrite(url);
  }

  // Ignore any other static asset extensions (.png, .webp, .pdf, .csv, .json, .xml, .dxf, etc.)
  if (/\.[a-z0-9]{2,6}$/i.test(pathname)) {
    return NextResponse.next();
  }

  // 2. Content negotiation (`Accept: text/markdown`) on public HTML routes
  if (prefersMarkdown(request.headers.get("accept"))) {
    const url = request.nextUrl.clone();
    url.pathname = "/api/markdown";
    url.search = `?path=${encodeURIComponent(pathname || "/")}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api/|_next/|\\.well-known/|downloads/|cad/|images/|brand/|videos/|og/|favicon\\.ico|robots\\.txt|sitemap\\.xml|llms\\.txt|llms-full\\.txt|search-index\\.json).*)",
  ],
};
