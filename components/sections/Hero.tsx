"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import GreenButton from "@/components/ui/GreenButton";
import OutlineButton from "@/components/ui/OutlineButton";
import { TYPEWRITER_ROLES, PERSONAL } from "@/lib/constants";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = TYPEWRITER_ROLES[roleIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
          if (displayText.length + 1 === currentRole.length) {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          setDisplayText(currentRole.slice(0, displayText.length - 1));
          if (displayText.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % TYPEWRITER_ROLES.length);
          }
        }
      },
      isDeleting ? 30 : 50
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20"
    >
      {/* Radial green glow — top */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(29,185,84,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Concentric ring circles — static, dense, full-width */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] md:w-[100vw] h-[150vh] md:h-[100vh] z-0 pointer-events-none flex items-center justify-center scale-[1.2] md:scale-100">
        {/* Central green radial glow */}
        <div
          className="absolute rounded-full"
          style={{
            width: 1800,
            height: 1800,
            background:
              "radial-gradient(circle, rgba(29,185,84,0.12) 0%, rgba(29,185,84,0.05) 15%, rgba(29,185,84,0.02) 35%, transparent 65%)",
          }}
        />
        {/* Dense static rings: every 80px from 120px → ~2040px */}
        {Array.from({ length: 24 }, (_, i) => 120 + i * 80).map((size, i) => (
          <span
            key={size}
            className="absolute rounded-full border border-[#1db954]"
            style={{
              width: size,
              height: size,
              opacity: Math.max(0.008, 0.09 - i * 0.002),
            }}
          />
        ))}
      </div>

      {/* Centered content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-14 sm:py-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center"
        >
          <p className="text-text-muted text-base sm:text-xl font-light mb-2">Hi, I&apos;m</p>

          <h1 className="text-[2rem] leading-[1.15] sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4">
            {PERSONAL.name}
            <br />
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(to right, #ffffff, #1db954, #059669)",
              }}
            >
              {PERSONAL.title}
            </span>
          </h1>

          {/* Typewriter */}
          <div className="mt-2 h-10 flex items-center justify-center">
            <span className="text-xl sm:text-2xl md:text-3xl font-medium text-accent">
              {displayText}
            </span>
            <span className="text-xl sm:text-2xl md:text-3xl text-accent animate-pulse ml-0.5">|</span>
          </div>

          <p className="text-text-muted text-base sm:text-lg max-w-xl mt-4">
            {PERSONAL.shortBio}
          </p>

          {/* CTAs */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 1 }}
            className="flex flex-wrap gap-3 sm:gap-4 mt-8 justify-center"
          >
            <GreenButton
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Projects
            </GreenButton>
            <OutlineButton href="/resume.pdf" target="_blank">
              Download CV
            </OutlineButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}