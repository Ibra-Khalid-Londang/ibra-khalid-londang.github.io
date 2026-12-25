"use client";

import { useLanguage } from "@/components/Preferences";
import { ProjectTechnologies } from "@/components/ProjectTechnologies";
import { CaseNavigation, CaseFooter } from "@/components/CaseNavigation";
import { PROJECTS } from "@/data/portfolio";
import { ArrowUpRight } from "lucide-react";

export default function GesturaCaseStudy() {
  const { t } = useLanguage();
  const demoUrl = PROJECTS.find((project) => project.id === "gestura")?.liveUrl;
  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 lg:px-10">
      <CaseNavigation id="gestura" />

      <article>
        <header className="grid items-center gap-8 border-b border-rule py-10 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h1 className="mt-4 text-6xl font-semibold tracking-[-0.065em] sm:text-7xl">Gestura</h1>
            <p className="mt-5 max-w-md text-xl font-medium leading-snug text-ink sm:text-2xl">
              {t("Reading a handshape is only part of fingerspelling.")}
            </p>
            <p className="mt-3 max-w-md leading-relaxed text-muted">
              {t("Gestura turns the American Sign Language alphabet into text through a webcam. For most letters, the app waits for a steady pose. For J and Z, it has to follow the hand.")}
            </p>
            {demoUrl && (
              <a href={demoUrl} target="_blank" rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-canvas hover:bg-accent">
                {t("Try live demo")} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <p className="mt-2 text-sm text-muted">{t("Use your camera or try a sample handshape. The demo is in Indonesian.")}</p>
          </div>
          <figure>
            <video
              className="aspect-[900/520] w-full rounded-xl border border-rule bg-mint"
              width={900}
              height={520}
              controls
              playsInline
              preload="none"
              poster="/gestura/landmark-replay.jpg"
              aria-label={t("Recorded hand movement for the letters J and Z")}
              aria-describedby="replay-caption"
            >
              <source src="/gestura/landmark-replay.webm" type="video/webm" />
              <a href="/gestura/landmark-replay.webm">{t("Download the recorded landmark replay")}</a>
            </video>
            <figcaption id="replay-caption" className="mt-3 text-sm leading-relaxed text-muted">
              {t("Two recorded webcam trials. The gold line follows the little finger for J and the index finger for Z. On replay, each trial produced its letter exactly once.")}
            </figcaption>
          </figure>
        </header>

        <div className="grid gap-8 border-b border-rule py-9 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <section aria-labelledby="contribution-title">
            <h2 id="contribution-title" className="text-2xl font-semibold tracking-tight">{t("My contribution")}</h2>
            <p className="mt-3 max-w-prose leading-relaxed text-muted">
              {t("I put the initial desktop application and trained models into our team repository, added the shared training images and clips, and documented how to run the GUI and train the models.")}
            </p>
          </section>
          <section aria-labelledby="design-title">
            <h2 id="design-title" className="text-2xl font-semibold tracking-tight">{t("Why J and Z need motion")}</h2>
            <p className="mt-3 leading-relaxed text-muted">
              {t("For 24 letters, a support vector machine reads the geometry of 21 hand landmarks detected by MediaPipe. Holding a pose for about a second adds one letter to the text.")}
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              {t("For J and Z, the path matters. Centering each frame on its own wrist erased the wrist’s movement. The motion model instead anchors 15 observations to the first wrist position. A third class lets it ignore ordinary hand movements between letters.")}
            </p>
          </section>
        </div>

        <section aria-labelledby="results-title" className="grid gap-6 border-b border-rule py-9 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h2 id="results-title" className="text-2xl font-semibold tracking-tight">{t("Testing the recognizer")}</h2>
            <p className="mt-4 text-5xl font-semibold tracking-tight text-accent">
              86 <span className="text-2xl text-muted">/ 88</span>
            </p>
            <p className="mt-2 text-sm text-muted">{t("Correct predictions on held-out source files")}</p>
          </div>
          <div className="space-y-5 leading-relaxed text-muted">
            <p>
              {t("After removing duplicates, the source dataset contained 625 samples. We used 537 for training and validation and held out 88 for testing. The recognizer correctly identified")} <strong className="text-ink">{t("79 of 81 still images")}</strong> {t("and")}{" "}
              <strong className="text-ink">{t("all 7 motion clips")}</strong>{t(", for 97.73% accuracy on that split.")}
            </p>
            <p>
              {t("In a separate webcam session, one signer performed three rounds. On the held-out third round, the source model recognized 15 of 24 static poses. After calibration on the first two rounds, the personalized model recognized 24 of 24.")}
            </p>
            <p className="border-l-2 border-accent pl-4">
              {t("The source files lacked signer and session IDs. The webcam result covers one signer in one session, with one trial per letter. Accuracy on new signers and different camera setups remains an open question.")}
            </p>
          </div>
        </section>
        <ProjectTechnologies id="gestura" />
      </article>
      <CaseFooter id="gestura" />
    </main>
  );
}
