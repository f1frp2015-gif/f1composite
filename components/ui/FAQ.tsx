import type { ReactNode } from "react";
import JsonLd from "@/components/seo/JsonLd";
import FAQDisclosure from "@/components/ui/FAQDisclosure";
import { buildFaqPageSchema } from "@/lib/faqSchema";

export interface FAQItem {
  question: string;
  answer: ReactNode;
}

interface FAQProps {
  items: FAQItem[];
  title?: string;
  /** Suppress FAQPage JSON-LD when the parent page already emits its own FAQPage node. */
  omitSchema?: boolean;
}

/** The questions alone, for a PageSection that carries its own title. */
export function FAQList({ items, omitSchema = false }: { items: FAQItem[]; omitSchema?: boolean }) {
  const schema = omitSchema ? null : buildFaqPageSchema(items);
  return (
    <>
      {schema && <JsonLd data={schema} />}
      <div className="grid items-start gap-[12px] md:grid-cols-2">
        {items.map((item, i) => (
          <FAQDisclosure key={`${i}-${item.question}`} question={item.question} answer={item.answer} />
        ))}
      </div>
    </>
  );
}

// Sized like a PageSection title: on older pages the questions close the last
// content section, so they read as a section of their own.
export default function FAQ({ items, title = "Frequently asked questions", omitSchema = false }: FAQProps) {
  return (
    <div className="mt-[48px]">
      <h2 className="text-[clamp(26px,3vw,32px)] font-extrabold leading-[1.15] tracking-[-0.02em] text-t1">{title}</h2>
      <div className="mt-[24px]">
        <FAQList items={items} omitSchema={omitSchema} />
      </div>
    </div>
  );
}
