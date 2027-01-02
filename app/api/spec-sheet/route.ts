import { NextResponse } from "next/server";
import {
  buildProfileSpecData,
  buildProfileSpecHtml,
  buildProfileSpecMarkdown,
  buildProfileSpecText,
} from "@/lib/specSheet";

export function GET(request: Request) {
  const url = new URL(request.url);
  const slugOrModel = url.searchParams.get("slug")?.trim() || url.searchParams.get("model")?.trim() || "";
  if (!slugOrModel) {
    return NextResponse.json(
      { ok: false, error: "Provide `?slug=<catalog-slug>` (e.g. `/api/spec-sheet?slug=i-200x100x10&format=md|txt|json|html`)." },
      { status: 400, headers: { "Access-Control-Allow-Origin": "*", "X-Robots-Tag": "noindex" } },
    );
  }

  const spec = buildProfileSpecData(slugOrModel);
  if (!spec) {
    return NextResponse.json(
      { ok: false, error: `No published F1 Composite catalog profile matched "${slugOrModel}".` },
      { status: 404, headers: { "Access-Control-Allow-Origin": "*", "X-Robots-Tag": "noindex" } },
    );
  }

  const formatParam = url.searchParams.get("format")?.toLowerCase();
  const accept = (request.headers.get("accept") ?? "").toLowerCase();
  const format =
    formatParam ??
    (accept.includes("application/json")
      ? "json"
      : accept.includes("text/html") && !accept.includes("text/markdown")
        ? "html"
        : "md");

  const commonHeaders: Record<string, string> = {
    "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "X-Robots-Tag": "noindex, follow",
    Link: `<${spec.datasheetUrl}>; rel="canonical"`,
  };

  if (format === "json") {
    return NextResponse.json(spec, { headers: commonHeaders });
  }
  if (format === "html") {
    return new Response(buildProfileSpecHtml(spec), {
      headers: { ...commonHeaders, "Content-Type": "text/html; charset=utf-8" },
    });
  }
  if (format === "txt") {
    return new Response(buildProfileSpecText(spec), {
      headers: { ...commonHeaders, "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  return new Response(buildProfileSpecMarkdown(spec), {
    headers: { ...commonHeaders, "Content-Type": "text/markdown; charset=utf-8" },
  });
}

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept",
    },
  });
}
