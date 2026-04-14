"use client";

import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import Image from "next/image";
import DotGrid from "@/components/ui/DotGrid";

/* ── Skill data mapped to /tech_logos/ files ── */
const SKILLS_FLAT = [
  { name: "React Native", icon: "/tech_logos/react_native.svg" },
  { name: "React.js", icon: "/tech_logos/react_js.svg" },
  { name: "HTML5", icon: "/tech_logos/html5.svg" },
  { name: "CSS3", icon: "/tech_logos/css3.svg" },

  { name: "JavaScript", icon: "/tech_logos/javascript.svg" },
  { name: "TypeScript", icon: "/tech_logos/typescript.svg" },
  { name: "Python", icon: "/tech_logos/python.svg" },
  { name: "Dart", icon: "/tech_logos/dart.svg" },

  { name: "Node.js", icon: "/tech_logos/node_js.svg" },
  { name: "Express", icon: "/tech_logos/express.svg" },
  { name: "MongoDB", icon: "/tech_logos/mongodb.svg" },
  { name: "Firebase", icon: "/tech_logos/firebase.svg" },

  { name: "Expo", icon: "/tech_logos/expo.svg" },
  { name: "Flutter", icon: "/tech_logos/flutter.svg" },
  { name: "Next.js", icon: "/tech_logos/next_js.svg" },
  { name: "Tailwind", icon: "/tech_logos/tailwind.svg" },

  { name: "C/C++", icon: "/tech_logos/c_c++.svg" },
  { name: "Arduino", icon: "/tech_logos/arduino.svg" },
  { name: "ESP32", icon: "/tech_logos/esp32.svg" },
  { name: "Git", icon: "/tech_logos/git.svg" },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const runAnimation = async () => {
      const anime = (await import("animejs")).default;
      const section = sectionRef.current;
      if (!section || hasAnimated.current) return;
      hasAnimated.current = true;

      const tl = anime.timeline({ easing: "easeOutCubic" });

      // Badge
      tl.add({
        targets: section.querySelector('[data-sk="badge"]'),
        opacity: [0, 1],
        translateY: ["-12px", "0px"],
        duration: 400,
      });

      // Skill cards — staggered ripple
      tl.add({
        targets: section.querySelectorAll(".skill-card"),
        opacity: [0, 1],
        translateY: ["24px", "0px"],
        scale: [0.92, 1],
        duration: 550,
        delay: anime.stagger(55, { grid: [4, 5], from: "first" }),
        easing: "easeOutElastic(1, .7)",
      }, "-=200");

      // Language Pills — staggered pop
      tl.add({
        targets: section.querySelectorAll(".skill-pill"),
        opacity: [0, 1],
        scale: [0.75, 1],
        duration: 550,
        delay: anime.stagger(30),
        easing: "spring(1, 80, 10, 0)",
      }, "-=400");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="relative py-28 bg-[#000]">
      <DotGrid absolute />
      {/* Faint green glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(29,185,84,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Badge ── */}
        <div className="flex justify-center mb-10 sm:mb-14">
          <span
            data-sk="badge"
            className="inline-flex items-center gap-2 bg-[#1db954]/10
                       border border-[#1db954]/25 text-[#1db954] text-xs
                       font-semibold px-5 py-2 rounded-full tracking-[0.15em]
                       uppercase opacity-0"
          >
            <Sparkles size={14} />
            Skills & Technologies
          </span>
        </div>

        {/* ── Bento Grid of Skill Tiles ── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4 grid-flow-dense">
          {SKILLS_FLAT.map(({ name, icon }, idx) => {
            // Apply col-span-2 to specific high-priority skills (e.g., JavaScript, React.js, Node.js, Next.js)
            // Assuming 4 items per row on desktop: Row 2 is idx 4-7, Row 4 is idx 12-15
            const isRow2Or4 = (idx >= 4 && idx <= 7) || (idx >= 12 && idx <= 15);

            return (
              <div
                key={name}
                className={`skill-card group relative flex flex-row justify-center items-center gap-4
                           w-full min-h-16 sm:min-h-18 rounded-2xl sm:rounded-full px-4
                           bg-gradient-to-b from-white/[0.06] to-transparent
                           border border-white/10 backdrop-blur-md
                           cursor-default overflow-hidden opacity-0
                           transition-all duration-500
                           hover:border-[#1db954]/60
                           hover:shadow-[0_12px_40px_-10px_rgba(29,185,84,0.4)]
                           ${isRow2Or4 ? "lg:translate-x-12" : ""}`}
              >
                {/* Shimmer sweep on hover */}
                <div
                  className="absolute inset-0 w-[200%] -translate-x-full
                             bg-gradient-to-r from-transparent via-white/[0.08] to-transparent
                             transition-transform duration-1000
                             group-hover:translate-x-full pointer-events-none"
                  aria-hidden="true"
                />

                {/* Tech logo */}
                <div
                  className="relative w-6 h-6 shrink-0
                             transition-transform duration-500
                             group-hover:scale-110
                             group-hover:drop-shadow-[0_0_12px_rgba(255,255,255,0.4)] bg-slate-800 rounded-lg p-4"
                >
                  <Image
                    src={icon}
                    alt={`${name} icon`}
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Skill name */}
                <span className="min-w-0 text-[15px] sm:text-lg font-bold text-white/80 tracking-wide transition-colors duration-300 group-hover:text-white break-words">
                  {name}
                </span>
              </div>
            );
          })}
        </div>

        {/* ── Categorized Skills (Language Pills) ── */}
        {/* <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
          {Object.entries(SKILLS).map(([category, skills]) => (
            <div key={category} className="flex flex-col gap-4">
              <h3 className="text-white/50 text-xs font-semibold tracking-[0.15em] uppercase border-b border-white/10 pb-3">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-pill inline-flex items-center justify-center bg-white/5 border border-white/10
                               text-white/80 px-3.5 py-1.5 rounded-lg text-sm transition-all duration-300
                               hover:bg-white/10 hover:text-white hover:border-[#1db954]/40 hover:-translate-y-0.5 cursor-default opacity-0"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
}
