"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, RotateCw } from "lucide-react";
import { Lang, PROFILE } from "@/data/portfolio";

interface InteractiveIdCardProps {
  lang: Lang;
  ragStatus: "checking" | "online" | "offline";
  pingMs: number | null;
  onOpenChat: () => void;
}

export function InteractiveIdCard({
  lang,
  ragStatus,
  pingMs,
  onOpenChat,
}: InteractiveIdCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  // Normalized pointer position (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Damped physical spring for tactile card weight
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.6 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  // Specular warm-amber light sheen tracking cursor
  const sheenX = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], [15, 85]);
  const sheenBackground = useMotionTemplate`radial-gradient(280px circle at ${sheenX}% ${sheenY}%, rgba(217, 155, 67, 0.14), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const statusText =
    ragStatus === "online"
      ? `Online${pingMs !== null ? ` · ${pingMs}ms` : ""}`
      : ragStatus === "checking"
      ? "Checking"
      : "Standby";

  const statusDot =
    ragStatus === "online"
      ? "bg-[#4cc38a]"
      : ragStatus === "checking"
      ? "bg-[#d99b43]"
      : "bg-[#85858b]";

  return (
    <div className="mx-auto w-full max-w-[380px] [perspective:1100px]">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setIsFlipped((prev) => !prev)}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative cursor-pointer select-none"
      >
        {/* Inner Flipper */}
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-[476px] w-full"
        >
          {/* FRONT FACE — Engineer Access Pass */}
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#19191b] shadow-[0_24px_48px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)]"
          >
            {/* Dynamic cursor specular sheen */}
            <motion.div
              aria-hidden="true"
              style={{ background: sheenBackground }}
              className="pointer-events-none absolute inset-0 z-20"
            />

            {/* Badge Top Header with lanyard slot */}
            <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#141415] px-4 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#ededed]">
                <span className="h-2 w-2 rounded-full bg-[#d99b43]" />
                <span>{PROFILE.handle}</span>
              </div>
              <div
                aria-hidden="true"
                className="h-1.5 w-10 rounded-full border border-white/[0.1] bg-[#0f0f10]"
              />
              <span className="font-mono text-[11px] tabular-nums text-[#85858b]">
                ID-01
              </span>
            </div>

            {/* Studio Portrait */}
            <div className="relative flex-1 overflow-hidden bg-[#1e1f22]">
              <Image
                src="/haydar-portrait.jpg"
                alt={PROFILE.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 380px"
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#19191b] via-[#19191b]/65 to-transparent" />

              {/* Subtle brass contact chip */}
              <div
                aria-hidden="true"
                className="absolute left-4 top-4 grid h-6 w-8 grid-cols-2 gap-[1px] overflow-hidden rounded border border-[#d99b43]/40 bg-[#d99b43]/15 p-1 backdrop-blur-xs"
              >
                <span className="rounded-[1px] bg-[#d99b43]/35" />
                <span className="rounded-[1px] bg-[#d99b43]/25" />
                <span className="rounded-[1px] bg-[#d99b43]/25" />
                <span className="rounded-[1px] bg-[#d99b43]/40" />
              </div>

              <div className="absolute bottom-3 left-4 right-4 z-10">
                <div className="text-base font-medium text-[#ededed]">
                  {PROFILE.name}
                </div>
                <div className="mt-0.5 text-xs text-[#a1a1a6]">
                  {PROFILE.role[lang]}
                </div>
              </div>
            </div>

            {/* Front Footer Telemetry */}
            <div className="relative z-10 flex items-center justify-between border-t border-white/[0.08] bg-[#141415] px-4 py-3 font-mono text-xs">
              <span className="inline-flex items-center gap-2 tabular-nums text-[#a1a1a6]">
                <span className={`h-1.5 w-1.5 rounded-full ${statusDot}`} />
                <span>{statusText}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#85858b]">
                <RotateCw className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{lang === "en" ? "Flip card" : "Balik kartu"}</span>
              </span>
            </div>
          </div>

          {/* BACK FACE — Live Telemetry & Hardware Spec */}
          <div
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#d99b43]/35 bg-[#141415] p-5 shadow-[0_24px_48px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-xs">
                <span className="text-[#d99b43]">
                  {lang === "en" ? "System telemetry" : "Telemetri sistem"}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#85858b]">
                  <RotateCw className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{lang === "en" ? "Front" : "Depan"}</span>
                </span>
              </div>

              <div className="mt-4 divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#19191b] font-mono text-xs">
                <div className="flex items-center justify-between px-3.5 py-3">
                  <span className="text-[#85858b]">ask-haydar-api</span>
                  <span className="inline-flex items-center gap-2 tabular-nums text-[#ededed]">
                    <span className={`h-1.5 w-1.5 rounded-full ${statusDot}`} />
                    {statusText}
                  </span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-3">
                  <span className="text-[#85858b]">infra.host</span>
                  <span className="text-[#ededed]">Proxmox VE</span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-3">
                  <span className="text-[#85858b]">llm.router</span>
                  <span className="text-[#ededed]">4-Tier Failover</span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-3">
                  <span className="text-[#85858b]">rag.refusal</span>
                  <span className="tabular-nums text-[#d99b43]">65% → 19%</span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-3">
                  <span className="text-[#85858b]">education</span>
                  <span className="tabular-nums text-[#ededed]">
                    UMS · {PROFILE.education.gpa}
                  </span>
                </div>
                <div className="flex items-center justify-between px-3.5 py-3">
                  <span className="text-[#85858b]">region</span>
                  <span className="text-[#a1a1a6]">Surakarta (UTC+7)</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenChat();
                }}
                className="flex h-10 w-full cursor-pointer items-center justify-between rounded-lg bg-[#ededed] px-4 text-xs font-medium text-[#0f0f10] transition-colors duration-150 hover:bg-white"
              >
                <span>
                  {lang === "en"
                    ? "Query portfolio via Ask Haydar AI"
                    : "Tanya portofolio lewat Ask Haydar AI"}
                </span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <p className="text-center font-mono text-[11px] text-[#85858b]">
                {lang === "en"
                  ? "Move pointer to tilt · Click card to flip"
                  : "Gerakkan kursor untuk miringkan · Klik untuk balik"}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
