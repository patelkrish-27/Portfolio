"use client";

import { useEffect, useRef } from "react";
import {
  User, Mail, Phone, MapPin, GraduationCap,
  Download, Sparkles,
} from "lucide-react";


/* ─────────────────────────── data ─────────────────────────── */
const BENTO_CARDS = [
  { Icon: User,          label: "NAME",      value: "Krish Patel" },
  { Icon: Mail,          label: "EMAIL",     value: "krishpatel27x@gmail.com" },
  { Icon: Phone,         label: "PHONE",     value: "+91-951-214-0159" },
  { Icon: MapPin,        label: "LOCATION",  value: "Vadodara, Gujarat" },
  { Icon: GraduationCap, label: "DEGREE",    value: "B.Tech in CSE" },
];

/* ─────────────────────── sub-components ───────────────────── */
function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="pill-item inline-flex items-center bg-[#1db954]/10 text-[#1db954]
                 border border-[#1db954]/20 px-2.5 py-0.5 rounded-md text-base
                 font-medium mx-0.5 leading-snug opacity-0"
    >
      {children}
    </span>
  );
}

function BioWithPills() {
  return (
    <p
      data-ab="bio"
      className="text-white/70 text-lg leading-[1.85] font-light opacity-0"
    >
      I&apos;m an innovative{" "}
      <Pill>Computer Engineering</Pill> student with strong programming skills
      and hands-on experience in{" "}
      <Pill>mobile app development</Pill>,{" "}
      <Pill>web development</Pill>, and{" "}
      <Pill>IoT solutions</Pill>. I build with{" "}
      <Pill>React Native</Pill>, <Pill>Next.js</Pill>, and{" "}
      <Pill>Node.js</Pill> — crafting digital products that are fast, scalable,
      and delightful to use. My work spans from production mobile apps to
      prize-winning{" "}
      <Pill>mathematical optimization</Pill> and embedded{" "}
      <Pill>ESP32</Pill> systems. I&apos;m always chasing clean code and
      meaningful impact.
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

      // Phase 3 — Bio paragraph block
      tl.add({
        targets: q('[data-ab="bio"]'),
        opacity: [0, 1],
        translateY: ["20px", "0px"],
        duration: 500,
      }, "-=450");

      // Phase 4A — Pills "pop" with spring easing
      // pills total group duration = 550ms dur + (8-1)×45ms stagger = 865ms
      tl.add({
        targets: qa(".pill-item"),
        scale: [0.75, 1],
        opacity: [0, 1],
        duration: 550,
        delay: anime.stagger(45),
        easing: "spring(1, 80, 10, 0)",
      }, "-=350");

      // Phase 4B — Bento cards: co-start with pills (back up by full pills group = 865ms)
      // bento total group duration = 650ms dur + (5-1)×110ms stagger = 1090ms
      tl.add({
        targets: qa(".about-card"),
        opacity: [0, 1],
        translateY: ["30px", "0px"],
        scale: [0.88, 1],
        duration: 650,
        delay: anime.stagger(110, { grid: [2, 3], from: "first" }),
        easing: "easeOutElastic(1, .65)",
      }, "-=865");

      // Phase 5 — Download CV: after last bento card lands (immediately after bento group)
      tl.add({
        targets: q('[data-ab="cta-btn"]'),
        opacity: [0, 1],
        translateY: ["14px", "0px"],
        duration: 450,
      }, "-=100");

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
    <section ref={sectionRef} id="about" className="relative py-28 bg-[#000]">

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
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold
                     tracking-tight text-white mb-14 opacity-0"
        >
          About Me<span className="text-[#1db954]">.</span>
        </h2>

        {/* ── Two-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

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

            {/* Bento grid */}
            <div className="grid grid-cols-2 gap-3">
              {BENTO_CARDS.map(({ Icon, label, value }, i) => (
                <div
                  key={label}
                  className={`about-card bg-white/5 border border-white/8 rounded-2xl
                               p-4 flex flex-col gap-2 cursor-default opacity-0
                               ${i === 4 ? "col-span-2" : ""}`}
                >
                  <Icon size={18} className="text-[#1db954]" />
                  <p className="text-white/40 text-[10px] font-semibold tracking-widest uppercase">
                    {label}
                  </p>
                  <p className="text-white font-semibold text-sm leading-snug">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
