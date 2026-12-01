"use client";

import React, { useState } from "react";
import { Check, Copy, FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";
import { MotionReveal } from "@/components/MotionReveal";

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
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="py-20 sm:py-24">
      <MotionReveal className="mx-auto max-w-6xl px-6">
        <div className="rounded-2xl border border-white/[0.08] bg-[#19191b] p-8 sm:p-12">
          <p className="font-mono text-xs tabular-nums text-[#85858b]">
            04 · {UI_COPY.contactSection.eyebrow[lang]}
          </p>
          <h2 className="mt-2 max-w-2xl text-2xl font-medium tracking-[-0.02em] text-[#ededed] sm:text-3xl">
            {UI_COPY.contactSection.title[lang]}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#a1a1a6] sm:text-base">
            {UI_COPY.contactSection.subtitle[lang]}
          </p>

          {/* Primary + Secondary action */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#ededed] px-5 text-sm font-medium text-[#0f0f10] transition-colors duration-150 hover:bg-white"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              <span>{PROFILE.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-white/[0.08] bg-[#232325] px-4 text-sm font-medium text-[#ededed] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-150 hover:border-white/[0.16]"
            >
              {copied ? (
                <>
                  <Check
                    className="h-4 w-4 text-[#4cc38a]"
                    strokeWidth={1.5}
                  />
                  <span className="text-[#4cc38a]">
                    {UI_COPY.contactSection.copied[lang]}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#a1a1a6]" strokeWidth={1.5} />
                  <span>{UI_COPY.contactSection.copyEmail[lang]}</span>
                </>
              )}
            </button>
          </div>

          {/* Quiet secondary links */}
          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/[0.08] pt-6 text-sm text-[#a1a1a6]">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-[#ededed]"
            >
              <GithubIcon className="h-4 w-4 text-[#85858b]" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-[#ededed]"
            >
              <LinkedinIcon className="h-4 w-4 text-[#85858b]" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE.cvUrls[lang]}
              download={`Haydar-Aulia-Rahman-CV-${lang.toUpperCase()}.pdf`}
              className="inline-flex items-center gap-2 transition-colors duration-150 hover:text-[#ededed]"
            >
              <FileDown className="h-4 w-4 text-[#85858b]" strokeWidth={1.5} />
              <span>{UI_COPY.contactSection.downloadCv[lang]}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 font-mono text-xs text-[#85858b] sm:flex-row">
          <span>© 2026 {PROFILE.name}</span>
          <span>{PROFILE.location}</span>
        </div>
      </MotionReveal>
    </footer>
  );
}
