"use client";

import { useLanguage } from "@/components/Preferences";
import { ImageLink } from "./ImageLink";
import { useState } from "react";
import { ArrowUpRight, ChevronDown, Trophy, BookOpen, GraduationCap, FlaskConical } from "lucide-react";
import { ACHIEVEMENTS, MESUJI_CERTIFICATE, type AchievementItem } from "@/data/portfolio";

const evidenceAction =
  "inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-accent underline decoration-accent/45 underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

function AchievementEvidence({ evidenceId, title }: Pick<AchievementItem, "evidenceId" | "title">) {
  const { t } = useLanguage();
  if (evidenceId === "chelution-pkm") return null;
  if (evidenceId === "english-learning") {
    return (
      <details className="group mt-2 max-w-[65ch]">
        <summary className={`${evidenceAction} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
          {t("Read research brief")}
          <ChevronDown aria-hidden="true" size={15} className="group-open:rotate-180" />
        </summary>
        <div className="mt-2 space-y-3 border-l-2 border-rule pl-4 text-sm leading-relaxed text-copy">
          <p>{t("How do students encounter English on TikTok when they study on their own? Our team surveyed 44 students about their viewing habits and asked them to rate features such as captions and exposure to spoken English.")}</p>
          <p>{t("When asked how they found English-learning content, 65.9% said they sometimes watched it when it appeared in their recommended feed. A further 25% said they frequently sought it out.")}</p>
          <p>{t("These figures describe viewing habits in this group. Measuring gains in English proficiency would require a separate language assessment.")}</p>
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
    farmasight: [
      ["/achievements/farmasight-certificate.pdf", "View Top 10 certificate (PDF)"],
      ["/projects/farmasight/", "Explore FarmaSight"],
    ],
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
      {links[evidenceId].map(([href, label]) => {
        if (href.endsWith("-certificate.pdf")) {
          const preview = href.replace(".pdf", ".webp");
          return (
            <div key={href} className="flex w-full flex-wrap items-center gap-x-4">
              <ImageLink href={preview} pdf={href} caption={title} aria-label={t("Preview certificate") + " · " + title}
                className="flex min-h-11 items-center gap-3 py-2 text-sm font-medium text-accent hover:underline">
                <img src={preview} alt="" loading="lazy" width={92} height={65} className="h-16 w-[92px] rounded border border-rule object-contain" />
                {t("Preview certificate")}
              </ImageLink>
              <a href={href} target="_blank" rel="noopener noreferrer" className={evidenceAction} aria-label={t(label)}>
                {t("PDF (Indonesian)")} <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </div>
          );
        }
        return (
          <a key={href} className={evidenceAction} href={href}>
            {t(label)}<ArrowUpRight aria-hidden="true" size={15} />
          </a>
        );
      })}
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
  const { t } = useLanguage();
  const Icon = marks[item.category];
  return (
    <li className="rounded-xl bg-raised p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className={item.distinction ? "inline-flex items-center gap-2 rounded-md bg-tint px-2.5 py-1 text-sm font-semibold text-accent" : "flex items-center gap-2 text-sm font-medium text-accent"}>
          <Icon size={18} aria-hidden="true" /> {t(item.distinction ?? item.category)}
        </span>
        <span className="text-xs text-muted">{t(item.date)}</span>
      </div>
      <div className="mt-3 flex items-start gap-3 sm:gap-4">
        <div className="min-w-0">
          <h3 className="text-xl font-semibold tracking-tight">{t(item.title)}</h3>
          {item.organizer && <p className="mt-1 text-sm text-muted">{t(item.organizer)}</p>}
          <p className="mt-2 text-sm leading-relaxed text-copy">{t(item.description)}</p>
        </div>
        {item.evidenceId === "adapter" && (
          <img
            src="/achievements/adapter-cover.webp"
            alt={t("Cover of Ibra Khalid Londang’s book, Desain Pattern · Adapter")}
            loading="lazy"
            width="328"
            height="464"
            className="mt-1 h-auto w-14 shrink-0 rounded-sm sm:w-16"
          />
        )}
        {item.evidenceId === "sentra" && (
          <ImageLink
            href="/achievements/sentra-schedule.webp"
            aria-label={t("Open SENTRA’s schedule conflict screen")}
            className="mt-1 shrink-0 self-start rounded-sm"
          >
            <img
              src="/achievements/sentra-schedule.webp"
              alt={t("Schedule conflict warning in the SENTRA student prototype")}
              loading="lazy"
              width="312"
              height="675"
              className="h-auto w-14 rounded-sm sm:w-16"
            />
          </ImageLink>
        )}

      </div>
      {item.status && <p className="mt-2 text-xs leading-relaxed text-accent">{t(item.status)}</p>}
      <AchievementEvidence evidenceId={item.evidenceId} title={t(item.title)} />
    </li>
  );
}

const awards = ACHIEVEMENTS.filter(item => !writing(item));
const publications = ACHIEVEMENTS.filter(writing);
const heading = "text-2xl font-semibold tracking-tight sm:text-3xl";

export function AchievementsSection() {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? awards : awards.slice(0, 2);
  return (
    <div className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-6 sm:py-20 lg:grid-cols-2">
        <section id="achievements" aria-labelledby="achievements-title" className="min-w-0 scroll-mt-20">
          <h2 id="achievements-title" className={heading}>{t("Achievements & competitions")}</h2>
          <ul id="achievements-list" className="mt-6 space-y-4">
            {visible.map(item => <Highlight key={item.evidenceId} item={item} />)}
          </ul>
          {awards.length > 2 && (
            <button type="button" aria-expanded={expanded} aria-controls="achievements-list"
              onClick={() => {
                if (expanded) document.getElementById("achievements")?.scrollIntoView();
                setExpanded(!expanded);
              }}
              className="btn-press mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg border border-rule px-4 text-sm font-medium hover:border-accent">
              {expanded ? t("Show less") : t("Show {count} more achievements", { count: awards.length - 2 })}
              <ChevronDown aria-hidden="true" size={16} className={expanded ? "rotate-180" : ""} />
            </button>
          )}
        </section>
        <section id="publications" aria-labelledby="publications-title" className="min-w-0 scroll-mt-20 lg:border-l lg:border-line lg:pl-8">
          <h2 id="publications-title" className={heading}>{t("Publications & research")}</h2>
          <ul className="mt-6 space-y-4">
            {publications.map(item => <Highlight key={item.evidenceId} item={item} />)}
          </ul>
        </section>
      </div>
    </div>
  );
}
