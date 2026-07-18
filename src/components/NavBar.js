'use client';
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "@/lib/lenis-context";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Education", href: "/#education" },
  { label: "Contact", href: "/#contact" },
];

const mainLinks = navLinks.filter((link) => link.label !== "Contact");
const contactLink = navLinks.find((link) => link.label === "Contact");

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const onScroll = ({ scroll }) => setScrolled(scroll > 20);
    lenis.on('scroll', onScroll);
    return () => lenis.off('scroll', onScroll);
  }, [lenis]);

  return (
    <>
      <style>{`
        .desktop-nav { display: none !important; }
        .mobile-nav { display: block !important; }
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-nav { display: none !important; }
        }
      `}</style>

      <header
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          transition: "all 0.3s ease", padding: "0 2rem", height: "70px",
          background: scrolled ? "rgba(13, 18, 36, 0.9)" : "transparent",
          backdropFilter: scrolled ? "blur(10px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}
      >
        <a href="/" style={{ textDecoration: "none", fontFamily: "'Chiller', serif", fontSize: "1.75rem", color: "#FFFFFF" }}>
          <span style={{ color: "var(--accent-color)" }}>&lt;</span>Shohan<span style={{ color: "var(--accent-color)" }}> /&gt;</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex" style={{ gap: "1.5rem", flex: 1, justifyContent: "center" }}>
          {mainLinks.map((link) => (
            <a key={link.href} href={link.href} style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "0.9rem" }}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Contact Link */}
        <div className="hidden md:flex" style={{ alignItems: "center", gap: "1.5rem" }}>
            <a href={contactLink.href} style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "0.9rem" }}>
                {contactLink.label}
            </a>
        </div>

        {/* Mobile Hamburger Menu */}
        <button className="md:hidden block" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", color: "#FFFFFF", fontSize: "1.5rem" }}>
          ☰
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Overlay to handle closing on click outside */}
            <div
              style={{
                position: "fixed",
                top: "70px",
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 98,
                background: "transparent",
              }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{
                position: "fixed",
                top: "70px",
                left: 0,
                right: 0,
                background: "#0d1224",
                padding: "1rem",
                zIndex: 99,
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
              }}
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{ color: "var(--text-main)", textDecoration: "none", padding: "0.5rem" }}
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
