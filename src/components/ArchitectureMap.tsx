"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  X,
  ExternalLink,
  LayoutGrid,
  Network,
  CheckCircle2,
} from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import {
  Lang,
  PILLARS,
  PillarId,
  PROJECTS,
  ProjectItem,
  UI_COPY,
} from "@/data/portfolio";
import {
  ACCENT_STYLES,
  PILLAR_ACCENT_MAP,
  PillarIcon,
} from "@/components/pillarStyles";

const ArchitectureFlowCanvas = dynamic(
  () =>
    import("@/components/ArchitectureFlowCanvas").then(
      (mod) => mod.ArchitectureFlowCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#080b12]">
        <div className="flex items-center gap-2.5 font-mono text-xs text-slate-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
          Loading System Topology...
        </div>
      </div>
    ),
  }
);

interface ArchitectureMapProps {
  lang: Lang;
}

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeToMobileQuery(callback: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getMobileServerSnapshot() {
  return false;
}

export function ArchitectureMap({ lang }: ArchitectureMapProps) {
  const isMobile = useSyncExternalStore(
    subscribeToMobileQuery,
    getMobileSnapshot,
    getMobileServerSnapshot
  );
  const [viewModeOverride, setViewModeOverride] = useState<
    "map" | "list" | null
  >(null);
  const viewMode = viewModeOverride ?? (isMobile ? "list" : "map");
  const [activePillar, setActivePillar] = useState<PillarId | "all">("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  // Close Architecture Inspector on Escape key
  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    if (activePillar === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.pillar === activePillar);
  }, [activePillar]);

  return (
    <section
      id="system-map"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              {UI_COPY.mapSection.eyebrow[lang]}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              {UI_COPY.mapSection.title[lang]}
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              {UI_COPY.mapSection.subtitle[lang]}
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center self-start rounded-xl border border-slate-800 bg-slate-900/80 p-1">
            <button
              type="button"
              onClick={() => setViewModeOverride("map")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
                viewMode === "map"
                  ? "bg-cyan-500/20 text-cyan-300"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Network className="h-3.5 w-3.5" />
              {UI_COPY.mapSection.mapView[lang]}
            </button>
            <button
              type="button"
              onClick={() => setViewModeOverride("list")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
                viewMode === "list"
                  ? "bg-cyan-500/20 text-cyan-300"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              {UI_COPY.mapSection.listView[lang]}
            </button>
          </div>
        </div>

        {/* Pillar Filter Pills */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActivePillar("all")}
            className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
              activePillar === "all"
                ? "border-cyan-500/50 bg-cyan-500/15 text-cyan-300"
                : "border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200"
            }`}
          >
            {UI_COPY.mapSection.allFilter[lang]} ({PROJECTS.length})
          </button>
          {PILLARS.map((pillar) => {
            const styles = ACCENT_STYLES[pillar.accent];
            const isActive = activePillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() =>
                  setActivePillar((prev) =>
                    prev === pillar.id ? "all" : pillar.id
                  )
                }
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                  isActive
                    ? styles.badge
                    : "border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200"
                }`}
              >
                <PillarIcon id={pillar.id} className="h-3.5 w-3.5" />
                {pillar.shortLabel[lang]}
              </button>
            );
          })}
        </div>

        {/* Interactive Canvas or List View */}
        {viewMode === "map" ? (
          <div className="relative mt-6 h-[580px] w-full overflow-hidden rounded-2xl border border-slate-800 bg-[#080b12] shadow-2xl">
            <ArchitectureFlowCanvas
              lang={lang}
              activePillar={activePillar}
              selectedProjectId={selectedProject?.id ?? null}
              onTogglePillar={setActivePillar}
              onSelectProject={setSelectedProject}
            />

            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-slate-800 bg-slate-900/90 px-4 py-1.5 font-mono text-[11px] text-slate-300">
              {UI_COPY.mapSection.hint[lang]}
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const accent = PILLAR_ACCENT_MAP[project.pillar];
              const styles = ACCENT_STYLES[accent];
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 text-left transition hover:border-slate-600 hover:bg-slate-900"
                >
                  <div>
                    {project.imageUrl && (
                      <div className="relative aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-slate-950">
                        <Image
                          src={project.imageUrl}
                          alt={project.title}
                          fill
                          unoptimized={project.imageUrl.endsWith(".svg")}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover transition duration-300 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                      </div>
                    )}
                    <div className="p-5 pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] ${styles.badge}`}
                        >
                          <PillarIcon id={project.pillar} className="h-3 w-3" />
                          {
                            PILLARS.find((p) => p.id === project.pillar)
                              ?.shortLabel[lang]
                          }
                        </span>
                        <span className="font-mono text-[11px] text-slate-500">
                          {project.period}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base font-semibold text-slate-100 transition group-hover:text-cyan-300">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {project.summary[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800/80 p-5 pt-3">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Architecture Inspector Drawer */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm transition-opacity"
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="inspector-project-title"
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-lg overflow-y-auto border-l border-slate-800 bg-[#0b101b] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[11px] ${
                    ACCENT_STYLES[PILLAR_ACCENT_MAP[selectedProject.pillar]]
                      .badge
                  }`}
                >
                  <PillarIcon
                    id={selectedProject.pillar}
                    className="h-3.5 w-3.5"
                  />
                  {
                    PILLARS.find((p) => p.id === selectedProject.pillar)?.title[
                      lang
                    ]
                  }
                </span>
                <h3
                  id="inspector-project-title"
                  className="mt-3 text-xl font-bold text-slate-50"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {selectedProject.subtitle[lang]} · {selectedProject.period}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close inspector"
                className="cursor-pointer rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-400 transition hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Project Visual */}
            {selectedProject.imageUrl && (
              <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                <Image
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  fill
                  unoptimized={selectedProject.imageUrl.endsWith(".svg")}
                  sizes="(max-width: 768px) 100vw, 512px"
                  className="object-cover"
                />
              </div>
            )}

            {/* Metrics */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {selectedProject.metrics.map((m) => (
                <div
                  key={m.value}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-3"
                >
                  <div className="font-mono text-sm font-bold text-cyan-300">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">
                    {m.label[lang]}
                  </div>
                </div>
              ))}
            </div>

            {/* Problem */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {UI_COPY.mapSection.inspector.problem[lang]}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {selectedProject.problem[lang]}
              </p>
            </div>

            {/* Architecture Flow */}
            <div className="mt-5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {UI_COPY.mapSection.inspector.architecture[lang]}
              </h4>
              <div className="mt-2 rounded-xl border border-slate-800 bg-slate-950 p-3.5 font-mono text-xs leading-relaxed text-cyan-200">
                {selectedProject.architecture[lang]}
              </div>
            </div>

            {/* Outcomes */}
            <div className="mt-5">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {UI_COPY.mapSection.inspector.highlights[lang]}
              </h4>
              <ul className="mt-2.5 space-y-2">
                {selectedProject.highlights[lang].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack */}
            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                {UI_COPY.mapSection.inspector.stack[lang]}
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            {(selectedProject.githubUrl || selectedProject.liveUrl) && (
              <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-400"
                  >
                    <GithubIcon className="h-4 w-4" />
                    {UI_COPY.mapSection.inspector.viewRepo[lang]}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-cyan-500/50 hover:text-cyan-300"
                  >
                    {UI_COPY.mapSection.inspector.viewLive[lang]}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}
