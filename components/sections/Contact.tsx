"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import GreenButton from "@/components/ui/GreenButton";
import { CONTACT_INFO } from "@/lib/constants";

const lucideIconMap: Record<string, React.ElementType> = {
  Mail,
  Phone,
  MapPin,
};

const brandIconMap: Record<string, React.ElementType> = {
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
  MessageCircle: WhatsappIcon,
};

function getIcon(iconName: string): React.ElementType {
  return lucideIconMap[iconName] || brandIconMap[iconName] || Mail;
}

export default function Contact() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const emailjs = await import("@emailjs/browser");
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
        {
          from_name: form.fullName,
          from_email: form.email,
          phone: form.phone,
          subject: form.subject,
          message: form.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY"
      );
      setStatus("success");
      setForm({ fullName: "", email: "", phone: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputClasses =
    "w-full bg-bg-card border border-border-subtle rounded-xl px-4 py-3 text-white placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors duration-300";

  return (
    <section id="contact" className="relative py-24 bg-bg-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Get In Touch." />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            {CONTACT_INFO.map((info) => {
              const Icon = getIcon(info.icon);
              const content = (
                <GlassCard className="p-4" hover={!!info.href}>
                  <div className="flex items-center gap-4">
                    <div className="text-accent flex-shrink-0">
                      <Icon size={22} />
                    </div>
                    <div>
                      <p className="text-text-muted text-sm">{info.label}</p>
                      <p className="text-white font-medium text-sm">{info.value}</p>
                    </div>
                  </div>
                </GlassCard>
              );

              if (info.href) {
                return (
                  <a
                    key={info.label}
                    href={info.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    {content}
                  </a>
                );
              }
              return <div key={info.label}>{content}</div>;
            })}
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
                required
                className={inputClasses}
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                required
                className={inputClasses}
              />
              <input
                type="text"
                name="phone"
                placeholder="Phone Number (optional)"
                value={form.phone}
                onChange={handleChange}
                className={inputClasses}
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                required
                className={inputClasses}
              />
              <textarea
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                required
                rows={4}
                className={`${inputClasses} resize-none`}
              />
              <GreenButton
                type="submit"
                className="w-full"
                disabled={status === "sending"}
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </GreenButton>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Toast Notifications */}
      {status === "success" && (
        <div className="fixed top-4 right-4 z-50 bg-accent text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg animate-pulse">
          <CheckCircle2 size={20} />
          Message sent successfully! 🎉
        </div>
      )}
      {status === "error" && (
        <div className="fixed top-4 right-4 z-50 bg-red-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 shadow-lg">
          <XCircle size={20} />
          Something went wrong. Please try again.
        </div>
      )}
    </section>
  );
}
