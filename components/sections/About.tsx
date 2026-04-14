"use client";

import { useEffect, useRef } from "react";
import * as LucideIcons from "lucide-react";
import { Download, Sparkles } from "lucide-react";
import { ABOUT_INFO, PERSONAL } from "@/lib/constants";
import DotGrid from "@/components/ui/DotGrid";

/* ─────────────────────── sub-components ───────────────────── */
function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="pill-item inline-flex items-center bg-[#1db954]/10 text-[#1db954]
                 border border-[#1db954]/20 px-2.5 py-0.5 rounded-md text-sm sm:text-base
                 font-medium mx-0.5 leading-snug opacity-0"
    >
      {children}
    </span>
  );
}

function BioWithPills() {
  const parts = PERSONAL.aboutBio.split(/(\[.*?\])/);
  return (
    <p
      data-ab="bio"
      className="text-white/70 text-base sm:text-lg leading-[1.85] font-light opacity-0"
    >
      {parts.map((part, i) =>
        part.startsWith("[") && part.endsWith("]") ? (
          <Pill key={i}>{part.slice(1, -1)}</Pill>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </p>
  );
}

/* ──────────────────────── main section ────────────────────── */
export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const startAnimation = async () => {
      // Dynamic import — anime is client-only
      const anime = (await import("animejs")).default;
      const section = sectionRef.current;
      if (!section || hasAnimated.current) return;
      hasAnimated.current = true;

      const q = <T extends Element>(sel: string) =>
        section.querySelector<T>(sel);
      const qa = <T extends Element>(sel: string) =>
        section.querySelectorAll<T>(sel);

      /* ── Timeline ── */
      const tl = anime.timeline({ easing: "easeOutCubic" });

      // Phase 1 — Badge
      tl.add({
        targets: q('[data-ab="badge"]'),
        opacity: [0, 1],
        translateY: ["-12px", "0px"],
        duration: 400,
      });

      // Phase 2 — Heading: mask-style slide-up
      tl.add({
        targets: q('[data-ab="heading"]'),
        opacity: [0, 1],
        translateY: ["32px", "0px"],
        duration: 700,
      }, "-=220");

      // Left and Right Columns Sync point (both start at 430ms)
      const COLUMNS_START = 430;

      // Phase 3 — Bio paragraph block (LEFT)
      tl.add({
        targets: q('[data-ab="bio"]'),
        opacity: [0, 1],
        translateY: ["20px", "0px"],
        duration: 500,
      }, COLUMNS_START);

      // Phase 4A — Bento cards (RIGHT) -- starts precisely with bio text
      tl.add({
        targets: qa(".about-card"),
        opacity: [0, 1],
        translateY: ["30px", "0px"],
        scale: [0.88, 1],
        duration: 650,
        delay: anime.stagger(110, { grid: [2, 3], from: "first" }),
        easing: "easeOutElastic(1, .65)",
      }, COLUMNS_START);

      // Phase 4B — Pills "pop" (LEFT INSIDE BIO)
      tl.add({
        targets: qa(".pill-item"),
        scale: [0.75, 1],
        opacity: [0, 1],
        duration: 550,
        delay: anime.stagger(45),
        easing: "spring(1, 80, 10, 0)",
      }, COLUMNS_START + 150);

      // Phase 5 — Download CV
      tl.add({
        targets: q('[data-ab="cta-btn"]'),
        opacity: [0, 1],
        translateY: ["14px", "0px"],
        duration: 450,
      }, COLUMNS_START + 800);

      /* ── Hover interactions ── */
      qa<HTMLElement>(".about-card").forEach((card) => {
        card.addEventListener("mouseenter", () =>
          anime({ targets: card, translateY: -6, duration: 260, easing: "easeOutCubic" })
        );
        card.addEventListener("mouseleave", () =>
          anime({ targets: card, translateY: 0, duration: 260, easing: "easeOutCubic" })
        );
      });

      const ctaBtn = q<HTMLAnchorElement>('[data-ab="cta-btn"]');
      if (ctaBtn) {
        ctaBtn.addEventListener("mouseenter", () =>
          anime({ targets: ctaBtn, scale: 1.055, duration: 300, easing: "easeOutCubic" })
        );
        ctaBtn.addEventListener("mouseleave", () =>
          anime({ targets: ctaBtn, scale: 1, duration: 300, easing: "easeOutCubic" })
        );
      }
    };

    // Trigger animation when section scrolls into view (once)
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative py-20 sm:py-28 bg-[#000]">
      <DotGrid absolute />

      {/* Faint top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(29,185,84,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header badge ── */}
        <div className="flex justify-start mb-6">
          <span
            data-ab="badge"
            className="inline-flex items-center gap-1.5 bg-[#1db954]/10
                       border border-[#1db954]/25 text-[#1db954] text-xs
                       font-semibold px-4 py-1.5 rounded-full tracking-wider
                       uppercase opacity-0"
          >
            <Sparkles size={12} />
            Discover My Journey
          </span>
        </div>

        {/* ── Section heading ── */}
        <h2
          data-ab="heading"
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold
                     tracking-tight text-white mb-14 opacity-0"
        >
          About Me<span className="text-[#1db954]">.</span>
        </h2>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12 items-start">

          {/* Left — Bio (60%) */}
          <div className="lg:col-span-3 flex flex-col gap-8">
            <BioWithPills />

            {/* Download CV button */}
            <div>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                data-ab="cta-btn"
                className="inline-flex items-center gap-2 bg-white hover:bg-white/90
                           text-black font-semibold text-sm px-6 py-3 rounded-xl
                           transition-colors duration-200 opacity-0"
              >
                <Download size={16} />
                Download CV
              </a>
            </div>
          </div>

          {/* Right — Bento cards (40%) */}
           <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-3">
              {ABOUT_INFO.map(({ icon, label, value }, i) => {
                const IconComponent = LucideIcons[
                  icon as keyof typeof LucideIcons
                ] as React.ComponentType<{ size?: number; className?: string }> | undefined;
                return (
                  <div
                    key={label}
                    className={`about-card bg-white/5 border border-white/8 rounded-2xl
                                 p-4 flex flex-col gap-2 cursor-default opacity-0
                                 ${i === 4 ? "col-span-2" : ""}`}
                  >
                    {IconComponent && <IconComponent size={18} className="text-[#1db954]" />}
                    <p className="text-white/40 text-[10px] font-semibold tracking-widest uppercase">
                      {label}
                    </p>
                    <p className="text-white font-semibold text-sm leading-snug break-all">
                      {value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
