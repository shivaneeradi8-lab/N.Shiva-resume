"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, AnimatePresence } from "framer-motion";

const TOTAL_FRAMES = 80;

// Generate sorted frame filenames
const FRAMES = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
  const n = String(i).padStart(2, "0");
  return `/sequence/frame_${n}_delay-0.062s.png`;
});

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [isReady, setIsReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(
    scrollYProgress,
    [0, 1],
    [0, TOTAL_FRAMES - 1]
  );

  // Preload all images
  useEffect(() => {
    let loadedCount = 0;
    imagesRef.current = FRAMES.map((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        // If this is the starting frame OR we've loaded enough to start
        if (index === 0 || index === Math.round(frameIndex.get())) {
          drawFrame(index);
          if (index === 0) setIsReady(true);
        }
        
        // Safety: if we've loaded at least 5 frames, we're likely good to go
        if (loadedCount > 5 && !isReady) setIsReady(true);
      };
      return img;
    });
  }, []);

  // Draw cover-fit frame on canvas
  function drawFrame(index: number) {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const dx = (cw - sw) / 2;
    const dy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, sw, sh);
  }

  // Handle canvas resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(currentFrameRef.current);
    }

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // Subscribe to scroll-driven frame changes
  useEffect(() => {
    const unsubscribe = frameIndex.on("change", (latest) => {
      const idx = Math.round(Math.min(Math.max(latest, 0), TOTAL_FRAMES - 1));
      if (idx !== currentFrameRef.current) {
        currentFrameRef.current = idx;
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(idx));
      }
    });
    return () => {
      unsubscribe();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [frameIndex]);

  return (
    <div
      ref={containerRef}
      style={{ height: "500vh", position: "relative" }}
    >
      <AnimatePresence>
        {!isReady && (
          <motion.div
            className="sequence-loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          right: 0,
          height: "100dvh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
          zIndex: 5,
        }}
      >
        <div
          style={{
            width: 2,
            height: 40,
            background: "rgba(255,255,255,0.15)",
            borderRadius: 1,
            overflow: "hidden",
          }}
        >
          <motion.div
            style={{
              width: "100%",
              background: "#c8ff00",
              borderRadius: 1,
            }}
            initial={{ height: 0 }}
            animate={{ height: "100%" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    )}
  </AnimatePresence>

      {/* Sticky canvas */}
      <div
        style={{
          position: "sticky",
          top: 0,
          width: "100%",
          height: "100dvh",
          overflow: "hidden",
        }}
      >
        <canvas
          ref={canvasRef}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            background: "#121212",
          }}
        />
      </div>
    </div>
  );
}
