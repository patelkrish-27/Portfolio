"use client";

import { motion } from "framer-motion";
import {
  Smartphone,
  Code2,
  Cpu,
  LineChart,
  Wrench,
  AppWindow,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { SERVICES } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  Smartphone,
  Code2,
  Cpu,
  LineChart,
  Wrench,
  AppWindow,
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Services() {
  return (
    <section id="services" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Services I Offer." />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service) => {
            const Icon = iconMap[service.icon] || Code2;
            return (
              <motion.div key={service.title} variants={item}>
                <GlassCard className="p-6 h-full">
                  <div className="text-accent mb-4">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3">{service.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">{service.description}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
