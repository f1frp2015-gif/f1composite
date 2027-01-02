import { buildLlmsIndex } from "@/lib/llmsContent";
import { SITE_URL } from "@/lib/seo";

export async function GET() {
  return new Response(buildLlmsIndex(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
      "Access-Control-Allow-Origin": "*",
      Link: `<${SITE_URL}/.well-known/mcp.json>; rel="service-desc", <${SITE_URL}/api/ai-context>; rel="alternate"; type="application/json", <${SITE_URL}/llms-full.txt>; rel="alternate"; type="text/plain"`,
    },
  });
}
