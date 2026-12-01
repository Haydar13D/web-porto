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
    <div className="w-52 rounded-xl border border-[#d99b43]/40 bg-[#19191b] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#232325] text-[#d99b43]">
          <Cpu className="h-4 w-4" strokeWidth={1.5} />
        </div>
        <div>
          <div className="font-mono text-xs font-medium text-[#ededed]">
            {data.label}
          </div>
          <div className="text-xs text-[#85858b]">{data.sublabel}</div>
        </div>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className="!h-2 !w-2 !border-[#0f0f10] !bg-[#d99b43]"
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
      className={`w-60 cursor-pointer rounded-xl border bg-[#19191b] p-4 transition-colors duration-150 ${
        data.isActive
          ? `${styles.border} bg-[#232325]`
          : "border-white/[0.08] hover:border-white/[0.18]"
      } ${data.dimmed ? "opacity-35" : "opacity-100"}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2 !w-2 !border-[#0f0f10] !bg-[#85858b]"
      />
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className={`h-2 w-2 shrink-0 rounded-full ${styles.dot}`} />
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-[#141415] text-[#a1a1a6]">
            <PillarIcon id={data.pillarId} className="h-4 w-4" />
          </div>
          <div className="text-xs font-medium leading-snug text-[#ededed]">
            {data.title}
          </div>
        </div>
        <span className="font-mono text-xs tabular-nums text-[#85858b]">
          {data.count}
        </span>
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className="!h-2 !w-2 !border-[#0f0f10] !bg-[#85858b]"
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
      className={`w-64 cursor-pointer rounded-xl border bg-[#141415] p-4 transition-colors duration-150 ${
        data.isSelected
          ? `${styles.border} bg-[#19191b]`
          : "border-white/[0.08] hover:border-white/[0.18]"
      } ${data.dimmed ? "opacity-30" : "opacity-100"}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-2 !w-2 !border-[#0f0f10] !bg-[#85858b]"
      />
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-xs font-medium leading-snug text-[#ededed]">
          {data.project.title}
        </h4>
        <ArrowUpRight
          className="h-4 w-4 shrink-0 text-[#85858b]"
          strokeWidth={1.5}
        />
      </div>
      {primaryMetric && (
        <div className="mt-2 font-mono text-xs tabular-nums text-[#d99b43]">
          {primaryMetric.value}
        </div>
      )}
      <div className="mt-2 flex flex-wrap gap-1.5">
        {data.project.stack.slice(0, 3).map((tech) => (
          <span
            key={tech}
            className="rounded border border-white/[0.06] bg-[#19191b] px-1.5 py-0.5 font-mono text-[11px] text-[#85858b]"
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
          label: "haydar.sys",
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
        animated: activePillar === pillar.id,
        style: {
          stroke: ACCENT_STYLES[pillar.accent].edge,
          strokeWidth: isDimmed ? 1 : 1.75,
          opacity: isDimmed ? 0.18 : 0.75,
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
          strokeWidth: selectedProjectId === project.id ? 2 : 1.25,
          opacity: isDimmed ? 0.14 : 0.6,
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
        gap={24}
        size={1}
        color="#2a2a2e"
      />
      <Controls showInteractive={false} />
    </ReactFlow>
  );
}
