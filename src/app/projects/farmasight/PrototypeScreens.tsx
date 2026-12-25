"use client";

import { useLanguage } from "@/components/Preferences";
import { ImageLink } from "@/components/ImageLink";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const screens = [
  { file: "stock-overview", label: "Stock overview", width: 1918, height: 1066,
    caption: "The overview flags medicines that need attention and links each warning to a review. Its 15 medicines belong to the demo inventory." },
  { file: "stockout-risk", label: "Stockout risk", width: 1918, height: 1071,
    caption: "A pharmacy officer can scan the estimated time to stockout and open a medicine for a closer look." },
  { file: "medicine-list", label: "Medicine list", width: 1140, height: 1012,
    caption: "The last row shows how the design handles a new medicine with too little history. Its estimate is left open and the officer is prompted to review the data." },
  { file: "reorder-review", label: "Reorder review", width: 1918, height: 1069,
    caption: "The sample paracetamol order brings the demand chart, safety stock and proposed quantity together. The officer can accept, edit or dismiss the suggestion." },
  { file: "weather-alert", label: "Weather alert", width: 1918, height: 1068,
    caption: "A simulated weather alert prompts a check of seasonal stock. The screen identifies BMKG as a planned data source. The prototype has no live weather feed." },
  { file: "related-stock", label: "Related medicines", width: 1918, height: 1066,
    caption: "Patterns in synthetic transactions help the officer find other medicines whose stock may also need checking." },
  { file: "impact-simulation", label: "Impact simulation", width: 1918, height: 1062,
    caption: "The prototype compares ordering approaches using a synthetic inventory. The proposal targets and simulated outcomes are both labelled on the screen." },
  { file: "backtest", label: "Backtest results", width: 1377, height: 865,
    caption: "The evaluation table shows which targets were met in the simulation and which still require a field test. Measuring order preparation time would require working with pharmacy staff." },
];

const gallery = screens.map(item => ({ src: "/farmasight/" + item.file + ".webp", caption: item.caption }));

export function PrototypeScreens() {
  const { t } = useLanguage();
  const [selectedFile, setSelectedFile] = useState(screens[0].file);
  const selected = screens.find((screen) => screen.file === selectedFile) ?? screens[0];
  const imagePath = `/farmasight/${selected.file}.webp`;

  return (
    <section id="prototype" aria-labelledby="prototype-title" className="scroll-mt-5 border-t border-rule py-10 sm:py-12">
      <h2 id="prototype-title" className="text-3xl font-semibold tracking-tight">{t("Inside the prototype")}</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-copy">
        {t("Follow a medicine from the stock overview to an order decision. The dashboard uses synthetic data to demonstrate the workflow.")}
      </p>
      <label htmlFor="farmasight-screen" className="mt-5 block text-sm font-medium sm:hidden">{t("Choose a screen")}</label>
      <select id="farmasight-screen" value={selected.file} onChange={(event) => setSelectedFile(event.target.value)}
        className="mt-2 min-h-11 w-full rounded-lg border border-rule bg-raised px-3 sm:hidden">
        {screens.map((screen) => <option key={screen.file} value={screen.file}>{t(screen.label)}</option>)}
      </select>
      <div className="mt-6 hidden flex-wrap gap-2 sm:flex" role="group" aria-label={t("Dashboard screens")}>
        {screens.map((screen) => (
          <button key={screen.file} type="button" aria-pressed={screen.file === selectedFile}
            aria-controls="dashboard-preview" onClick={() => setSelectedFile(screen.file)}
            className="min-h-11 rounded-lg border border-rule px-3 text-sm text-copy hover:border-sage aria-pressed:border-[#BFD7C6] aria-pressed:bg-[#BFD7C6] aria-pressed:text-[#10241B]">
            {t(screen.label)}
          </button>
        ))}
      </div>
      <figure id="dashboard-preview" className="mt-4">
        <ImageLink slides={gallery} href={imagePath} aria-label={t("Open full size") + " · " + t(selected.label)}
          className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-rule bg-mint sm:aspect-[16/9]">
          <img src={imagePath} alt={t(selected.label) + " " + t("in the FarmaSight dashboard prototype")}
            width={selected.width} height={selected.height} className="h-full w-full object-contain" />
        </ImageLink>
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6">
          <p aria-live="polite" className="max-w-[48rem] text-sm leading-relaxed text-copy">{t(selected.caption)}</p>
          <ImageLink slides={gallery} href={imagePath} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-accent hover:underline">
            {t("Open full size")} <ArrowUpRight size={15} aria-hidden="true" />
          </ImageLink>
        </figcaption>
      </figure>
    </section>
  );
}
