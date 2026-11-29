import type { ReactNode } from "react";

export interface FaqSchemaItem {
  question: string;
  answer: ReactNode;
}

/**
 * Recursively extract plain text from a string or ReactNode answer so
 * FAQPage JSON-LD always emits clean, markup-free acceptedAnswer.text.
 */
export function extractPlainText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractPlainText).join("");
  if (typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return extractPlainText(props?.children);
  }
  return "";
}

export function normalizeFaqText(node: ReactNode): string {
  return extractPlainText(node).replace(/\s+/g, " ").trim();
}

/**
 * Build a compliant schema.org FAQPage JSON-LD object from rendered FAQ items.
 * Returns null when no valid question/answer pair has non-empty plain text.
 */
export function buildFaqPageSchema(items: readonly FaqSchemaItem[]) {
  const mainEntity = items
    .map((item) => ({
      question: item.question.replace(/\s+/g, " ").trim(),
      answer: normalizeFaqText(item.answer),
    }))
    .filter((entry) => entry.question.length > 0 && entry.answer.length > 0)
    .map((entry) => ({
      "@type": "Question" as const,
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer" as const,
        text: entry.answer,
      },
    }));

  if (mainEntity.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage" as const,
    mainEntity,
  };
}
