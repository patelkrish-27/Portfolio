"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.body.scrollHeight - window.innerHeight;
      setVisible(scrollY > window.innerHeight);
      setProgress(docHeight > 0 ? scrollY / docHeight : 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  const circumference = 2 * Math.PI * 22;
  const offset = circumference - progress * circumference;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-5 right-4 sm:bottom-8 sm:right-8 z-50 w-12 h-12 flex items-center justify-center group"
      aria-label="Back to top"
    >
      {/* Progress ring */}
      <svg className="absolute inset-0 w-12 h-12 -rotate-90" viewBox="0 0 48 48">
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="rgba(29,185,84,0.2)"
          strokeWidth="3"
        />
        <circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="#1db954"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-150"
        />
      </svg>
      {/* Button center */}
      <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center group-hover:bg-accent-dark transition-colors">
        <ChevronUp size={18} className="text-white" />
      </div>
    </button>
  );
}
