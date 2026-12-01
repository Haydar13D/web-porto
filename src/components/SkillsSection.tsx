"use client";

import React from "react";
import { Lang, SKILL_GROUPS, UI_COPY } from "@/data/portfolio";
import { MotionReveal } from "@/components/MotionReveal";

interface SkillsSectionProps {
  lang: Lang;
}

export function SkillsSection({ lang }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="border-b border-white/[0.08] py-20 sm:py-24"
    >
      <MotionReveal className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs tabular-nums text-[#85858b]">
          03 · {UI_COPY.skillsSection.eyebrow[lang]}
        </p>
        <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#ededed] sm:text-3xl">
          {UI_COPY.skillsSection.title[lang]}
        </h2>

        {/* Specification-sheet matrix */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#19191b] divide-y divide-white/[0.08]">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-4 p-6 md:grid-cols-12 md:items-start"
            >
              <div className="md:col-span-4">
                <span className="font-mono text-xs tabular-nums text-[#85858b]">
                  0{idx + 1}
                </span>
                <h3 className="mt-1 text-sm font-medium text-[#ededed]">
                  {group.title[lang]}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2 md:col-span-8">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/[0.08] bg-[#141415] px-2.5 py-1 font-mono text-xs text-[#a1a1a6]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </MotionReveal>
    </section>
  );
}
