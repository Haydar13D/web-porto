"use client";

import React, { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  Node,
  Edge,
  NodeProps,
  BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ArrowUpRight, Cpu } from "lucide-react";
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

type CoreNodeData = {
  label: string;
  sublabel: string;
};

function CoreNode({ data }: NodeProps<Node<CoreNodeData>>) {
  return (
    <div className="w-52 rounded-2xl border border-cyan-400/50 bg-slate-900/95 p-4 shadow-[0_0_30px_rgba(6,182,212,0.18)]">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/20 text-cyan-300">
          <Cpu className="h-5 w-5" />
        </div>
        <div>
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
            {data.label}
          </div>
          <div className="text-[11px] text-slate-400">{data.sublabel}</div>
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className="!h-2.5 !w-2.5 !border-slate-950 !bg-cyan-400"
      />
    </div>
  );
}

type PillarNodeData = {
  pillarId: PillarId;
  title: string;
  count: number;
  accent: "cyan" | "emerald" | "violet";
  isActive: boolean;
  dimmed: boolean;
};

function PillarNode({ data }: NodeProps<Node<PillarNodeData>>) {
  const styles = ACCENT_STYLES[data.accent];
  return (
    <div
      className={`w-60 cursor-pointer rounded-xl border bg-slate-900/95 p-3.5 transition-all duration-200 ${
        data.isActive
          ? `${styles.border} ring-2 ring-white/15`
          : "border-slate-700/80 hover:border-slate-500"
      } ${data.dimmed ? "opacity-35" : "opacity-100"}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2 !w-2 !border-slate-950 !bg-slate-400"
      />
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-lg border ${styles.border} ${styles.bg} ${styles.text}`}
          >
            <PillarIcon id={data.pillarId} className="h-4 w-4" />
          </div>
          <div className="text-xs font-semibold leading-snug text-slate-100">
            {data.title}
          </div>
        </div>
        <span className="rounded-md bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
          {data.count}
        </span>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className="!h-2 !w-2 !border-slate-950 !bg-slate-400"
      />
    </div>
  );
}

type ProjectNodeData = {
  project: ProjectItem;
  accent: "cyan" | "emerald" | "violet";
  isSelected: boolean;
  dimmed: boolean;
};

