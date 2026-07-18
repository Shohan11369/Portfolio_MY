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
    <section id="about" className="py-16 px-4 md:py-24 md:px-6">
      <div className="max-w-[1000px] mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-emerald-300 text-center">About Me</h2>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 md:p-8 mb-8"
        >
          <p className="text-lg md:text-xl text-white leading-relaxed">
            I am a final-semester Bachelor of Information Technology (BIT) student at Lincoln University College, Malaysia, and a Full Stack Web Developer specializing in React, Next.js, Node.js, Express.js, and MongoDB. I have a passion for building responsive, user-friendly web applications and solving real-world problems through technology. I continuously explore modern technologies, including AI Engineering, Generative AI, and cloud tools, to enhance my skills and create impactful solutions.
          </p>
        </motion.div>

        <h3 className="text-xl md:text-2xl font-bold mb-6 text-center">Skills & Tools</h3>
        
        {/* Marquee Effect */}
        <div className="overflow-hidden py-4 mb-8">
          <motion.div
            className="flex gap-4 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, ease: "linear", repeat: Infinity }}
          >
            {[...skillsWithIcons, ...skillsWithIcons].map((skill, index) => (
              <div key={index} className="flex flex-col items-center justify-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10 min-w-[100px] md:min-w-[120px]">
                <div className="w-8 h-8 md:w-10 md:h-10 relative">
                  <Image src={skill.src} alt={skill.name} fill className="object-contain" />
                </div>
                <span className="text-sm md:text-base font-semibold text-white whitespace-nowrap">
                  {skill.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        <h3 className="text-xl md:text-2xl font-bold mb-6 text-emerald-300 text-center">What I Do</h3>
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.div key={index} className="glass-card p-4">
              ⚡ {service}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
