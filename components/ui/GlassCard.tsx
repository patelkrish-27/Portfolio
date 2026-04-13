"use client";

import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({ children, className = "", hover = true }: GlassCardProps) {
  return (
    <div
      className={`
        bg-bg-card border border-border-subtle
        backdrop-blur-md rounded-2xl transition-all duration-300
        ${hover ? "hover:-translate-y-1 hover:shadow-[0_0_24px_rgba(29,185,84,0.25)]" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