function ProjectNode({ data }: NodeProps<Node<ProjectNodeData>>) {
  const styles = ACCENT_STYLES[data.accent];
  const primaryMetric = data.project.metrics[0];

  return (
    <div
      className={`w-64 cursor-pointer rounded-xl border bg-slate-950/95 p-3.5 transition-all duration-200 hover:-translate-y-0.5 ${
        data.isSelected
          ? `${styles.border} shadow-lg ring-2 ring-cyan-400/30`
          : "border-slate-800 hover:border-slate-600"
      } ${data.dimmed ? "opacity-30" : "opacity-100"}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2 !w-2 !border-slate-950 !bg-slate-500"
      />
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-xs font-semibold leading-snug text-slate-100">
          {data.project.title}
        </h4>
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500" />
      </div>
      {primaryMetric && (
        <div className="mt-2 inline-flex items-center whitespace-nowrap rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-300">
          {primaryMetric.value}
        </div>
      )}
      <div className="mt-2 flex flex-wrap gap-1">
        {data.project.stack.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-400"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

const nodeTypes = {
  coreNode: CoreNode,
  pillarNode: PillarNode,
  projectNode: ProjectNode,
};

interface ArchitectureFlowCanvasProps {
  lang: Lang;
  activePillar: PillarId | "all";
  selectedProjectId: string | null;
  onTogglePillar: (pillarId: PillarId | "all") => void;
  onSelectProject: (project: ProjectItem | null) => void;
}

export function ArchitectureFlowCanvas({
  lang,
  activePillar,
  selectedProjectId,
  onTogglePillar,
  onSelectProject,
}: ArchitectureFlowCanvasProps) {
  const { nodes, edges } = useMemo(() => {
    const builtNodes: Node[] = [
      {
        id: "core",
        type: "coreNode",
        position: { x: 20, y: 270 },
        data: {
          label: "HAYDAR.SYS",
          sublabel: UI_COPY.mapSection.coreSublabel[lang],
        },
        draggable: false,
      },
    ];

    const builtEdges: Edge[] = [];

    const pillarYPositions: Record<PillarId, number> = {
      "ai-agents": 95,
      "infra-devops": 280,
      "cv-fullstack": 465,
    };

    PILLARS.forEach((pillar) => {
      const pillarProjects = PROJECTS.filter((p) => p.pillar === pillar.id);
      const isDimmed =
        activePillar !== "all" && activePillar !== pillar.id;

      builtNodes.push({
        id: `pillar-${pillar.id}`,
        type: "pillarNode",
        position: { x: 310, y: pillarYPositions[pillar.id] },
        data: {
          pillarId: pillar.id,
          title: pillar.title[lang],
          count: pillarProjects.length,
          accent: pillar.accent,
          isActive: activePillar === pillar.id,
          dimmed: isDimmed,
        },
        draggable: false,
      });

      builtEdges.push({
        id: `edge-core-${pillar.id}`,
        source: "core",
        target: `pillar-${pillar.id}`,
        animated: activePillar === "all" || activePillar === pillar.id,
        style: {
          stroke: ACCENT_STYLES[pillar.accent].edge,
          strokeWidth: isDimmed ? 1 : 2,
          opacity: isDimmed ? 0.2 : 0.75,
        },
      });
    });

    const projectYSlots: Record<string, number> = {
      "sora-rag-platform": 10,
      "rag-vs-okf": 115,
      "autonomous-learning-agent": 220,
      "proxmox-homelab": 335,
      "fintech-fraud-detection": 440,
      "eye-trac": 555,
      "library-rank": 660,
    };

    PROJECTS.forEach((project, idx) => {
      const accent = PILLAR_ACCENT_MAP[project.pillar];
      const isDimmed =
        activePillar !== "all" && activePillar !== project.pillar;

      builtNodes.push({
        id: `project-${project.id}`,
        type: "projectNode",
        position: { x: 650, y: projectYSlots[project.id] ?? idx * 105 },
        data: {
          project,
          accent,
          isSelected: selectedProjectId === project.id,
          dimmed: isDimmed,
        },
        draggable: false,
      });

      builtEdges.push({
        id: `edge-${project.pillar}-${project.id}`,
        source: `pillar-${project.pillar}`,
        target: `project-${project.id}`,
        animated: selectedProjectId === project.id,
        style: {
          stroke: ACCENT_STYLES[accent].edge,
          strokeWidth: selectedProjectId === project.id ? 2.5 : 1.5,
          opacity: isDimmed ? 0.15 : 0.65,
        },
      });
    });

    return { nodes: builtNodes, edges: builtEdges };
  }, [activePillar, lang, selectedProjectId]);

  const handleNodeClick = (_: React.MouseEvent, node: Node) => {
    if (node.id.startsWith("pillar-")) {
      const pillarId = node.id.replace("pillar-", "") as PillarId;
      onTogglePillar(activePillar === pillarId ? "all" : pillarId);
    } else if (node.id.startsWith("project-")) {
      const projId = node.id.replace("project-", "");
      const found = PROJECTS.find((p) => p.id === projId) || null;
      onSelectProject(found);
    } else if (node.id === "core") {
      onTogglePillar("all");
    }
  };

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      onNodeClick={handleNodeClick}
      fitView
      fitViewOptions={{ padding: 0.16 }}
      minZoom={0.45}
      maxZoom={1.5}
      zoomOnScroll={false}
      proOptions={{ hideAttribution: true }}
    >
      <Background
        variant={BackgroundVariant.Dots}
        gap={22}
        size={1}
        color="#1e293b"
      />
      <Controls showInteractive={false} />
    </ReactFlow>
  );
}
