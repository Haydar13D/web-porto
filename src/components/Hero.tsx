"use client";

import React from "react";
import { ArrowDownRight, Cpu, FileDown, Mail, MapPin } from "lucide-react";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-800/70">
      {/* Subtle engineering grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.12),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.08),transparent_40%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {PROFILE.availability[lang]}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1 font-mono text-xs text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-slate-500" />
            {PROFILE.location}
          </span>
        </div>

        <div className="mt-6 max-w-3xl">
          <p className="font-mono text-sm text-cyan-400">{PROFILE.name}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl sm:leading-[1.12]">
            {PROFILE.role[lang]}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {PROFILE.tagline[lang]}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#system-map"
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
          >
            <Cpu className="h-4 w-4" />
            {UI_COPY.hero.ctaMap[lang]}
            <ArrowDownRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
          >
            <Mail className="h-4 w-4 text-slate-400" />
            {UI_COPY.hero.ctaContact[lang]}
          </a>
          <a
            href={PROFILE.cvUrls[lang]}
            download={`Haydar-Aulia-Rahman-CV-${lang.toUpperCase()}.pdf`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-5 py-3 text-sm font-medium text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-300"
          >
            <FileDown className="h-4 w-4 text-slate-400" />
            {UI_COPY.hero.ctaCv[lang]}
          </a>
        </div>

        {/* Impact metrics strip */}
        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {PROFILE.heroStats.map((stat) => (
            <div
              key={stat.value}
              className="rounded-xl border border-slate-800/90 bg-slate-900/50 px-5 py-4 backdrop-blur-sm"
            >
              <div className="font-mono text-xl font-bold text-slate-50 sm:text-2xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-slate-400">
                {stat.label[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
