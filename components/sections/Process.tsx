"use client";

import { motion } from "framer-motion";
import { Lightbulb, Code2, Rocket, Wrench } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROCESS } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Lightbulb,
  Code2,
  Rocket,
  Wrench,
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Process() {
  return (
    <section id="process" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="How I Work." />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 border-t-2 border-dashed border-accent/30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS.map((step) => {
              const Icon = iconMap[step.icon] || Code2;
              return (
                <motion.div
                  key={step.number}
                  variants={item}
                  className="flex flex-col items-center text-center relative"
                >
                  {/* Number badge */}
                  <div className="w-14 h-14 rounded-full border-2 border-accent text-accent font-bold text-lg flex items-center justify-center bg-bg relative z-10 mb-4">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="text-accent mb-3">
                    <Icon size={28} />
                  </div>

                  {/* Title */}
                  <h3 className="text-white font-semibold text-lg mb-2">{step.title}</h3>

                  {/* Description */}
                  <p className="text-text-muted text-sm max-w-[200px]">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
