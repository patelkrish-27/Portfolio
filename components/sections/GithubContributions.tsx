"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {GitHubCalendar} from 'react-github-calendar';
import anime from "animejs";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import DotGrid from "@/components/ui/DotGrid";

export default function GithubContributions() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Monitor DOM for calendar blocks mounting
  useEffect(() => {
    if (!isInView || hasAnimated) return;

    const checkLoaded = setInterval(() => {
      const blocks = containerRef.current?.querySelectorAll(".react-activity-calendar__calendar rect");
      
      if (blocks && blocks.length > 50) { // It's a full year (usually ~365 blocks), 50 ensures it's loaded safely
        clearInterval(checkLoaded);
        setIsLoaded(true);
        setHasAnimated(true);

        // Hide blocks initially to ensure smooth fade-in
        blocks.forEach((b) => ((b as HTMLElement).style.opacity = "0"));

        anime({
          targets: blocks,
          opacity: [0, 1],
          scale: [0.8, 1],
          delay: anime.stagger(20, { start: 100 }), // 20ms stagger between blocks
          duration: 600,
          easing: "easeOutBack",
        });
      }
    }, 100);

    return () => clearInterval(checkLoaded);
  }, [isInView, hasAnimated]);

  return (
    <section id="github-activity" className="relative py-24 bg-bg-alt overflow-hidden">
      <DotGrid absolute />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-2">
            <SectionHeading title="GitHub Activity." />
          </div>
          <p className="text-text-muted text-lg mb-12 sm:mb-16 -mt-8 ml-1">
            My coding consistency over time
          </p>

          <GlassCard className="p-6 md:p-10 relative group" hover={false}>
            {/* Skeleton Loader (Shows until data is loaded) */}
            {!isLoaded && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-bg-card/50 backdrop-blur-sm rounded-2xl">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-8 h-8 md:w-10 md:h-10 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-text-muted text-sm font-medium animate-pulse">
                    Fetching contributions...
                  </p>
                </div>
              </div>
            )}

            {/* GitHub Calendar Container */}
            <div 
              ref={containerRef}
              className="flex justify-center items-center w-full overflow-x-auto pb-4"
              style={{ minHeight: "180px" }} // Prevents layout shift
            >
              {isInView && (
                <div className="min-w-max">
                  <GitHubCalendar
                    username="patelkrish-27"
                    colorScheme="dark"
                    blockSize={14}
                    blockMargin={6}
                    fontSize={12}
                    theme={{
                      light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
                      dark: ["#0d1210", "#0e4429", "#006d32", "#1db954", "#39d353"],
                    }}
                    // hideTotalCount={false}
                    // hideColorLegend={false}
                    labels={{
                      totalCount: '{{count}} contributions in the last half year',
                    }}
                    style={{
                      padding: "10px",
                    }}
                  />
                </div>
              )}
            </div>
            
            {/* Hover Glow Effect via CSS pseudo-element on the card */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl transition duration-300 group-hover:bg-[rgba(29,185,84,0.03)] group-hover:shadow-[inset_0_0_20px_rgba(29,185,84,0.1)]"></div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
