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
    dot: string;
    edge: string;
  }
> = {
  cyan: {
    border: "border-[#d99b43]/45",
    bg: "bg-[#d99b43]/10",
    text: "text-[#d99b43]",
    badge: "bg-[#d99b43]/12 text-[#e5b363] border-[#d99b43]/30",
    dot: "bg-[#d99b43]",
    edge: "#d99b43",
  },
  emerald: {
    border: "border-[#4cc38a]/40",
    bg: "bg-[#4cc38a]/10",
    text: "text-[#4cc38a]",
    badge: "bg-[#4cc38a]/10 text-[#6fd4a3] border-[#4cc38a]/25",
    dot: "bg-[#4cc38a]",
    edge: "#4cc38a",
  },
  violet: {
    border: "border-[#a89bd4]/40",
    bg: "bg-[#a89bd4]/10",
    text: "text-[#b6aadf]",
    badge: "bg-[#a89bd4]/10 text-[#b6aadf] border-[#a89bd4]/25",
    dot: "bg-[#a89bd4]",
    edge: "#9c8ec9",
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
  if (id === "ai-agents") return <Bot className={className} strokeWidth={1.5} />;
  if (id === "infra-devops")
    return <Server className={className} strokeWidth={1.5} />;
  return <Eye className={className} strokeWidth={1.5} />;
}
