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

export default function Home() {
  return (
    <>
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
