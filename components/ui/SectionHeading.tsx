"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
}

export default function SectionHeading({ title }: SectionHeadingProps) {
  // Split title so the last character (period) is accent-colored
  const mainText = title.slice(0, -1);
  const lastChar = title.slice(-1);

  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-10 sm:mb-12"
    >
      {mainText}
      <span className="text-accent">{lastChar}</span>
    </motion.h2>
  );
}
