"use client";

import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { EXPERIENCES, Lang, PROFILE, UI_COPY } from "@/data/portfolio";
import { MotionReveal } from "@/components/MotionReveal";

interface ExperienceSectionProps {
  lang: Lang;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-b border-white/[0.08] py-20 sm:py-24"
    >
      <MotionReveal className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs tabular-nums text-[#85858b]">
          02 · {UI_COPY.experienceSection.eyebrow[lang]}
        </p>
        <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#ededed] sm:text-3xl">
          {UI_COPY.experienceSection.title[lang]}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Work & Leadership Timeline */}
          <div className="space-y-4 lg:col-span-2">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl border border-white/[0.08] bg-[#19191b] p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <Briefcase
                        className="h-4 w-4 shrink-0 text-[#85858b]"
                        strokeWidth={1.5}
                      />
                      <h3 className="text-base font-medium text-[#ededed]">
                        {exp.role[lang]}
                      </h3>
                    </div>
                    <p className="mt-1 pl-[26px] text-sm text-[#a1a1a6]">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#85858b]">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 pl-[26px] text-sm text-[#a1a1a6]">
                  {exp.bullets[lang].map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#85858b]" />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 pl-[26px]">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/[0.06] bg-[#141415] px-2 py-0.5 font-mono text-xs text-[#85858b]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education & Languages */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#19191b] p-6">
              <div className="flex items-center gap-2 text-[#85858b]">
                <GraduationCap className="h-4 w-4" strokeWidth={1.5} />
                <span className="font-mono text-xs">
                  {UI_COPY.experienceSection.educationLabel[lang]}
                </span>
              </div>
              <h3 className="mt-3 text-base font-medium text-[#ededed]">
                {PROFILE.education.degree[lang]}
              </h3>
              <p className="mt-1 text-sm text-[#a1a1a6]">
                {PROFILE.education.university}
              </p>
              <p className="mt-1 font-mono text-xs tabular-nums text-[#85858b]">
                {PROFILE.education.period}
              </p>
              <div className="mt-4 flex items-baseline justify-between border-t border-white/[0.08] pt-4 font-mono text-xs">
                <span className="text-[#85858b]">
                  {UI_COPY.experienceSection.gpaLabel[lang]}
                </span>
                <span className="text-sm font-medium tabular-nums text-[#d99b43]">
                  {PROFILE.education.gpa}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#19191b] p-6">
              <h3 className="font-mono text-xs text-[#85858b]">
                {UI_COPY.experienceSection.languagesLabel[lang]}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#ededed]">
                {PROFILE.languages.map((item) => (
                  <li
                    key={item.name.en}
                    className="flex items-center justify-between"
                  >
                    <span>{item.name[lang]}</span>
                    <span className="font-mono text-xs text-[#a1a1a6]">
                      {item.level[lang]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
