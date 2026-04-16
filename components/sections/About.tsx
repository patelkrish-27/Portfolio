"use client";

import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { Download, Sparkles } from "lucide-react";
import { ABOUT_INFO, PERSONAL } from "@/lib/constants";

function Pill({ children, order }: { children: React.ReactNode; order: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.78, y: 6 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.45, delay: 0.35 + order * 0.05, ease: "easeOut" }}
      className="pill-item inline-flex items-center bg-[#1db954]/10 text-[#1db954]
                 border border-[#1db954]/20 px-2.5 py-0.5 rounded-md text-sm sm:text-base
                 font-medium mx-0.5 leading-snug"
    >
      {children}
    </motion.span>
  );
}

function BioWithPills() {
  const parts = PERSONAL.aboutBio.split(/(\[.*?\])/);
  const pillIndexes = parts
    .map((part, index) => (part.startsWith("[") && part.endsWith("]") ? index : -1))
    .filter((index) => index !== -1);

  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
      className="text-white/70 text-base sm:text-lg leading-[1.85] font-light"
    >
      {parts.map((part, i) => {
        if (part.startsWith("[") && part.endsWith("]")) {
          const order = pillIndexes.indexOf(i);

          return (
            <Pill key={i} order={order}>
              {part.slice(1, -1)}
            </Pill>
          );
        }

        return <span key={i}>{part}</span>;
      })}
    </motion.p>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#000]">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(29,185,84,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="flex justify-start mb-6"
        >
          <span
            className="inline-flex items-center gap-1.5 bg-[#1db954]/10
                       border border-[#1db954]/25 text-[#1db954] text-xs
                       font-semibold px-4 py-1.5 rounded-full tracking-wider
                       uppercase"
          >
            <Sparkles size={12} />
            Discover My Journey
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold
                     tracking-tight text-white mb-14"
        >
          About Me<span className="text-[#1db954]">.</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12 items-start">
          <div className="lg:col-span-3 flex flex-col gap-8">
            <BioWithPills />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.32, ease: "easeOut" }}
            >
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 bg-white hover:bg-white/90
                           text-black font-semibold text-sm px-6 py-3 rounded-xl
                           transition-colors duration-200"
              >
                <Download size={16} />
                Download CV
              </motion.a>
            </motion.div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-5">
            <div className="grid grid-cols-2 gap-3">
              {ABOUT_INFO.map(({ icon, label, value }, i) => {
                const IconComponent = LucideIcons[
                  icon as keyof typeof LucideIcons
                ] as React.ComponentType<{ size?: number; className?: string }> | undefined;

                return (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ type: "spring", stiffness: 170, damping: 18, delay: 0.22 + i * 0.1 }}
                    whileHover={{ y: -6 }}
                    className={`about-card bg-white/5 border border-white/8 rounded-2xl
                                 p-4 flex flex-col gap-2 cursor-default
                                 ${i === 4 ? "col-span-2" : ""}`}
                  >
                    {IconComponent && <IconComponent size={18} className="text-[#1db954]" />}
                    <p className="text-white/40 text-[10px] font-semibold tracking-widest uppercase">
                      {label}
                    </p>
                    <p className="text-white font-semibold text-sm leading-snug break-all">
                      {value}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
