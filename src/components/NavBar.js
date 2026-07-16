'use client';
import { Header } from "@heroui/react";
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

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("/");
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const onScroll = ({ scroll }) => setScrolled(scroll > 20);
    lenis.on('scroll', onScroll);
    return () => lenis.off('scroll', onScroll);
  }, [lenis]);

  return (
    <Header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        padding: "0 2rem",
        height: "70px",
        background: scrolled ? "rgba(18, 18, 18, 0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid #333" : "1px solid transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Logo */}
      <a href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
        <div style={{ 
          fontFamily: "'Chiller', serif",
          fontWeight: 400, 
          fontSize: "2rem", 
          color: "#FFFFFF"
        }}>
          <span style={{ color: "var(--accent-color)" }}>&lt;</span>
          Shohan
          <span style={{ color: "var(--accent-color)" }}> /&gt;</span>
        </div>
      </a>

      {/* Centered Navigation */}
      <nav className="hidden sm:flex" style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", gap: "1rem" }}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setActive(link.href)}
            style={{
              padding: "0.5rem 1rem",
              color: active === link.href ? "#FFFFFF" : "#a0a0a0",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontWeight: 500,
              transition: "color 0.2s",
            }}
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Hire Me Button (Right) */}
      <div className="hidden sm:flex">
        <a href="/#contact" className="btn-gradient" style={{ fontSize: "0.85rem", padding: "0.5rem 1.25rem" }}>
          Hire Me
        </a>
      </div>

      {/* Mobile Menu Toggle (Right) */}
      <button className="sm:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", color: "#FFFFFF" }}>
        Menu
      </button>
    </Header>
  );
}
