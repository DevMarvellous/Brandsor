"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X, Send, Loader2, ArrowUpRight, RotateCcw } from "lucide-react";

function GlowingBrandsorBulb({ size = 28 }: { size?: number }) {
  return (
    <span className="relative inline-flex items-center justify-center">
      {/* Breathing warm amber glow behind the bulb */}
      <span
        className="pointer-events-none absolute inset-0 rounded-full bg-[#F2A900]/45 blur-md animate-pulse"
        aria-hidden="true"
      />
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative drop-shadow-[0_0_8px_rgba(242,169,0,0.85)]"
      >
        <defs>
          <radialGradient id="brandsorBulbGlow" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="48%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#F2A900" />
          </radialGradient>
        </defs>
        {/* Subtle radiant rays */}
        <g stroke="#F2A900" strokeWidth="1.8" strokeLinecap="round" className="opacity-80">
          <line x1="16" y1="2.2" x2="16" y2="4.4" />
          <line x1="6.4" y1="6.4" x2="8" y2="8" />
          <line x1="25.6" y1="6.4" x2="24" y2="8" />
          <line x1="3.4" y1="14.5" x2="5.6" y2="14.5" />
          <line x1="26.4" y1="14.5" x2="28.6" y2="14.5" />
        </g>
        {/* Translucent glowing amber bulb glass */}
        <path
          d="M16 6.5C11.3 6.5 7.7 10.1 7.7 14.7C7.7 17.6 9.2 19.8 10.9 21.4C11.6 22.1 12 22.9 12.1 23.8H19.9C20 22.9 20.4 22.1 21.1 21.4C22.8 19.8 24.3 17.6 24.3 14.7C24.3 10.1 20.7 6.5 16 6.5Z"
          fill="url(#brandsorBulbGlow)"
        />
        {/* Crisp Liquid Glass specular arc */}
        <path
          d="M11.3 11.4C12.1 9.9 13.7 8.9 15.5 8.8"
          stroke="#FFFFFF"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.85"
        />
        {/* Inner glowing filament */}
        <path
          d="M14 23.5V17.4L16 15.2L18 17.4V23.5"
          stroke="#78350F"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.7"
        />
        {/* Obsidian & amber screw base */}
        <rect x="12.4" y="25.2" width="7.2" height="1.9" rx="0.95" fill="#F2A900" fillOpacity="0.9" />
        <rect x="13.5" y="27.9" width="5" height="1.7" rx="0.85" fill="#F2A900" fillOpacity="0.65" />
      </svg>
    </span>
  );
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const STARTERS = [
  "How do your AI video ads work?",
  "Website + brand redesign",
  "Try the free Leak Grader",
  "Brandsor socials & contact",
  "Turnaround & process",
];

const OPENING =
  "Hey! Welcome to Brandsor. Ask me about our AI commercial video ads, motion graphics, brand & website builds, or our free Leak Grader.";

function formatBrandsorLink(rawUrl: string): { label: string; isPill: boolean } {
  const clean = rawUrl.replace(/[.,!?;:)\]]+$/, "");
  const lower = clean.toLowerCase();

  if (lower.includes("instagram.com/brandsorhq")) {
    return { label: "Instagram · @brandsorhq", isPill: true };
  }
  if (lower.includes("x.com/brandsorhq")) {
    return { label: "X · @brandsorhq", isPill: true };
  }
  if (lower.includes("linkedin.com/company/brandsor")) {
    return { label: "LinkedIn · Brandsor", isPill: true };
  }
  if (lower.includes("brandsor.xyz/free-kit")) {
    return { label: "Free Leak Grader & 15 Hooks", isPill: true };
  }
  if (lower.includes("brandsor.xyz/free")) {
    return { label: "Free Studio Downloads", isPill: true };
  }
  if (lower.includes("brandsor.xyz/contact")) {
    return { label: "Start a Project Brief", isPill: true };
  }

  const stripped = clean.replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
  return { label: stripped, isPill: false };
}

