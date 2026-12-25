"use client";

import { useReducedMotion } from "./useReducedMotion";
import { useLanguage } from "@/components/Preferences";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Calendar, FolderGit2 } from "lucide-react";
import { Dialog } from "./Dialog";
import { CopyLink } from "./CopyLink";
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

function ProjectImage({ project, modal = false }: { project: ProjectItem; modal?: boolean }) {
  const { t } = useLanguage();
  if (!project.image) return null;
  const portrait = project.imageAspect === "portrait";

  return (
    <div className={`flex aspect-[16/10] w-full justify-center overflow-hidden border-line bg-canvas ${
      modal ? "mt-5 rounded-xl border" : "border-b"
    } ${portrait ? "p-3" : ""}`}>
      <img
        src={project.image}
        alt={t(project.imageAlt ?? project.title)}
        loading={modal ? "eager" : "lazy"}
        width={portrait ? 442 : 1024}
        height={portrait ? 907 : 640}
        className={portrait ? "h-full w-auto rounded object-contain" : "h-full w-full object-cover object-top"}
      />
    </div>
  );
}

function ProjectCard3D({
  project,
  index,
  onSelect,
  category,
}: {
  project: ProjectItem;
  index: number;
  category: CategoryFilter;
  onSelect: (p: ProjectItem) => void;
}) {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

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
    el.style.setProperty("--spot-x", px * 100 + "%");
    el.style.setProperty("--spot-y", py * 100 + "%");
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
        className="card-hover-lift relative flex h-full flex-col overflow-hidden rounded-xl border border-rule bg-surface"
      >
        {/* Warm champagne specular reflection following cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: hovered && !shouldReduceMotion ? 1 : 0,
            background: "radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(210, 180, 140, 0.14), transparent 64%)",
          }}
        />

        <div className="relative">
          <ProjectImage project={project} />
          <div className="px-5 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
              <span className="font-medium text-accent">{t(category === "All" ? project.category : category)}</span>
              <span className="text-muted">{t(project.period)}</span>
            </div>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              {project.caseStudyUrl ? (
                <a href={project.caseStudyUrl} className="after:absolute after:inset-0 hover:text-accent">{t(project.title)}</a>
              ) : (
                <button type="button" onClick={() => onSelect(project)} className="text-left after:absolute after:inset-0 hover:text-accent">{t(project.title)}</button>
              )}
            </h3>
          </div>
        </div>
        <div className="relative flex-1 px-5">
          <p className="mt-2 text-sm leading-relaxed text-copy">{t(project.cardSummary)}</p>

          {project.metrics && project.metrics.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.metrics.slice(0, 1).map((metric) => (
                <span
                  key={metric}
                  className="rounded border border-line bg-canvas px-2 py-0.5 text-[11px] text-accent"
                >
                  {t(metric)}
                </span>
              ))}
            </div>
          )}
        </div>

        <div
          className="relative z-10 mx-5 mt-5 space-y-3 border-t border-rule pt-3.5 pb-5"
        >
          <div className="flex flex-wrap gap-1.5">
            {[...project.languages, ...project.stack].slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-xs text-muted"
              >
                {t(tech)}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {project.caseStudyUrl ? (
              <a href={project.caseStudyUrl} aria-label={t("Case study") + " · " + t(project.title)} className={primary}>
                {t("Case study")} <ArrowRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <button type="button" aria-label={t("View details") + " · " + t(project.title)} onClick={() => onSelect(project)}
                className={project.liveUrl ? secondary : primary}>
                {t("View details")} <ArrowRight size={15} aria-hidden="true" />
              </button>
            )}
            {(project.liveUrl || project.previewUrl) && (
              <a href={project.liveUrl ?? project.previewUrl} target="_blank" rel="noopener noreferrer"
                aria-label={t(project.liveUrl ? "Live demo" : "Prototype") + " · " + t(project.title)}
                className={project.caseStudyUrl ? secondary : primary}>
                {t(project.liveUrl ? "Live demo" : "Prototype")} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" title={t("GitHub repository")}
                aria-label={"GitHub · " + t(project.title)} className="grid min-h-11 min-w-11 place-items-center rounded-lg text-copy hover:bg-raised">
                <span className="text-xs font-semibold">GitHub</span>
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

const action = "btn-press inline-flex min-h-11 items-center gap-1 rounded-lg px-2.5 text-[13px] font-medium max-[359px]:px-2 max-[359px]:[&>svg]:hidden";
const primary = action + " bg-ink text-canvas hover:bg-accent";
const secondary = action + " border border-rule hover:border-accent";
const ordered = [...PROJECTS.filter(p => p.featured), ...PROJECTS.filter(p => !p.featured)];
const slug = (category: CategoryFilter) => category.split(" ")[0].toLowerCase().replace("/", "-");

export function ProjectsSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState("All");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { sessionStorage.removeItem("project-return"); } catch { /* Storage disabled */ }
    const params = new URLSearchParams(location.search);
    setFilter(CATEGORIES.find(c => slug(c) === params.get("category")) ?? "All");
    setQuery(params.get("q") ?? "");
    const type = params.get("scope");
    setScope(type === "Team" || type === "Individual" || type === "Coursework" ? type : "All");
    const target = ordered.find(p => "#" + p.id === location.hash);
    setExpanded(params.has("expanded") || (!!target && !target.featured && !params.size));
    setSelected(ordered.find(p => !p.caseStudyUrl && p.id === params.get("project")) ?? null);
    setReady(true);
    if (target) {
      const frame = requestAnimationFrame(() => document.getElementById(target.id)?.scrollIntoView({ behavior: "instant" }));
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    const url = new URL(location.href);
    const params = { category: filter === "All" ? "" : slug(filter), scope: scope === "All" ? "" : scope,
      q: query, expanded: expanded ? "1" : "", project: selected?.id ?? "" };
    for (const [key, value] of Object.entries(params)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (ordered.some(p => "#" + p.id === url.hash) && !document.getElementById(url.hash.slice(1))) url.hash = "projects";
    if (url.href !== location.href) history.replaceState(history.state, "", url);
  }, [filter, scope, query, expanded, selected, ready]);

  function chooseCategory(category: CategoryFilter) {
    setFilter(category);
    setExpanded(false);
    if (ordered.some(p => "#" + p.id === location.hash)) history.replaceState(history.state, "", location.search + "#projects");
  }

  const filtered = ordered.filter(p =>
    (filter === "All" || p.category === filter || p.secondaryCategories?.includes(filter)) &&
    (scope === "All" || p.collaboration === scope || (scope === "Coursework" && p.coursework)) &&
    [p.title, p.subtitle, p.cardSummary, t(p.title), t(p.subtitle), t(p.cardSummary), ...p.languages, ...p.stack].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  const previewCount = 3;
  const visible = expanded ? filtered : filtered.slice(0, previewCount);
  const hasFilter = filter !== "All" || scope !== "All" || !!query;

  return (
    <section id="projects" tabIndex={-1} className="scroll-mt-16 bg-canvas py-8 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col justify-between gap-5 border-b border-line pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium text-accent">{t(hasFilter || expanded ? "Project library" : "Featured work")}</p>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {t("Projects")}
            </h2>
          </div>

          <div
            role="group"
            aria-label={t("Filter projects by category")}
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
                  className={`btn-press min-h-11 rounded-lg px-3 py-1.5 text-sm font-medium ${
                    active
                      ? "bg-ink text-canvas"
                      : "border border-line bg-surface text-muted hover:border-rule hover:text-ink"
                  }`}
                >
                  {t(category)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap sm:gap-3">
          <input type="search" aria-label={t("Search projects or tools")} placeholder={t("Search projects or tools")} value={query}
            onChange={event => { setQuery(event.target.value); setExpanded(false); }}
            className="col-span-2 min-h-11 w-full rounded-lg border border-rule bg-surface px-3 text-base placeholder:text-muted sm:w-64 sm:text-sm" />
          <select aria-label={t("Filter projects by category")} value={filter}
            onChange={event => chooseCategory(event.target.value as CategoryFilter)}
            className="min-h-11 min-w-0 w-full rounded-lg border border-rule bg-raised px-3 text-base sm:hidden">
            {CATEGORIES.map(category => (
              <option key={category} value={category}>{t(category === "All" ? "All projects" : category)}</option>
            ))}
          </select>
          <select aria-label={t("Project type")} value={scope} onChange={event => { setScope(event.target.value); setExpanded(false); }}
            className="min-h-11 min-w-0 rounded-lg border border-rule bg-surface px-3 text-base sm:text-sm">
            <option value={t("All")}>{t("All types")}</option>
            <option value={t("Individual")}>{t("Individual")}</option>
            <option value={t("Team")}>{t("Team")}</option>
            <option value={t("Coursework")}>{t("Coursework")}</option>
          </select>
          <div className="col-span-2 flex flex-wrap items-center justify-between gap-x-4 sm:ml-auto">
            {hasFilter && <button className="min-h-11 text-left text-sm text-accent hover:underline" onClick={() => { chooseCategory("All"); setQuery(""); setScope("All"); }}>{t("Clear filters")}</button>}
            <span aria-live="polite" className="py-1 text-sm text-muted">
              {!filtered.length ? t("No matches. Try another tool or clear filters.")
                : filtered.length === 1 ? t("Showing 1 of 1 project")
                : t("Showing {count} of {total} projects", { count: visible.length, total: filtered.length })}
            </span>
          </div>
        </div>
        <div id="project-grid" className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          onClickCapture={event => {
            const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="/projects/"]');
            if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
              const id = link.closest("[id]")?.id ?? "projects";
              const back = "/" + location.search + "#" + id;
              history.replaceState(history.state, "", back);
              try { sessionStorage.setItem("project-return", back); } catch { /* Storage disabled */ }
            }
          }}>
          {visible.map((project, idx) => (
            <ProjectCard3D key={project.id} project={project} category={filter} index={idx} onSelect={setSelected} />
          ))}
        </div>
        {filtered.length > previewCount && (
          <div className="mt-7 flex justify-center">
            <button type="button" aria-expanded={expanded} aria-controls="project-grid"
              onClick={() => {
                setExpanded(!expanded);
                if (expanded) requestAnimationFrame(() => {
                  const section = document.getElementById("projects");
                  section?.focus({ preventScroll: true });
                  section?.scrollIntoView({ behavior: "instant" });
                });
              }} className={secondary}>
              {expanded ? t("Show fewer projects") : t("View all {total} projects", { total: filtered.length })}
            </button>
          </div>
        )}
      </div>
      {selected && (
        <Dialog title={t("Project details")} onClose={() => setSelected(null)}>
          <div className="p-5 sm:p-7">
            <CopyLink path={`/?project=${selected.id}#projects`} />
            <div className="flex flex-wrap items-center gap-3 pr-12 text-xs text-muted">
              <span className="font-medium text-accent">
                {t(selected.category)}
              </span>
              <span className="inline-flex items-center gap-1 font-mono">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {t(selected.period)}
              </span>
              <span>{t(selected.scope)}</span>
            </div>

            <h3
              id="project-modal-title"
              className="mt-3 text-xl font-semibold text-ink sm:text-2xl"
            >
              {t(selected.title)}
            </h3>
            <p className="text-sm text-muted">{t(selected.subtitle)}</p>

            <ProjectImage modal project={selected} />

            <p className="mt-4 text-sm leading-relaxed text-muted">
              {t(selected.summary)}
            </p>

            <ul className="mt-4 space-y-2">
              {selected.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>

            <ProjectTechnologies id={selected.id} />

            {(selected.repoUrl || selected.liveUrl || selected.previewUrl) && (
              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-4">
                {selected.repoUrl && (
                  <a
                    href={selected.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-line bg-canvas px-4 py-2 text-xs font-semibold text-ink hover:border-rule"
                  >
                    <FolderGit2
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                    {t("View repository")}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {(selected.liveUrl || selected.previewUrl) && (
                  <a
                    href={selected.liveUrl ?? selected.previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-canvas hover:bg-accent"
                  >
                    {t(selected.liveUrl ? "Visit live site" : "View prototype (PDF)")}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </Dialog>
      )}
    </section>
  );
}
