"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { CaseFooter, CaseNavigation } from "@/components/CaseNavigation";
import { useLanguage } from "@/components/Preferences";
import { ProjectTechnologies } from "@/components/ProjectTechnologies";
import type { ProjectItem } from "@/data/portfolio";
import { StudioTour } from "./StudioTour";

export default function CaseStudy({ project }: { project: ProjectItem }) {
  const { t } = useLanguage();
  const steps = [
    [t("Camera & timer"), t("The browser asks for camera access when you start. Choose an instant shot or a 3, 5 or 10 second countdown. MediaRecorder captures a short clip for each Live Photo on supported browsers.")],
    [t("Layout & rendering"), t("Canvas draws the photos, frame, stickers and title into one JPG. The export waits for every slot to be filled. A separate download keeps the original video without the print crop or filter.")],
    [t("Local draft"), t("IndexedDB stores the current session on this device. Reopening the studio or adjusting a filter leaves the expiry time unchanged. Clearing browser data removes the draft.")],
    [t("Account gallery"), t("Supabase Auth identifies the account. When you choose to save, Supabase Storage keeps the print, individual shots and available clips together. The account page lists up to 12 sessions at a time.")],
  ];

  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 lg:px-10">
      <CaseNavigation id={project.id} />
      <article>
        <header className="grid items-center gap-7 py-10 lg:grid-cols-[2fr_3fr] lg:py-14">
          <div>
            <p className="text-sm font-medium text-accent">{t(project.subtitle)}</p>
            <h1 className="mt-3 text-5xl font-semibold tracking-tight sm:text-6xl">{project.title}</h1>
            <p className="mt-5 leading-relaxed text-copy">{t(project.summary)}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink px-4 text-canvas hover:bg-accent">
                {t("Open the studio")} <ArrowUpRight size={16} aria-hidden />
              </a>
              <a href="#tour" className="inline-flex min-h-11 items-center gap-2 text-accent hover:underline">
                {t("Take the tour")} <ArrowDown size={16} aria-hidden />
              </a>
            </div>
          </div>
          <img src={project.image} alt={t(project.imageAlt!)} width={1280} height={800} fetchPriority="high" className="w-full rounded-xl" />
        </header>
        <ul className="flex flex-wrap justify-around gap-4 border-y border-rule py-5 font-medium text-accent">
          {project.metrics?.map(metric => <li key={metric}>{t(metric)}</li>)}
        </ul>
        <StudioTour />
        <section className="grid gap-5 border-t border-rule py-10 lg:grid-cols-[2fr_3fr]">
          <h2 className="text-3xl font-semibold tracking-tight">{t("One retake, three frames")}</h2>
          <div className="space-y-4 leading-relaxed text-copy">
            <p>{t("Imagine taking three photos with friends. Someone blinks in the middle one. Starting over would cost you two good shots, so I gave each frame its own retake button. The new photo goes into the same slot and the other two stay put.")}</p>
            <p>{t("I also wanted the camera guide to predict the final crop. When you switch from a vertical strip to a collage, the preview and export follow the shape and rotation of each new frame.")}</p>
          </div>
        </section>
        <section className="border-t border-rule py-9">
          <h2 className="text-3xl font-semibold tracking-tight">{t("How the studio works")}</h2>
          <dl className="mt-6 divide-y divide-line">
            {steps.map(([step, detail]) => (
              <div key={step} className="grid gap-2 py-4 sm:grid-cols-[1fr_3fr] sm:gap-6">
                <dt className="font-medium text-accent">{step}</dt>
                <dd className="leading-relaxed text-copy">{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="rounded-xl bg-raised p-6 sm:p-8">
          <h2 className="text-2xl font-semibold">{t("What I checked")}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-copy">{t("In Chrome I paused a three-shot session, resumed it and downloaded a JPG with the Velvet Star frame and a custom title. Reloading the studio brought back the same three shots and title.")}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{t("This walkthrough used a simulated camera. It does not measure camera quality on physical phones or verify uploads to a signed-in account.")}</p>
        </section>
        <ProjectTechnologies id={project.id} />
      </article>
      <CaseFooter id={project.id} />
    </main>
  );
}
