"use client";

import { useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, X, Check, Calendar, FolderGit2 } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

const CATEGORIES = [
  "All",
  "Web & Mobile",
  "AI & Vision",
  "UI/UX & Product",
  "Infrastructure",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

function CardThumbnail({ project }: { project: ProjectItem }) {
  if (!project.image) return null;

  if (project.imageAspect === "portrait") {
    return (
      <div className="mb-4 flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-[#23262D] bg-[#090A0C] p-2.5">
        <img
          src={project.image}
          alt={project.imageAlt ?? project.title}
          width={442}
          height={907}
          className="h-full w-auto rounded object-contain"
        />
      </div>
    );
  }

  return (
    <div className="mb-4 h-44 w-full overflow-hidden rounded-lg border border-[#23262D] bg-[#090A0C]">
      <img
        src={project.image}
        alt={project.imageAlt ?? project.title}
        width={1024}
        height={640}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

function ModalMedia({ project }: { project: ProjectItem }) {
  if (!project.image) return null;

  if (project.imageAspect === "portrait") {
    return (
      <div className="mt-5 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#23262D] bg-[#090A0C] p-4">
        <img
          src={project.image}
          alt={project.imageAlt ?? project.title}
          width={442}
          height={907}
          className="h-full max-h-[280px] w-auto rounded-lg object-contain"
        />
      </div>
    );
  }

  return (
    <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#23262D] bg-[#090A0C]">
      <img
        src={project.image}
        alt={project.imageAlt ?? project.title}
        width={1024}
        height={640}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: ProjectItem;
  onSelect: (p: ProjectItem) => void;
}) {
  return (
    <article className="card-hover-lift flex h-full flex-col justify-between rounded-xl border border-[#23262D] bg-[#14161A] p-4 sm:p-5">
      <div className="relative z-10">
        <CardThumbnail project={project} />

        <div className="flex items-center justify-between gap-2 text-[11px]">
          <span className="font-medium text-[#D2B48C]">
            {project.category}
          </span>
          <span className="font-mono text-[#8C919B]">{project.period}</span>
        </div>

        <h3 className="mt-1.5 text-base font-semibold tracking-tight text-[#F4F3EF]">
          {project.title}
        </h3>
        <p className="text-xs text-[#8C919B]">{project.subtitle}</p>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#B4B7BE]">
          {project.summary}
        </p>

        {project.metrics && project.metrics.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {project.metrics.slice(0, 1).map((metric) => (
              <span
                key={metric}
                className="rounded border border-[#23262D] bg-[#0C0D0F] px-2 py-0.5 text-[11px] text-[#D2B48C]"
              >
                {metric}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="relative z-10 mt-5 space-y-3 border-t border-[#23262D] pt-3.5">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#23262D] bg-[#0C0D0F] px-2 py-0.5 font-mono text-[11px] text-[#8C919B]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[40px] items-center gap-1 rounded-lg bg-[#F4F3EF] px-3 py-1.5 text-xs font-semibold text-[#0C0D0F] hover:bg-[#D2B48C] sm:min-h-[34px]"
            >
              Live
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#23262D] bg-[#0C0D0F] px-3 py-1.5 text-xs font-medium text-[#F4F3EF] hover:border-[#3A3F4B] sm:min-h-[34px]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="btn-press ml-auto inline-flex min-h-[40px] items-center rounded-lg border border-[#23262D] px-3 py-1.5 text-xs font-medium text-[#B4B7BE] hover:border-[#D2B48C]/60 hover:text-[#F4F3EF] sm:min-h-[34px]"
          >
            Details
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const [expanded, setExpanded] = useState(false);
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((project) => project.category === filter);
  const previewCount = 3;
  const visible = expanded ? filtered : filtered.slice(0, previewCount);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section id="projects" className="scroll-mt-12 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-5 border-b border-[#23262D] pb-6 md:flex-row md:items-end">
          <div>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#F4F3EF] sm:text-3xl">
              Projects
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(category);
                    setExpanded(false);
                  }}
                  className={`btn-press min-h-[42px] rounded-lg px-3 py-1.5 text-xs font-medium sm:min-h-[36px] ${
                    active
                      ? "bg-[#F4F3EF] text-[#0C0D0F]"
                      : "border border-[#23262D] bg-[#14161A] text-[#B4B7BE] hover:border-[#3A3F4B] hover:text-[#F4F3EF]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div id="project-grid" className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} onSelect={setSelected} />
          ))}
        </div>
        {filtered.length > previewCount && (
          <div className="mt-6 flex items-center justify-between border-t border-[#23262D] pt-4">
            <span aria-live="polite" className="text-sm text-[#A4A7AE]">{visible.length} of {filtered.length} projects</span>
            <button type="button" aria-expanded={expanded} aria-controls="project-grid"
              onClick={() => setExpanded(!expanded)}
              className="min-h-11 rounded-lg border border-[#3A3F4B] px-4 text-sm font-medium hover:border-[#D2B48C]">
              {expanded ? "Show less" : "Show more"}
            </button>
          </div>
        )}
      </div>

      {/* Accessible Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 8 }
              }
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#23262D] bg-[#14161A] p-6 shadow-2xl sm:p-7"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelected(null)}
                className="btn-press absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#23262D] bg-[#0C0D0F] text-[#B4B7BE] hover:border-[#3A3F4B] hover:text-[#F4F3EF]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex flex-wrap items-center gap-3 pr-12 text-xs text-[#8C919B]">
                <span className="font-medium text-[#D2B48C]">
                  {selected.category}
                </span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {selected.period}
                </span>
                <span>{selected.scope}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 text-xl font-semibold text-[#F4F3EF] sm:text-2xl"
              >
                {selected.title}
              </h3>
              <p className="text-sm text-[#B4B7BE]">{selected.subtitle}</p>

              <ModalMedia project={selected} />

              <p className="mt-4 text-sm leading-relaxed text-[#B4B7BE]">
                {selected.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {selected.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#F4F3EF]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D2B48C]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#23262D] bg-[#0C0D0F] px-2.5 py-1 font-mono text-xs text-[#B4B7BE]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(selected.repoUrl || selected.liveUrl) && (
                <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#23262D] pt-4">
                  {selected.repoUrl && (
                    <a
                      href={selected.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#23262D] bg-[#0C0D0F] px-4 py-2 text-xs font-semibold text-[#F4F3EF] hover:border-[#3A3F4B]"
                    >
                      <FolderGit2
                        className="h-4 w-4 text-[#D2B48C]"
                        aria-hidden="true"
                      />
                      View repository
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F4F3EF] px-4 py-2 text-xs font-semibold text-[#0C0D0F] hover:bg-[#D2B48C]"
                    >
                      Visit live site
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
