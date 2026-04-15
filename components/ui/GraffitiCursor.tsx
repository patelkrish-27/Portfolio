"use client";

import { useEffect, useRef } from "react";

interface GraffitiCursorProps {
  dotColor?: string;
  sprayColor?: string;
  sprayCount?: number;
  spraySize?: number;
  sprayRadius?: number;
}

export default function GraffitiCursor({
  dotColor = "#1db954", // Spotify Green
  sprayColor = "#50ff79", // Lighter green for spray
  sprayCount = 6,
  spraySize = 3.5,
  sprayRadius = 16,
}: GraffitiCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Disable the cursor effect on mobile or touch devices entirely
    const isTouchDevice = 
      'ontouchstart' in window || 
      navigator.maxTouchPoints > 0 || 
      window.matchMedia("(max-width: 768px)").matches;
      
    if (isTouchDevice) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let cursor = { x: -100, y: -100 };
    let previousCursor = { x: -100, y: -100 };
    let sprays: { x: number; y: number; r: number; o: number }[] = [];
    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const handlePointerMove = (e: PointerEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      const dx = x - previousCursor.x;
      const dy = y - previousCursor.y;
      const velocity = Math.sqrt(dx * dx + dy * dy);

      cursor = { x, y };

      if (previousCursor.x !== -100 && previousCursor.y !== -100 && velocity > 1.8) {
        const moveAngle = Math.atan2(dy, dx) + Math.PI;
        const sprayDensity = Math.floor(
          Math.max(sprayCount * 3.9 * Math.min(velocity / 7, 2.75), 10)
        );

        for (let i = 0; i < sprayDensity; i++) {
          const t = i / (sprayDensity - 1);
          const d = sprayRadius * 2.28 * t * (0.84 + Math.random() * 0.24);

          const angleSpread = Math.PI * 1.71;
          let angle = moveAngle + (Math.random() - 0.5) * angleSpread;

          if (Math.random() < 0.54) {
            angle = moveAngle + (Math.random() - 0.5) * Math.PI * 2.17;
          }

          const ox = Math.cos(angle) * d;
          const oy = Math.sin(angle) * d;

          const rsize = spraySize * (0.07 + 0.057 * (1 - t) + Math.random() * 0.07);
          const alpha = (1 - t) * (0.38 + 0.54 * Math.min(velocity / 25, 1));

          sprays.push({
            x: x + ox,
            y: y + oy,
            r: rsize,
            o: Math.max(0.12, Math.min(0.88, alpha)),
          });
        }
      }

      previousCursor = { x, y };
    };

    window.addEventListener("pointermove", handlePointerMove);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // We maintain a list of sprays and filter out dead ones smoothly
      for (let i = sprays.length - 1; i >= 0; i--) {
        const s = sprays[i];
        
        // fade speed: removes at approx 0.012 per frame => takes ~1-1.5 seconds to fade
        s.o -= 0.012;

        // Draw spray particle
        if (s.o > 0) {
          ctx.globalAlpha = s.o;
          ctx.fillStyle = sprayColor;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Remove dead particle
          sprays.splice(i, 1);
        }
      }

      // Draw cursor dot and reset globalAlpha immediately
      if (cursor.x > -50) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = dotColor;

        // Apply shadow using canvas context
        ctx.shadowColor = dotColor;
        ctx.shadowBlur = 6;
        ctx.shadowOffsetY = 2;

        ctx.beginPath();
        // The original dot has width/height 14 (radius 7)
        ctx.arc(cursor.x, cursor.y, 7, 0, Math.PI * 2);
        ctx.fill();

        // Reset shadow for the spray particles in the next frame
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Hide native cursor globally across the client window
    document.body.style.cursor = "none";

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      cancelAnimationFrame(animationFrameId);
      document.body.style.cursor = "auto";
    };
  }, [dotColor, sprayColor, sprayCount, sprayRadius, spraySize]);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 9999,
        overflow: "hidden",
      }}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
