import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectTechnologies } from "@/components/ProjectTechnologies";
import { MESUJI_CERTIFICATE, PROFILE, PROJECTS } from "@/data/portfolio";
import { DashboardTour } from "./DashboardTour";

const project = PROJECTS.find(({ id }) => id === "paradoks-mesuji")!;
const canonical = PROFILE.website + project.caseStudyUrl;
const title = `${project.title} · Education inequality in Lampung | ${PROFILE.name}`;

export const metadata: Metadata = {
  title,
  description: project.summary,
  alternates: { canonical },
  openGraph: {
    type: "article",
    url: canonical,
    title,
    description: project.summary,
    images: [{ url: PROFILE.website + project.image, width: 1280, height: 800, alt: project.imageAlt }],
  },
};

export default function ParadoksMesujiCaseStudy() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 lg:px-10">
      <nav aria-label="Portfolio" className="border-b border-[#303239] py-3">
        <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm text-[#D2B48C] hover:text-white">
          <ArrowLeft size={17} aria-hidden="true" /> Back to projects
        </Link>
      </nav>
      <article>
        <header className="grid items-center gap-7 py-10 lg:grid-cols-[2fr_3fr] lg:py-14">
          <div>
            <p className="font-mono text-xs text-[#D2B48C]">{project.scope} · {project.period}</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">{project.title}</h1>
            <p className="mt-5 leading-relaxed text-[#C2C4C9]">{project.summary}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold">
              <a href="#dashboard-tour" className="inline-flex min-h-11 items-center rounded-lg bg-[#F7F6F2] px-4 text-[#050506] hover:bg-[#D2B48C]">
                Take the tour
              </a>
              <a href={project.liveUrl} className="inline-flex min-h-11 items-center gap-2 text-[#D2B48C] hover:text-white">
                Open dashboard <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={project.repoUrl} className="inline-flex min-h-11 items-center gap-2 text-[#D2B48C] hover:text-white">
                View source <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <a href={project.liveUrl}>
            <img src="/projects/paradoks-mesuji-dashboard.webp" width={1680} height={876}
              alt="Open the dashboard to explore Lampung’s schooling map and trends for 2015 to 2026"
              className="w-full rounded-xl" />
          </a>
        </header>
        <ul className="grid gap-3 border-y border-[#303239] py-5 font-medium text-[#D2B48C] sm:grid-cols-3 sm:text-center">
          {project.metrics?.map(metric => <li key={metric}>{metric}</li>)}
        </ul>
        <DashboardTour liveUrl={project.liveUrl!} />
        <section className="grid gap-6 border-b border-[#303239] py-10 lg:grid-cols-[2fr_3fr]">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">My role in the final</h2>
            <p className="mt-3 text-sm text-[#D2B48C]">AI &amp; Coding Dashboard Challenge 2026</p>
            <a href={MESUJI_CERTIFICATE} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#D2B48C] hover:underline">
              View finalist certificate (PDF, Indonesian) <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="space-y-4 leading-relaxed text-[#C2C4C9]">
            <p>Amirullah, Imam Nawawi and I represented Politeknik Negeri Lhokseumawe as Team KomitPNL. Our education dashboard reached the Top 7 in the student competition hosted by UIN Raden Intan Lampung.</p>
            <p>I prepared the part of our final presentation on education gaps and correlations. I focused on why counting schools per resident gives a different picture from mapping how closely schools are spaced.</p>
          </div>
        </section>
        <section className="grid gap-6 py-10 lg:grid-cols-[2fr_3fr]">
          <h2 className="max-w-sm text-3xl font-semibold tracking-tight">How many schools are within reach?</h2>
          <div className="space-y-4 leading-relaxed text-[#C2C4C9]">
            <p>In 2025, adults in Mesuji averaged 7.30 years of schooling, compared with 11.19 in Metro. Counting schools per resident made that gap hard to explain.</p>
            <p>Mesuji had 35 general and vocational upper secondary schools. That put it second in Lampung per 100,000 residents, but third from the bottom per 100 km².</p>
            <p>Across all 15 regions, expected years of schooling correlated more strongly with schools per area (Spearman’s ρ = 0.89) than with schools per resident (ρ = 0.11). Excluding the two cities, the correlation with schools per area remained strong (ρ = 0.84).</p>
            <p>School density gives us a reason to investigate access. We would need travel times and routes to assess the journeys students actually make. Our team proposed looking at transport support and boarding options for students in remote settlements.</p>
          </div>
        </section>
        <section className="grid gap-6 border-t border-[#303239] py-9 lg:grid-cols-[2fr_3fr]">
          <h2 className="text-3xl font-semibold tracking-tight">From BPS data to maps</h2>
          <div className="space-y-4 leading-relaxed text-[#C2C4C9]">
            <p>Our Python pipeline joined Statistics Indonesia (BPS) datasets by region code and left missing values blank. We used geoBoundaries administrative boundaries to calculate area and draw the Lampung map.</p>
            <p>We compared K-means and Ward’s hierarchical clustering on eight standardized indicators, testing three, four and five groups. Mesuji, Way Kanan, Tulang Bawang and Tulang Bawang Barat stayed together in all six runs.</p>
            <p>The three-group model had a silhouette score of 0.25, indicating overlap between groups. We used it to suggest regional priorities and kept individual rankings visible so readers could check differences within a group.</p>
            <p>We exported the results as JSON and validated the files with Zod at build time. The static Next.js site renders maps and charts with Apache ECharts. Readers can share a filtered view through its URL without rerunning the Python analysis.</p>
            <a href={project.liveUrl + "tentang/"} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#D2B48C] hover:underline">
              View sources and download data <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>
        <ProjectTechnologies id={project.id} />
      </article>
    </main>
  );
}