function renderBrandsorInline(line: string, isUser: boolean): React.ReactNode[] {
  const tokenRe =
    /(\[[^\]]+\]\(https?:\/\/[^\s)]+\)|https?:\/\/[^\s]+|\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b|\*\*[^*]+\*\*|\*[^*\n]+\*)/g;

  return line.split(tokenRe).map((part, i) => {
    if (!part) return null;

    const md = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
    if (md) {
      const cleanUrl = md[2].replace(/[.,!?;:)\]]+$/, "");
      const rawLabel = md[1].replace(/\*\*/g, "");
      const pretty = formatBrandsorLink(cleanUrl);
      const label = rawLabel.toLowerCase().startsWith("http") ? pretty.label : rawLabel;
      return (
        <a
          key={i}
          href={cleanUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={
            isUser
              ? "inline-flex items-center gap-0.5 underline decoration-[#F2A900] underline-offset-2 font-semibold"
              : "inline-flex items-center gap-1 rounded-full border border-[#F2A900]/45 bg-[#FFFBEB] px-2.5 py-0.5 text-[12px] font-semibold text-[#09090B] transition-colors hover:bg-[#F2A900] my-0.5"
          }
        >
          <span>{label}</span>
          <ArrowUpRight className="h-3 w-3 shrink-0" />
        </a>
      );
    }

    if (/^https?:\/\//i.test(part)) {
      const cleanUrl = part.replace(/[.,!?;:)\]]+$/, "");
      const trailing = part.slice(cleanUrl.length);
      const { label, isPill } = formatBrandsorLink(cleanUrl);
      return (
        <span key={i}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={
              isUser
                ? "inline-flex items-center gap-0.5 underline decoration-[#F2A900] underline-offset-2 font-semibold"
                : isPill
                  ? "inline-flex items-center gap-1 rounded-full border border-[#F2A900]/45 bg-[#FFFBEB] px-2.5 py-0.5 text-[12px] font-semibold text-[#09090B] transition-colors hover:bg-[#F2A900] my-0.5"
                  : "inline-flex items-center gap-0.5 font-semibold text-[#09090B] underline decoration-[#F2A900] underline-offset-2 hover:text-[#B45309]"
            }
          >
            <span>{label}</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" />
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
          className={
            isUser
              ? "underline decoration-[#F2A900] underline-offset-2 font-semibold"
              : "inline-flex items-center gap-1 rounded-full border border-[#F2A900]/45 bg-[#FFFBEB] px-2.5 py-0.5 text-[12px] font-semibold text-[#09090B] transition-colors hover:bg-[#F2A900] my-0.5"
          }
        >
          <span>Email · {part}</span>
          <ArrowUpRight className="h-3 w-3 shrink-0" />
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

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={i} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    return <React.Fragment key={i}>{part.replace(/\*\*/g, "")}</React.Fragment>;
  });
}

