"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import ChatPanelShell from "@/components/chat/ChatPanelShell";

// Lazy-load the @ai-sdk/react + ai runtime only when the visitor interacts
// (focus, suggestion click, submit) or lands with ?prefill= / ?q=.
const ChatPanel = dynamic(() => import("@/components/chat/ChatPanel"), {
  ssr: false,
  loading: () => <ChatPanelShell fullPage loading />,
});

export default function AskChatPanel({ suggestions }: { suggestions: string[] }) {
  const searchParams = useSearchParams();
  const prefill = searchParams.get("prefill") ?? searchParams.get("q") ?? undefined;
  const [queuedPrompt, setQueuedPrompt] = useState<string | undefined>(undefined);
  const [activated, setActivated] = useState(false);
  const preloadedRef = useRef(false);

  // Warm the async ChatPanel chunk on textarea focus without unmounting the
  // lightweight shell, so typing never loses focus or drops keystrokes.
  const handleFocusInput = useCallback(() => {
    if (preloadedRef.current) return;
    preloadedRef.current = true;
    void import("@/components/chat/ChatPanel");
  }, []);

  const handleSubmitPrompt = useCallback((prompt: string) => {
    setQueuedPrompt(prompt);
    setActivated(true);
  }, []);

  const initialPrompt = queuedPrompt ?? prefill;
  if (activated || prefill) {
    return <ChatPanel fullPage initialPrompt={initialPrompt} suggestions={suggestions} />;
  }

  return (
    <ChatPanelShell
      fullPage
      suggestions={suggestions}
      onFocusInput={handleFocusInput}
      onSubmitPrompt={handleSubmitPrompt}
    />
  );
}
