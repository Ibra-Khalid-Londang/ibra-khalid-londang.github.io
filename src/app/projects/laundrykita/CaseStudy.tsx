"use client";

import { useLanguage } from "@/components/Preferences";
import { ImageLink } from "@/components/ImageLink";
import { PROJECTS } from "@/data/portfolio";
import { CaseNavigation, CaseFooter } from "@/components/CaseNavigation";
import { ArrowUpRight } from "lucide-react";
import { ProjectTechnologies } from "@/components/ProjectTechnologies";

const slides = [
  {
    "src": "/laundrykita/penjemputan.webp",
    "caption": "The booking form displays the service rate and the fee for the selected pickup area."
  },
  {
    "src": "/laundrykita/detail-pesanan.webp",
    "caption": "Order LK-2612-0096 shows the recorded weight, total bill, washing stage and payment status."
  },
  {
    "src": "/laundrykita/laporan-bulanan.webp",
    "caption": "The December report shows how much of the money received came from each service. All figures are demo data."
  },
  {
    "src": "/laundrykita/beranda.webp",
    "caption": "Customers in Buket Rata and nearby areas can compare four services and their rates."
  },
  {
    "src": "/laundrykita/ringkasan-loket.webp",
    "caption": "The counter dashboard shows pickup requests, work in progress and order volume over 30 days."
  },
  {
    "src": "/laundrykita/daftar-pesanan.webp",
    "caption": "Staff can find an order by customer or order number and filter by washing stage."
  },
  {
    "src": "/laundrykita/beranda-mobile.webp",
    "caption": "Booking from a phone."
  },
  {
    "src": "/laundrykita/loket-mobile.webp",
    "caption": "The staff counter on mobile."
  }
];

function Screenshot({ slide, width = 1440, height = 960 }: {
  slide: typeof slides[number]; width?: number; height?: number;
}) {
  const { t } = useLanguage();
  const { src: path, caption } = slide;
  return (
    <figure>
      <ImageLink slides={slides} href={path} aria-label={t("Open full size") + " · " + t(caption)} className="group block rounded-lg">
        <img src={path} width={width} height={height} alt={t(caption)} loading="lazy" className="mx-auto block h-auto max-h-[34rem] max-w-full rounded-lg border border-rule group-hover:border-accent" />
      </ImageLink>
      <figcaption className="mt-2 text-sm leading-relaxed text-copy">{t(caption)}</figcaption>
    </figure>
  );
}

export default function LaundryKitaPage({ cover }: { cover: string }) {
  const { t } = useLanguage();
  const demoUrl = PROJECTS.find((project) => project.id === "laundry")?.liveUrl;
  return (
    <main className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 lg:px-10">
      <CaseNavigation id="laundry" />
      <article>
        <header className="grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h1 className="mt-3 text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">LaundryKita</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-copy">{t("When a customer books a laundry pickup, they know their address. The weight of the wash is still a guess. I built LaundryKita around that gap for the neighborhoods near Politeknik Negeri Lhokseumawe.")}</p>
            {demoUrl && (
              <a href={demoUrl} target="_blank" rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-canvas hover:bg-accent">
                {t("Try live demo")} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <p className="mt-3 max-w-md leading-relaxed text-copy">{t("One order number connects the pickup request, the staff’s weigh-in and the customer’s receipt. I revisited this project to bring both sides of the counter into one workflow.")}</p>
          </div>
          <ImageLink href={cover} aria-label={t("Open the LaundryKita cover at full size")}>
            <img src={cover} width={1600} height={1000} fetchPriority="high" alt={t("The desktop laundry service menu beside a mobile view of the staff counter")} className="w-full rounded-xl" />
          </ImageLink>
        </header>
        <section className="grid items-start gap-6 border-t border-rule py-9 md:grid-cols-[0.78fr_1.22fr] md:gap-10">
          <div>
            <h2 className="text-2xl font-semibold">{t("What can a customer know before pickup?")}</h2>
            <p className="mt-3 leading-relaxed text-copy">{t("Customers choose a service priced by weight or by piece, then select their pickup area. In the example shown, wash-and-fold costs Rp4,000 per kilogram and pickup in Blang Punteut costs Rp3,000. The form shows the pickup fee before the customer submits their address.")}</p>
          </div>
          <Screenshot slide={slides[0]} width={1280} height={715} />
        </section>
        <section className="grid items-start gap-6 border-t border-rule py-9 md:grid-cols-[0.78fr_1.22fr] md:gap-10">
          <div>
            <h2 className="text-2xl font-semibold">{t("One order at the counter")}</h2>
            <p className="mt-3 leading-relaxed text-copy">{t("When the laundry arrives, staff open the existing order and enter its weight or item count. The bill uses the rate saved at booking. In this counter example, 4.5 kg at Rp4,000 per kilogram comes to Rp18,000, with no pickup charge.")}</p>
            <p className="mt-3 leading-relaxed text-copy">{t("Washing and payment have separate statuses. The order shown is in the wash and still unpaid. Staff can update its stage, review a transfer receipt, record payment and print the customer’s receipt from this screen.")}</p>
          </div>
          <Screenshot slide={slides[1]} />
        </section>
        <section className="grid items-start gap-6 border-t border-rule py-9 md:grid-cols-[0.78fr_1.22fr] md:gap-10">
          <div>
            <h2 className="text-2xl font-semibold">{t("Closing the month")}</h2>
            <p className="mt-3 leading-relaxed text-copy">{t("The monthly report groups receipts by payment date and separates laundry services from pickup fees. In the December demo, Rp1,056,500 in laundry services and Rp151,000 in pickup fees account for Rp1,207,500 across 30 paid orders. Staff can download the breakdown as a PDF.")}</p>
          </div>
          <Screenshot slide={slides[2]} />
        </section>
        <details className="border-y border-rule py-5">
          <summary className="cursor-pointer py-2 text-lg font-semibold text-accent">{t("More screens from the customer and staff workflows")}</summary>
          <div className="mt-5 grid gap-x-6 gap-y-8 sm:grid-cols-2">
            <Screenshot slide={slides[3]} />
            <Screenshot slide={slides[4]} />
            <Screenshot slide={slides[5]} />
            <div className="grid grid-cols-2 gap-3">
              <Screenshot slide={slides[6]} width={390} height={844} />
              <Screenshot slide={slides[7]} width={390} height={844} />
            </div>
          </div>
        </details>
        <ProjectTechnologies id="laundry" />
      </article>
      <CaseFooter id="laundry" />
    </main>
  );
}
