"use client";

import React, { useCallback, useEffect, useSyncExternalStore } from "react";
import { Lang } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ArchitectureMap } from "@/components/ArchitectureMap";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactFooter } from "@/components/ContactFooter";
import { AskHaydarWidget } from "@/components/AskHaydarWidget";

const LANG_STORAGE_KEY = "portfolio-lang";
const LANG_EVENT = "portfolio-lang-change";

function subscribeToLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getLangSnapshot(): Lang {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    return stored === "id" ? "id" : "en";
  } catch {
    return "en";
  }
}

function getLangServerSnapshot(): Lang {
  return "en";
}

export default function Home() {
  const lang = useSyncExternalStore(
    subscribeToLang,
    getLangSnapshot,
    getLangServerSnapshot
  );

  const setLang = useCallback((nextLang: Lang) => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage write errors (e.g. private browsing restrictions)
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#141415] text-[#ededed]">
      <Navbar lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} />
        <ArchitectureMap lang={lang} />
        <ExperienceSection lang={lang} />
        <SkillsSection lang={lang} />
      </main>
      <ContactFooter lang={lang} />
      <AskHaydarWidget lang={lang} />
    </div>
  );
}
