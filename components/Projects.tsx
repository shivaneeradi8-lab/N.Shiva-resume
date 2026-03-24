"use client";

import { motion } from "framer-motion";

const PROJECTS = [
  {
    id: "01",
    title: "Responsive Web Suite",
    description:
      "A collection of highly responsive, performance-optimized websites built using modern HTML5 and CSS3 patterns.",
    tags: ["HTML", "CSS", "Responsive Design"],
    year: "2024",
    color: "#c8ff00",
    link: "#",
  },
  {
    id: "02",
    title: "Social Media Engine",
    description:
      "Engaging visual content creation for social platforms, focusing on audience growth and creative storytelling.",
    tags: ["Content Creation", "Graphic Design"],
    year: "2024",
    color: "#ff006e",
    link: "#",
  },
  {
    id: "03",
    title: "Cinematic Video Hub",
    description:
      "Professional video editing using CapCut. Leveraging custom fonts, PNGs, and visual elements for high-impact results.",
    tags: ["CapCut", "Video Editing", "Visual Arts"],
    year: "2023",
    color: "#00aaff",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section
      id="work"
      style={{
        background: "var(--bg)",
        padding: "clamp(80px, 12vw, 160px) clamp(24px, 6vw, 80px)",
      }}
    >
      {/* Section header */}
      <div style={{ marginBottom: "clamp(48px, 8vw, 96px)" }}>
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            display: "inline-block",
            fontSize: 12,
            fontWeight: 500,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#c8ff00",
            marginBottom: 16,
          }}
        >
          Selected Work
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontSize: "clamp(36px, 6vw, 80px)",
            fontWeight: 900,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            color: "#f0f0f0",
          }}
        >
          Case Studies
        </motion.h2>
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
          gap: 24,
        }}
      >
        {PROJECTS.map((project, i) => (
          <motion.a
            href={project.link}
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.12 }}
            whileHover={{ scale: 1.02, y: -4 }}
            style={{
              display: "block",
              textDecoration: "none",
              background: "rgba(255,255,255,0.04)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 20,
              padding: "clamp(28px, 4vw, 40px)",
              cursor: "pointer",
              position: "relative",
              overflow: "hidden",
              transition: "box-shadow 0.3s ease, border-color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = `0 0 40px ${project.color}22, 0 20px 60px rgba(0,0,0,0.4)`;
              (e.currentTarget as HTMLElement).style.borderColor = `${project.color}44`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
            }}
          >
            {/* Accent glow background */}
            <div
              style={{
                position: "absolute",
                top: -60,
                right: -60,
                width: 200,
                height: 200,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${project.color}18 0%, transparent 70%)`,
                pointerEvents: "none",
              }}
            />

            {/* Project number + year */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 32,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.15em",
                  color: project.color,
                }}
              >
                {project.id}
              </span>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 400,
                  color: "rgba(240,240,240,0.3)",
                  letterSpacing: "0.05em",
                }}
              >
                {project.year}
              </span>
            </div>

            {/* Title */}
            <h3
              style={{
                fontSize: "clamp(22px, 3vw, 32px)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "#f0f0f0",
                marginBottom: 16,
                lineHeight: 1.2,
              }}
            >
              {project.title}
            </h3>

            {/* Description */}
            <p
              style={{
                fontSize: "clamp(13px, 1.4vw, 15px)",
                fontWeight: 300,
                color: "rgba(240,240,240,0.5)",
                lineHeight: 1.7,
                marginBottom: 32,
              }}
            >
              {project.description}
            </p>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 32 }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(240,240,240,0.4)",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 100,
                    padding: "4px 12px",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTA */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                fontWeight: 600,
                color: project.color,
                letterSpacing: "0.05em",
              }}
            >
              View Case Study
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                <path
                  d="M7 17L17 7M17 7H7M17 7v10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
