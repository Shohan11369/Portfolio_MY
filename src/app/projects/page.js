import ProjectsSection from "@/components/ProjectsSection";

export const metadata = {
  title: "All Projects — MyPortfolio",
  description: "Browse all of my featured projects.",
};

export default function ProjectsPage() {
  return (
    <div style={{ paddingTop: "4rem" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <a href="/" className="btn-outline" style={{ padding: "0.5rem 1.5rem" }}>
          ← Go Back Home
        </a>
      </div>
      <ProjectsSection />
    </div>
  );
}
