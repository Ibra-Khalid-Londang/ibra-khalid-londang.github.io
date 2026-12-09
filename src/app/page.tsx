import { ACHIEVEMENTS } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutHighlights } from "@/components/AboutHighlights";
import { ContactSection } from "@/components/ContactSection";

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
                <li key={item.title} className="grid gap-3 py-6 sm:grid-cols-[10rem_1fr] sm:gap-8 sm:py-8">
                  <div className="flex items-baseline gap-3 sm:block">
                    <p className="font-medium text-[#D2B48C]">{item.category}</p>
                    <p className="font-mono text-xs text-[#A4A7AE] sm:mt-2">{item.date}</p>
                  </div>
                  <div>
                    <h3 className="max-w-[40ch] text-xl font-semibold leading-tight tracking-tight sm:text-2xl">{item.title}</h3>
                    <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[#B4B7BE] sm:text-base">{item.description}</p>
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
