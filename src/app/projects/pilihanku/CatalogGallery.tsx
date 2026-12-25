"use client";

import { useLanguage } from "@/components/Preferences";
import { ImageLink } from "@/components/ImageLink";
import { useState } from "react";

const screens = [
  { file: "catalog", name: "Public catalog", caption: "A single public page brings together product photos, search and category filters." },
  { file: "mobile-catalog", name: "Mobile catalog", caption: "On a phone, category filters wrap above the two-column product grid." },
  { file: "clothing", name: "Clothing", caption: "Choosing Baju narrows the collection to nine clothing recommendations." },
  { file: "electronics", name: "Electronics", caption: "The electronics collection contains 14 products, each linked to its marketplace listing." },
  { file: "dashboard", name: "Click dashboard", caption: "The dashboard combines a seven-day trend with monthly rankings and links awaiting review." },
  { file: "mobile-dashboard", name: "Mobile dashboard", caption: "The mobile dashboard puts the catalog totals and seven-day chart above the monthly product ranking." },
  { file: "products", name: "Manage products", caption: "The affiliate can search listings, check their click counts, edit a marketplace link or remove a product." },
  { file: "categories", name: "Manage categories", caption: "Each category has its own catalog address and a count of its assigned products." },
  { file: "report", name: "Performance report", caption: "The report view shows the full product breakdown alongside the current month’s ranking and PDF export." },
];

const gallery = screens.map(item => ({ src: "/pilihanku/" + item.file + ".webp", caption: item.caption }));

export function CatalogGallery() {
  const { t } = useLanguage();
  const [file, setFile] = useState(screens[0].file);
  const screen = screens.find((item) => item.file === file) ?? screens[0];
  const path = "/pilihanku/" + screen.file + ".webp";
  return (
    <section className="border-t border-rule py-9" aria-labelledby="screens">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <h2 id="screens" className="text-2xl font-semibold">{t("Inside PilihanKu")}</h2>
        <label className="flex flex-wrap items-center gap-2 text-sm text-copy">{t("Choose a screen")}
          <select value={file} onChange={(event) => setFile(event.target.value)} className="min-h-11 rounded-lg border border-rule bg-raised px-3">
            {screens.map((item) => <option key={item.file} value={item.file}>{t(item.name)}</option>)}
          </select>
        </label>
      </div>
      <figure>
        <ImageLink slides={gallery} href={path} aria-label={t("Open full size") + " · " + t(screen.name)} className="flex h-[clamp(18rem,50vw,38rem)] justify-center overflow-hidden rounded-xl border border-rule bg-mint p-2">
          <img src={path} alt={t(screen.name) + " " + t("in") + " PilihanKu"} className="h-full w-full object-contain" />
        </ImageLink>
        <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
          <span aria-live="polite" className="text-copy">{t(screen.caption)}</span>
          <ImageLink slides={gallery} href={path} className="inline-flex min-h-11 items-center text-accent hover:underline">{t("Open full size")}</ImageLink>
        </figcaption>
      </figure>
    </section>
  );
}
