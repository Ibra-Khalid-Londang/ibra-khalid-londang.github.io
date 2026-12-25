"use client";

import { useLanguage } from "@/components/Preferences";
import { ImageLink } from "@/components/ImageLink";
import { useState } from "react";
import { ArrowUpRight, Expand } from "lucide-react";

const pages = [
  {
    id: "problem",
    path: "",
    name: "The education gap",
    intro: "Choose a year, region and indicator to see where schooling outcomes differ and how the gap has changed since 2015.",
    views: [
      { file: "schooling", height: 916, label: "Schooling map", caption: "The map highlights Mesuji in orange. The line chart follows the same region over 12 years alongside the provincial average and the other 14 regions." },
      { file: "expectancy", height: 1084, label: "Expected years", query: "?indikator=hls", caption: "Switching to expected years of schooling shows how long a seven-year-old could stay in school if current enrolment patterns continue. In 2025, Mesuji trailed Metro by three years." },
      { file: "gap", height: 520, label: "Gap over time", caption: "The left chart measures the distance between the highest and lowest averages. The right chart shows how widely all 15 regions vary relative to their mean." },
      { file: "findings", height: 480, label: "Key findings", caption: "The summary separates change across Lampung from Mesuji’s position. The gap in adult schooling narrowed, yet Mesuji ranked last on both schooling measures every year." },
    ],
  },
  {
    id: "paradox",
    path: "paradoks/",
    name: "The Mesuji paradox",
    intro: "Compare Mesuji’s rankings with a scatter plot of all 15 regions. Change the axes to test which indicators move together.",
    views: [
      { file: "poverty", height: 1140, label: "Poverty rate", caption: "Mesuji had the lowest poverty rate at 5.92%. Across the 15 regions, poverty showed almost no rank correlation with expected years of schooling in 2025 (ρ = 0.04)." },
      { file: "density", height: 1140, label: "School density", query: "?x=sekolahPer100km2", caption: "Changing the horizontal axis to upper secondary schools per 100 km² reveals a stronger association (ρ = 0.89). Mesuji sits near the lower left of the plot." },
      { file: "matrix", height: 844, label: "Correlations", caption: "Each square compares a pair of indicators. The two trend charts track how poverty and average years of schooling changed in Mesuji and the province." },
      { file: "hypotheses", height: 540, label: "Hypothesis tests", caption: "The table records the evidence for each of five hypotheses, including the initial assumption about poverty that the data did not support." },
    ],
  },
  {
    id: "typology",
    path: "tipologi/",
    name: "Regional priorities",
    intro: "Explore three groups of regions with similar conditions. Select a region to see its profile and the proposals for its group.",
    views: [
      { file: "mesuji", height: 988, label: "Mesuji profile", caption: "The map places Mesuji in a group with relatively low poverty and many schools per resident, yet low average and expected years of schooling." },
      { file: "way-kanan", height: 988, label: "Way Kanan", query: "?wilayah=1807", caption: "Selecting Way Kanan updates the highlighted boundary and all nine rankings. It shares Mesuji’s group, but adults there averaged 7.91 years of schooling compared with 7.30 in Mesuji." },
      { file: "profiles", height: 560, label: "Group profiles", caption: "The bars show how far each group falls above or below the regional average on eight standardized indicators. The two cities stand out for their population and school density." },
      { file: "actions", height: 1284, label: "Proposals", caption: "Each proposal names an intended decision maker and the finding behind it. For Mesuji’s group, options include school transport support and equivalency programmes for adults." },
    ],
  },
  {
    id: "data",
    path: "tentang/",
    name: "About the data",
    intro: "Trace each indicator to its source, download the cleaned data and review the methods, limitations and use of AI.",
    views: [
      { file: "sources", height: 1020, label: "Sources & CSV", caption: "The dataset covers 15 regions and a provincial total over 12 years. Readers can download the 192-row panel and check which years each BPS publication covers." },
      { file: "definitions", height: 728, label: "Definitions", caption: "The glossary explains how each indicator is calculated, including the difference between schools per 100,000 residents and schools per 100 km²." },
      { file: "methods", height: 960, label: "Methods & limits", caption: "The methods table compares three, four and five clusters. The limitations explain why a small sample and missing travel data call for caution." },
      { file: "disclosure", height: 648, label: "AI disclosure", caption: "The team documented where AI assisted with coding, debugging and drafting. The verification notes explain how we checked figures against source files and pipeline outputs." },
    ],
  },
];

