"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

const LINKS = ["Work", "About", "Contact"];

export default function Navbar() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 0.08]);

  return (
    <motion.header
      style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100 }}
    >
      <motion.div
        style={{
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          backgroundColor: `rgba(18,18,18,${bgOpacity.get()})`,
          borderBottom: `1px solid rgba(255,255,255,${borderOpacity.get()})`,
          transition: "background-color 0.3s, border-color 0.3s",
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            padding: "0 clamp(24px, 4vw, 60px)",
            height: 72,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <motion.a
            href="/"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              textDecoration: "none",
              fontSize: 18,
              fontWeight: 700,
              color: "#f0f0f0",
              letterSpacing: "-0.03em",
            }}
          >
            shiva
            <span style={{ color: "#c8ff00" }}>.</span>
          </motion.a>

          {/* Nav links */}
          <nav style={{ display: "flex", alignItems: "center", gap: "clamp(20px, 3vw, 40px)" }}>
            {LINKS.map((link, i) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  if (link === "About") {
                    // Navigate to 2nd scrolly section (approx 35% scroll progress of 500vh)
                    const target = window.innerHeight * 4 * 0.35;
                    window.scrollTo({ top: target, behavior: "smooth" });
                  } else if (link === "Work") {
                    const el = document.getElementById("work");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  } else if (link === "Contact") {
                    const el = document.getElementById("contact");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                style={{
                  textDecoration: "none",
                  fontSize: 13,
                  fontWeight: 500,
                  color: "rgba(240,240,240,0.6)",
                  letterSpacing: "0.05em",
                  transition: "color 0.2s",
                  cursor: "pointer",
                }}
                whileHover={{ color: "#f0f0f0" }}
              >
                {link}
              </motion.a>
            ))}

            {/* CTA */}
            <motion.a
              href="mailto:shivaneeradi8@gmail.com"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              style={{
                textDecoration: "none",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#121212",
                background: "#c8ff00",
                borderRadius: 100,
                padding: "9px 20px",
                transition: "background 0.2s",
              }}
            >
              Hire Me
            </motion.a>
          </nav>
        </div>
      </motion.div>
    </motion.header>
  );
}
