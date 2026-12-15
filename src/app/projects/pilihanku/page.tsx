import type { Metadata } from "next";
import { PROJECTS } from "@/data/portfolio";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FileText } from "lucide-react";
import { ProjectTechnologies } from "@/components/ProjectTechnologies";
import { CatalogGallery } from "./CatalogGallery";

const cover = "/projects/pilihanku-cover.webp";
const title = "PilihanKu · Affiliate product catalog | Ibra Khalid Londang";
const description = "A Laravel catalog I built in my third semester. Affiliates share one link, review outbound Shopee clicks and export product performance reports.";
const url = "https://ibrakhalid.dev/projects/pilihanku/";
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, type: "article", url, images: [{ url: "https://ibrakhalid.dev" + cover, width: 1600, height: 1000, alt: "PilihanKu on desktop and mobile" }] },
};

export default function PilihanKuPage() {
  const demoUrl = PROJECTS.find((project) => project.id === "pilihanku")?.liveUrl;
  return (
    <main className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 lg:px-10">
      <nav aria-label="Portfolio" className="border-b border-[#303239] py-3">
        <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#D2B48C] hover:underline">
          <ArrowLeft size={17} aria-hidden="true" /> Back to projects
        </Link>
      </nav>
      <article>
        <header className="grid items-center gap-8 py-10 sm:py-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-mono text-xs text-[#D2B48C]">Individual web project · Semester 3</p>
            <h1 className="mt-3 text-6xl font-semibold tracking-[-0.06em] sm:text-7xl">PilihanKu</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#D1D3D7]">
              I built PilihanKu so an affiliate could share a single catalog link and keep the
              recommendations behind it up to date. The live demo has 24 products across six categories.
              Click a product to see how the report changes.
            </p>
            {demoUrl && (
              <a href={demoUrl} target="_blank" rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#F7F6F2] px-4 text-sm font-semibold text-[#050506] hover:bg-[#D2B48C]">
                Try live demo <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
          <a href={cover} aria-label="Open the PilihanKu cover at full size">
            <img src={cover} width={1600} height={1000} fetchPriority="high" alt="The desktop product catalog beside the mobile click dashboard" className="w-full rounded-xl" />
          </a>
        </header>
        <section aria-labelledby="workflow" className="grid gap-7 border-t border-[#303239] py-9 md:grid-cols-2 md:gap-12">
          <div>
            <h2 id="workflow" className="text-2xl font-semibold">Keeping the catalog current</h2>
            <p className="mt-3 leading-relaxed text-[#C3C5CA]">In the admin panel, the affiliate adds a product photo and marketplace link, assigns a category, and can edit or remove the listing later. Products last updated more than seven days ago appear in a review list, so the affiliate knows which links to check next.</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Following a click to Shopee</h2>
            <p className="mt-3 leading-relaxed text-[#C3C5CA]">When a visitor opens a product, PilihanKu records the click and redirects to Shopee. A seven-day chart shows recent activity. Monthly product and category rankings help the affiliate decide which recommendations to feature next.</p>
          </div>
        </section>
        <CatalogGallery />
        <section className="grid items-start gap-5 border-t border-[#303239] py-9 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">A report the affiliate can keep</h2>
            <p className="mt-3 leading-relaxed text-[#C3C5CA]">The PDF combines the month’s most-clicked products with a catalog-wide table of click totals and update dates.</p>
          </div>
          <div>
            <p className="text-sm leading-relaxed text-[#C3C5CA]">The December 10 demo export records 51 products, six categories and 87 outbound clicks. The dashboard screenshot captures a separate total of 86.</p>
            <a href="/pilihanku/sample-report.pdf" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#D2B48C] hover:underline"><FileText size={16} aria-hidden="true" /> Open sample performance report (PDF)</a>
          </div>
        </section>
        <ProjectTechnologies id="pilihanku" />
      </article>
    </main>
  );
}
