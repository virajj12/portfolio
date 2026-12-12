import { HeroSection } from "@/components/sections/hero-section";
import { AboutSection } from "@/components/sections/about-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FaqSection } from "@/components/sections/faq-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HomeStructuredData } from "@/components/structured-data";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <HomeStructuredData />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
