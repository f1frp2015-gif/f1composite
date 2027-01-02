import { existsSync, readFileSync } from "node:fs";
import { sep } from "node:path";
import { convertHtmlToMarkdownTwin } from "@/lib/markdownTwin";
import { SITE_URL } from "@/lib/seo";

function sanitizeTargetPath(raw: string | null): string | null {
  if (!raw) return "/";
  let path = raw.trim();
  if (!path.startsWith("/")) path = `/${path}`;
  path = path.replace(/\.md$/i, "") || "/";
  if (path === "/index") path = "/";
  if (
    path.length > 240 ||
    path.includes("..") ||
    path.startsWith("/api/") ||
    path.startsWith("/_next/") ||
    !/^\/[a-zA-Z0-9/_-]*$/.test(path)
  ) {
    return null;
  }
  return path;
}

/**
 * Opportunistically read prerendered SSG HTML on Node servers without triggering
 * Vercel NFT file-tracing of all 570 static HTML pages into the serverless bundle.
 */
function tryReadLocalPrerenderedHtml(targetPath: string): string | null {
  try {
    const rel = targetPath === "/" ? "index.html" : `${targetPath.slice(1)}.html`;
    const diskPath = [process.cwd(), ".next", "server", "app", ...rel.split("/")].join(sep);
    if (existsSync(diskPath)) {
      return readFileSync(diskPath, "utf8");
    }
  } catch {
    // Fall back to HTTP fetch on serverless runtimes
  }
  return null;
}

export async function GET(request: Request) {
  const reqUrl = new URL(request.url);
  const targetPath = sanitizeTargetPath(reqUrl.searchParams.get("path"));
  if (!targetPath) {
    return new Response("# 400 Bad Request\n\nInvalid target route path.\n", {
      status: 400,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "X-Robots-Tag": "noindex, follow",
      },
    });
  }

  let html = tryReadLocalPrerenderedHtml(targetPath);
  let canonicalPath = targetPath;

  if (!html) {
    const upstreamUrl = new URL(targetPath, reqUrl.origin);
    const forwardHeaders: Record<string, string> = {
      Accept: "text/html",
      "x-f1-internal-html": "1",
    };
    const bypass = request.headers.get("x-vercel-protection-bypass");
    if (bypass) forwardHeaders["x-vercel-protection-bypass"] = bypass;

    const upstreamRes = await fetch(upstreamUrl.toString(), {
      headers: forwardHeaders,
      redirect: "follow",
    });

    if (upstreamRes.status === 404) {
      return new Response(
        `# 404 Not Found\n\nNo published F1 Composite page exists at \`${targetPath}\`. Browse [${SITE_URL}/llms.txt](${SITE_URL}/llms.txt) for all maintained citations.\n`,
        {
          status: 404,
          headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            "X-Robots-Tag": "noindex, follow",
            "Access-Control-Allow-Origin": "*",
          },
        },
      );
    }

    html = await upstreamRes.text();
    canonicalPath = new URL(upstreamRes.url, SITE_URL).pathname || targetPath;
  }

  const canonicalUrl = `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`;
  const markdown = convertHtmlToMarkdownTwin(html, canonicalPath);

  return new Response(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
      Vary: "Accept",
      "X-Robots-Tag": "noindex, follow",
      "X-Markdown-Canonical": canonicalUrl,
      Link: `<${canonicalUrl}>; rel="canonical", <${SITE_URL}/.well-known/mcp.json>; rel="service-desc", <${SITE_URL}/api/ai-context>; rel="describedby"`,
    },
  });
}

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept",
    },
  });
}
