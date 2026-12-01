"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { X, ExternalLink, LayoutGrid, Network, Check } from "lucide-react";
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
      <div className="flex h-full w-full items-center justify-center bg-[#0f0f10]">
        <span className="font-mono text-xs text-[#85858b]">
          Loading system topology
        </span>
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
      className="border-b border-white/[0.08] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tabular-nums text-[#85858b]">
              01 · {UI_COPY.mapSection.eyebrow[lang]}
            </p>
            <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#ededed] sm:text-3xl">
              {UI_COPY.mapSection.title[lang]}
            </h2>
            <p className="mt-2 text-sm text-[#a1a1a6] sm:text-base">
              {UI_COPY.mapSection.subtitle[lang]}
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center self-start rounded-xl border border-white/[0.08] bg-[#19191b] p-1">
            <button
              type="button"
              onClick={() => setViewModeOverride("map")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                viewMode === "map"
                  ? "bg-[#232325] text-[#ededed] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  : "text-[#85858b] hover:text-[#ededed]"
              }`}
            >
              <Network className="h-4 w-4" strokeWidth={1.5} />
              {UI_COPY.mapSection.mapView[lang]}
            </button>
            <button
              type="button"
              onClick={() => setViewModeOverride("list")}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                viewMode === "list"
                  ? "bg-[#232325] text-[#ededed] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  : "text-[#85858b] hover:text-[#ededed]"
              }`}
            >
              <LayoutGrid className="h-4 w-4" strokeWidth={1.5} />
              {UI_COPY.mapSection.listView[lang]}
            </button>
          </div>
        </div>

        {/* Pillar Filter Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActivePillar("all")}
            className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs tabular-nums transition-colors duration-150 ${
              activePillar === "all"
                ? "border-[#d99b43]/40 bg-[#232325] text-[#ededed]"
                : "border-white/[0.08] bg-[#19191b] text-[#85858b] hover:text-[#ededed]"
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
                className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors duration-150 ${
                  isActive
                    ? `${styles.border} bg-[#232325] text-[#ededed]`
                    : "border-white/[0.08] bg-[#19191b] text-[#85858b] hover:text-[#ededed]"
                }`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
                {pillar.shortLabel[lang]}
              </button>
            );
          })}
        </div>

        {/* Interactive Canvas or List View */}
        {viewMode === "map" ? (
          <div className="relative mt-6 h-[580px] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0f0f10]">
            <ArchitectureFlowCanvas
              lang={lang}
              activePillar={activePillar}
              selectedProjectId={selectedProject?.id ?? null}
              onTogglePillar={setActivePillar}
              onSelectProject={setSelectedProject}
            />

            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-lg border border-white/[0.08] bg-[#19191b]/95 px-3 py-1.5 font-mono text-xs text-[#a1a1a6]">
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
                  className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#19191b] text-left transition-colors duration-150 hover:border-white/[0.16] hover:bg-[#1e1e21]"
                >
                  <div>
                    {project.imageUrl && (
                      <div className="relative aspect-video w-full overflow-hidden border-b border-white/[0.08] bg-[#0f0f10]">
                        <Image
                          src={project.imageUrl}
                          alt={project.title}
                          fill
                          unoptimized={project.imageUrl.endsWith(".svg")}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="p-5 pb-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#a1a1a6]">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${styles.dot}`}
                          />
                          {
                            PILLARS.find((p) => p.id === project.pillar)
                              ?.shortLabel[lang]
                          }
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#85858b]">
                          {project.period}
                        </span>
                      </div>
                      <h3 className="mt-3 text-base font-medium text-[#ededed] transition-colors duration-150 group-hover:text-[#d99b43]">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#a1a1a6]">
                        {project.summary[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.08] p-5 pt-4">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.06] bg-[#141415] px-2 py-0.5 font-mono text-xs text-[#85858b]"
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
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="inspector-project-title"
            onClick={(e) => e.stopPropagation()}
            className="h-full w-full max-w-lg overflow-y-auto border-l border-white/[0.08] bg-[#141415] p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs text-[#a1a1a6]">
                  <PillarIcon
                    id={selectedProject.pillar}
                    className="h-4 w-4 text-[#85858b]"
                  />
                  {
                    PILLARS.find((p) => p.id === selectedProject.pillar)?.title[
                      lang
                    ]
                  }
                </span>
                <h3
                  id="inspector-project-title"
                  className="mt-2 text-xl font-medium text-[#ededed]"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 font-mono text-xs tabular-nums text-[#85858b]">
                  {selectedProject.subtitle[lang]} · {selectedProject.period}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close inspector"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] bg-[#19191b] text-[#a1a1a6] transition-colors duration-150 hover:text-[#ededed]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {selectedProject.imageUrl && (
              <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0f0f10]">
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
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {selectedProject.metrics.map((m, idx) => (
                <div
                  key={m.value}
                  className="rounded-xl border border-white/[0.08] bg-[#19191b] p-3"
                >
                  <div
                    className={`font-mono text-sm font-medium tabular-nums ${
                      idx === 0 ? "text-[#d99b43]" : "text-[#ededed]"
                    }`}
                  >
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs text-[#85858b]">
                    {m.label[lang]}
                  </div>
                </div>
              ))}
            </div>

            {/* Problem */}
            <div className="mt-6">
              <h4 className="font-mono text-xs text-[#85858b]">
                {UI_COPY.mapSection.inspector.problem[lang]}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#a1a1a6]">
                {selectedProject.problem[lang]}
              </p>
            </div>

            {/* Architecture Flow */}
            <div className="mt-6">
              <h4 className="font-mono text-xs text-[#85858b]">
                {UI_COPY.mapSection.inspector.architecture[lang]}
              </h4>
              <div className="mt-2 rounded-xl border border-white/[0.08] bg-[#0f0f10] p-4 font-mono text-xs leading-relaxed text-[#ededed]">
                {selectedProject.architecture[lang]}
              </div>
            </div>

            {/* Outcomes */}
            <div className="mt-6">
              <h4 className="font-mono text-xs text-[#85858b]">
                {UI_COPY.mapSection.inspector.highlights[lang]}
              </h4>
              <ul className="mt-2 space-y-2">
                {selectedProject.highlights[lang].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#a1a1a6]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#85858b]"
                      strokeWidth={1.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack */}
            <div className="mt-6">
              <h4 className="font-mono text-xs text-[#85858b]">
                {UI_COPY.mapSection.inspector.stack[lang]}
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-white/[0.08] bg-[#19191b] px-2 py-1 font-mono text-xs text-[#a1a1a6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Links */}
            {(selectedProject.githubUrl || selectedProject.liveUrl) && (
              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/[0.08] pt-6">
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#ededed] px-4 text-xs font-medium text-[#0f0f10] transition-colors duration-150 hover:bg-white"
                  >
                    <GithubIcon className="h-4 w-4" />
                    {UI_COPY.mapSection.inspector.viewRepo[lang]}
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.08] bg-[#232325] px-4 text-xs font-medium text-[#ededed] transition-colors duration-150 hover:border-white/[0.16]"
                  >
                    {UI_COPY.mapSection.inspector.viewLive[lang]}
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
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
