"use client";

import { ArrowUpRight, LockKeyhole } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { useLanguage } from "./Preferences";

export function ProjectSource({ project, compact = false }: { project: ProjectItem; compact?: boolean }) {
  const { t } = useLanguage();
  if (!project.repoUrl) return null;

  const restricted = project.repoKind === "restricted";
  const label = restricted ? t("GitHub repository (access required)")
    : project.repoKind === "organization" ? t("GitHub organization") : t("GitHub repository");

  return (
    <a
      href={project.repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      title={label}
      aria-label={label + " · " + t(project.title)}
      className={compact
        ? "inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-lg text-xs font-semibold text-copy hover:bg-raised"
        : "inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent hover:underline"}
    >
      {restricted && <LockKeyhole size={14} aria-hidden />}
      {compact ? "GitHub" : label}
      {!compact && <ArrowUpRight size={15} aria-hidden />}
    </a>
  );
}
