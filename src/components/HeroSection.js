'use client';
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] },
});

const images = [
  "/images/Me.jpg",
  "/images/img2.jpeg",
  "/images/img3.jpeg"
];

// Animated typewriter ... [TypeWriter component remains unchanged]
function TypeWriter({ words }) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const timeout = useRef(null);

  useEffect(() => {
    const current = words[idx % words.length];
    if (!deleting && text === current) {
      timeout.current = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIdx((i) => (i + 1) % words.length);
    } else {
      timeout.current = setTimeout(() => {
        setText((t) =>
          deleting ? t.slice(0, -1) : current.slice(0, t.length + 1)
        );
      }, deleting ? 50 : 90);
    }
    return () => clearTimeout(timeout.current);
  }, [text, deleting, idx, words]);

  return (
    <span style={{ color: "var(--accent-color)" }}>
      {text}
      <span
        style={{
          display: "inline-block",
          width: 3,
          height: "1em",
          background: "var(--accent-color)",
          marginLeft: 2,
          verticalAlign: "middle",
          animation: "pulse-glow 1s ease-in-out infinite",
        }}
      />
    </span>
  );
}

const skills = ["React", "Next.js", "Node.js", "MongoDB", "TypeScript", "Tailwind"];

export default function HeroSection() {
  const [cvUrl, setCvUrl] = useState('/resume.pdf');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    fetch('/api/cv')
      .then(r => r.json())
      .then(data => { if (data.url) setCvUrl(data.url); });
      
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Change image every 3 seconds
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "8rem 1.5rem 4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ 
        maxWidth: 1200, 
        margin: "0 auto", 
        display: "grid", 
        gridTemplateColumns: "1fr 1fr", 
        gap: "2rem", 
        alignItems: "center" 
      }}>
        {/* Left Side: Content ... [Remains unchanged] */}
        <div>
          {/* Badge */}
          <motion.div {...fadeUp(0)} style={{ marginBottom: "1.5rem" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.4rem 1rem",
                borderRadius: "999px",
                background: "rgba(13, 148, 136, 0.12)",
                border: "1px solid rgba(13, 148, 136, 0.3)",
                color: "#99f6e4",
                fontSize: "0.82rem",
                fontWeight: 600,
                letterSpacing: "0.05em",
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#0d9488", boxShadow: "0 0 8px #0d9488" }} />
              Available for new projects
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            {...fadeUp(0.1)}
            style={{
              fontSize: "clamp(2rem, 4vw, 4rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.03em",
              marginBottom: "1.25rem",
            }}
          >
            Hi, I'm{" "}
            <span style={{ color: "#FFFFFF" }}>Shohan Md Mizanur Rahman</span>
            <br />
            <TypeWriter words={["Full-Stack Developer", "Tech Professional",]} />
          </motion.h1>

          {/* Description */}
          <motion.p
            {...fadeUp(0.2)}
            style={{
              fontSize: "1rem",
              lineHeight: 1.6,
              color: "#a0a0a0",
              marginBottom: "2rem",
            }}
          >
            I craft high-performance, beautiful web applications — from pixel-perfect
            UIs to scalable backends. Let's build something extraordinary together.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            {...fadeUp(0.3)}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3.5rem" }}
          >
            <a href="/#projects" className="btn-gradient">
              View My Work →
            </a>
            <a href={cvUrl} className="btn-outline" download>
              Download CV ↓
            </a>
          </motion.div>

          {/* Skill Tags */}
          <motion.div
            {...fadeUp(0.4)}
            style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}
          >
            {skills.map((s) => (
              <span key={s} style={{ 
                padding: "0.3rem 0.8rem", 
                background: "#1c2642", 
                borderRadius: "0.4rem", 
                fontSize: "0.85rem",
                color: "#a0a0a0"
              }}>{s}</span>
            ))}
          </motion.div>
        </div>

        {/* Right Side: Image Slider */}
        <motion.div {...fadeUp(0.5)} style={{ 
          position: "relative",
          width: "300px",
          height: "300px",
          borderRadius: "50%",
          overflow: "hidden",
          margin: "0 auto",
          border: "4px solid var(--accent-color)"
        }}>
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{ position: 'absolute', width: '100%', height: '100%' }}
            >
              <Image 
                src={images[currentImageIndex]} 
                alt="Shohan Md Mizanur Rahman"
                fill
                style={{ objectFit: "cover" }}
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
