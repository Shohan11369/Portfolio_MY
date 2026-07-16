'use client';
import { useState } from "react";
import { motion } from "framer-motion";

const socials = [
  { label: "GitHub", icon: "⌥", href: "https://github.com/" },
  { label: "LinkedIn", icon: "in", href: "https://linkedin.com/" },
  { label: "Twitter", icon: "𝕏", href: "https://twitter.com/" },
];

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to send");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" style={{ padding: "6rem 1.5rem" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        {/* Header (Top) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "3rem" }}
        >
          <span style={{ 
            display: "inline-block", 
            padding: "0.3rem 1rem", 
            borderRadius: 999, 
            background: "rgba(139,92,246,0.1)", 
            border: "1px solid rgba(139,92,246,0.3)", 
            color: "#c4b5fd", 
            fontSize: "0.8rem", 
            fontWeight: 700, 
            textTransform: "uppercase",
            marginBottom: "1rem" 
          }}>Get In Touch</span>
          <h2 className="section-title">Let's Build Something <span className="gradient-text">Amazing</span></h2>
        </motion.div>

        {/* Two-Column Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3rem", alignItems: "start" }} className="md:grid-cols-2">
          
          {/* Left: Message Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card"
            style={{ padding: "2.5rem" }}
          >
            {status === "success" ? (
               // ... success state remains same, but need to wrap it
               <div style={{ textAlign: "center", padding: "2rem 0" }}>
                  <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>🎉</div>
                  <h3 style={{ fontSize: "1.3rem", fontWeight: 700 }}>Message Sent!</h3>
               </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {/* Form fields here */}
                <div>
                  <label style={labelStyle}>Name</label>
                  <input name="name" type="text" required placeholder="John Doe" value={form.name} onChange={handleChange} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Email</label>
                  <input name="email" type="email" required placeholder="you@example.com" value={form.email} onChange={handleChange} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Message</label>
                  <textarea name="message" required rows={4} placeholder="Your message..." value={form.message} onChange={handleChange} style={{ ...inputStyle, resize: "vertical" }} />
                </div>
                <button type="submit" className="btn-gradient" disabled={status === "loading"}>
                  {status === "loading" ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </motion.div>

          {/* Right: Social Links / Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            <h3 style={{ fontSize: "1.5rem", fontWeight: 700 }}>Connect with me</h3>
            
            {/* Contact Details */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1rem" }}>
              <p style={{ color: "var(--text-secondary)" }}>📧 sarkershohan346@gmail.com</p>
              <p style={{ color: "var(--text-secondary)" }}>📞 +601126631075</p>
              <p style={{ color: "var(--text-secondary)" }}>📍 Petaling Jaya, Malaysia</p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" style={{
                  display: "flex", alignItems: "center", gap: "1rem", padding: "1rem",
                  background: "rgba(255,255,255,0.04)", borderRadius: "0.75rem", textDecoration: "none", color: "var(--text-main)"
                }}>
                  <div style={{ width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(139,92,246,0.1)", borderRadius: "0.5rem" }}>
                    {s.icon}
                  </div>
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const labelStyle = {
  display: "block",
  fontSize: "0.8rem",
  fontWeight: 600,
  color: "var(--text-secondary)",
  marginBottom: "0.4rem",
  letterSpacing: "0.04em",
};

const inputStyle = {
  width: "100%",
  padding: "0.75rem 1rem",
  borderRadius: "0.625rem",
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "var(--text-primary)",
  fontSize: "0.9rem",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
  fontFamily: "inherit",
};
