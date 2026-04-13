"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-spy: detect which section is currently in viewport
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace("#", ""));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav
        // className={`fixed top-5 left-0 right-0 z-50 transition-all duration-300 bg-transparent`}
        className={`fixed top-0 py-3 left-0 right-0 z-50 border-b transition-all duration-300 ${scrolled
          ? "backdrop-blur-md bg-black/60 border-white/10 shadow-lg"
          : "bg-transparent border-transparent"
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">

          {/* Logo — green square with black K */}
          <div className="relative">
            <button
              onClick={() => handleNavClick("#hero")}
              aria-label="Back to top"
              className="group relative flex items-center justify-center select-none rounded-xl 
                focus-visible:outline-none focus-visible:ring-2 
                focus-visible:ring-[#1db954]/60 focus-visible:ring-offset-2 
                focus-visible:ring-offset-transparent"
            >
              {/* Glow effect */}
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-xl bg-[#1db954]/25 blur-lg 
                  transition-all duration-300 opacity-0 scale-75 
                  group-hover:opacity-100 group-hover:scale-125"
              ></span>

              {/* Icon / Logo */}
              <svg
                viewBox="0 0 24 24"
                className="relative z-10 text-[#1db954] transition-all duration-300 ease-out 
                  group-hover:text-white 
                  group-hover:drop-shadow-[0_0_14px_rgba(29,185,84,0.75)]"
                width="52"
                height="52"
                fill="currentColor"
              >
                <path d="M11.676 2.001l.324 -.001c7.752 0 10 2.248 10 10l-.005 .642c-.126 7.235 -2.461 9.358 -9.995 9.358l-.642 -.005c-7.13 -.125 -9.295 -2.395 -9.358 -9.67v-.325c0 -7.643 2.185 -9.936 9.676 -9.999m2.854 5.151a1 1 0 0 0 -1.378 .318l-2.152 3.443v-2.913a1 1 0 0 0 -.883 -.993l-.117 -.007a1 1 0 0 0 -1 1v8a1 1 0 0 0 2 0v-2.914l2.152 3.444a1 1 0 0 0 1.276 .374l.102 -.056l.095 -.068a1 1 0 0 0 .223 -1.31l-2.17 -3.47l2.17 -3.47a1 1 0 0 0 -.318 -1.378"></path>
              </svg>
            </button>
          </div>

          {/* Desktop Nav — dark capsule */}
          <div className="hidden lg:flex items-center 
                  bg-white/5 border border-[#1db954]/30 backdrop-blur-sm 
                  shadow-[0_0_15px_rgba(29,185,84,0.1)]
                  rounded-full px-2 py-2 gap-2 h-[52px]">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              const isPortfolio = link.label === "Portfolio";

              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`flex items-center gap-2 px-5 py-4 h-full rounded-full text-base font-medium 
                      transition-all duration-300 group
          ${isActive
                      ? "bg-[#1db954]/[0.12] ring-1 ring-[#1db954]/20 text-[#1db954]"
                      : "text-white/80 hover:text-white hover:bg-white/5"
                    }`}
                >
                  {link.label}

                  {isPortfolio && (
                    <ChevronDown
                      size={16}
                      className={`transition-all duration-300 
              ${isActive ? "text-[#1db954]" : "text-white/60 group-hover:text-white"}`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop CTA — Get Started pill */}
          <button
            onClick={() => handleNavClick("#contact")}
            className="hidden lg:flex items-center gap-3 
              bg-[#1db954] hover:bg-[#17a348] 
              text-white font-semibold text-base 
              px-6 h-[52px] rounded-4xl 
              transition-all duration-300 
              shadow-[0_0_20px_rgba(29,185,84,0.3)] 
              hover:shadow-[0_0_32px_rgba(29,185,84,0.6)] 
              group"
          >
            Get Started

            <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center 
                    group-hover:bg-white/30 transition-colors duration-300">
              <ArrowRight size={14} className="text-white" />
            </span>
          </button>
          {/* Mobile hamburger */}
          {/* Mobile hamburger — FIXED */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden inline-flex items-center justify-center 
    w-10 h-10 rounded-full
    bg-white/10 border border-white/20 backdrop-blur-sm
    text-white hover:bg-white/20 transition-all duration-200"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-5 px-6 lg:hidden"
          >
            {NAV_LINKS.map((link, i) => {
              const isPortfolio = link.label === "Portfolio";
              return (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => handleNavClick(link.href)}
                  className={`flex items-center gap-1.5 text-xl sm:text-2xl font-semibold transition-colors ${activeSection === link.href.replace("#", "")
                    ? "text-[#1db954]"
                    : "text-white hover:text-[#1db954]"
                    }`}
                >
                  {link.label}
                  {/* {isPortfolio && <ChevronDown size={18} />} */}
                </motion.button>
              );
            })}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.08 }}
              onClick={() => handleNavClick("#contact")}
              className="flex items-center gap-2 bg-[#1db954] hover:bg-[#17a348] text-white font-semibold px-6 py-3 rounded-full transition-all duration-300 mt-2 group"
            >
              Get Started
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <ArrowRight size={12} />
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
