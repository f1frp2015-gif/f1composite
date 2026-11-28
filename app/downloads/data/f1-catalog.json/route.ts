import { NextResponse } from "next/server";
import { getPublishedCatalog } from "@/lib/catalog/published";
import { catalogPublicPayload } from "@/lib/catalog/publicPayload";

// Crawlable, cached (hourly ISR), CORS-open catalog snapshot under
// /downloads/data/ (allowed by robots.txt) advertised by /llms.txt and
// /api/ai-context alongside the static CSV datasets.
export const revalidate = 3600;

export async function GET() {
  return NextResponse.json(catalogPublicPayload(await getPublishedCatalog()), {
    headers: {
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
    },
  });
}

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
