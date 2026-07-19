'use client';
import { motion } from "framer-motion";

export default function ExperienceSection() {
  return (
    <section id="experience">
      <h2 className="section-title text-emerald-400 text-xl font-bold mb-2">Experience</h2>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card"
        style={{ padding: "2rem", height: "100%" }}
      >
        <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "0.25rem", color: "#FFFFFF" }}>Full Stack Web Developer</h3>
        <p style={{ color: "var(--text-muted)", marginBottom: "1rem" }}>Self Projects / Learning | 2023 - Present</p>
        <ul style={{ listStyleType: "disc", paddingLeft: "1.5rem", color: "var(--text-muted)", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <li>Developed multiple MERN stack applications.</li>
          <li>Built REST APIs and database systems.</li>
          <li>Implemented authentication and payment systems.</li>
          <li>Deployed applications using Vercel and cloud platforms.</li>
        </ul>
      </motion.div>
    </section>
  );
}
