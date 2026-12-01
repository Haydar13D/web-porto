"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, FileDown } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";
import { InteractiveIdCard } from "@/components/InteractiveIdCard";

interface HeroProps {
  lang: Lang;
}

const API_BASE = (
  process.env.NEXT_PUBLIC_CHATBOT_API_URL || "http://localhost:8000"
).replace(/\/$/, "");

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero({ lang }: HeroProps) {
  const [ragStatus, setRagStatus] = useState<"checking" | "online" | "offline">(
    "checking"
  );
  const [pingMs, setPingMs] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const checkHealth = async () => {
      const start = performance.now();
      try {
        const res = await fetch(`${API_BASE}/health`, { cache: "no-store" });
        const elapsed = Math.round(performance.now() - start);
        if (!active) return;
        if (res.ok) {
          setRagStatus("online");
          setPingMs(elapsed);
        } else {
          setRagStatus("offline");
        }
      } catch {
        if (active) setRagStatus("offline");
      }
    };
    void checkHealth();
    return () => {
      active = false;
    };
  }, []);

  const openChatWidget = () => {
    window.dispatchEvent(new Event("open-ask-haydar-ai"));
  };

  return (
    <section className="relative overflow-hidden border-b border-white/[0.08]">
      {/* Editorial Hero Scene — right-weighted, blended softly into #141415 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <Image
          src="/hero-scene.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141415] via-[#141415]/85 to-[#141415]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141415] via-transparent to-[#141415]/60" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-14 sm:pb-24 sm:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Typography & Actions */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#85858b]"
            >
              <span className="inline-flex items-center gap-2 text-[#a1a1a6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4cc38a]" />
                {PROFILE.availability[lang]}
              </span>
              <span aria-hidden="true">/</span>
              <span>{PROFILE.location}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.06, ease: EASE_OUT }}
              className="mt-8"
            >
              <p className="font-mono text-sm text-[#d99b43]">{PROFILE.name}</p>
              <h1 className="mt-3 text-4xl font-medium tracking-[-0.025em] text-[#ededed] sm:text-6xl sm:leading-[1.06]">
                {PROFILE.role[lang]}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#a1a1a6] sm:text-lg">
                {PROFILE.tagline[lang]}
              </p>
            </motion.div>

            {/* One primary and one secondary action */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.12, ease: EASE_OUT }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a
                href="#system-map"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#ededed] px-5 text-sm font-medium text-[#0f0f10] transition-colors duration-150 hover:bg-white"
              >
                <span>{UI_COPY.hero.ctaMap[lang]}</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={PROFILE.cvUrls[lang]}
                download={`Haydar-Aulia-Rahman-CV-${lang.toUpperCase()}.pdf`}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/[0.08] bg-[#232325] px-5 text-sm font-medium text-[#ededed] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-150 hover:border-white/[0.16] hover:bg-[#2a2a2d]"
              >
                <FileDown
                  className="h-4 w-4 text-[#a1a1a6]"
                  strokeWidth={1.5}
                />
                <span>{UI_COPY.hero.ctaCv[lang]}</span>
              </a>
            </motion.div>

            {/* Hairline metric strip with tabular figures */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.18, ease: EASE_OUT }}
              className="mt-14 grid grid-cols-3 gap-6 border-t border-white/[0.08] pt-6"
            >
              {PROFILE.heroStats.map((stat, idx) => (
                <div key={stat.value}>
                  <div
                    className={`font-mono text-xl font-medium tabular-nums sm:text-2xl ${
                      idx === 0 ? "text-[#d99b43]" : "text-[#ededed]"
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-xs text-[#85858b]">
                    {stat.label[lang]}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column — Interactive 3D Engineer Access Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT }}
            className="lg:col-span-5"
          >
            <InteractiveIdCard
              lang={lang}
              ragStatus={ragStatus}
              pingMs={pingMs}
              onOpenChat={openChatWidget}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
