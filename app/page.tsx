import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import Process from "@/components/sections/Process";
import Projects from "@/components/sections/Projects";
import Timeline from "@/components/sections/Timeline";
import GithubContributions from "@/components/sections/GithubContributions";
import LeetCodeSection from "@/components/sections/LeetCodeSection";
import Contact from "@/components/sections/Contact";
import { PERSONAL } from "@/lib/constants";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL.name,
    jobTitle: "Software Developer",
    url: "https://ptlkrish.vercel.app",
    sameAs: [PERSONAL.github, PERSONAL.linkedin],
    description: PERSONAL.shortBio,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Process />
      <Projects />
      <Timeline />
      <GithubContributions />
      <LeetCodeSection />
      <Contact />
    </>
  );
}
