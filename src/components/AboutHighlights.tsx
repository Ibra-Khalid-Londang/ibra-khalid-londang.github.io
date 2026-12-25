"use client";

import { useReducedMotion } from "./useReducedMotion";
import { useLanguage } from "@/components/Preferences";
import { useState } from "react";
import { ChevronDown, Download, GraduationCap } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { EDUCATION, EXPERIENCES, PROFILE, SKILL_GROUPS, type ExperienceItem } from "@/data/portfolio";
import { skillIcons } from "@/data/skillIcons";

function Role({ experience }: { experience: ExperienceItem }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const branchId = `role-details-${experience.organization.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <li className="border-l-2 border-rule pl-4">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={branchId}
        onClick={() => setOpen((prev) => !prev)}
        className="group block w-full rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <div className="flex flex-col items-start gap-2">
          <div>
            <p className="text-xs tabular-nums text-muted">{t(experience.period)}</p>
            <h4 className="mt-1 text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
              {t(experience.role)}
            </h4>
            <p className="mt-0.5 text-sm text-accent">{t(experience.organization)}</p>
          </div>
          <p className="max-w-[52ch] text-sm leading-relaxed text-muted">{t(experience.bullets[0])}</p>
          <span className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent group-hover:underline">
            {t(open ? "Hide responsibilities" : "View responsibilities")}
            <ChevronDown
              size={13}
              aria-hidden="true"
              className={`transition-transform duration-200 ${open ? "rotate-180 text-accent" : ""}`}
            />
          </span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={branchId}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 ml-1 border-l border-rule pl-4">
              <p className="font-mono text-[11px] text-muted">
                {t(experience.type)} · {t(experience.location)}
              </p>
              <ul className="mt-2.5 space-y-2.5">
                {experience.details.map((detail) => (
                  <li key={detail} className="relative text-sm leading-relaxed text-copy">
                    <span
                      aria-hidden="true"
                      className="absolute -left-4 top-[0.65rem] h-px w-3 bg-tint"
                    />
                    {t(detail)}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function AboutHighlights() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("Languages");
  const [showAllRoles, setShowAllRoles] = useState(false);
  const current = SKILL_GROUPS.find((group) => group.category === activeTab) ?? SKILL_GROUPS[0];
  const rolePreviewCount = 3;
  const visibleRoles = showAllRoles ? EXPERIENCES : EXPERIENCES.slice(0, rolePreviewCount);

  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-line bg-canvas py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Stack Explorer */}
          <div id="tools" className="scroll-mt-20 lg:col-span-6">
            <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {t("Tools I’ve used")}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {t("These are tools I’ve used in projects, coursework and lab exercises.")}
            </p>

            <label className="mt-5 block text-sm text-accent sm:hidden">
              {t("Tool category")}
              <select className="mt-2 block min-h-11 w-full rounded-lg border border-rule bg-raised px-3 text-base text-ink"
                value={activeTab} onChange={event => setActiveTab(event.target.value)}>
                {SKILL_GROUPS.map(tab => <option key={tab.category} value={tab.category}>{t(tab.category)}</option>)}
              </select>
            </label>
            <div
              role="group"
              aria-label={t("Select technology focus")}
              className="mt-6 hidden flex-wrap gap-2 sm:flex"
            >
              {SKILL_GROUPS.map((tab) => {
                const active = tab.category === activeTab;
                return (
                  <button
                    key={tab.category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveTab(tab.category)}
                    className={`btn-press min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-medium sm:min-h-[36px] ${
                      active
                        ? "bg-ink text-canvas"
                        : "border border-line bg-surface text-muted hover:border-rule hover:text-ink"
                    }`}
                  >
                    {t(tab.category)}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-line bg-surface p-3 sm:p-5">
              <p className="hidden text-xs text-muted sm:block">{t(current.category)}</p>
              <div key={current.category} className="flex flex-wrap gap-2 sm:mt-3.5">
                {current.items.map((item, index) => (
                  <span
                    key={item}
                    className="skill-tile inline-flex max-w-full items-center gap-2 rounded-lg border border-rule bg-surface px-2.5 py-2 font-mono text-xs text-ink"
                  >
                    {skillIcons[item] && (
                      <img src={`/skill-icons/${skillIcons[item]}.svg`} alt="" width={30} height={30}
                        className="skill-icon size-6 shrink-0 rounded-md object-contain sm:size-[30px]" style={{ animationDelay: `${(index % 5) * 90}ms` }} />
                    )}
                    {t(item)}
                  </span>
                ))}
              </div>
            </div>

          </div>

          <section id="education" aria-labelledby="background-heading" className="scroll-mt-20 lg:col-span-6 lg:border-l lg:border-line lg:pl-8">
            <h2 id="background-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">{t("Experience & education")}</h2>
            <div className="mt-6 rounded-xl bg-raised p-5">
              <h3 className="flex items-center gap-2 text-sm font-medium text-accent"><GraduationCap size={18} aria-hidden="true" /> {t("Education")}</h3>
              <p className="mt-3 text-xl font-semibold tracking-tight">{t(EDUCATION.degree)}</p>
              <p className="mt-1 text-sm text-copy">{t(EDUCATION.program)} {t("at")} {t(EDUCATION.institution)}</p>
              <p className="mt-2 text-xs text-muted">{t(EDUCATION.period)}</p>
            </div>
            <h3 className="mb-4 mt-7 text-lg font-semibold">{t("Work & organization")}</h3>
            <ul id="work-org-list" className="space-y-5">
              {visibleRoles.map((experience) => (
                <Role key={experience.organization} experience={experience} />
              ))}
            </ul>
            {EXPERIENCES.length > rolePreviewCount && (
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <span aria-live="polite" className="text-xs text-muted">
                  {visibleRoles.length} {t("of")} {EXPERIENCES.length} {t("roles")}
                </span>
                <button
                  type="button"
                  aria-expanded={showAllRoles}
                  aria-controls="work-org-list"
                  onClick={() => setShowAllRoles((prev) => !prev)}
                  className="btn-press min-h-10 rounded-lg border border-rule bg-surface px-3.5 text-xs font-medium text-ink hover:border-accent"
                >
                  {t(showAllRoles ? "Show fewer roles" : "Show all roles")}
                </button>
              </div>
            )}
            <a href={PROFILE.cvPath} download className="mt-4 inline-flex min-h-11 items-center gap-2 border-t border-rule pt-2 text-sm font-medium text-accent hover:underline">
              <Download size={15} aria-hidden="true" /> {t("Download CV (PDF)")}
            </a>
          </section>
        </div>
      </div>
    </section>
  );
}
