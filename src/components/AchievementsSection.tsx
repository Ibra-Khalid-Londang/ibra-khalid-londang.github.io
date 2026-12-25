"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown, Trophy, BookOpen, GraduationCap, FlaskConical } from "lucide-react";
import { ACHIEVEMENTS, MESUJI_CERTIFICATE, type AchievementItem } from "@/data/portfolio";

const evidenceAction =
  "inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-[#D2B48C] underline decoration-[#D2B48C]/45 underline-offset-4 hover:text-[#F7F6F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2B48C]";

function AchievementEvidence({ evidenceId }: Pick<AchievementItem, "evidenceId">) {
  if (evidenceId === "chelution-pkm") return null;
  if (evidenceId === "english-learning") {
    return (
      <details className="group mt-2 max-w-[65ch]">
        <summary className={`${evidenceAction} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
          Read research brief
          <ChevronDown aria-hidden="true" size={15} className="group-open:rotate-180" />
        </summary>
        <div className="mt-2 space-y-3 border-l-2 border-[#514838] pl-4 text-sm leading-relaxed text-[#C2C4C9]">
          <p>How do students encounter English on TikTok when they study on their own? Our team surveyed 44 students about their viewing habits and asked them to rate features such as captions and exposure to spoken English.</p>
          <p>When asked how they found English-learning content, 65.9% said they sometimes watched it when it appeared in their recommended feed. A further 25% said they frequently sought it out.</p>
          <p>These figures describe viewing habits in this group. Measuring gains in English proficiency would require a separate language assessment.</p>
        </div>
      </details>
    );
  }

  const links: Record<
    Exclude<AchievementItem["evidenceId"], "chelution-pkm" | "english-learning">,
    readonly (readonly [string, string])[]
  > = {
    "paradoks-mesuji": [
      [MESUJI_CERTIFICATE, "View finalist certificate (PDF, Indonesian)"],
      ["/projects/paradoks-mesuji/", "Explore Paradoks Mesuji"],
    ],
    adapter: [["/achievements/adapter-pattern-excerpt.pdf", "Read the UML excerpt (PDF)"]],
    farmasight: [["/achievements/farmasight-certificate.pdf", "View Top 10 certificate (PDF)"]],
    narasi: [
      ["/achievements/narasi-essay.pdf", "Read the essay (PDF, Indonesian)"],
      ["/achievements/narasi-ranking.pdf", "View final ranking (PDF)"],
      ["/achievements/narasi-certificate.pdf", "View certificate (PDF)"],
    ],
    cekdulu: [
      ["/achievements/cekdulu-essay.pdf", "Read the essay (PDF, Indonesian)"],
      ["/achievements/cekdulu-certificate.pdf", "View certificate (PDF)"],
    ],
    sentra: [
      ["/achievements/sentra-case-study.pdf", "Read the design case study (PDF, Indonesian)"],
      ["/achievements/sentra-certificate.pdf", "View certificate (PDF)"],
    ],
  };

  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
      {links[evidenceId].map(([href, label]) => (
        <a key={href} className={evidenceAction} href={href}>
          {label}
          <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      ))}
    </div>
  );
}


const writing = (item: AchievementItem) =>
  item.category === "Publication" || item.category === "Research";

const marks = {
  Competition: Trophy,
  "Campus funding": GraduationCap,
  Research: FlaskConical,
  Publication: BookOpen,
};

function Highlight({ item }: { item: AchievementItem }) {
  const Icon = marks[item.category];
  return (
    <li className="rounded-xl bg-[#151619] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-sm font-medium text-[#D2B48C]">
          <Icon size={18} aria-hidden="true" /> {item.category}
        </span>
        <span className="text-xs text-[#BCB4AA]">{item.date}</span>
      </div>
      <div className="mt-3 flex items-start gap-3 sm:gap-4">
        <div className="min-w-0">
          <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
          <p className="mt-1 text-sm text-[#D1D3D7]">{item.description}</p>
        </div>
        {item.evidenceId === "adapter" && (
          <img
            src="/achievements/adapter-cover.webp"
            alt="Cover of Ibra Khalid Londang’s book, Desain Pattern — Adapter"
            loading="lazy"
            width="328"
            height="464"
            className="mt-1 h-auto w-14 shrink-0 rounded-sm sm:w-16"
          />
        )}
        {item.evidenceId === "sentra" && (
          <a
            href="/achievements/sentra-schedule.webp"
            aria-label="Open SENTRA’s schedule conflict screen"
            className="mt-1 shrink-0 self-start rounded-sm"
          >
            <img
              src="/achievements/sentra-schedule.webp"
              alt="Schedule conflict warning in the SENTRA student prototype"
              loading="lazy"
              width="312"
              height="675"
              className="h-auto w-14 rounded-sm sm:w-16"
            />
          </a>
        )}

      </div>
      {item.status && <p className="mt-2 text-xs leading-relaxed text-[#D2B48C]">{item.status}</p>}
      <AchievementEvidence evidenceId={item.evidenceId} />
    </li>
  );
}

const awards = ACHIEVEMENTS.filter(item => !writing(item));
const publications = ACHIEVEMENTS.filter(writing);
const heading = "text-2xl font-semibold tracking-tight sm:text-3xl";

export function AchievementsSection() {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? awards : awards.slice(0, 2);
  return (
    <div className="border-t border-[#1C1E24]">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-6 sm:py-20 lg:grid-cols-2">
        <section id="achievements" aria-labelledby="achievements-title" className="min-w-0 scroll-mt-20">
          <h2 id="achievements-title" className={heading}>Achievements &amp; competitions</h2>
          <ul id="achievements-list" className="mt-6 space-y-4">
            {visible.map(item => <Highlight key={item.evidenceId} item={item} />)}
          </ul>
          {awards.length > 2 && (
            <button type="button" aria-expanded={expanded} aria-controls="achievements-list"
              onClick={() => {
                if (expanded) document.getElementById("achievements")?.scrollIntoView();
                setExpanded(!expanded);
              }}
              className="btn-press mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#323640] px-4 text-sm font-medium hover:border-[#D2B48C]">
              {expanded ? "Show less" : `Show ${awards.length - 2} more achievements`}
              <ChevronDown aria-hidden="true" size={16} className={expanded ? "rotate-180" : ""} />
            </button>
          )}
        </section>
        <section id="publications" aria-labelledby="publications-title" className="min-w-0 scroll-mt-20 lg:border-l lg:border-[#292A2E] lg:pl-8">
          <h2 id="publications-title" className={heading}>Publications &amp; research</h2>
          <ul className="mt-6 space-y-4">
            {publications.map(item => <Highlight key={item.evidenceId} item={item} />)}
          </ul>
        </section>
      </div>
    </div>
  );
}
