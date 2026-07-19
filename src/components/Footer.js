'use client';
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "3rem 1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle glow */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: 400,
          height: 100,
          background: "radial-gradient(ellipse, rgba(139,92,246,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
          position: "relative",
        }}
      >
        {/* Logo */}
        <div style={{ fontFamily: "'Chiller', serif", fontSize: "2rem", color: "#FFFFFF" }}>
          <span style={{ color: "var(--accent-color)" }}>&lt;</span>
          Shohan
          <span style={{ color: "var(--accent-color)" }}> /&gt;</span>
        </div>

        {/* Social Links */}
        <div style={{ display: "flex", gap: "1.5rem", marginBottom: "0.5rem" }}>
          <a
            href="https://github.com/Shohan11369"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--text-muted)", fontSize: "1.5rem", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#c4b5fd")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/shohanmdmizanurrahmandeveloper"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--text-muted)", fontSize: "1.5rem", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#c4b5fd")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
          >
            <FaLinkedin />
          </a>
        </div>

        {/* Nav links */}
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", justifyContent: "center" }}>
          {["Home", "Projects", "Experience", "Education", "Contact"].map((l) => (
            <a
              key={l}
              href={l === "Home" ? "/" : `/#${l.toLowerCase().replace(" ", "-")}`}
              style={{
                color: "var(--text-muted)",
                textDecoration: "none",
                fontSize: "0.85rem",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#c4b5fd")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              {l}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.8rem",
          }}
        >
          © {year} Shohan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
