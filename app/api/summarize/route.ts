import { streamText } from "ai";
import { blogPostsBySlug } from "@/content/data/blogPosts";
import { rateLimit, tooManyRequests } from "@/lib/rateLimit";
import { getAIGatewayModel, logAIGatewayStreamError } from "@/lib/aiGateway";

const SYSTEM_PROMPT = `You are an FRP engineering article summarizer. Given a long-form technical article from F1 Composite, return three concise bullets (one line each, plain text, no markdown). Each bullet starts with "- ". Each bullet captures one engineering takeaway a specifying engineer or buyer would act on. No fluff, no preamble, no closing line. Total output under 80 words.`;

export async function POST(req: Request) {
  // Rate-limit per IP even though only published blog slugs are accepted.
  const rl = rateLimit(req, "summarize", { limit: 20, windowMs: 600_000 });
  if (!rl.ok) {
    return tooManyRequests(rl, "Too many summary requests. Please wait a moment.");
  }

  try {
    const body = (await req.json()) as { slug?: unknown };
    const slug = typeof body?.slug === "string" ? body.slug.trim() : "";

    if (!slug || slug.length > 200) {
      return Response.json({ error: "A valid article slug is required." }, { status: 400 });
    }

    const post = blogPostsBySlug[slug];
    if (!post) {
      return Response.json({ error: "Article not found." }, { status: 404 });
    }

    const content = post.faq
      ? [
          post.content,
          `## ${post.faq.title}`,
          ...post.faq.items.map((item) => `**${item.question}**\n\n${item.answer}`),
        ].join("\n\n")
      : post.content;

    console.log(
      JSON.stringify({
        evt: "summarize_article",
        ts: new Date().toISOString(),
        slug,
        title: post.title,
        len: content.length,
      }),
    );

    const trimmed = content.length > 12000 ? content.slice(0, 12000) : content;

    const result = streamText({
      model: getAIGatewayModel("summarize"),
      system: SYSTEM_PROMPT,
      prompt: `Article title: ${post.title}\n\nArticle body:\n${trimmed}`,
      maxOutputTokens: 400,
      providerOptions: {
        openai: { reasoningEffort: "minimal" },
      },
      onError: ({ error }) => logAIGatewayStreamError("summarize", error),
    });

    return result.toTextStreamResponse();
  } catch (err) {
    console.error(
      JSON.stringify({
        evt: "summarize_error",
        ts: new Date().toISOString(),
        err: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
      }),
    );
    return Response.json(
      { error: "Summary temporarily unavailable." },
      { status: 503 },
    );
  }
}
