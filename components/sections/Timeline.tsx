"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { TIMELINE } from "@/lib/constants";

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="My Journey." />

        <div className="relative">
          {/* Center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent/20 md:-translate-x-px" />

          <div className="space-y-12">
            {TIMELINE.map((entry, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={entry.date + entry.title}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Green dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-accent border-2 border-accent/50 -translate-x-1/2 mt-6 md:mt-0 z-10" />

                  {/* Spacer for the side without content */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card */}
                  <div className={`ml-10 md:ml-0 md:w-1/2 ${isLeft ? "md:pr-12" : "md:pl-12"}`}>
                    {/* Date badge */}
                    <span className="inline-block bg-accent/10 border border-accent/30 text-accent text-xs font-semibold px-3 py-1 rounded-full mb-3">
                      {entry.date}
                    </span>

                    <GlassCard className="p-5" hover={false}>
                      <p className="text-text-muted text-xs uppercase tracking-wider mb-1">
                        {entry.type}
                      </p>
                      <h3 className="text-white font-bold text-lg">{entry.title}</h3>
                      <p className="text-accent text-sm font-medium mt-1">{entry.org}</p>
                      <p className="text-text-muted text-sm mt-2">{entry.detail}</p>
                    </GlassCard>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
