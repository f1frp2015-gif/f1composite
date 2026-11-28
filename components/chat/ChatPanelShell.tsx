"use client";

import { useEffect, useRef, useState } from "react";

const DEFAULT_SUGGESTIONS = [
  "Recommend an FRP profile for a 6 m pedestrian bridge",
  "Compare FRP and steel for marine walkways",
  "Which resin system suits a chemical plant?",
  "FRP window frame thermal performance data",
];

const INPUT_MAX_HEIGHT = 168;

export interface ChatPanelShellProps {
  fullPage?: boolean;
  suggestions?: string[];
  loading?: boolean;
  pendingPrompt?: string;
  onFocusInput?: () => void;
  onSubmitPrompt?: (prompt: string) => void;
}

/**
 * Zero-AI-SDK interactive shell mirroring ChatPanel's initial layout (0 CLS).
 * Keeps @ai-sdk/react + ai out of initial page loads until the visitor focuses,
 * clicks a suggestion, submits a prompt, or lands with ?prefill= / ?q=.
 */
export default function ChatPanelShell({
  fullPage = false,
  suggestions = DEFAULT_SUGGESTIONS,
  loading = false,
  pendingPrompt,
  onFocusInput,
  onSubmitPrompt,
}: ChatPanelShellProps) {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight + 2, INPUT_MAX_HEIGHT)}px`;
  }, [input]);

  const send = () => {
    const trimmed = input.trim();
    if (!trimmed || loading || !onSubmitPrompt) return;
    onSubmitPrompt(trimmed);
    setInput("");
  };

  const containerHeight = fullPage ? "h-full" : "h-[480px]";

  return (
    <div className={`flex flex-col ${containerHeight}`}>
      <div className={`flex-1 space-y-[16px] overflow-y-auto ${fullPage ? "p-[12px] sm:p-[20px]" : "p-[16px]"}`}>
        {pendingPrompt ? (
          <div className="flex justify-end">
            <div className="max-w-[85%] rounded-card bg-teal-text px-[16px] py-[12px] text-f16 leading-golden text-white">
              <span className="whitespace-pre-wrap">{pendingPrompt}</span>
            </div>
          </div>
        ) : fullPage ? (
          <div className="max-w-[640px]">
            <p className="font-mono text-f12 uppercase tracking-[0.06em] text-t3">Start with a question</p>
            <div className="mt-[12px] grid gap-[8px]">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={loading}
                  onClick={() => onSubmitPrompt?.(s)}
                  className="min-h-[44px] rounded-control border border-border-default bg-white px-[14px] py-[10px] text-left text-f14 leading-snug text-t1 transition-colors hover:border-teal-border hover:bg-teal-bg hover:text-teal-text disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex h-full flex-col items-center justify-center px-[16px] text-center">
            <div className="mb-[12px] flex h-[40px] w-[40px] items-center justify-center rounded-full bg-teal-text">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path d="M10 2L18 10L10 18L2 10L10 2Z" stroke="white" strokeWidth="1.5" fill="none" />
                <circle cx="10" cy="10" r="3" fill="white" />
              </svg>
            </div>
            <h3 className="mb-[4px] text-f16 font-bold text-t1">FRP engineering assistant</h3>
            <p className="mb-[20px] max-w-[300px] text-f14 text-t3">
              Ask about FRP profiles, material selection, specifications and applications.
            </p>
            <div className="grid w-full max-w-[360px] grid-cols-1 gap-[8px]">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={loading}
                  onClick={() => onSubmitPrompt?.(s)}
                  className="rounded-control border border-border-default px-[12px] py-[8px] text-left text-f14 text-t2 transition-colors hover:border-teal-border hover:text-teal-text disabled:opacity-50"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-border-default bg-white p-[12px]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
          className="flex items-end gap-[8px]"
        >
          <textarea
            ref={inputRef}
            value={input}
            onFocus={() => onFocusInput?.()}
            onChange={(e) => {
              onFocusInput?.();
              setInput(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send();
              }
            }}
            aria-label="Your question"
            placeholder="Ask about FRP profiles…"
            rows={1}
            disabled={loading}
            className="min-h-[46px] flex-1 resize-none rounded-control border border-border-default bg-white px-[12px] py-[10px] text-f16 leading-[24px] text-t1 outline-none placeholder:text-t3 focus:border-teal"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="min-h-[46px] shrink-0 rounded-control bg-teal-text px-[20px] text-f14 font-bold text-white transition-colors hover:bg-teal disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading ? "Loading…" : "Send"}
          </button>
        </form>
        <p className="mt-[8px] text-center text-f12 text-t3">
          AI-generated answers. Check critical engineering data with the F1 Composite team.
        </p>
      </div>
    </div>
  );
}
