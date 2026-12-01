"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { Lang, PROFILE, UI_COPY } from "@/data/portfolio";

interface NavbarProps {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

export function Navbar({ lang, setLang }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "#system-map", label: UI_COPY.nav.map[lang] },
    { href: "#experience", label: UI_COPY.nav.experience[lang] },
    { href: "#skills", label: UI_COPY.nav.skills[lang] },
    { href: "#contact", label: UI_COPY.nav.contact[lang] },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#141415]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#"
          className="flex items-center gap-2 font-mono text-sm font-medium text-[#ededed] transition-colors duration-150 hover:text-[#d99b43]"
        >
          <span className="h-2 w-2 rounded-full bg-[#d99b43]" />
          <span>{PROFILE.handle}</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-[#a1a1a6] md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors duration-150 hover:text-[#ededed]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Bilingual Switcher */}
          <div
            className="flex items-center rounded-lg border border-white/[0.08] bg-[#19191b] p-0.5 font-mono text-xs"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors duration-150 ${
                lang === "en"
                  ? "bg-[#232325] text-[#ededed] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  : "text-[#85858b] hover:text-[#ededed]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors duration-150 ${
                lang === "id"
                  ? "bg-[#232325] text-[#ededed] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  : "text-[#85858b] hover:text-[#ededed]"
              }`}
            >
              ID
            </button>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#19191b] text-[#a1a1a6] transition-colors duration-150 hover:border-white/[0.16] hover:text-[#ededed] sm:inline-flex"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hidden h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#19191b] text-[#a1a1a6] transition-colors duration-150 hover:border-white/[0.16] hover:text-[#ededed] sm:inline-flex"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] bg-[#19191b] text-[#a1a1a6] transition-colors duration-150 hover:border-white/[0.16] hover:text-[#ededed] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/[0.08] bg-[#141415] px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-[#a1a1a6] transition-colors duration-150 hover:bg-[#19191b] hover:text-[#ededed]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex items-center gap-2 border-t border-white/[0.08] pt-3 sm:hidden">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#19191b] px-3 py-2 text-xs text-[#a1a1a6] transition-colors duration-150 hover:text-[#ededed]"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-[#19191b] px-3 py-2 text-xs text-[#a1a1a6] transition-colors duration-150 hover:text-[#ededed]"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
