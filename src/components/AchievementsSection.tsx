"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ACHIEVEMENTS, type AchievementItem } from "@/data/portfolio";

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
    adapter: [["/achievements/adapter-pattern-excerpt.pdf", "Read the UML excerpt (PDF)"]],
    farmasight: [["/achievements/farmasight-certificate.pdf", "View Top 10 certificate (PDF)"]],
    narasi: [
      ["/achievements/narasi-essay.pdf", "Read the essay (PDF, Indonesian)"],
      ["/achievements/narasi-ranking.pdf", "View final ranking (PDF)"],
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

export function AchievementsSection() {
  const [expanded, setExpanded] = useState(false);
  const previewCount = 3;
  const visible = expanded ? ACHIEVEMENTS : ACHIEVEMENTS.slice(0, previewCount);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-title"
      className="scroll-mt-16 border-t border-[#1C1E24] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <h2
          id="achievements-title"
          className="mb-7 text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Achievements &amp; publications
        </h2>
        <ul
          id="achievements-list"
          className="divide-y divide-[#303239] border-y border-[#303239]"
        >
          {visible.map((item) => (
            <li
              key={item.evidenceId}
              className="grid gap-3 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8 sm:py-8"
            >
              <div className="flex items-baseline gap-3 sm:block">
                <p className="font-medium text-[#D2B48C]">{item.category}</p>
                <p className="font-mono text-xs text-[#A4A7AE] sm:mt-2">{item.date}</p>
              </div>
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="max-w-[40ch] text-xl font-semibold leading-tight tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#B4B7BE] sm:text-base">
                    {item.description}
                  </p>
                  {item.status && (
                    <p className="mt-2 text-sm text-[#D2B48C]">{item.status}</p>
                  )}
                  <AchievementEvidence evidenceId={item.evidenceId} />
                </div>
                {item.evidenceId === "adapter" && (
                  <img
                    src="/achievements/adapter-cover.webp"
                    alt="Cover of Ibra Khalid Londang’s book, Desain Pattern — Adapter"
                    loading="lazy"
                    width="328"
                    height="464"
                    className="mt-1 h-auto w-[4.5rem] shrink-0 rounded-sm sm:w-[6.5rem]"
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
                      className="h-auto w-[4.5rem] rounded-sm sm:w-[6.5rem]"
                    />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>

        {ACHIEVEMENTS.length > previewCount && (
          <div className="mt-6 flex items-center justify-between pt-2">
            <span aria-live="polite" className="text-sm text-[#8C919B]">
              {visible.length} of {ACHIEVEMENTS.length} highlights
            </span>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls="achievements-list"
              onClick={() => setExpanded((prev) => !prev)}
              className="btn-press min-h-11 rounded-lg border border-[#323640] bg-[#0B0C0F] px-4 text-sm font-medium text-[#F7F6F2] hover:border-[#D2B48C]"
            >
              {expanded ? "Show less" : "Show more"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
