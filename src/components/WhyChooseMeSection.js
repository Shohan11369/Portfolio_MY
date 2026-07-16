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

export default function WhyChooseMeSection() {
  return (
    <section
      id="why-choose-me"
      className="py-16 px-4 md:py-24 md:px-6 relative"
    >
      {/* Glow accent */}
      <div
        className="absolute top-1/2 left-1/2 w-[300px] md:w-[700px] h-[200px] md:h-[400px] bg-purple-500/[0.08] blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-20"
        >
          <span
            className="inline-block px-4 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-200 text-xs font-bold tracking-widest uppercase mb-4"
          >
            Why Work With Me
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
            The Difference That <span className="gradient-text">Matters</span>
          </h2>
          <p className="text-gray-400 text-lg md:text-xl">
            Not just another developer — a partner who cares about your success.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.4, 0, 0.2, 1] }}
              className="glass-card p-6"
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                style={{
                  background: `${r.color}18`,
                  border: `1px solid ${r.color}33`,
                }}
              >
                {r.icon}
              </div>

              <h3
                className="text-lg font-bold mb-2 text-white"
              >
                {r.title}
              </h3>
              <p
                className="text-sm leading-relaxed text-gray-400"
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