const image = (file: string) => `/paradoks-mesuji/${file}.webp`;
const action = "inline-flex min-h-11 items-center gap-2 text-sm font-medium text-accent hover:underline";

const gallery = pages.flatMap(page => page.views.map(item => ({ src: image(item.file), caption: item.caption })));

export function DashboardTour({ liveUrl }: { liveUrl: string }) {
  const { t } = useLanguage();
  const [selected, setSelected] = useState(pages[0]);
  const [index, setIndex] = useState(0);
  const view = selected.views[index];
  const src = image(view.file);

  function choosePage(page: typeof selected) {
    setSelected(page);
    setIndex(0);
  }

  return (
    <section id="dashboard-tour" aria-labelledby="tour-title" className="scroll-mt-5 border-b border-rule py-10 sm:py-14">
      <h2 id="tour-title" className="text-3xl font-semibold tracking-tight">{t("Inside the dashboard")}</h2>
      <p className="mt-3 text-muted">{t("Explore four pages through 16 views from the live Indonesian dashboard.")}</p>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-9">
        <div>
          <label htmlFor="page-choice" className="block text-sm lg:hidden">{t("Dashboard page")}</label>
          <select id="page-choice" className="mt-2 min-h-11 w-full rounded-lg border border-rule bg-raised px-3 lg:hidden"
            value={selected.id} onChange={(e) => choosePage(pages[e.target.selectedIndex])}>
            {pages.map((page, i) => <option key={page.id} value={page.id}>{i + 1}. {t(page.name)}</option>)}
          </select>
          <div role="group" aria-label={t("Dashboard pages")} className="hidden space-y-2 lg:block">
            {pages.map((page, i) => (
              <button key={page.id} type="button" aria-pressed={page === selected} aria-controls="page-preview"
                onClick={() => choosePage(page)}
                className="flex min-h-12 w-full items-center gap-3 rounded-lg border border-rule px-3 text-left text-sm font-medium text-copy hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-canvas">
                <span className="font-mono text-xs">0{i + 1}</span>{t(page.name)}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-copy">{t(selected.intro)}</p>
          <a className={action} href={liveUrl + selected.path + ("query" in view ? view.query : "")} target="_blank" rel="noopener noreferrer">
            {t("Open live page")} <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="min-w-0" id="page-preview">
          <div role="group" aria-label={t("Views") + " · " + t(selected.name)} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {selected.views.map((item, i) => (
              <button key={item.file} type="button" aria-pressed={i === index} aria-controls="view-preview" onClick={() => setIndex(i)}
                className="flex min-h-11 items-center gap-2 rounded-lg border border-rule p-1.5 text-left text-xs text-copy hover:border-accent aria-pressed:border-accent aria-pressed:bg-tint aria-pressed:text-accent sm:flex-col sm:text-center sm:text-sm">
                <img src={image(item.file)} width={1432} height={item.height} alt="" loading="lazy"
                  className="h-8 w-10 rounded object-cover sm:h-16 sm:w-full" />
                {t(item.label)}
              </button>
            ))}
          </div>
          <figure className="mt-4" id="view-preview">
            <ImageLink slides={gallery} href={src} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in">
              <img src={src} width={1432} height={view.height} alt={t(selected.name) + ", " + t(view.label) + " " + t("in the Paradoks Mesuji dashboard")}
                className="aspect-[16/10] w-full rounded-lg bg-[#FBFAF9] object-contain" />
            </ImageLink>
            <figcaption className="mt-4">
              <p aria-live="polite" aria-atomic="true" className="leading-relaxed text-copy">
                <strong className="font-medium text-ink">{t(view.label)}. </strong>{t(view.caption)}
              </p>
              <div className="mt-1 flex flex-wrap gap-x-5">
                <ImageLink slides={gallery} className={action} href={src} target="_blank" rel="noopener noreferrer">{t("Open full-size screenshot")} <Expand size={15} aria-hidden="true" /></ImageLink>
                <ImageLink caption={t(selected.name)} className={action} href={image(selected.id + "-full")} target="_blank" rel="noopener noreferrer">{t("View entire page")} <ArrowUpRight size={15} aria-hidden="true" /></ImageLink>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
