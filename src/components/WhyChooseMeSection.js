'use client';
import { motion } from "framer-motion";

const reasons = [
  {
    icon: "⚡",
    title: "Blazing Fast Delivery",
    description:
      "I ship production-ready features fast — no fluff, no endless meetings. Just clean code that works.",
    color: "#facc15",
  },
  {
    icon: "🎨",
    title: "Design-First Mindset",
    description:
      "Every pixel matters. I obsess over micro-interactions and visual polish so your users fall in love with the product.",
    color: "#f0abfc",
  },
  {
    icon: "🔐",
    title: "Security & Reliability",
    description:
      "From authentication to data validation, I build apps that are hardened against real-world attacks from day one.",
    color: "#4ade80",
  },
  {
    icon: "📈",
    title: "Performance Optimized",
    description:
      "Sub-second load times, lazy loading, optimal caching — I obsess over Core Web Vitals so your users stay and convert.",
    color: "#38bdf8",
  },
  {
    icon: "🤝",
    title: "Clear Communication",
    description:
      "Regular updates, transparent timelines, and zero ghosting. You'll always know where the project stands.",
    color: "#fb923c",
  },
  {
    icon: "♾️",
    title: "Full-Stack Ownership",
    description:
      "From database schema to UI animation — I own the full stack, cutting coordination overhead dramatically.",
    color: "#a78bfa",
  },
];

const stats = [
  { value: "30+", label: "Projects Shipped" },
  { value: "99%", label: "Client Satisfaction" },
  { value: "3+", label: "Years Experience" },
  { value: "15+", label: "Technologies" },
];

export default function WhyChooseMeSection() {
  return (
    <section
      id="why-choose-me"
      style={{
        padding: "6rem 1.5rem",
        position: "relative",
      }}
    >
      {/* Glow accent */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 700,
          height: 400,
          background: "radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 70%)",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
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
            Why Work With Me
          </span>
          <h2 className="section-title">
            The Difference That <span className="gradient-text">Matters</span>
          </h2>
          <p className="section-subtitle">
            Not just another developer — a partner who cares about your success.
          </p>
        </motion.div>

        {/* Stats Bar */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "1px",
            background: "rgba(255,255,255,0.06)",
            borderRadius: "1rem",
            overflow: "hidden",
            marginBottom: "3rem",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                textAlign: "center",
                padding: "1.75rem 1rem",
                background: "rgba(10,10,15,0.6)",
              }}
            >
              <div
                style={{
                  fontSize: "2rem",
                  fontWeight: 900,
                  background: "linear-gradient(135deg, #8b5cf6, #ec4899)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  marginBottom: "0.25rem",
                }}
              >
                {s.value}
              </div>
              <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", fontWeight: 500 }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div> */}

        {/* Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}
              className="glass-card"
              style={{ padding: "1.75rem" }}
            >
              {/* Icon */}
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "0.875rem",
                  background: `${r.color}18`,
                  border: `1px solid ${r.color}33`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.5rem",
                  marginBottom: "1rem",
                }}
              >
                {r.icon}
              </div>

              <h3
                style={{
                  fontSize: "1rem",
                  fontWeight: 700,
                  marginBottom: "0.5rem",
                  color: "var(--text-primary)",
                }}
              >
                {r.title}
              </h3>
              <p
                style={{
                  fontSize: "0.875rem",
                  lineHeight: 1.7,
                  color: "var(--text-secondary)",
                }}
              >
                {r.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
