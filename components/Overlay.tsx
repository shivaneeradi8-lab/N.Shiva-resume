"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface TextSection {
  id: string;
  startProgress: number;
  peakProgress: number;
  endProgress: number;
  align: "center" | "left" | "right";
  eyebrow?: string;
  headline: string;
  sub?: string;
}

const SECTIONS: TextSection[] = [
  {
    id: "intro",
    startProgress: 0,
    peakProgress: 0.08,
    endProgress: 0.22,
    align: "center",
    eyebrow: "Hello, I'm",
    headline: "Shiva.",
    sub: "Web Developer & Content Creator",
  },
  {
    id: "craft",
    startProgress: 0.25,
    peakProgress: 0.35,
    endProgress: 0.52,
    align: "left",
    eyebrow: "What I do",
    headline: "I craft digital\nstories.",
    sub: "Frontend Enthusiast · Social Media Designer",
  },
  {
    id: "bridge",
    startProgress: 0.56,
    peakProgress: 0.65,
    endProgress: 0.82,
    align: "right",
    eyebrow: "My approach",
    headline: "Visuals meet\ncode.",
    sub: "Nizamabad · Telangana · 📍 India",
  },
];

function Section({
  section,
  scrollYProgress,
}: {
  section: TextSection;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const { startProgress, peakProgress, endProgress, align, eyebrow, headline, sub } = section;

  const opacity = useTransform(
    scrollYProgress,
    [startProgress, peakProgress, endProgress - 0.04, endProgress],
    [0, 1, 1, 0]
  );
  const y = useTransform(
    scrollYProgress,
    [startProgress, peakProgress, endProgress - 0.04, endProgress],
    [60, 0, 0, -40]
  );

  const alignStyle: React.CSSProperties =
    align === "center"
      ? { textAlign: "center", alignItems: "center" }
      : align === "left"
      ? { textAlign: "left", alignItems: "flex-start", paddingLeft: "clamp(24px, 8vw, 120px)" }
      : { textAlign: "right", alignItems: "flex-end", paddingRight: "clamp(24px, 8vw, 120px)" };

  return (
    <motion.div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        opacity,
        y,
        pointerEvents: "none",
        ...alignStyle,
      }}
    >
      {eyebrow && (
        <span
          style={{
            display: "inline-block",
            fontSize: "clamp(10px, 1.2vw, 13px)",
            fontWeight: 500,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#c8ff00",
            marginBottom: 20,
          }}
        >
          {eyebrow}
        </span>
      )}
      <h2
        style={{
          fontSize: "clamp(42px, 8vw, 112px)",
          fontWeight: 900,
          lineHeight: 1.05,
          letterSpacing: "-0.03em",
          color: "#f0f0f0",
          whiteSpace: "pre-line",
          margin: 0,
        }}
      >
        {headline}
      </h2>
      {sub && (
        <p
          style={{
            marginTop: 20,
            fontSize: "clamp(14px, 1.6vw, 18px)",
            fontWeight: 300,
            color: "rgba(240,240,240,0.5)",
            letterSpacing: "0.02em",
          }}
        >
          {sub}
        </p>
      )}
    </motion.div>
  );
}

export default function Overlay({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Scroll hint indicator
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 10,
        pointerEvents: "none",
      }}
    >
      {/* Each sticky frame must be wrapped stickily itself */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100dvh",
          width: "100%",
        }}
      >
        {SECTIONS.map((section) => (
          <Section
            key={section.id}
            section={section}
            scrollYProgress={scrollYProgress}
          />
        ))}

        {/* Scroll hint */}
        <motion.div
          style={{
            position: "absolute",
            bottom: 40,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: scrollHintOpacity,
          }}
        >
          <span
            style={{
              fontSize: 11,
              fontWeight: 500,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.3)",
            }}
          >
            Scroll
          </span>
          <motion.div
            style={{
              width: 1,
              height: 40,
              background: "linear-gradient(to bottom, rgba(200,255,0,0.6), transparent)",
            }}
            animate={{ scaleY: [0, 1], transformOrigin: "top" }}
            transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </div>
  );
}
