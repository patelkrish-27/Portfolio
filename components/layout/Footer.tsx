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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Column */}
          <div>
            <a href="#hero" className="text-3xl font-bold text-accent">
              KP
            </a>
            <p className="text-text-muted text-sm mt-4 leading-relaxed">
              Building scalable solutions, one commit at a time.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer me"
                className="border border-border-subtle rounded-full p-2.5 text-text-muted hover:border-accent hover:text-accent transition-all duration-300"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer me"
                className="border border-border-subtle rounded-full p-2.5 text-text-muted hover:border-accent hover:text-accent transition-all duration-300"
              >
                <LinkedinIcon size={18} />
              </a>
              <a
                href={PERSONAL.whatsapp}
                target="_blank"
                rel="noopener noreferrer me"
                className="border border-border-subtle rounded-full p-2.5 text-text-muted hover:border-accent hover:text-accent transition-all duration-300"
              >
                <WhatsappIcon size={18} />
              </a>
            </div>
          </div>

          {/* Discover Column */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Discover</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-text-muted text-sm hover:text-accent transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise Column */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Expertise</h3>
            <ul className="space-y-3">
              {EXPERTISE_LINKS.map((item) => (
                <li key={item}>
                  <span className="text-text-muted text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border-subtle py-6">
        <p className="text-text-muted text-sm text-center">
          © 2026 Krish Patel. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
