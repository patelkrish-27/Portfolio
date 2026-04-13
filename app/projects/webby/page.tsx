"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  FileText,
  MonitorPlay,
  ExternalLink,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import GlassCard from "@/components/ui/GlassCard";
import GreenButton from "@/components/ui/GreenButton";
import PillTag from "@/components/ui/PillTag";

const techStack = [
  "React Native",
  "Expo",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Firebase",
  "Render",
  "Postman",
  "GitHub",
];

const features = [
  "User login/registration",
  "Home screen with restaurant showcase",
  "Advanced search (location, price, rating, cuisine)",
  "Table booking & planning",
  "Search by food item",
  "Mood-based food recommendations",
];

const resources = [
  {
    icon: Download,
    title: "Download App",
    desc: "Get the latest APK version",
    href: "https://drive.google.com/file/d/1mSHAwA-00CNJDPXgInacNrjviBtxJty1/view",
  },
  {
    icon: FileText,
    title: "Project Report",
    desc: "Detailed documentation (PDF)",
    href: "https://drive.google.com/file/d/1mPO3DaUgnibXPQvEOBwzFPcOkOH6ZcNx/view",
  },
  {
    icon: MonitorPlay,
    title: "Presentation Slides",
    desc: "Project overview slides",
    href: "https://www.canva.com/design/DAGaBwQpAPM/OzKhlyUzRv8M4GfGwu5dqw/view",
  },
  {
    icon: GithubIcon,
    title: "GitHub Repository",
    desc: "Source code and documentation",
    href: "https://github.com/patelkrish-27/webby",
  },
];

const problems = [
  "No integrated platform to book restaurants and choose food by preferences",
  "Difficulty tracking nutrition info while dining out",
  "Hard to find restaurants by food type or cuisine",
  "Poor restaurant management and customer engagement tools",
];

const solutions = [
  "Restaurant registration and profile management",
  "Advanced search and food filters",
  "Customizable meal planning for any group size",
  "Mood-based food suggestions (e.g., spicy, vegetarian)",
];

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function WebbyPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-accent hover:underline mb-8"
        >
          <ArrowLeft size={18} />
          Back to Projects
        </Link>

        {/* Hero Poster */}
        <motion.div {...fadeIn} className="mb-12">
          <div className="relative aspect-[16/7] rounded-2xl overflow-hidden">
            <Image
              src="/webby.png"
              alt="Webby App"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        {/* Overview */}
        <motion.div {...fadeIn} className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Webby — Restaurant Discovery & Booking App
          </h1>
          <p className="text-accent text-lg font-medium mt-3">
            Jan 2025 – Apr 2025 · Full-Stack Developer
          </p>
          <p className="text-text-muted text-lg leading-relaxed mt-6">
            Webby is a mobile app designed to enhance dining experiences with personalized
            restaurant recommendations, seamless table booking, and mood-based food suggestions.
            Built to simplify restaurant discovery and food ordering while delivering a
            personalized and seamless user experience.
          </p>
        </motion.div>

        {/* Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div {...fadeIn}>
            <GlassCard className="p-6 h-full">
              <h2 className="text-white font-bold text-2xl mb-4">The Problem</h2>
              <ul className="space-y-3">
                {problems.map((p) => (
                  <li key={p} className="text-text-muted text-sm flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    {p}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
          <motion.div {...fadeIn}>
            <GlassCard className="p-6 h-full">
              <h2 className="text-white font-bold text-2xl mb-4">The Solution</h2>
              <ul className="space-y-3">
                {solutions.map((s) => (
                  <li key={s} className="text-text-muted text-sm flex items-start gap-2">
                    <span className="text-accent mt-1">•</span>
                    {s}
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        </div>

        {/* Features */}
        <motion.div {...fadeIn} className="mb-16">
          <h2 className="text-white font-bold text-2xl mb-6">Key Features</h2>
          <div className="flex flex-wrap gap-3">
            {features.map((f) => (
              <PillTag key={f}>{f}</PillTag>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div {...fadeIn} className="mb-16">
          <h2 className="text-white font-bold text-2xl mb-6">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {techStack.map((t) => (
              <PillTag key={t}>{t}</PillTag>
            ))}
          </div>
        </motion.div>

        {/* My Role */}
        <motion.div {...fadeIn} className="mb-16">
          <h2 className="text-white font-bold text-2xl mb-4">My Role</h2>
          <p className="text-text-muted text-lg leading-relaxed">
            UI/UX design, frontend logic, backend integration, database structure, and
            deployment. I architected the entire system from wireframes to production — leading
            both mobile and backend development.
          </p>
        </motion.div>

        {/* Screenshots */}
        <motion.div {...fadeIn} className="mb-16">
          <h2 className="text-white font-bold text-2xl mb-6">Project Screenshots</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="relative aspect-[9/16] rounded-xl overflow-hidden border border-[rgba(255,255,255,0.1)] hover:scale-105 transition-transform duration-300">
                <Image
                  src={`/webby_ss_${num}.jpg`}
                  alt={`Webby Screenshot ${num}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Resources */}
        <motion.div {...fadeIn} className="mb-16">
          <h2 className="text-white font-bold text-2xl mb-6">Project Resources</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {resources.map((res) => (
              <a key={res.title} href={res.href} target="_blank" rel="noopener noreferrer">
                <GlassCard className="p-5">
                  <div className="flex items-center gap-4">
                    <div className="text-accent">
                      <res.icon size={24} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">{res.title}</h3>
                      <p className="text-text-muted text-sm">{res.desc}</p>
                    </div>
                    <ExternalLink size={16} className="text-text-muted ml-auto" />
                  </div>
                </GlassCard>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Conclusion */}
        <motion.div {...fadeIn} className="mb-16">
          <p className="text-text-muted text-lg leading-relaxed">
            Webby redefines the way users find and experience restaurants by providing a
            feature-rich, user-focused solution. With advanced filtering, mood-based food
            discovery, and seamless booking, Webby stands out as a powerful tool for food lovers
            and restaurant owners alike.
          </p>
          <div className="mt-8">
            <GreenButton href="https://github.com/patelkrish-27/webby" target="_blank">
              View GitHub Repository
              <ExternalLink size={16} />
            </GreenButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
