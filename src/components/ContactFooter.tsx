"use client";

import React, { useState } from "react";
import { Check, Copy, FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";

interface ContactFooterProps {
  lang: Lang;
}

export function ContactFooter({ lang }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: open mailto if clipboard fails
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/90 to-slate-950 p-8 sm:p-12">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
            {UI_COPY.contactSection.eyebrow[lang]}
          </p>
          <h2 className="mt-2 max-w-2xl text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            {UI_COPY.contactSection.title[lang]}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {UI_COPY.contactSection.subtitle[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              <Mail className="h-4 w-4" />
              {PROFILE.email}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-300">
                    {UI_COPY.contactSection.copied[lang]}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-400" />
                  <span>{UI_COPY.contactSection.copyEmail[lang]}</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-300 transition hover:border-slate-600 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>

            <a
              href={PROFILE.cvUrls[lang]}
              download={`Haydar-Aulia-Rahman-CV-${lang.toUpperCase()}.pdf`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-300"
            >
              <FileDown className="h-4 w-4" />
              {UI_COPY.contactSection.downloadCv[lang]}
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row">
          <span>
            © 2026 {PROFILE.name}
          </span>
          <span className="font-mono">{PROFILE.location}</span>
        </div>
      </div>
    </footer>
  );
}
