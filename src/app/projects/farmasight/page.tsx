import { ProjectTechnologies } from "@/components/ProjectTechnologies";
import { PROJECTS } from "@/data/portfolio";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { PrototypeScreens } from "./PrototypeScreens";

const title = "FarmaSight · Pharmacy stock planning | Ibra Khalid Londang";
const description = "A Health track Top 10 hackathon project. I wrote the proposal and designed a pharmacy stock planning prototype, with field data for five medicines and synthetic inventory for the demo.";
const cover = "/projects/farmasight-cover.webp";
const caseUrl = "https://ibrakhalid.dev/projects/farmasight/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: caseUrl },
  openGraph: {
    type: "article",
    title,
    description,
    url: caseUrl,
    images: [{
      url: "https://ibrakhalid.dev" + cover,
      width: 1600,
      height: 1000,
      alt: "FarmaSight’s demand chart and suggested order in a simulated pharmacy inventory",
    }],
  },
};

const action = "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#D2B48C] hover:underline";

export default function FarmaSightCaseStudy() {
  const demoUrl = PROJECTS.find((project) => project.id === "farmasight")?.liveUrl;

  return (
    <main className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 lg:px-10">
      <nav aria-label="Portfolio" className="border-b border-[#303239] py-3">
        <Link href="/#projects" className={action}>
          <ArrowLeft size={17} aria-hidden="true" /> Back to projects
        </Link>
      </nav>
      <article>
        <header className="grid items-center gap-7 py-9 sm:py-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
          <div>
            <p className="font-mono text-xs text-[#D2B48C]">Play IT! PLUS Hackathon Deeptech · 2026</p>
            <h1 className="mt-3 text-5xl font-semibold tracking-[-0.06em] sm:text-7xl">FarmaSight</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#D1D3D7]">
              Which medicine might run out first, and how much should the pharmacy order?
              I designed a prototype that lets clinic pharmacy staff follow a stock warning
              back to the usage history and decide what to order.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              {demoUrl && (
                <a href={demoUrl} target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#F7F6F2] px-4 text-sm font-semibold text-[#050506] hover:bg-[#D2B48C]">
                  Try live demo <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              <a href="#prototype" className={action}>
                View prototype <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
            <p className="mt-2 text-sm text-[#B4B7BE]">The demo opens in Indonesian with sample data. Changes are temporary.</p>
          </div>
          <a href={cover} className="block rounded-xl" aria-label="Open the FarmaSight cover at full size">
            <img src={cover} width={1600} height={1000} fetchPriority="high"
              alt="FarmaSight’s demand chart and reorder controls, displayed beside medicine blister packs"
              className="h-auto w-full rounded-xl border border-[#38443D]" />
          </a>
        </header>

        <section aria-labelledby="role" className="grid items-start gap-7 border-t border-[#303239] py-9 sm:py-12 md:grid-cols-2 md:gap-14">
          <div>
            <h2 id="role" className="text-3xl font-semibold tracking-tight">My role on the team</h2>
            <p className="mt-4 leading-relaxed text-[#C3C5CA]">
              We came up with the idea together. I wrote the competition proposal and designed
              the UI/UX prototype in Figma. My teammate led data collection during our visits
              to health facilities.
            </p>
            <a className={action} href="/achievements/farmasight-prototype.pdf">
              View original prototype screens (PDF) <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Designing the reorder decision</h2>
            <p className="mt-4 leading-relaxed text-[#C3C5CA]">
              Seeing a stock warning, an officer still needs to know why a particular quantity is suggested.
              I placed recent usage, projected demand and safety stock alongside the suggested
              order. The officer can check the reasoning, change the quantity or dismiss the
              suggestion before making a decision.
            </p>
          </div>
        </section>

        <PrototypeScreens />

        <section aria-labelledby="fieldwork" className="grid items-start gap-8 border-t border-[#303239] py-10 sm:py-14 md:grid-cols-[1.2fr_0.8fr] md:gap-14">
          <div>
            <h2 id="fieldwork" className="text-3xl font-semibold tracking-tight">What we learned from five medicines</h2>
            <div className="mt-4 space-y-3 leading-relaxed text-[#C3C5CA]">
              <p>
                We visited several health facilities asking only for medicine inventory data.
                Patient information was outside the scope of our request. Several facilities
                were concerned about sharing operational records, and across our visits we
                obtained stock data for just five medicines.
              </p>
              <p>
                That gave us too little history to validate forecasts across clinics. We used
                synthetic records to show how the dashboard would work. A field trial would
                still need a partner pharmacy able to share a longer inventory history.
              </p>
            </div>
          </div>
          <aside className="rounded-xl border border-[#34443D] bg-[#101B16] p-6 sm:p-7" aria-labelledby="result">
            <p className="font-mono text-xs text-[#AFC7BA]">Health track · Stage 2</p>
            <h2 id="result" className="mt-2 text-3xl font-semibold tracking-tight">Top 10 finalist</h2>
            <p className="mt-3 leading-relaxed text-[#CBD6CE]">
              Our run at Politeknik Negeri Malang ended at Stage 2, before the final round.
              In our own assessment, limited field data made it harder to show how the
              forecasts would perform in a working pharmacy.
            </p>
            <a href="/achievements/farmasight-certificate.pdf" className={`mt-2 ${action}`}>
              View finalist certificate (PDF) <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </aside>
        </section>
        <ProjectTechnologies id="farmasight" />
      </article>
    </main>
  );
}
