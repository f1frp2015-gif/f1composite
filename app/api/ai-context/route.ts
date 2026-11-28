import { NextResponse } from "next/server";
import { buildPublicKnowledge } from "@/lib/publicKnowledge";
import { getPublishedCatalog } from "@/lib/catalog/published";

// Cached hourly (ISR) and CORS-open so AI/LLM retrievers on shared egress IPs
// receive the full structured context without hitting per-IP 429 limits.
export const revalidate = 3600;

export async function GET() {
  return NextResponse.json(buildPublicKnowledge(await getPublishedCatalog()), {
    headers: {
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
    },
  });
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  } });
}
