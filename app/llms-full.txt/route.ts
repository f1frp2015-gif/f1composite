import { buildLlmsContent } from "@/lib/llmsContent";
import { SITE_URL } from "@/lib/seo";

// /llms.txt is the short index; /llms-full.txt carries the complete brief with
// specifications and document scope. Both come from lib/llmsContent.ts.
export async function GET() {
  return new Response(buildLlmsContent(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
      "Access-Control-Allow-Origin": "*",
      Link: `<${SITE_URL}/.well-known/mcp.json>; rel="service-desc", <${SITE_URL}/api/ai-context>; rel="alternate"; type="application/json", <${SITE_URL}/llms.txt>; rel="index"`,
    },
  });
}
