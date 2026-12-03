import AboutSection from "@/components/AboutSection";
import AmbientBackground from "@/components/AmbientBackground";
import ContactSection from "@/components/ContactSection";
import { CopyToastProvider } from "@/components/CopyToastProvider";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import ProjectsSection from "@/components/ProjectsSection";
import ScrollRevealHandler from "@/components/ScrollRevealHandler";
import SkillsSection from "@/components/SkillsSection";

export default function Home() {
  return (
    <>
      <AmbientBackground />
      <Navbar />
      <ScrollRevealHandler />
      <CopyToastProvider>
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <ContactSection />
        </main>
        <Footer />
      </CopyToastProvider>
    </>
  );
}
