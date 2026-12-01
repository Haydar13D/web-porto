"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  Send,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
  X,
  Zap,
} from "lucide-react";
import { Lang } from "@/data/portfolio";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  provider?: string;
  cacheHit?: boolean;
  latencyMs?: number;
  feedback?: "up" | "down";
}

interface AskHaydarWidgetProps {
  lang: Lang;
}

const API_BASE = (
  process.env.NEXT_PUBLIC_CHATBOT_API_URL || "http://localhost:8000"
).replace(/\/$/, "");

const COPY = {
  en: {
    buttonLabel: "Ask Haydar AI",
    title: "Ask Haydar AI",
    subtitle: "RAG telemetry console",
    welcome:
      "Ask about Haydar's production RAG systems, 4-provider LLM failover, Proxmox VE infrastructure, or role availability.",
    placeholder: "Ask Haydar AI",
    suggestions: [
      "RAG & LLM failover experience",
      "Proxmox VE infrastructure",
      "Core technical stack",
      "Contact & availability",
    ],
    errorOffline:
      "Unable to reach the AI service right now. Check that the FastAPI backend is running.",
    thinking: "Querying vector index",
  },
  id: {
    buttonLabel: "Tanya Haydar AI",
    title: "Ask Haydar AI",
    subtitle: "Konsol telemetri RAG",
    welcome:
      "Tanyakan seputar sistem RAG produksi, failover 4-provider LLM, infrastruktur Proxmox VE, atau ketersediaan kerja Haydar.",
    placeholder: "Tanya Haydar AI",
    suggestions: [
      "Pengalaman RAG & failover LLM",
      "Infrastruktur Proxmox VE",
      "Tech stack utama",
      "Kontak & ketersediaan",
    ],
    errorOffline:
      "Gagal terhubung ke layanan AI saat ini. Pastikan backend FastAPI sedang berjalan.",
    thinking: "Mencari di indeks vektor",
  },
};

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-medium text-[#ededed]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded border border-white/[0.08] bg-[#0f0f10] px-1.5 py-0.5 font-mono text-xs text-[#d99b43]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function AskHaydarWidget({ lang }: AskHaydarWidgetProps) {
  const t = COPY[lang];
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-ask-haydar-ai", handleOpen);
    return () => window.removeEventListener("open-ask-haydar-ai", handleOpen);
  }, []);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${nextIdRef.current++}`,
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: data.message_id || `bot-${nextIdRef.current++}`,
        role: "assistant",
        content: data.answer || t.errorOffline,
        provider: data.provider,
        cacheHit: Boolean(data.cache_hit),
        latencyMs: data.latency_ms,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${nextIdRef.current++}`,
          role: "assistant",
          content: t.errorOffline,
          provider: "offline",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFeedback = async (messageId: string, rating: "up" | "down") => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, feedback: rating } : m))
    );
    try {
      await fetch(`${API_BASE}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message_id: messageId, rating }),
      });
    } catch {
      // Ignore feedback transport error
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="mb-3 flex h-[520px] w-[min(92vw,396px)] flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#141415] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#19191b] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#232325] text-[#ededed]">
                  <Bot className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-sm font-medium text-[#ededed]">
                    {t.title}
                  </div>
                  <p className="font-mono text-xs text-[#85858b]">
                    {t.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI chat"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#85858b] transition-colors duration-150 hover:bg-[#232325] hover:text-[#ededed]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-3 overflow-y-auto p-4 text-sm"
            >
              <div className="rounded-xl border border-white/[0.08] bg-[#19191b] p-3.5 text-[#a1a1a6]">
                <p className="leading-relaxed">{t.welcome}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {t.suggestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendMessage(q)}
                      disabled={isLoading}
                      className="cursor-pointer rounded-md border border-white/[0.08] bg-[#141415] px-2.5 py-1 text-left font-mono text-xs text-[#a1a1a6] transition-colors duration-150 hover:border-[#d99b43]/50 hover:text-[#ededed] disabled:opacity-50"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-wrap rounded-xl px-3.5 py-2.5 leading-relaxed ${
                      msg.role === "user"
                        ? "border border-[#d99b43]/30 bg-[#232325] text-[#ededed]"
                        : "border border-white/[0.08] bg-[#19191b] text-[#a1a1a6]"
                    }`}
                  >
                    {renderFormattedText(msg.content)}
                  </div>

                  {msg.role === "assistant" && msg.provider && (
                    <div className="mt-1 flex items-center gap-2 px-1 font-mono text-[11px] tabular-nums text-[#85858b]">
                      {msg.cacheHit ? (
                        <span className="inline-flex items-center gap-1 text-[#4cc38a]">
                          <Zap className="h-3.5 w-3.5" strokeWidth={1.5} />
                          cache
                        </span>
                      ) : msg.provider.includes("guardrail") ? (
                        <span className="inline-flex items-center gap-1 text-[#d99b43]">
                          <ShieldCheck
                            className="h-3.5 w-3.5"
                            strokeWidth={1.5}
                          />
                          guardrail
                        </span>
                      ) : (
                        <span>{msg.provider}</span>
                      )}
                      {typeof msg.latencyMs === "number" && (
                        <span>· {Math.round(msg.latencyMs)}ms</span>
                      )}
                      {msg.provider !== "offline" && (
                        <span className="ml-1 inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => void handleFeedback(msg.id, "up")}
                            aria-label="Helpful"
                            className={`cursor-pointer rounded p-0.5 transition-colors duration-150 ${
                              msg.feedback === "up"
                                ? "text-[#4cc38a]"
                                : "hover:text-[#ededed]"
                            }`}
                          >
                            <ThumbsUp className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleFeedback(msg.id, "down")}
                            aria-label="Not helpful"
                            className={`cursor-pointer rounded p-0.5 transition-colors duration-150 ${
                              msg.feedback === "down"
                                ? "text-[#e5484d]"
                                : "hover:text-[#ededed]"
                            }`}
                          >
                            <ThumbsDown
                              className="h-3.5 w-3.5"
                              strokeWidth={1.5}
                            />
                          </button>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="rounded-xl border border-white/[0.08] bg-[#19191b] px-3.5 py-2.5 font-mono text-xs text-[#85858b]">
                  {t.thinking}
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-white/[0.08] bg-[#19191b] p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.placeholder}
                maxLength={500}
                disabled={isLoading}
                className="h-9 flex-1 rounded-lg border border-white/[0.08] bg-[#141415] px-3 text-sm text-[#ededed] placeholder-[#85858b] outline-none transition-colors duration-150 focus:border-[#d99b43]/60"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#ededed] text-[#0f0f10] transition-colors duration-150 hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quiet Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-10 cursor-pointer items-center gap-2.5 rounded-lg border border-white/[0.12] bg-[#19191b] px-4 text-sm font-medium text-[#ededed] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-150 hover:border-[#d99b43]/50 hover:bg-[#232325]"
      >
        <span className="h-2 w-2 rounded-full bg-[#d99b43]" />
        <Bot className="h-4 w-4 text-[#a1a1a6]" strokeWidth={1.5} />
        <span>{t.buttonLabel}</span>
      </button>
    </div>
  );
}
