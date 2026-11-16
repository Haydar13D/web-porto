"use client";

import React, { useState } from "react";
import { Menu, Terminal, X } from "lucide-react";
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
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#06080d]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#"
          className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-slate-100"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-cyan-500/40 bg-cyan-500/10 text-cyan-400">
            <Terminal className="h-4 w-4" />
          </span>
          <span>{PROFILE.handle}</span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-slate-400 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-cyan-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Bilingual Switcher */}
          <div
            className="flex items-center rounded-lg border border-slate-800 bg-slate-900/80 p-0.5 font-mono text-xs"
            role="group"
            aria-label="Language switch"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-md px-2.5 py-1 transition cursor-pointer ${
                lang === "en"
                  ? "bg-cyan-500/20 text-cyan-300 font-semibold"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`rounded-md px-2.5 py-1 transition cursor-pointer ${
                lang === "id"
                  ? "bg-cyan-500/20 text-cyan-300 font-semibold"
                  : "text-slate-400 hover:text-slate-200"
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
            className="hidden rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-slate-300 transition hover:border-slate-700 hover:text-white sm:inline-flex"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hidden rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-slate-300 transition hover:border-slate-700 hover:text-white sm:inline-flex"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex rounded-lg border border-slate-800 bg-slate-900/60 p-2 text-slate-300 transition hover:border-slate-700 hover:text-white md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-800/80 bg-[#06080d]/95 px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-900 hover:text-cyan-400"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex items-center gap-2 border-t border-slate-800/80 pt-3 sm:hidden">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs text-slate-300 transition hover:border-slate-700 hover:text-white"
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
