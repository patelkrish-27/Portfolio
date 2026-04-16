"use client";

import { motion } from "framer-motion";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "@/components/ui/BrandIcons";
import { NAV_LINKS, PERSONAL } from "@/lib/constants";

const EXPERTISE_LINKS = [
  "Mobile Development",
  "Web Development",
  "IoT & Embedded",
  "Optimization",
];

export default function Footer() {
  return (
    <footer className="bg-bg-footer border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: 0.05, ease: "easeOut" }}
          >
            <a href="#hero" className="text-3xl font-bold text-accent">
              KP
            </a>
            <p className="text-text-muted text-sm mt-4 leading-relaxed">
              Building scalable solutions, one commit at a time.
            </p>
            <div className="flex gap-3 mt-6">
              <motion.a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer me"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="border border-border-subtle rounded-full p-2.5 text-text-muted hover:border-accent hover:text-accent transition-all duration-300"
              >
                <GithubIcon size={18} />
              </motion.a>
              <motion.a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer me"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="border border-border-subtle rounded-full p-2.5 text-text-muted hover:border-accent hover:text-accent transition-all duration-300"
              >
                <LinkedinIcon size={18} />
              </motion.a>
              <motion.a
                href={PERSONAL.whatsapp}
                target="_blank"
                rel="noopener noreferrer me"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="border border-border-subtle rounded-full p-2.5 text-text-muted hover:border-accent hover:text-accent transition-all duration-300"
              >
                <WhatsappIcon size={18} />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
          >
            <h3 className="text-white font-semibold text-lg mb-4">Discover</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.65 }}
                  transition={{ duration: 0.35, delay: 0.2 + i * 0.04, ease: "easeOut" }}
                >
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4 }}
                    className="text-text-muted text-sm hover:text-accent transition-colors duration-300"
                  >
                    {link.label}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: 0.22, ease: "easeOut" }}
          >
            <h3 className="text-white font-semibold text-lg mb-4">Expertise</h3>
            <ul className="space-y-3">
              {EXPERTISE_LINKS.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.65 }}
                  transition={{ duration: 0.35, delay: 0.28 + i * 0.05, ease: "easeOut" }}
                >
                  <span className="text-text-muted text-sm">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.7 }}
        transition={{ duration: 0.45, delay: 0.2, ease: "easeOut" }}
        className="border-t border-border-subtle py-6"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.7 }}
          transition={{ duration: 0.4, delay: 0.26, ease: "easeOut" }}
          className="text-text-muted text-sm text-center"
        >
          © 2026 Krish Patel. All rights reserved.
        </motion.p>
      </motion.div>
    </footer>
  );
}
