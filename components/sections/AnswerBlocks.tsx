import type { ReactNode } from "react";
import PageSection from "@/components/layout/PageSection";
import JsonLd from "@/components/seo/JsonLd";
import FAQDisclosure from "@/components/ui/FAQDisclosure";
import { buildFaqPageSchema } from "@/lib/faqSchema";

export interface AnswerBlockItem {
  question: string;
  answer: ReactNode;
}

interface AnswerBlocksProps {
  title: string;
  description?: string;
  items: AnswerBlockItem[];
  id?: string;
  tone?: "white" | "muted";
  /** Suppress FAQPage JSON-LD when the parent page already emits its own FAQPage node. */
  omitSchema?: boolean;
}

/** Questions and answers as a page section, laid out like the product pages' FAQ. */
export default function AnswerBlocks({
  title,
  description,
  items,
  id = "faq",
  tone = "white",
  omitSchema = false,
}: AnswerBlocksProps) {
  const schema = omitSchema ? null : buildFaqPageSchema(items);
  return (
    <PageSection id={id} title={title} intro={description} tone={tone}>
      {schema && <JsonLd data={schema} />}
      <div className="grid items-start gap-[12px] md:grid-cols-2">
        {items.map((item) => (
          <FAQDisclosure key={item.question} question={item.question} answer={item.answer} />
        ))}
      </div>
    </PageSection>
  );
}
