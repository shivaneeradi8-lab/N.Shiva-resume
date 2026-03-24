"use client";

import { useRef } from "react";
import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  return (
    <main style={{ background: "#121212" }}>
      <Navbar />

      {/* Hero Scrollytelling — 500vh scroll space */}
      <div style={{ position: "relative" }}>
        {/* Canvas renders the image sequence */}
        <div ref={scrollContainerRef} style={{ position: "relative" }}>
          <ScrollyCanvas />
          {/* Overlay text sits absolutely OVER the canvas scroll container */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              top: 0,
              pointerEvents: "none",
            }}
          >
            <Overlay containerRef={scrollContainerRef} />
          </div>
        </div>
      </div>

      {/* Below the scroll — normal page content */}
      <Projects />
      <Footer />
    </main>
  );
}
