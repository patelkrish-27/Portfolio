"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import PillTag from "@/components/ui/PillTag";
import GreenButton from "@/components/ui/GreenButton";
import OutlineButton from "@/components/ui/OutlineButton";
import { PROJECTS } from "@/lib/constants";
import DotGrid from "@/components/ui/DotGrid";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 bg-bg-alt">
      <DotGrid absolute />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading title="Featured Work." />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {PROJECTS.map((project) => (
            <motion.div key={project.id} variants={item}>
              <GlassCard className="overflow-hidden h-full flex flex-col">
                {/* Image */}
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.altText || project.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {project.badge && (
                    <span className="absolute top-3 right-3 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                      {project.badge}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-white font-bold text-xl">{project.title}</h3>
                  <p className="text-text-muted text-sm mt-1">{project.date}</p>
                  <p className="text-text-muted text-sm leading-relaxed mt-3 flex-1">
                    {project.description}
                  </p>

                  {/* Tech pills */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tech.map((t) => (
                      <PillTag key={t} className="text-xs px-3 py-1">
                        {t}
                      </PillTag>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-wrap gap-3 mt-5">
                    {project.github && (
                      <OutlineButton
                        href={project.github}
                        target="_blank"
                        className="text-sm px-4 py-2"
                      >
                        <GithubIcon size={16} />
                        GitHub
                      </OutlineButton>
                    )}
                    {project.live && (
                      <GreenButton
                        href={project.live}
                        target="_blank"
                        className="text-sm px-4 py-2"
                      >
                        <ExternalLink size={16} />
                        Live Site
                      </GreenButton>
                    )}
                    {"hasDetail" in project && project.hasDetail && (
                      <GreenButton
                        href={`/projects/${project.id}`}
                        className="text-sm px-4 py-2"
                      >
                        View Details
                        <ArrowRight size={16} />
                      </GreenButton>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* View all */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com/patelkrish-27?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:underline font-medium text-lg"
          >
            View All Projects on GitHub
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
