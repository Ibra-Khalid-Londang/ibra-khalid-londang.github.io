import type { Metadata } from "next";
import { PROJECTS } from "@/data/portfolio";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectTechnologies } from "@/components/ProjectTechnologies";

const url = "https://ibrakhalid.dev/projects/laundrykita/";
const cover = "/projects/laundrykita-cover.webp";
const title = "LaundryKita · Laundry pickup and billing | Ibra Khalid Londang";
const description = "A semester-three web project for laundry pickup around Politeknik Negeri Lhokseumawe, from booking and weighing to receipts and monthly reporting.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, images: [{ url: "https://ibrakhalid.dev" + cover, width: 1600, height: 1000, alt: "LaundryKita customer and staff screens" }] },
};

function Screenshot({ file, caption, width = 1440, height = 960 }: {
  file: string; caption: string; width?: number; height?: number;
}) {
  const path = "/laundrykita/" + file + ".webp";
  return (
    <figure>
      <a href={path} aria-label={`View full size: ${caption}`} className="group block rounded-lg">
        <img src={path} width={width} height={height} alt={caption} loading="lazy" className="mx-auto block h-auto max-h-[34rem] max-w-full rounded-lg border border-[#383C42] group-hover:border-[#D2B48C]" />
      </a>
      <figcaption className="mt-2 text-sm leading-relaxed text-[#BEC3CA]">{caption}</figcaption>
    </figure>
  );
}

export default function LaundryKitaPage() {
  const demoUrl = PROJECTS.find((project) => project.id === "laundry")?.liveUrl;
  return (
    <main className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 lg:px-10">
      <nav aria-label="Portfolio" className="border-b border-[#303239] py-3">
        <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#D2B48C] hover:underline"><ArrowLeft size={17} aria-hidden="true" /> Back to projects</Link>
      </nav>
      <article>
        <header className="grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-mono text-xs text-[#D2B48C]">Web development · Semester 3</p>
            <h1 className="mt-3 text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">LaundryKita</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#D1D3D7]">When a customer books a laundry pickup, they know their address. The weight of the wash is still a guess. I built LaundryKita around that gap for the neighborhoods near Politeknik Negeri Lhokseumawe.</p>
            {demoUrl && (
              <a href={demoUrl} target="_blank" rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#F7F6F2] px-4 text-sm font-semibold text-[#050506] hover:bg-[#D2B48C]">
                Try live demo <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <p className="mt-3 max-w-md leading-relaxed text-[#C3C5CA]">One order number connects the pickup request, the staff’s weigh-in and the customer’s receipt. I revisited this third-semester project to bring both sides of the counter into one workflow.</p>
          </div>
          <a href={cover} aria-label="Open the LaundryKita cover at full size">
            <img src={cover} width={1600} height={1000} fetchPriority="high" alt="The desktop laundry service menu beside a mobile view of the staff counter" className="w-full rounded-xl" />
          </a>
        </header>
        <section className="grid items-start gap-6 border-t border-[#303239] py-9 md:grid-cols-[0.78fr_1.22fr] md:gap-10">
          <div>
            <h2 className="text-2xl font-semibold">What can a customer know before pickup?</h2>
            <p className="mt-3 leading-relaxed text-[#C3C5CA]">Customers choose a service priced by weight or by piece, then select their pickup area. In the example shown, wash-and-fold costs Rp4,000 per kilogram and pickup in Blang Punteut costs Rp3,000. The form shows the pickup fee before the customer submits their address.</p>
          </div>
          <Screenshot file="penjemputan" width={1280} height={715} caption="The booking form displays the service rate and the fee for the selected pickup area." />
        </section>
        <section className="grid items-start gap-6 border-t border-[#303239] py-9 md:grid-cols-[0.78fr_1.22fr] md:gap-10">
          <div>
            <h2 className="text-2xl font-semibold">One order at the counter</h2>
            <p className="mt-3 leading-relaxed text-[#C3C5CA]">When the laundry arrives, staff open the existing order and enter its weight or item count. The bill uses the rate saved at booking. In this counter example, 4.5 kg at Rp4,000 per kilogram comes to Rp18,000, with no pickup charge.</p>
            <p className="mt-3 leading-relaxed text-[#C3C5CA]">Washing and payment have separate statuses. The order shown is in the wash and still unpaid. Staff can update its stage, review a transfer receipt, record payment and print the customer’s receipt from this screen.</p>
          </div>
          <Screenshot file="detail-pesanan" caption="Order LK-2612-0096 shows the recorded weight, total bill, washing stage and payment status." />
        </section>
        <section className="grid items-start gap-6 border-t border-[#303239] py-9 md:grid-cols-[0.78fr_1.22fr] md:gap-10">
          <div>
            <h2 className="text-2xl font-semibold">Closing the month</h2>
            <p className="mt-3 leading-relaxed text-[#C3C5CA]">The monthly report groups receipts by payment date and separates laundry services from pickup fees. In the December demo, Rp1,056,500 in laundry services and Rp151,000 in pickup fees account for Rp1,207,500 across 30 paid orders. Staff can download the breakdown as a PDF.</p>
          </div>
          <Screenshot file="laporan-bulanan" caption="The December report shows how much of the money received came from each service. All figures are demo data." />
        </section>
        <details className="border-y border-[#303239] py-5">
          <summary className="cursor-pointer py-2 text-lg font-semibold text-[#D2B48C]">More screens from the customer and staff workflows</summary>
          <div className="mt-5 grid gap-x-6 gap-y-8 sm:grid-cols-2">
            <Screenshot file="beranda" caption="Customers in Buket Rata and nearby areas can compare four services and their rates." />
            <Screenshot file="ringkasan-loket" caption="The counter dashboard shows pickup requests, work in progress and order volume over 30 days." />
            <Screenshot file="daftar-pesanan" caption="Staff can find an order by customer or order number and filter by washing stage." />
            <div className="grid grid-cols-2 gap-3">
              <Screenshot file="beranda-mobile" width={390} height={844} caption="Booking from a phone." />
              <Screenshot file="loket-mobile" width={390} height={844} caption="The staff counter on mobile." />
            </div>
          </div>
        </details>
        <ProjectTechnologies id="laundry" />
        <Link href="/projects/pilihanku/" className="inline-flex min-h-11 items-center gap-2 text-sm text-[#D2B48C] hover:underline">Another semester-three project · PilihanKu <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </article>
    </main>
  );
}
