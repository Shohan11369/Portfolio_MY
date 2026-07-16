import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import WhyChooseMeSection from "@/components/WhyChooseMeSection";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";

export const metadata = {
  title: "MyPortfolio — Full-Stack Developer",
  description:
    "Explore my work, skills and passion for building great web experiences.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection limit={3} />
      <WhyChooseMeSection />
      
      <section style={{ padding: "4rem 1rem" }}>
        <div style={{ 
          maxWidth: 1200, 
          margin: "0 auto", 
          display: "flex", 
          flexDirection: "column", // Default to column for mobile
          gap: "2rem",
          alignItems: "stretch"
        }}
        className="md:flex-row" // Override to row for desktop
        >
          <div style={{ flex: 1, minWidth: "300px" }}>
            <ExperienceSection />
          </div>
          <div style={{ flex: 1, minWidth: "300px" }}>
            <EducationSection />
          </div>
        </div>
      </section>
      
      <ContactSection />
    </>
  );
}