function BrandsorMessageBody({ content, isUser }: { content: string; isUser: boolean }) {
  const lines = content.split(/\r?\n/);
  return (
    <div className="space-y-1.5">
      {lines.map((rawLine, idx) => {
        const trimmed = rawLine.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;

        const bullet = trimmed.match(/^[-*•]\s+(.*)$/);
        if (bullet) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-0.5">
              <span
                className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                  isUser ? "bg-[#F2A900]" : "bg-[#F2A900]"
                }`}
              />
              <div className="min-w-0 flex-1 leading-relaxed">
                {renderBrandsorInline(bullet[1], isUser)}
              </div>
            </div>
          );
        }

        return (
          <p key={idx} className="leading-relaxed">
            {renderBrandsorInline(trimmed, isUser)}
          </p>
        );
      })}
    </div>
  );
}

export default function BrandsorChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: OPENING },
  ]);
  const [usedStarters, setUsedStarters] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const resetChat = () => {
    setMessages([{ role: "assistant", content: OPENING }]);
    setUsedStarters([]);
    setInput("");
  };

  const sendText = async (text: string, fromSuggestion?: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    if (fromSuggestion) {
      setUsedStarters((prev) =>
        prev.includes(fromSuggestion) ? prev : [...prev, fromSuggestion]
      );
    }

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
            "Reach our team directly at hello@brandsor.xyz or https://brandsor.xyz/contact",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup — please email hello@brandsor.xyz or use https://brandsor.xyz/contact",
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

  const remainingStarters = STARTERS.filter((s) => !usedStarters.includes(s));

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div className="mb-3 flex h-[72dvh] max-h-[540px] w-[92vw] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-black/10 bg-white/95 shadow-[0_24px_60px_-15px_rgba(9,9,11,0.35)] backdrop-blur-xl">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#09090B] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F2A900]/45 bg-[#141418]">
                  <GlowingBrandsorBulb size={22} />
                </span>
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#09090B] bg-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">Brandsor Studio AI</p>
                <p className="text-[11px] text-white/65">Ads · Websites · Branding</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label="Reset chat"
                  className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-3 bg-[#F5F5F7]"
          >
            {messages.map((m, idx) => {
              const isUser = m.role === "user";
              return (
                <div
                  key={idx}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-[13.5px] ${
                      isUser
                        ? "rounded-br-md bg-[#09090B] text-white"
                        : "rounded-bl-md border border-black/5 bg-white text-[#18181B] shadow-sm"
                    }`}
                  >
                    <BrandsorMessageBody content={m.content} isUser={isUser} />
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl bg-white px-4 py-3 shadow-sm">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#09090B]/45" />
                  <span
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#09090B]/45"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#09090B]/45"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Persistent Unused Suggestion Chips */}
          {remainingStarters.length > 0 && (
            <div className="border-t border-black/5 bg-white px-3 py-2">
              <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                {remainingStarters.map((s) => (
                  <button
                    key={s}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendText(s, s)}
                    className="shrink-0 rounded-full border border-black/10 bg-[#F5F5F7] px-3 py-1 text-[11px] font-semibold text-[#18181B] transition-colors hover:border-[#F2A900] hover:bg-[#FEF3C7] disabled:opacity-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input (16px font on mobile prevents iOS Safari zoom) */}
          <form onSubmit={handleSubmit} className="border-t border-black/10 bg-white p-3">
            <div className="flex items-center gap-2 rounded-xl border border-black/10 bg-[#F5F5F7] p-1 pl-3 focus-within:border-[#F2A900] focus-within:bg-white">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about video ads, sites, pricing..."
                disabled={loading}
                className="flex-1 bg-transparent py-1.5 text-[16px] sm:text-[13.5px] text-[#09090B] placeholder:text-[#71717A] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#09090B] text-[#F2A900] transition-colors hover:bg-[#18181B] disabled:opacity-40"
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

      {/* Floating Animated Glowing Bulb Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close Brandsor AI chat" : "Open Brandsor AI chat"}
        className="group relative ml-auto flex h-15 w-15 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-[#F2A900]/70 bg-[#09090B]/95 text-[#F2A900] shadow-[0_0_28px_-4px_rgba(242,169,0,0.65)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:shadow-[0_0_38px_-2px_rgba(242,169,0,0.85)] active:scale-95"
        style={{ width: "60px", height: "60px" }}
      >
        {/* Subtle pulsing outer amber halo */}
        {!open && (
          <span
            className="pointer-events-none absolute -inset-1 rounded-full border border-[#F2A900]/40 animate-ping"
            style={{ animationDuration: "2.8s" }}
            aria-hidden="true"
          />
        )}
        {open ? <X className="h-5 w-5" /> : <GlowingBrandsorBulb size={30} />}
      </button>
    </div>
  );
}
