"use client";

import { motion } from "framer-motion";

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/neeradi_shiva" },
  { label: "Phone", href: "tel:6303846720" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      style={{
        background: "#0c0c0c",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "clamp(60px, 10vw, 100px) clamp(24px, 6vw, 80px)",
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr auto",
          gap: 40,
          alignItems: "end",
        }}
      >
        {/* Left: CTA */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              fontSize: 12,
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#c8ff00",
              marginBottom: 16,
            }}
          >
            Available for freelance
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontSize: "clamp(32px, 5vw, 64px)",
              fontWeight: 900,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "#f0f0f0",
              marginBottom: 32,
            }}
          >
            Let&apos;s build something<br />
            <span style={{ color: "rgba(240,240,240,0.3)" }}>extraordinary.</span>
          </motion.h2>
          <motion.a
            href="mailto:shivaneeradi8@gmail.com"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: "inline-block",
              textDecoration: "none",
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#121212",
              background: "#c8ff00",
              borderRadius: 100,
              padding: "14px 32px",
            }}
          >
            Email Me →
          </motion.a>
        </div>

        {/* Right: Socials */}
        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "flex-end" }}
        >
          {SOCIALS.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: -4, color: "#f0f0f0" }}
              style={{
                textDecoration: "none",
                fontSize: 13,
                fontWeight: 400,
                color: "rgba(240,240,240,0.35)",
                letterSpacing: "0.05em",
                transition: "color 0.2s",
              }}
            >
              {s.label}
            </motion.a>
          ))}
        </motion.nav>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          maxWidth: 1400,
          margin: "60px auto 0",
          paddingTop: 24,
          borderTop: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <span style={{ fontSize: 12, color: "rgba(240,240,240,0.2)" }}>
          © 2024 Shiva Neeradi. All rights reserved.
        </span>
        <span style={{ fontSize: 12, color: "rgba(240,240,240,0.2)" }}>
          Built with Next.js · Framer Motion
        </span>
      </div>
    </footer>
  );
}
