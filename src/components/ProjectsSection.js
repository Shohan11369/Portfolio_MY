'use client';
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TECH_COLORS = {
  React: "#61dafb",
  "Next.js": "#ffffff",
  "Node.js": "#6cc24a",
  MongoDB: "#4db33d",
  TypeScript: "#3178c6",
  Tailwind: "#38bdf8",
  Python: "#ffd43b",
  PostgreSQL: "#336791",
  Docker: "#2496ed",
  GraphQL: "#e535ab",
};

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      className="glass-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Thumbnail */}
      <div
        style={{
          height: 150,
          background: `linear-gradient(135deg, ${
            project.color || "rgba(139,92,246,0.3)"
          } 0%, rgba(10,10,15,0.8) 100%)`,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <motion.div
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.4 }}
          style={{ fontSize: "8rem", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}
        >
          {project.imageUrl ? (
            <img 
              src={project.imageUrl} 
              alt={project.title} 
              style={{ 
                width: "100%", 
                height: "100%", 
                objectFit: "contain", 
                padding: "10px" 
              }} 
            />
          ) : (
            project.emoji || "🚀"
          )}
        </motion.div>

        {/* Overlay gradient */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(10,10,15,0.9) 0%, transparent 60%)",
          }}
        />

        {/* Status badge */}
        {project.status && (
          <span
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              padding: "0.2rem 0.65rem",
              borderRadius: 999,
              fontSize: "0.7rem",
              fontWeight: 700,
              background:
                project.status === "Live"
                  ? "rgba(34,197,94,0.2)"
                  : "rgba(250,204,21,0.2)",
              border: `1px solid ${
                project.status === "Live"
                  ? "rgba(34,197,94,0.4)"
                  : "rgba(250,204,21,0.4)"
              }`,
              color: project.status === "Live" ? "#4ade80" : "#facc15",
            }}
          >
            {project.status === "Live" ? "● " : "◐ "}
            {project.status}
          </span>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
        <h3
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            marginBottom: "0.5rem",
            color: "var(--text-primary)",
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            fontSize: "0.875rem",
            lineHeight: 1.7,
            color: "var(--text-secondary)",
            marginBottom: "1rem",
            flex: 1,
          }}
        >
          {project.description || "A full-stack web application built with modern technologies."}
        </p>

        {/* Tech stack */}
        {project.tech && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1rem" }}>
            {project.tech.map((t) => (
              <span
                key={t}
                style={{
                  padding: "0.15rem 0.6rem",
                  borderRadius: 999,
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  background: `${TECH_COLORS[t] || "#8b5cf6"}18`,
                  border: `1px solid ${TECH_COLORS[t] || "#8b5cf6"}44`,
                  color: TECH_COLORS[t] || "#c4b5fd",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        <div style={{ display: "flex", gap: "0.75rem" }}>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient"
              style={{ fontSize: "0.8rem", padding: "0.45rem 1rem" }}
            >
              Live Demo →
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ fontSize: "0.8rem", padding: "0.4rem 0.9rem" }}
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// Skeleton loader
function SkeletonCard() {
  return (
    <div
      className="glass-card"
      style={{ overflow: "hidden" }}
    >
      <div
        style={{
          height: 180,
          background: "rgba(255,255,255,0.04)",
          backgroundImage: "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0) 100%)",
          backgroundSize: "200% 100%",
          animation: "shimmer 1.5s infinite",
        }}
      />
      <div style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <div style={{ height: 20, width: "70%", background: "rgba(255,255,255,0.06)", borderRadius: 8 }} />
        <div style={{ height: 14, width: "90%", background: "rgba(255,255,255,0.04)", borderRadius: 8 }} />
        <div style={{ height: 14, width: "80%", background: "rgba(255,255,255,0.04)", borderRadius: 8 }} />
      </div>
    </div>
  );
}

export default function ProjectsSection({ limit }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("/api/projects")
      .then((r) => {
        if (!r.ok) throw new Error("Failed to fetch");
        return r.json();
      })
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Could not load projects.");
        setLoading(false);
      });
  }, []);

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.tech && p.tech.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  const displayedProjects = limit 
    ? filteredProjects.slice(0, limit) 
    : filteredProjects;

  return (
    <section
      id="projects"
      style={{ padding: "6rem 1.5rem" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "0.3rem 1rem",
              borderRadius: 999,
              background: "rgba(139,92,246,0.1)",
              border: "1px solid rgba(139,92,246,0.3)",
              color: "#c4b5fd",
              fontSize: "0.8rem",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Portfolio
          </span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Real-world applications I've built — from idea to deployment.
          </p>
        </motion.div>

        {/* Search Filter */}
        {!limit && (
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "3rem", justifyContent: "center" }}>
            <input
              type="text"
              placeholder="Search projects by title or tech..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: "0.75rem 1rem",
                borderRadius: "0.5rem",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "var(--text-primary)",
                width: "100%",
                maxWidth: "400px",
              }}
            />
            <button
              onClick={() => setSearchTerm("")}
              className="btn-outline"
              style={{ padding: "0.5rem 1rem" }}
            >
              Clear
            </button>
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {[1, 2, 3].map((i) => <SkeletonCard key={i} />)}
          </div>
        ) : error ? (
          <div
            style={{
              textAlign: "center",
              padding: "4rem",
              color: "var(--text-secondary)",
            }}
          >
            <p style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>😕</p>
            <p>{error}</p>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "4rem",
              color: "var(--text-secondary)",
            }}
          >
            <p style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🔍</p>
            <p>No projects found matching "{searchTerm}".</p>
            <button onClick={() => setSearchTerm("")} style={{ color: "#8b5cf6", marginTop: "1rem", background: "none", border: "none", cursor: "pointer" }}>Clear search</button>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {displayedProjects.map((project, i) => (
              <ProjectCard key={project._id || i} project={project} index={i} />
            ))}
          </div>
        )}

        {limit && (
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <a href="/projects" className="btn-gradient" style={{ padding: "0.8rem 2rem" }}>
              View All Projects →
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
