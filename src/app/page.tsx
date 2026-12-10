import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { AboutHighlights } from "@/components/AboutHighlights";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#050506] text-[#F7F6F2]">
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <AchievementsSection />
        <AboutHighlights />
        <ContactSection />
      </main>
    </div>
  );
}
