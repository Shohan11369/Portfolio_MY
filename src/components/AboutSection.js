'use client';
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  const skillsWithIcons = [
    { name: "HTML5", src: "/assets/svg/skills/html.svg" },
    { name: "CSS3", src: "/assets/svg/skills/css.svg" },
    { name: "JavaScript", src: "/assets/svg/skills/javascript.svg" },
    { name: "React", src: "/assets/svg/skills/react.svg" },
    { name: "Next.js", src: "/assets/svg/skills/nextJS.svg" },
    { name: "Tailwind", src: "/assets/svg/skills/tailwind.svg" },
    { name: "Node.js", src: "/assets/svg/skills/node.js.svg" },
    { name: "Express", src: "/assets/svg/skills/express.svg" },
    { name: "MongoDB", src: "/assets/svg/skills/mongoDB.svg" },
    { name: "TypeScript", src: "/assets/svg/skills/typescript.svg" },
    { name: "Git", src: "/assets/svg/skills/git.svg" },
    { name: "GitHub", src: "/assets/svg/skills/github.svg" },
    { name: "Python", src: "/assets/svg/skills/python.svg" },
    { name: "SQL", src: "/assets/svg/skills/mysql.svg" }
  ];

  const services = [
    "Build responsive and interactive frontend interfaces.",
    "Develop full-stack applications.",
    "Integrate third-party APIs & Services.",
    "Create scalable web applications.",
  ];

  return (
    <section id="about" style={{ padding: "4rem 1rem" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <h2 className="section-title text-emerald-300">About Me</h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card"
          style={{ padding: "2rem", marginBottom: "2rem" }}
        >
          <p style={{ color: "var(--text-main)", fontSize: "1.3rem", lineHeight: "1.7" }}>
            I am a Full Stack Web Developer specializing in React, Next.js, Node.js, Express.js, and MongoDB. I enjoy creating responsive web applications, solving problems, and learning new technologies including AI Engineering and modern cloud tools.
          </p>
        </motion.div>

        <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1.5rem", textAlign: "center" }}>Skills & Tools</h3>
        
        {/* Marquee Effect */}
        <div style={{ 
          overflow: "hidden", 
          padding: "1rem 0", 
          marginBottom: "2rem"
        }}>
          <motion.div
            style={{ display: "flex", gap: "1rem", width: "max-content" }}
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, ease: "linear", repeat: Infinity }}
          >
            {[...skillsWithIcons, ...skillsWithIcons].map((skill, index) => (
              <div key={index} style={{ 
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                padding: "1rem",
                background: "rgba(255,255,255,0.05)",
                borderRadius: "0.75rem",
                border: "1px solid rgba(255,255,255,0.1)",
                minWidth: "120px"
              }}>
                <div style={{ width: "40px", height: "40px", position: "relative" }}>
                  <Image src={skill.src} alt={skill.name} fill style={{ objectFit: "contain" }} />
                </div>
                <span style={{ 
                  fontSize: "0.9rem", 
                  fontWeight: "600", 
                  color: "var(--text-main)",
                  whiteSpace: "nowrap"
                }}>
                  {skill.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        <h3 className="text-emerald-300" style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "1.5rem", textAlign: "center" }}>What I Do</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {services.map((service, index) => (
            <motion.div key={index} className="glass-card" style={{ padding: "1rem" }}>
              ⚡ {service}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
