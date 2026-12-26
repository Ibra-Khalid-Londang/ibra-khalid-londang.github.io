"use client";

import { Preferences, useLanguage } from "@/components/Preferences";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { BackToTop } from "./BackToTop";
import { CopyLink } from "./CopyLink";
import { ProjectSource } from "./ProjectSource";

const cases = PROJECTS.filter((p) => p.caseStudyUrl);

export function CaseNavigation({ id }: { id: string }) {
  const { t } = useLanguage();
  const project = cases.find((p) => p.id === id)!;
  const [sections, setSections] = useState<{ id: string; title: string }[]>([]);
  const [back, setBack] = useState("/#projects");
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const headings = Array.from(document.querySelectorAll<HTMLElement>("article h2"));
    setSections(
      headings.map((heading, index) => {
        if (!heading.id) heading.id = "section-" + index;
        return { id: heading.id, title: heading.innerText };
      }),
    );
    const update = () =>
      setCurrent(headings.filter((h) => h.getBoundingClientRect().top < 105).at(-1)?.id ?? "");
    update();
    window.addEventListener("scroll", update, { passive: true });
    try {
      const saved = sessionStorage.getItem("project-return");
      if (saved && /^\/(?:\?|#)/.test(saved) && document.referrer.startsWith(location.origin + "/"))
        setBack(saved);
    } catch {
      /* Browsers may disable storage. */
    }
    return () => window.removeEventListener("scroll", update);
  }, [t]);

  return (
    <>
      <nav
        aria-label={t("Case study")}
        className="sticky top-0 z-30 flex items-center justify-between gap-1 border-b border-rule bg-canvas/95 py-2 text-sm backdrop-blur"
      >
        <a
          href={back}
          className="inline-flex min-h-11 shrink-0 items-center gap-1 text-accent hover:underline"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span className="hidden sm:inline">{t("Back to projects")}</span>
          <span className="sm:hidden">{t("Projects")}</span>
        </a>
        <BackToTop inline />
        <Preferences />
        <select
          aria-label={t("Jump to section")}
          value={current}
          className="min-h-11 min-w-0 w-56 rounded-lg border border-rule bg-surface px-2 text-sm"
          onChange={(e) => {
            const target = document.getElementById(e.target.value || "overview");
            if (target) {
              target.tabIndex = -1;
              target.focus({ preventScroll: true });
              target.scrollIntoView();
            }
          }}
        >
          <option value="">{t("Overview")}</option>
          {sections.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </select>
      </nav>
      <div
        id="overview"
        className="flex scroll-mt-20 flex-wrap items-center justify-between gap-x-4 pt-4 text-sm text-copy"
      >
        <span className="text-accent">
          {t(project.scope)} · {t(project.period)}
        </span>
        <div className="flex flex-wrap items-center gap-x-5">
          <ProjectSource project={project} />
          <CopyLink path={project.caseStudyUrl!} />
        </div>
      </div>
    </>
  );
}

export function CaseFooter({ id }: { id: string }) {
  const { t } = useLanguage();
  const index = cases.findIndex((p) => p.id === id);
  return (
    <nav
      aria-label={t("More case studies")}
      className="mt-5 grid gap-3 border-t border-rule pt-6 sm:grid-cols-2"
    >
      {[-1, 1].map((step) => {
        const item = cases[(index + step + cases.length) % cases.length];
        return (
          <a
            key={item.id}
            href={item.caseStudyUrl}
            className="flex items-center gap-4 rounded-xl border border-rule bg-surface p-3 hover:border-accent"
          >
            <img
              src={item.image}
              width={96}
              height={60}
              alt=""
              loading="lazy"
              className="aspect-[1.6] w-20 rounded object-cover sm:w-24"
            />
            <span>
              <span className="flex items-center gap-1 text-xs text-accent">
                {step < 0 ? (
                  <>
                    <ArrowLeft size={14} /> {t("Previous project")}
                  </>
                ) : (
                  <>
                    {t("Next project")} <ArrowRight size={14} />
                  </>
                )}
              </span>
              <span className="mt-1 block font-medium">{t(item.title)}</span>
            </span>
          </a>
        );
      })}
    </nav>
  );
}
