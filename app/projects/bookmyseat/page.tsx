"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Globe,
  Server,
  FileText,
  ExternalLink,
  X,
  Maximize2,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import GlassCard from "@/components/ui/GlassCard";
import GreenButton from "@/components/ui/GreenButton";
import OutlineButton from "@/components/ui/OutlineButton";
import PillTag from "@/components/ui/PillTag";

const ARCHITECTURE_PDF_URL =
  "https://drive.google.com/file/d/1brrO8PGsZwUiLVnYo_YDv5bTH2n4y8mU/view?usp=sharing";

const techStack = [
  "React 19",
  "TypeScript",
  "Vite 8",
  "Tailwind CSS 4",
  "Java 17 / 21",
  "Spring Boot 4.0.7",
  "Spring Security (JWT)",
  "Spring Data JPA / Hibernate 7",
  "PostgreSQL 17 (Supabase)",
  "Upstash Redis (TLS)",
  "Razorpay Orders & HMAC",
  "Thymeleaf + Gmail SMTP",
  "SpringDoc OpenAPI 3",
  "Docker (Render)",
  "Vercel",
];

const features = [
  "Movie discovery, search & sorting",
  "7-day showtime & theater filtering",
  "Email + 6-digit OTP verification & JWT auth",
  "Interactive Regular / Premium / Recliner seat map",
  "8-minute Redis SETNX tentative seat hold",
  "HTTP 409 conflict auto-recovery & refresh",
  "Razorpay checkout with UTC-synced live countdown",
  "Idempotent payment confirmation (UUID Idempotency-Key)",
  "Styled HTML e-ticket confirmation emails",
  "Upcoming & past booking history",
  "Admin dashboard & interactive seat-map builder",
];

const problems = [
  "Concurrent users selecting the same cinema seats cause double-booking race conditions",
  "Abandoned checkouts leave seats stuck as unavailable without automatic TTL expiration",
  "Client-side payment callbacks cannot be trusted without server-side signature verification and idempotency",
  "Theaters need flexible screen layouts with mixed seat tiers (Regular, Premium, Recliner) without colliding across showtimes",
];

const solutions = [
  "Two-layer concurrency control: atomic 8-minute Redis SETNX locks with all-or-nothing rollback paired with PostgreSQL PESSIMISTIC_WRITE row locks",
  "Self-healing @Scheduled reaper running every 60 seconds to cancel expired PENDING holds and restore ShowSeat inventory",
  "Server-side Razorpay order creation in paise, HMAC-SHA256 signature verification, and unique Idempotency-Key replay safety",
  "11-table normalized PostgreSQL schema separating physical screen layouts from per-show ShowSeat inventory, plus Admin Seat-Map Builder",
];

const architectureHighlights = [
  {
    title: "Two-Layer Seat Locking",
    desc: "Sub-millisecond Redis atomic SETNX locks (seat:lock:<showSeatId>, 8-min TTL) reject concurrent picks with HTTP 409 and roll back partial locks, backed by PostgreSQL SELECT ... FOR UPDATE at payment commit.",
  },
  {
    title: "Self-Healing Hold Reaper",
    desc: "A Spring @Scheduled(fixedDelay = 60_000) background job reaps abandoned PENDING bookings older than 8 minutes, restoring ShowSeats to AVAILABLE and marking expired holds CANCELLED.",
  },
  {
    title: "Idempotent Razorpay Payments",
    desc: "Orders are created server-side in INR paise, verified cryptographically via Razorpay HMAC-SHA256 signatures, and guarded by a unique UUID Idempotency-Key per checkout attempt.",
  },
  {
    title: "11-Table Relational Schema",
    desc: "Separates physical theater geometry (theaters → screens → seats) from per-show inventory (shows → show_seats) on Supabase PostgreSQL 17 through PgBouncer (?prepareThreshold=0).",
  },
  {
    title: "Non-Blocking Async E-Tickets",
    desc: "@TransactionalEventListener(phase = AFTER_COMMIT) triggers an @Async Thymeleaf HTML ticket email via Gmail SMTP (:587 STARTTLS) without adding mail latency to checkout.",
  },
  {
    title: "Auth Security & Admin Builder",
    desc: "Stateless HS256 JWT + BCrypt + 6-digit OTP verification (10m TTL, max 5 attempts), anti-role-spoofing registration, and a role-gated Admin Dashboard with an interactive screen seat-map builder.",
  },
];

const screenshots = [
  {
    src: "/bookmyseat_ss_1.png",
    title: "1. Movie Details & Showtimes",
    caption: "Backdrop, synopsis, 7-day date strip, cinema selector, and live showtime slots.",
  },
  {
    src: "/bookmyseat_ss_2.png",
    title: "2. Interactive Seat Selection",
    caption: "Color-coded Regular, Premium & Recliner tiers with live selection and pricing summary.",
  },
  {
    src: "/bookmyseat_ss_3.png",
    title: "3. Checkout & Razorpay Payment",
    caption: "Live 8-minute Redis hold countdown synced to UTC expiry, summary, and Razorpay checkout.",
  },
  {
    src: "/bookmyseat_ss_4.png",
    title: "4. Admin Operations Dashboard",
    caption: "Role-protected management for movies, theaters, custom screen seat maps, and shows.",
  },
];

const resources = [
  {
    icon: FileText,
    title: "Architecture & Showcase PDF",
    desc: "8-page system design, ER schema, concurrency & API brief",
    href: ARCHITECTURE_PDF_URL,
  },
  {
    icon: Globe,
    title: "Live Web App",
    desc: "Try the deployed BookMySeat app on Vercel",
    href: "https://bookmyseat-flax.vercel.app",
  },
  {
    icon: GithubIcon,
    title: "GitHub Repository",
    desc: "Full frontend, Spring Boot backend & architecture doc",
    href: "https://github.com/patelkrish-27/bookMySeat",
  },
  {
    icon: Server,
    title: "Swagger API Docs",
    desc: "Interactive OpenAPI 3 documentation on Render",
    href: "https://bookmyseat-sfjh.onrender.com/docs",
  },
];

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

