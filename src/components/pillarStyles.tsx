import React from "react";
import { Bot, Eye, Server } from "lucide-react";
import { PillarId } from "@/data/portfolio";

export const ACCENT_STYLES: Record<
  "cyan" | "emerald" | "violet",
  {
    border: string;
    bg: string;
    text: string;
    badge: string;
    edge: string;
  }
> = {
  cyan: {
    border: "border-cyan-500/50",
    bg: "bg-cyan-500/10",
    text: "text-cyan-300",
    badge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    edge: "#06b6d4",
  },
  emerald: {
    border: "border-emerald-500/50",
    bg: "bg-emerald-500/10",
    text: "text-emerald-300",
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    edge: "#10b981",
  },
  violet: {
    border: "border-violet-500/50",
    bg: "bg-violet-500/10",
    text: "text-violet-300",
    badge: "bg-violet-500/15 text-violet-300 border-violet-500/30",
    edge: "#8b5cf6",
  },
};

export const PILLAR_ACCENT_MAP: Record<
  PillarId,
  "cyan" | "emerald" | "violet"
> = {
  "ai-agents": "cyan",
  "infra-devops": "emerald",
  "cv-fullstack": "violet",
};

export function PillarIcon({
  id,
  className,
}: {
  id: PillarId;
  className?: string;
}) {
  if (id === "ai-agents") return <Bot className={className} />;
  if (id === "infra-devops") return <Server className={className} />;
  return <Eye className={className} />;
}
