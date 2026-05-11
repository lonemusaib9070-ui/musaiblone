"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

const STORAGE_KEY = "danish_portfolio_chat_open";

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Developed by Musaib Lone. Ask me anything about Danish’s services, pricing ranges, timelines, or Kashmir-focused SEO.",
    },
  ]);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "1") setOpen(true);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, open ? "1" : "0");
    } catch {
      // ignore
    }
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [msgs, open]);

  const canSend = useMemo(() => input.trim().length >= 2 && !busy, [input, busy]);

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;
    setInput("");
    setError(null);

    const nextMsgs: Msg[] = [...msgs, { role: "user", content: text }];
    setMsgs(nextMsgs);
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMsgs.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error ?? "Chat request failed");
      }
      const reply = String(data?.reply ?? "").trim();
      if (!reply) throw new Error("Empty reply");
      setMsgs((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch (e: any) {
      setError(e?.message ?? "Something went wrong");
      setMsgs((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I couldn’t reach the AI right now. Please try again in a moment.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed right-4 top-20 z-60 w-[min(420px,calc(100vw-2rem))]">
      <div className="flex items-center justify-end gap-2">
        <div className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-2 font-body text-xs font-semibold text-white/80 backdrop-blur-md sm:block">
          Developed by <span className="text-[#4ADE80]">Musaib Lone</span>
        </div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 font-body text-xs font-semibold text-white/85 backdrop-blur-md transition hover:border-[rgba(34,197,94,0.35)] hover:bg-[rgba(34,197,94,0.10)]"
          aria-expanded={open}
          aria-label={open ? "Close AI chat" : "Open AI chat"}
        >
          <Bot className="h-4 w-4 text-[#4ADE80]" aria-hidden />
          AI Chat
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="mt-3 overflow-hidden rounded-3xl border border-white/10 bg-[rgba(15,23,42,0.70)] shadow-[0_28px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
              <div>
                <div className="font-display text-sm font-semibold text-white">
                  Ask Musaib Lone (AI)
                </div>
                <div className="font-body text-xs text-white/65">
                  Kashmir web dev • SEO • full-stack
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition hover:border-[rgba(34,197,94,0.35)] hover:bg-[rgba(34,197,94,0.10)] hover:text-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <div
              ref={listRef}
              className="max-h-[50vh] space-y-3 overflow-auto px-4 py-4"
            >
              {msgs.map((m, idx) => (
                <div
                  key={idx}
                  className={[
                    "flex",
                    m.role === "user" ? "justify-end" : "justify-start",
                  ].join(" ")}
                >
                  <div
                    className={[
                      "max-w-[85%] rounded-2xl px-4 py-3 font-body text-sm leading-relaxed",
                      m.role === "user"
                        ? "bg-[rgba(34,197,94,0.14)] text-white ring-1 ring-[rgba(34,197,94,0.35)]"
                        : "bg-white/5 text-white/85 ring-1 ring-white/10",
                    ].join(" ")}
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {error ? (
                <div className="rounded-2xl border border-[rgba(34,197,94,0.25)] bg-[rgba(34,197,94,0.10)] px-4 py-3 font-body text-xs font-semibold text-[#4ADE80]">
                  {error}
                </div>
              ) : null}
            </div>

            <div className="border-t border-white/10 p-3">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") send();
                  }}
                  className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-body text-sm text-white outline-none transition focus:border-[rgba(34,197,94,0.55)] focus:ring-4 focus:ring-[rgba(34,197,94,0.14)]"
                  placeholder="Ask about services, pricing, timelines..."
                  aria-label="Chat message"
                />
                <button
                  type="button"
                  disabled={!canSend}
                  onClick={send}
                  className="tmk-btn tmk-btn--solid inline-flex h-[46px] w-[46px] items-center justify-center rounded-2xl text-white ring-1 ring-[rgba(34,197,94,0.35)] disabled:opacity-60"
                  aria-label="Send"
                >
                  <Send className="h-4 w-4" aria-hidden />
                </button>
              </div>
              <div className="mt-2 font-body text-[11px] text-white/55">
                Tip: Ask “What services do you provide in Srinagar/Anantnag?”
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