export default function BookMySeatPage() {
  const [activeShot, setActiveShot] = useState<(typeof screenshots)[number] | null>(null);

  useEffect(() => {
    if (!activeShot) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveShot(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeShot]);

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

        {/* Hero Poster (Home Page) */}
        <motion.div {...fadeIn} className="mb-12">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.1)]">
            <Image
              src="/bookmyseat.png"
              alt="BookMySeat Home Page"
              fill
              className="object-cover"
              priority
            />
          </div>
          <p className="text-text-muted text-xs mt-3 text-center">
            BookMySeat Home Page — Featured movie hero, quick metadata pills, and instant booking entry
          </p>
        </motion.div>

        {/* Overview */}
        <motion.div {...fadeIn} className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            BookMySeat — Movie Ticket Booking Platform
          </h1>
          <p className="text-accent text-lg font-medium mt-3">
            August 2026 · Full-Stack Developer
          </p>
          <p className="text-text-muted text-lg leading-relaxed mt-6">
            BookMySeat is a production-deployed cinema ticket booking platform built with a
            decoupled React 19 + TypeScript SPA on Vercel and a containerized Spring Boot 4.0.7
            REST API on Render, backed by an 11-table Supabase PostgreSQL 17 schema and Upstash
            TLS Redis. Engineered for concurrency, it combines 8-minute Redis SETNX holds with
            PostgreSQL pessimistic row locks, server-side Razorpay HMAC-SHA256 verification with
            UUID idempotency, and @Async Thymeleaf HTML e-ticket delivery.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <GreenButton href="https://bookmyseat-flax.vercel.app" target="_blank">
              <ExternalLink size={16} />
              Live Demo
            </GreenButton>
            <OutlineButton href={ARCHITECTURE_PDF_URL} target="_blank">
              <FileText size={16} />
              Architecture PDF
            </OutlineButton>
            <OutlineButton href="https://github.com/patelkrish-27/bookMySeat" target="_blank">
              <GithubIcon size={16} />
              GitHub Repository
            </OutlineButton>
          </div>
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

        {/* Architecture Highlights */}
        <motion.div {...fadeIn} className="mb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h2 className="text-white font-bold text-2xl">System &amp; Engineering Highlights</h2>
            <a
              href={ARCHITECTURE_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
            >
              <FileText size={15} />
              Read 8-Page Architecture Brief
              <ExternalLink size={14} />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {architectureHighlights.map((item) => (
              <GlassCard key={item.title} className="p-6 h-full">
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{item.desc}</p>
              </GlassCard>
            ))}
          </div>
        </motion.div>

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
            End-to-end system design, UI/UX implementation, REST API engineering, distributed
            locking &amp; payment safety, and cloud deployment. I designed the 11-table PostgreSQL
            schema, built the Spring Boot 4 backend with Redis SETNX locks, Razorpay HMAC
            verification, and @Async Thymeleaf emails, developed the React 19 + TypeScript SPA,
            and deployed across Vercel, Docker on Render, Supabase, and Upstash.
          </p>
        </motion.div>

        {/* Screenshots */}
        <motion.div {...fadeIn} className="mb-16">
          <h2 className="text-white font-bold text-2xl mb-2">Project Screenshots</h2>
          <p className="text-text-muted text-sm mb-6">
            Click any screen to inspect it full-size.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {screenshots.map((shot) => (
              <GlassCard
                key={shot.src}
                className="overflow-hidden cursor-pointer group"
              >
                <button
                  type="button"
                  onClick={() => setActiveShot(shot)}
                  className="w-full text-left block focus:outline-none"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[rgba(255,255,255,0.08)]">
                    <Image
                      src={shot.src}
                      alt={shot.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />
                    <span className="absolute top-3 right-3 bg-black/60 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 size={14} />
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="text-white font-semibold text-base">{shot.title}</h3>
                    <p className="text-text-muted text-xs mt-1 leading-relaxed">
                      {shot.caption}
                    </p>
                  </div>
                </button>
              </GlassCard>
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
            BookMySeat demonstrates production-grade full-stack engineering — combining
            two-layer race-condition-safe seat locking, idempotent Razorpay payment flows,
            automated HTML ticket delivery, and an admin control center in a single cohesive
            cinema booking experience.
          </p>
          <div className="flex flex-wrap gap-4 mt-8">
            <GreenButton href="https://bookmyseat-flax.vercel.app" target="_blank">
              Open Live App
              <ExternalLink size={16} />
            </GreenButton>
            <OutlineButton href={ARCHITECTURE_PDF_URL} target="_blank">
              Architecture PDF
              <ExternalLink size={16} />
            </OutlineButton>
            <OutlineButton href="https://github.com/patelkrish-27/bookMySeat" target="_blank">
              View GitHub Repository
              <ExternalLink size={16} />
            </OutlineButton>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {activeShot && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveShot(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-bg-card border border-[rgba(255,255,255,0.12)] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveShot(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 bg-black/70 hover:bg-black text-white p-2 rounded-full transition-colors"
            >
              <X size={18} />
            </button>
            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={activeShot.src}
                alt={activeShot.title}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>
            <div className="p-4 border-t border-[rgba(255,255,255,0.08)]">
              <h3 className="text-white font-semibold text-base">{activeShot.title}</h3>
              <p className="text-text-muted text-sm mt-1">{activeShot.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
