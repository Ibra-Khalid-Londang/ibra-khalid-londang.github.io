"use client";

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

export function CatalogGallery() {
  const [file, setFile] = useState(screens[0].file);
  const screen = screens.find((item) => item.file === file) ?? screens[0];
  const path = "/pilihanku/" + screen.file + ".webp";
  return (
    <section className="border-t border-[#303239] py-9" aria-labelledby="screens">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <h2 id="screens" className="text-2xl font-semibold">Inside PilihanKu</h2>
        <label className="flex flex-wrap items-center gap-2 text-sm text-[#CDD1D0]">Choose a screen
          <select value={file} onChange={(event) => setFile(event.target.value)} className="min-h-11 rounded-lg border border-[#484C49] bg-[#161918] px-3">
            {screens.map((item) => <option key={item.file} value={item.file}>{item.name}</option>)}
          </select>
        </label>
      </div>
      <figure>
        <a href={path} aria-label={`Open full-size image: ${screen.name}`} className="flex h-[clamp(18rem,50vw,38rem)] justify-center overflow-hidden rounded-xl border border-[#30433E] bg-[#11251F] p-2">
          <img src={path} alt={`${screen.name} in PilihanKu`} className="h-full w-full object-contain" />
        </a>
        <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
          <span aria-live="polite" className="text-[#C3C5CA]">{screen.caption}</span>
          <a href={path} className="inline-flex min-h-11 items-center text-[#D2B48C] hover:underline">Open full size</a>
        </figcaption>
      </figure>
    </section>
  );
}
