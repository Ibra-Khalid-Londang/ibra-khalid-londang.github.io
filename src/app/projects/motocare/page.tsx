import { ProjectTechnologies } from "@/components/ProjectTechnologies";
import type { Metadata } from "next";
import { PROJECTS } from "@/data/portfolio";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { AppScreens } from "./AppScreens";

const title = "MotoCare · Mobile product design | Ibra Khalid Londang";
const description = "How I helped shape MotoCare and designed the rider experience for a Flutter app combining roadside mechanic requests and everyday motorcycle care in Aceh.";
const caseUrl = "https://ibrakhalid.dev/projects/motocare/";
const cover = "/projects/motocare-cover.webp";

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
      alt: "MotoCare’s home screen and simulated mechanic route",
    }],
  },
};

export default function MotoCareCaseStudy() {
  const demoUrl = PROJECTS.find((project) => project.id === "motocare")?.liveUrl;
  return (
    <main className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 lg:px-10">
      <nav aria-label="Portfolio" className="border-b border-[#303239] py-3">
        <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#D2B48C] hover:text-white">
          <ArrowLeft size={17} aria-hidden="true" /> Back to projects
        </Link>
      </nav>
      <article>
        <header className="grid items-center gap-7 py-9 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-9">
          <div>
            <p className="font-mono text-xs text-[#D2B48C]">Flutter · Team project · 2026</p>
            <h1 className="mt-3 text-6xl font-semibold tracking-[-0.06em] sm:text-7xl">MotoCare</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-[#D1D3D7]">
              A mobile app for motorcycle riders in Lhokseumawe and North Aceh. Riders can request
              a mechanic when their bike breaks down and keep track of maintenance between trips.
            </p>
            {demoUrl && (
              <a href={demoUrl} target="_blank" rel="noopener noreferrer"
                className="mt-5 mr-4 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#F7F6F2] px-4 text-sm font-semibold text-[#050506] hover:bg-[#D2B48C]">
                Try live demo <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <a href="#app-screens" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#D2B48C] hover:underline">
              Explore the app screens <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
          <figure>
            <a href={cover} aria-label="Open the MotoCare project cover at full size" className="block rounded-xl">
              <img src={cover} alt="MotoCare home screen beside the mechanic’s simulated route to a pickup point" fetchPriority="high"
                width={1600} height={1000} className="w-full rounded-xl border border-[#294745]" />
            </a>
            <figcaption className="mt-2 text-xs leading-relaxed text-[#A4A7AE]">
              Home and trip tracking in the Flutter app. Map ©{" "}
              <a href="https://www.openstreetmap.org/copyright" className="underline underline-offset-2">OpenStreetMap contributors</a>.
            </figcaption>
          </figure>
        </header>

        <section aria-labelledby="role-title" className="grid items-start gap-6 border-t border-[#303239] py-10 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-9">
          <div>
            <h2 id="role-title" className="text-3xl font-semibold tracking-tight">My role</h2>
            <p className="mt-4 max-w-prose leading-relaxed text-[#C3C5CA]">
              I helped develop the product idea and designed the rider interface and user flows in Figma.
              I gave roadside help a prominent place on the home screen so a rider with a stalled
              motorcycle could go straight to describing the problem.
            </p>
            <p className="mt-3 max-w-prose leading-relaxed text-[#C3C5CA]">
              Before sending a request, the rider can check the motorcycle, fault description and
              pickup landmark together. For routine care, I grouped service history, costs and
              reminders under the rider’s motorcycle, with shortcuts to local workshops and tutorials from home.
            </p>
          </div>
          <figure>
            <a href="/motocare/figma-workspace.webp" aria-label="Open the original Figma design overview" className="block rounded-xl">
              <img src="/motocare/figma-workspace.webp" alt="MotoCare’s Figma workspace, showing grouped flows for mechanic requests, vehicle care and service status"
                loading="lazy" width={1920} height={1200} className="w-full rounded-xl border border-[#35373D]" />
            </a>
            <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 text-sm text-[#A4A7AE]">
              <span>Figma workspace during product design.</span>
              <a href="/motocare/figma-workspace.webp" className="inline-flex min-h-11 items-center gap-1 text-[#D2B48C] hover:underline">
                View design board <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        </section>

        <AppScreens />
        <ProjectTechnologies id="motocare" />
      </article>
    </main>
  );
}
