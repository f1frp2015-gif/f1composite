import { NextResponse } from "next/server";
import { buildMcpDiscoveryManifest } from "@/lib/mcpCatalog";

export const revalidate = 3600;

export function GET() {
  return NextResponse.json(buildMcpDiscoveryManifest(), {
    headers: {
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "X-Robots-Tag": "noindex, follow",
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
