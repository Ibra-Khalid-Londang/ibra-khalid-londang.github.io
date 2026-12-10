import { ArrowUpRight, ChevronDown } from "lucide-react";
import { ACHIEVEMENTS, type AchievementItem } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutHighlights } from "@/components/AboutHighlights";
import { ContactSection } from "@/components/ContactSection";

const evidenceAction =
  "inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-[#D2B48C] underline decoration-[#D2B48C]/45 underline-offset-4 hover:text-[#F7F6F2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2B48C]";

function AchievementEvidence({ evidenceId }: Pick<AchievementItem, "evidenceId">) {
  if (evidenceId === "english-learning") {
    return (
      <details className="group mt-2 max-w-[65ch]">
        <summary className={`${evidenceAction} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
          Read research brief
          <ChevronDown aria-hidden="true" size={15} className="group-open:rotate-180" />
        </summary>
        <div className="mt-2 space-y-3 border-l-2 border-[#514838] pl-4 text-sm leading-relaxed text-[#C2C4C9]">
          <p>How do students encounter English on TikTok when they study on their own? Our team surveyed 44 students about their viewing habits and asked them to rate features such as captions and exposure to spoken English.</p>
          <p>When asked how they found English-learning content, 65.9% said they sometimes watched it when it appeared in their recommended feed. A further 25% said they frequently sought it out.</p>
          <p>These figures describe viewing habits in this group. Measuring gains in English proficiency would require a separate language assessment.</p>
        </div>
      </details>
    );
  }

  const isBook = evidenceId === "adapter";
  return (
    <a
      className={`mt-2 ${evidenceAction}`}
      href={isBook ? "/achievements/adapter-pattern-excerpt.pdf" : "/achievements/farmasight-prototype.pdf"}
    >
      {isBook ? "Read the UML excerpt (PDF)" : "View prototype screens (PDF)"}
      <ArrowUpRight aria-hidden="true" size={15} />
    </a>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050506] text-[#F7F6F2]">
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <section id="achievements" aria-labelledby="achievements-title" className="scroll-mt-16 border-t border-[#1C1E24] py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 id="achievements-title" className="mb-7 text-3xl font-semibold tracking-tight sm:text-4xl">Selected achievements</h2>
            <ul className="divide-y divide-[#303239] border-y border-[#303239]">
              {ACHIEVEMENTS.map((item) => (
                <li key={item.evidenceId} className="grid gap-3 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8 sm:py-8">
                  <div className="flex items-baseline gap-3 sm:block">
                    <p className="font-medium text-[#D2B48C]">{item.category}</p>
                    <p className="font-mono text-xs text-[#A4A7AE] sm:mt-2">{item.date}</p>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="max-w-[40ch] text-xl font-semibold leading-tight tracking-tight sm:text-2xl">{item.title}</h3>
                      <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#B4B7BE] sm:text-base">{item.description}</p>
                      <AchievementEvidence evidenceId={item.evidenceId} />
                    </div>
                    {item.evidenceId === "adapter" && (
                      <img
                        src="/achievements/adapter-cover.webp"
                        alt="Cover of Ibra Khalid Londang’s book, Desain Pattern — Adapter"
                        loading="lazy"
                        width="328"
                        height="464"
                        className="mt-1 h-auto w-[4.5rem] shrink-0 rounded-sm sm:w-[6.5rem]"
                      />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <AboutHighlights />
        <ContactSection />
      </main>
    </div>
  );
}
