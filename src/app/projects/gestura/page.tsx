import { ProjectTechnologies } from "@/components/ProjectTechnologies";
import type { Metadata } from "next";
import Link from "next/link";
import { PROJECTS } from "@/data/portfolio";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const caseUrl = "https://ibrakhalid.dev/projects/gestura/";
const title = "Gestura · ASL fingerspelling case study | Ibra Khalid Londang";
const description =
  "How a team-built webcam app recognizes still handshapes and moving letters. Explore two recorded trials, the model design, and the limits of its 86/88 test result.";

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
      url: "https://ibrakhalid.dev/gestura/landmark-replay.jpg",
      width: 900,
      height: 520,
      alt: "Recorded hand landmarks and fingertip path from a Gestura trial of the letter J",
    }],
  },
};

export default function GesturaCaseStudy() {
  const demoUrl = PROJECTS.find((project) => project.id === "gestura")?.liveUrl;
  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 lg:px-10">
      <nav aria-label="Portfolio" className="border-b border-[#303239] py-3">
        <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#D2B48C] hover:text-white">
          <ArrowLeft size={17} aria-hidden="true" /> Back to projects
        </Link>
      </nav>

      <article>
        <header className="grid items-center gap-8 border-b border-[#303239] py-10 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <p className="font-mono text-xs text-[#D2B48C]">Computer vision · Team project · Nov 2026</p>
            <h1 className="mt-4 text-6xl font-semibold tracking-[-0.065em] sm:text-7xl">Gestura</h1>
            <p className="mt-5 max-w-md text-xl font-medium leading-snug text-[#F7F6F2] sm:text-2xl">
              Reading a handshape is only part of fingerspelling.
            </p>
            <p className="mt-3 max-w-md leading-relaxed text-[#B4B7BE]">
              Gestura turns the American Sign Language alphabet into text through a webcam.
              For most letters, the app waits for a steady pose. For J and Z, it has to follow the hand.
            </p>
            {demoUrl && (
              <a href={demoUrl} target="_blank" rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#F7F6F2] px-4 text-sm font-semibold text-[#050506] hover:bg-[#D2B48C]">
                Try live demo <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <p className="mt-2 text-sm text-[#B4B7BE]">Use your camera or try a sample handshape. The demo is in Indonesian.</p>
          </div>
          <figure>
            <video
              className="aspect-[900/520] w-full rounded-xl border border-[#394139] bg-[#101310]"
              width={900}
              height={520}
              controls
              playsInline
              preload="none"
              poster="/gestura/landmark-replay.jpg"
              aria-label="Recorded hand movement for the letters J and Z"
              aria-describedby="replay-caption"
            >
              <source src="/gestura/landmark-replay.webm" type="video/webm" />
              <a href="/gestura/landmark-replay.webm">Download the recorded landmark replay</a>
            </video>
            <figcaption id="replay-caption" className="mt-3 text-sm leading-relaxed text-[#B4B7BE]">
              Two recorded webcam trials. The gold line follows the little finger for J and
              the index finger for Z. On replay, each trial produced its letter exactly once.
            </figcaption>
          </figure>
        </header>

        <div className="grid gap-8 border-b border-[#303239] py-9 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <section aria-labelledby="contribution-title">
            <h2 id="contribution-title" className="text-2xl font-semibold tracking-tight">My contribution</h2>
            <p className="mt-3 max-w-prose leading-relaxed text-[#B4B7BE]">
              I put the initial desktop application and trained models into our team repository,
              added the shared training images and clips, and documented how to run the GUI and train the models.
            </p>
          </section>
          <section aria-labelledby="design-title">
            <h2 id="design-title" className="text-2xl font-semibold tracking-tight">Why J and Z need motion</h2>
            <p className="mt-3 leading-relaxed text-[#B4B7BE]">
              For 24 letters, a support vector machine reads the geometry of 21 hand landmarks
              detected by MediaPipe. Holding a pose for about a second adds one letter to the text.
            </p>
            <p className="mt-3 leading-relaxed text-[#B4B7BE]">
              For J and Z, the path matters. Centering each frame on its own wrist erased the
              wrist’s movement. The motion model instead anchors 15 observations to the first
              wrist position. A third class lets it ignore ordinary hand movements between letters.
            </p>
          </section>
        </div>

        <section aria-labelledby="results-title" className="grid gap-6 border-b border-[#303239] py-9 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <h2 id="results-title" className="text-2xl font-semibold tracking-tight">Testing the recognizer</h2>
            <p className="mt-4 text-5xl font-semibold tracking-tight text-[#D2B48C]">
              86 <span className="text-2xl text-[#B4B7BE]">/ 88</span>
            </p>
            <p className="mt-2 text-sm text-[#B4B7BE]">Correct predictions on held-out source files</p>
          </div>
          <div className="space-y-5 leading-relaxed text-[#B4B7BE]">
            <p>
              After removing duplicates, the source dataset contained 625 samples. We used
              537 for training and validation and held out 88 for testing. The recognizer
              correctly identified <strong className="text-[#F7F6F2]">79 of 81 still images</strong> and{" "}
              <strong className="text-[#F7F6F2]">all 7 motion clips</strong>, for 97.73% accuracy on that split.
            </p>
            <p>
              In a separate webcam session, one signer performed three rounds. On the held-out
              third round, the source model recognized 15 of 24 static poses. After calibration
              on the first two rounds, the personalized model recognized 24 of 24.
            </p>
            <p className="border-l-2 border-[#D2B48C] pl-4">
              The source files lacked signer and session IDs. The webcam result covers one
              signer in one session, with one trial per letter. Accuracy on new signers and
              different camera setups remains an open question.
            </p>
          </div>
        </section>
        <ProjectTechnologies id="gestura" />
      </article>
    </main>
  );
}
