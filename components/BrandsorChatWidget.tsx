"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageSquare, X, Send, Loader2 } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const STARTERS = [
  "How do your AI video ads work?",
  "Can you redesign our website?",
  "What is in the free kit?",
];

const OPENING =
  "Hey! Welcome to Brandsor. Ask me about our AI commercial video ads, motion graphics, brand & website builds, or our free Leak Grader.";

export default function BrandsorChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: OPENING },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  // Hide on admin pages so it never overlaps dashboard controls
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const sendText = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;
    setInput("");
    const history = messages;
    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, history }),
      });
      const data = (await res.json().catch(() => ({}))) as { reply?: string };
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "Reach our team directly at hello@brandsor.xyz or https://brandsor.xyz/contact.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup—please email hello@brandsor.xyz or use https://brandsor.xyz/contact.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendText(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-[68vh] max-h-[500px] w-[90vw] max-w-[360px] flex-col overflow-hidden rounded-3xl border border-black/10 bg-white/95 shadow-[0_24px_60px_-15px_rgba(9,9,11,0.35)] backdrop-blur-xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#09090B] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2A900] text-[#09090B] font-black text-sm">
                B
              </span>
              <div>
                <p className="text-sm font-bold leading-tight">Brandsor Studio AI</p>
                <p className="text-[11px] text-white/65">Ads · Websites · Branding</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F5F5F7]">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                    m.role === "user"
                      ? "bg-[#09090B] text-white"
                      : "border border-black/5 bg-white text-[#18181B] shadow-sm"
                  }`}
                >
                  <div className="space-y-1.5">
                    {m.content.split(/\r?\n/).map((line, lineIdx) => {
                      const trimmed = line.trim();
                      if (!trimmed) return <div key={lineIdx} className="h-1" />;
                      const tokenRe =
                        /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s]+|\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b|\*\*[^*]+\*\*)/g;
                      return (
                        <p key={lineIdx} className="leading-relaxed">
                          {trimmed.split(tokenRe).map((part, i) => {
                            if (!part) return null;
                            const md = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
                            if (md) {
                              const cleanUrl = md[2].replace(/[.,!?;:)\]]+$/, "");
                              const label = md[1].replace(/\*\*/g, "");
                              return (
                                <a
                                  key={i}
                                  href={cleanUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-semibold underline decoration-[#F2A900] underline-offset-2 hover:text-[#B45309]"
                                >
                                  {label}
                                </a>
                              );
                            }
                            if (/^https?:\/\//i.test(part)) {
                              const cleanUrl = part.replace(/[.,!?;:)\]]+$/, "");
                              const trailing = part.slice(cleanUrl.length);
                              const display = cleanUrl.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
                              return (
                                <span key={i}>
                                  <a
                                    href={cleanUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-semibold underline decoration-[#F2A900] underline-offset-2 hover:text-[#B45309]"
                                  >
                                    {display}
                                  </a>
                                  {trailing}
                                </span>
                              );
                            }
                            if (/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(part)) {
                              return (
                                <a
                                  key={i}
                                  href={`mailto:${part}`}
                                  className="font-semibold underline decoration-[#F2A900] underline-offset-2 hover:text-[#B45309]"
                                >
                                  {part}
                                </a>
                              );
                            }
                            if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
                              return (
                                <strong key={i} className="font-semibold">
                                  {part.slice(2, -2)}
                                </strong>
                              );
                            }
                            return <span key={i}>{part.replace(/\*\*/g, "")}</span>;
                          })}
                        </p>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1 rounded-2xl bg-white px-4 py-3 shadow-sm">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#09090B]/40" />
                  <span
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#09090B]/40"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#09090B]/40"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Quick Starters */}
          {messages.length <= 1 && (
            <div className="border-t border-black/5 bg-white px-3 py-2 flex flex-wrap gap-1.5">
              {STARTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void sendText(s)}
                  className="rounded-full border border-black/10 bg-[#F5F5F7] px-2.5 py-1 text-[11px] font-semibold text-[#18181B] hover:border-[#F2A900] hover:bg-[#FEF3C7]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-black/10 bg-white p-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about video ads, sites, pricing..."
                disabled={loading}
                className="flex-1 rounded-xl border border-black/10 bg-[#F5F5F7] px-3.5 py-2.5 text-[13px] text-[#09090B] placeholder:text-[#71717A] focus:border-[#F2A900] focus:bg-white focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#09090B] text-[#F2A900] transition-colors hover:bg-[#18181B] disabled:opacity-40"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Floating Amber Liquid Glass Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close Brandsor AI chat" : "Open Brandsor AI chat"}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#F2A900]/50 bg-[#09090B] text-[#F2A900] shadow-[0_10px_30px_-6px_rgba(242,169,0,0.45)] transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X className="h-5 w-5" /> : <MessageSquare className="h-5 w-5" />}
      </button>
    </div>
  );
}
