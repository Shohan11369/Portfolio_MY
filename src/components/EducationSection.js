'use client';
import { motion } from "framer-motion";

export default function EducationSection() {
  return (
    <section id="education">
      <h2 className="section-title text-emerald-400 text-xl mb-2">Education</h2>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card"
        style={{ padding: "2rem", height: "100%" }}
      >
        <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "0.25rem", color: "#FFFFFF" }}>Bachelor of Information Technology (BIT)</h3>
        <p style={{ color: "var(--text-muted)", marginBottom: "0.5rem" }}>Lincoln University College, Malaysia</p>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>2023 - Present</p>
      </motion.div>
    </section>
  );
}
