"use client";

import { useState } from "react";
import { ChevronDown, Download, GraduationCap } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EDUCATION, EXPERIENCES, PROFILE, SKILL_GROUPS, type ExperienceItem } from "@/data/portfolio";
import { skillIcons } from "@/data/skillIcons";

function Role({ experience }: { experience: ExperienceItem }) {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const branchId = `role-details-${experience.organization.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <li className="border-l-2 border-[#514838] pl-4">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={branchId}
        onClick={() => setOpen((prev) => !prev)}
        className="group block w-full rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2B48C]"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs tabular-nums text-[#BCB4AA]">{experience.period}</p>
            <h4 className="mt-1 text-lg font-semibold leading-snug text-[#F7F6F2] transition-colors group-hover:text-[#D2B48C]">
              {experience.role}
            </h4>
            <p className="mt-0.5 text-sm text-[#D2B48C]">{experience.organization}</p>
          </div>
          <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-md border border-[#25272E] bg-[#0B0C0F] px-2.5 py-1 text-[11px] font-medium text-[#B4B7BE] transition-colors group-hover:border-[#514838] group-hover:text-[#F7F6F2]">
            {open ? "Hide" : "Details"}
            <ChevronDown
              size={13}
              aria-hidden="true"
              className={`transition-transform duration-200 ${open ? "rotate-180 text-[#D2B48C]" : ""}`}
            />
          </span>
        </div>
        <p className="mt-1.5 max-w-[52ch] text-sm leading-relaxed text-[#B4B7BE]">{experience.bullets[0]}</p>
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
            <div className="mt-3 ml-1 border-l border-[#3A352C] pl-4">
              <p className="font-mono text-[11px] text-[#8C919B]">
                {experience.type} · {experience.location}
              </p>
              <ul className="mt-2.5 space-y-2.5">
                {experience.details.map((detail) => (
                  <li key={detail} className="relative text-sm leading-relaxed text-[#C9CBD1]">
                    <span
                      aria-hidden="true"
                      className="absolute -left-4 top-[0.65rem] h-px w-3 bg-[#514838]"
                    />
                    {detail}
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
  const [activeTab, setActiveTab] = useState("Languages");
  const [showAllRoles, setShowAllRoles] = useState(false);
  const current = SKILL_GROUPS.find((group) => group.category === activeTab) ?? SKILL_GROUPS[0];
  const rolePreviewCount = 3;
  const visibleRoles = showAllRoles ? EXPERIENCES : EXPERIENCES.slice(0, rolePreviewCount);

  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-[#1C1E24] bg-[#090A0D] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Stack Explorer */}
          <div id="tools" className="scroll-mt-20 lg:col-span-6">
            <h2 className="text-2xl font-semibold tracking-tight text-[#F7F6F2] sm:text-3xl">
              Tools I build with
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B4B7BE]">
              I build full-stack web apps with Laravel, Next.js, and SQL databases,
              cross-platform mobile apps with Flutter, and AI, machine learning, and
              computer vision workflows in Python, alongside UI/UX design and cybersecurity labs.
            </p>

            <label className="mt-5 block text-sm text-[#D2B48C] sm:hidden">
              Tool category
              <select className="mt-2 block min-h-11 w-full rounded-lg border border-[#303238] bg-[#151619] px-3 text-base text-[#F7F6F2]"
                value={activeTab} onChange={event => setActiveTab(event.target.value)}>
                {SKILL_GROUPS.map(tab => <option key={tab.category}>{tab.category}</option>)}
              </select>
            </label>
            <div
              role="group"
              aria-label="Select technology focus"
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
                        ? "bg-[#F7F6F2] text-[#050506]"
                        : "border border-[#1C1E24] bg-[#0B0C0F] text-[#B4B7BE] hover:border-[#323640] hover:text-[#F7F6F2]"
                    }`}
                  >
                    {tab.category}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-[#1C1E24] bg-[#0B0C0F] p-3 sm:p-5">
              <p className="hidden text-xs text-[#B4B7BE] sm:block">{current.category}</p>
              <div key={current.category} className="flex flex-wrap gap-2 sm:mt-3.5">
                {current.items.map((item, index) => (
                  <span
                    key={item}
                    className="skill-tile inline-flex max-w-full items-center gap-2 rounded-lg border border-[#303238] bg-[#101113] px-2.5 py-2 font-mono text-xs text-[#F7F6F2]"
                  >
                    {skillIcons[item] && (
                      <img src={`/skill-icons/${skillIcons[item]}.svg`} alt="" width={30} height={30}
                        className="skill-icon size-6 shrink-0 rounded-md object-contain sm:size-[30px]" style={{ animationDelay: `${(index % 5) * 90}ms` }} />
                    )}
                    {item}
                  </span>
                ))}
              </div>
            </div>

          </div>

          <section id="education" aria-labelledby="background-heading" className="scroll-mt-20 lg:col-span-6 lg:border-l lg:border-[#292A2E] lg:pl-8">
            <h2 id="background-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Experience &amp; education</h2>
            <div className="mt-6 rounded-xl bg-[#151619] p-5">
              <h3 className="flex items-center gap-2 text-sm font-medium text-[#D2B48C]"><GraduationCap size={18} aria-hidden="true" /> Education</h3>
              <p className="mt-3 text-xl font-semibold tracking-tight">{EDUCATION.degree}</p>
              <p className="mt-1 text-sm text-[#D1D3D7]">{EDUCATION.program} at {EDUCATION.institution}</p>
              <p className="mt-2 text-xs text-[#BCB4AA]">{EDUCATION.period}</p>
            </div>
            <h3 className="mb-4 mt-7 text-lg font-semibold">Work &amp; organization</h3>
            <ul id="work-org-list" className="space-y-5">
              {visibleRoles.map((experience) => (
                <Role key={experience.organization} experience={experience} />
              ))}
            </ul>
            {EXPERIENCES.length > rolePreviewCount && (
              <div className="mt-5 flex items-center justify-between border-t border-[#1C1E24] pt-4">
                <span aria-live="polite" className="text-xs text-[#8C919B]">
                  {visibleRoles.length} of {EXPERIENCES.length} roles
                </span>
                <button
                  type="button"
                  aria-expanded={showAllRoles}
                  aria-controls="work-org-list"
                  onClick={() => setShowAllRoles((prev) => !prev)}
                  className="btn-press min-h-10 rounded-lg border border-[#323640] bg-[#0B0C0F] px-3.5 text-xs font-medium text-[#F7F6F2] hover:border-[#D2B48C]"
                >
                  {showAllRoles ? "Show less" : "Show more"}
                </button>
              </div>
            )}
            <a href={PROFILE.cvPath} download className="mt-4 inline-flex min-h-11 items-center gap-2 border-t border-[#303135] pt-2 text-sm font-medium text-[#D2B48C] hover:underline">
              <Download size={15} aria-hidden="true" /> Download CV (PDF)
            </a>
          </section>
        </div>
      </div>
    </section>
  );
}
