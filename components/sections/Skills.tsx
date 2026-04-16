"use client";

import { motion } from "framer-motion";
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
  return (
    <section id="skills" className="relative py-28 bg-[#000]">
      <DotGrid absolute />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(29,185,84,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="flex justify-center mb-10 sm:mb-14"
        >
          <span
            className="inline-flex items-center gap-2 bg-[#1db954]/10
                       border border-[#1db954]/25 text-[#1db954] text-xs
                       font-semibold px-5 py-2 rounded-full tracking-[0.15em]
                       uppercase"
          >
            <Sparkles size={14} />
            Skills & Technologies
          </span>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4 grid-flow-dense">
          {SKILLS_FLAT.map(({ name, icon }, idx) => {
            const isRow2Or4 = (idx >= 4 && idx <= 7) || (idx >= 12 && idx <= 15);

            return (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 24, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: "spring", stiffness: 180, damping: 18, delay: 0.12 + idx * 0.04 }}
                whileHover={{ y: -4 }}
                className={`skill-card group relative flex flex-row justify-center items-center gap-4
                           w-full min-h-16 sm:min-h-18 rounded-2xl sm:rounded-full px-4
                           bg-gradient-to-b from-white/[0.06] to-transparent
                           border border-white/10 backdrop-blur-md
                           cursor-default overflow-hidden
                           transition-all duration-500
                           hover:border-[#1db954]/60
                           hover:shadow-[0_12px_40px_-10px_rgba(29,185,84,0.4)]
                           ${isRow2Or4 ? "lg:translate-x-12" : ""}`}
              >
                <div
                  className="absolute inset-0 w-[200%] -translate-x-full
                             bg-gradient-to-r from-transparent via-white/[0.08] to-transparent
                             transition-transform duration-1000
                             group-hover:translate-x-full pointer-events-none"
                  aria-hidden="true"
                />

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

                <span className="min-w-0 text-[15px] sm:text-lg font-bold text-white/80 tracking-wide transition-colors duration-300 group-hover:text-white break-words">
                  {name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
