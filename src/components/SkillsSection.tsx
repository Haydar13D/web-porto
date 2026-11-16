"use client";

import React from "react";
import { Lang, SKILL_GROUPS, UI_COPY } from "@/data/portfolio";

interface SkillsSectionProps {
  lang: Lang;
}

export function SkillsSection({ lang }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
          {UI_COPY.skillsSection.eyebrow[lang]}
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
          {UI_COPY.skillsSection.title[lang]}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6"
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-slate-300">
                {group.title[lang]}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
