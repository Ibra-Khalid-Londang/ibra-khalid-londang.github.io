"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, X, Check, Calendar, FolderGit2 } from "lucide-react";
import { ProjectTechnologies } from "./ProjectTechnologies";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

const CATEGORIES = [
  "All",
  "Web & Mobile",
  "AI & Vision",
  "UI/UX & Product",
  "Infrastructure",
  "Cybersecurity",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

function CardThumbnail({ project }: { project: ProjectItem }) {
  if (!project.image) return null;

  if (project.imageAspect === "portrait") {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[#23252B] bg-[#08090B] p-3">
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
    <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#23252B] bg-[#08090B]">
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
      <div className="mt-5 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#1C1E24] bg-[#050506] p-4">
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
    <div className="mt-5 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#1C1E24] bg-[#050506]">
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

function ProjectCard3D({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (p: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springConfig = { stiffness: 190, damping: 20 };
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), springConfig);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mx.set(px - 0.5);
    my.set(py - 0.5);
    setSpot({ x: px * 100, y: py * 100 });
  };

  const handlePointerLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  return (
    <div id={project.id} style={{ perspective: 1000 }} className="h-full scroll-mt-24">
      <motion.article
        ref={cardRef}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.4,
          delay: Math.min(index * 0.06, 0.18),
          ease: [0.23, 1, 0.32, 1],
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovered(true);
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="card-hover-lift relative flex h-full flex-col overflow-hidden rounded-xl border border-[#25272E] bg-[#0B0C0F]"
      >
        {/* Warm champagne specular reflection following cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: hovered && !shouldReduceMotion ? 1 : 0,
            background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(210, 180, 140, 0.14), transparent 64%)`,
          }}
        />

        <CardThumbnail project={project} />

        <div className="relative z-10 flex-1 px-5 pt-5">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-medium text-[#D2B48C]">
              {project.category}
            </span>
            <span className="font-mono text-[#8C919B]">{project.period}</span>
          </div>

          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#F7F6F2]">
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
                  className="rounded border border-[#1C1E24] bg-[#050506] px-2 py-0.5 text-[11px] text-[#D2B48C]"
                >
                  {metric}
                </span>
              ))}
            </div>
          )}
        </div>

        <div
          className="relative z-10 mx-5 mt-5 space-y-3 border-t border-[#25272E] pt-3.5 pb-5"
        >
          <div className="flex flex-wrap gap-1.5">
            {[...project.languages, ...project.stack].slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded border border-[#1C1E24] bg-[#050506] px-2 py-0.5 font-mono text-[11px] text-[#8C919B]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(project.liveUrl || project.previewUrl) && (
              <a
                href={project.liveUrl ?? project.previewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-press inline-flex min-h-11 items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  project.caseStudyUrl && project.previewUrl
                    ? "border border-[#323640] text-[#F7F6F2] hover:border-[#D2B48C]"
                    : "bg-[#F7F6F2] text-[#050506] hover:bg-[#D2B48C]"
                }`}
              >
                {project.liveUrl ? "Try live demo" : "View prototype (PDF)"}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#1C1E24] bg-[#050506] px-3 py-1.5 text-xs font-medium text-[#F7F6F2] hover:border-[#323640] sm:min-h-[34px]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.caseStudyUrl ? (
              <a
                href={project.caseStudyUrl}
                aria-label={`Read the ${project.title} case study`}
                className="btn-press inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#F7F6F2] px-3 text-xs font-semibold text-[#050506] hover:bg-[#D2B48C]"
              >
                Read case study <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                aria-label={`View ${project.title} details`}
                onClick={() => onSelect(project)}
                className="btn-press inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#323640] px-3 py-1.5 text-xs font-medium text-[#F7F6F2] hover:border-[#D2B48C]/60"
              >
                Project details <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [expanded, setExpanded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  function chooseCategory(category: CategoryFilter) {
    if (window.location.hash === "#farmasight") {
      window.history.replaceState(window.history.state, "", "#projects");
    }
    setFilter(category);
    setExpanded(false);
  }

  const filtered =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter || project.secondaryCategory === filter);
  const previewCount = 3;
  const visible = expanded ? filtered : filtered.slice(0, previewCount);

  useEffect(() => {
    const revealLinkedProject = () => {
      if (window.location.hash === "#farmasight" && !document.getElementById("farmasight")) {
        setFilter("All");
      }
    };
    window.addEventListener("hashchange", revealLinkedProject);
    return () => window.removeEventListener("hashchange", revealLinkedProject);
  }, []);

  useEffect(() => {
    if (filter === "All" && window.location.hash === "#farmasight") {
      document.getElementById("farmasight")?.scrollIntoView({ block: "start" });
    }
  }, [filter]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section id="projects" className="scroll-mt-16 bg-[#050506] py-8 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-5 border-b border-[#1C1E24] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#D2B48C]">Selected Work</p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#F7F6F2] sm:text-3xl">
              Projects
            </h2>
          </div>

          <select aria-label="Filter projects by category" value={filter}
            onChange={event => chooseCategory(event.target.value as CategoryFilter)}
            className="min-h-11 w-full rounded-lg border border-[#303238] bg-[#151619] px-3 text-base sm:hidden">
            {CATEGORIES.map(category => (
              <option key={category} value={category}>{category === "All" ? "All projects" : category}</option>
            ))}
          </select>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="hidden flex-wrap gap-2 sm:flex"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => chooseCategory(category)}
                  className={`btn-press min-h-[42px] rounded-lg px-3 py-1.5 text-xs font-medium sm:min-h-[36px] ${
                    active
                      ? "bg-[#F7F6F2] text-[#050506]"
                      : "border border-[#1C1E24] bg-[#0B0C0F] text-[#B4B7BE] hover:border-[#323640] hover:text-[#F7F6F2]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="project-grid"
          className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {visible.map((project, idx) => (
            <ProjectCard3D
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelected}
            />
          ))}
        </div>

        {(filtered.length > previewCount || filter !== "All") && (
          <div className="mt-7 flex items-center justify-between border-t border-[#1C1E24] pt-4">
            <span aria-live="polite" className="text-sm text-[#8C919B]">
              {filter === "All"
                ? expanded
                  ? "Showing more projects"
                  : `${visible.length} of other projects`
                : `${visible.length} of ${filtered.length} ${filtered.length === 1 ? "project" : "projects"}`}
            </span>
            {filtered.length > previewCount && (
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls="project-grid"
                onClick={() => setExpanded(!expanded)}
                className="btn-press min-h-11 rounded-lg border border-[#323640] bg-[#0B0C0F] px-4 text-sm font-medium text-[#F7F6F2] hover:border-[#D2B48C]"
              >
                {expanded ? "Show less" : "Show more"}
              </button>
            )}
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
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
              className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#1C1E24] bg-[#0B0C0F] p-6 shadow-2xl sm:p-7"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelected(null)}
                className="btn-press absolute right-4 top-4 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#1C1E24] bg-[#050506] text-[#B4B7BE] hover:border-[#323640] hover:text-[#F7F6F2]"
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
                className="mt-3 text-xl font-semibold text-[#F7F6F2] sm:text-2xl"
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
                    className="flex items-start gap-2.5 text-sm text-[#F7F6F2]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D2B48C]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <ProjectTechnologies id={selected.id} />

              {(selected.repoUrl || selected.liveUrl || selected.previewUrl) && (
                <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#1C1E24] pt-4">
                  {selected.repoUrl && (
                    <a
                      href={selected.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#1C1E24] bg-[#050506] px-4 py-2 text-xs font-semibold text-[#F7F6F2] hover:border-[#323640]"
                    >
                      <FolderGit2
                        className="h-4 w-4 text-[#D2B48C]"
                        aria-hidden="true"
                      />
                      View repository
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {(selected.liveUrl || selected.previewUrl) && (
                    <a
                      href={selected.liveUrl ?? selected.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F7F6F2] px-4 py-2 text-xs font-semibold text-[#050506] hover:bg-[#D2B48C]"
                    >
                      {selected.liveUrl ? "Visit live site" : "View prototype (PDF)"}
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
