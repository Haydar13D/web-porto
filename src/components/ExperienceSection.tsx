"use client";

import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import { EXPERIENCES, Lang, PROFILE, UI_COPY } from "@/data/portfolio";

interface ExperienceSectionProps {
  lang: Lang;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
          {UI_COPY.experienceSection.eyebrow[lang]}
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
          {UI_COPY.experienceSection.title[lang]}
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Work & Leadership Timeline */}
          <div className="space-y-5 lg:col-span-2">
            {EXPERIENCES.map((exp) => (
              <div
                key={exp.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-cyan-400" />
                      <h3 className="text-base font-semibold text-slate-100">
                        {exp.role[lang]}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm text-slate-400">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <span className="rounded-md border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-xs text-slate-400">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {exp.bullets[lang].map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Education & Languages Card */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
              <div className="flex items-center gap-2.5 text-emerald-400">
                <GraduationCap className="h-5 w-5" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  {UI_COPY.experienceSection.educationLabel[lang]}
                </span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-slate-100">
                {PROFILE.education.degree[lang]}
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                {PROFILE.education.university}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-500">
                {PROFILE.education.period}
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs text-emerald-300">
                <span>{UI_COPY.experienceSection.gpaLabel[lang]}:</span>
                <span className="font-bold">{PROFILE.education.gpa}</span>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
              <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {UI_COPY.experienceSection.languagesLabel[lang]}
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                {PROFILE.languages.map((item) => (
                  <li
                    key={item.name.en}
                    className="flex items-center justify-between"
                  >
                    <span>{item.name[lang]}</span>
                    <span
                      className={`font-mono text-xs ${
                        item.highlight ? "text-cyan-300" : "text-slate-400"
                      }`}
                    >
                      {item.level[lang]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
