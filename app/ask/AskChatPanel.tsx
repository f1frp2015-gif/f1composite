"use client";

import { useSearchParams } from "next/navigation";
import ChatPanel from "@/components/chat/ChatPanel";

export default function AskChatPanel({ suggestions }: { suggestions: string[] }) {
  const searchParams = useSearchParams();
  const prefill = searchParams.get("prefill") ?? searchParams.get("q") ?? undefined;
  return <ChatPanel fullPage initialPrompt={prefill} suggestions={suggestions} />;
}
