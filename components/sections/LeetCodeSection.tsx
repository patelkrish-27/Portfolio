"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import DotGrid from "@/components/ui/DotGrid";

interface LeetCodeData {
  solvedProblem: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalEasy: number;
  totalMedium: number;
  totalHard: number;
  calendar: Record<string, number>;
}

const solvedProblemsStatsQuery = `
query ($username: String!) {
    allQuestionsCount {
        difficulty
        count
    }
    matchedUser(username: $username) {
        submitStats {
            acSubmissionNum {
                difficulty
                count
            }
        }
    }
}
`;

const heatMapQuery = `
query ($username: String!) {
    matchedUser(username: $username) {
        submissionCalendar
    }
}
`;

function AnimatedCount({ value }: { value: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    if (isInView) {
      animate(count, value, { duration: 2, ease: "easeOut" });
    }
  }, [isInView, value, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

function RadialMeter({ label, value, max, colorClass, delay = 0 }: { label: string, value: number, max: number, colorClass: string, delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const percentage = max > 0 ? (value / max) : 0;
  const strokeDashoffset = circumference - percentage * circumference;

  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    if (isInView) {
      animate(count, value, { duration: 1.5, ease: "easeOut", delay });
    }
  }, [isInView, value, count, delay]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-3 w-28">
       <div className="relative w-24 h-24 flex items-center justify-center">
         <svg className="w-full h-full transform -rotate-90">
             <circle cx="48" cy="48" r={radius} fill="none" stroke="currentColor" strokeWidth="6" className="text-white/5" />
             <motion.circle 
                cx="48" cy="48" r={radius} fill="none" stroke="currentColor" strokeWidth="6"
                className={colorClass}
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={isInView ? { strokeDashoffset } : { strokeDashoffset: circumference }}
                transition={{ duration: 1.5, ease: "easeOut", delay }}
             />
         </svg>
         <div className="absolute font-bold text-xl text-white">
           <motion.span>{rounded}</motion.span>
         </div>
       </div>
       <span className="text-sm text-text-muted font-medium uppercase tracking-wider">{label}</span>
    </div>
  );
}

export default function LeetCodeSection() {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const username = "krishpatel_codes";
        const fetchOptions = (query: string) => ({
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query, variables: { username } })
        });

        const [solvedRes, calRes] = await Promise.all([
          fetch("/leetcode", fetchOptions(solvedProblemsStatsQuery)),
          fetch("/leetcode", fetchOptions(heatMapQuery))
        ]);

        if (!solvedRes.ok || !calRes.ok) throw new Error("Failed to fetch LeetCode data via Proxy");

        const solvedJson = await solvedRes.json();
        const calJson = await calRes.json();

        // Map stats based on React-Leetcode's exact GraphQL response structure
        const stats = solvedJson.data?.matchedUser?.submitStats?.acSubmissionNum || [];
        const allStats = solvedJson.data?.allQuestionsCount || [];
        
        const getStat = (arr: any[], diff: string) => arr.find(x => x.difficulty === diff)?.count || 0;

        const calendarRawStr = calJson.data?.matchedUser?.submissionCalendar || "{}";
        const calendarRaw = JSON.parse(calendarRawStr);

        setData({
          solvedProblem: getStat(stats, "All"),
          easySolved: getStat(stats, "Easy"),
          mediumSolved: getStat(stats, "Medium"),
          hardSolved: getStat(stats, "Hard"),
          totalEasy: getStat(allStats, "Easy") || 830,
          totalMedium: getStat(allStats, "Medium") || 1730,
          totalHard: getStat(allStats, "Hard") || 750,
          calendar: calendarRaw || {},
        });
      } catch (err) {
        console.error("LeetCode proxy fetch error:", err);
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const renderCalendar = () => {
    if (!data) return null;
    
    // Normalize timestamps to YYYY-MM-DD
    const activityMap: Record<string, number> = {};
    Object.entries(data.calendar).forEach(([ts, count]) => {
      const date = new Date(parseInt(ts) * 1000);
      const dateStr = date.toISOString().split('T')[0];
      activityMap[dateStr] = count;
    });

    const today = new Date();
    const totalDays = 365;
    
    const startDate = new Date();
    startDate.setDate(today.getDate() - totalDays + 1);
    const startDayOfWeek = startDate.getDay();
    
    const totalWeeks = Math.ceil((totalDays + startDayOfWeek) / 7);
    const weeks = [];
    let lastMonth = -1;
    
    let maxCount = 1;
    Object.values(activityMap).forEach(c => {
       if (c > maxCount) maxCount = c;
    });

    for (let w = 0; w < totalWeeks; w++) {
      const daysInWeek = [];
      let monthLabel = null;
      
      for (let d = 0; d < 7; d++) {
        const offset = w * 7 + d - startDayOfWeek;
        
        if (offset < 0 || offset >= totalDays) {
          daysInWeek.push(null);
        } else {
          const dateObj = new Date(startDate);
          dateObj.setDate(startDate.getDate() + offset);
          
          const m = dateObj.getMonth();
          if (m !== lastMonth && lastMonth !== -1) {
             monthLabel = dateObj.toLocaleString('default', { month: 'short' });
             lastMonth = m;
          } else if (lastMonth === -1) {
             lastMonth = m;
             monthLabel = dateObj.toLocaleString('default', { month: 'short' });
          }
          
          const dateStr = dateObj.toISOString().split('T')[0];
          daysInWeek.push({
             dateStr,
             count: activityMap[dateStr] || 0
          });
        }
      }
      weeks.push({ days: daysInWeek, monthLabel });
    }
    
    return (
      <div className="flex justify-center w-full overflow-x-auto select-none py-4 scrollbar-hide">
         <div className="flex min-w-max pr-4">
            
            {/* Weekday Labels (Left Side) */}
            <div className="flex flex-col gap-[3px] sm:gap-1 mt-[26px] sm:mt-8 mr-2 sm:mr-3 text-[9px] sm:text-[10px] text-text-muted justify-between h-[100px] sm:h-[116px]">
               <span className="h-[10px] sm:h-3"></span>
               <span className="h-[10px] sm:h-3 leading-[10px] sm:leading-3">Mon</span>
               <span className="h-[10px] sm:h-3"></span>
               <span className="h-[10px] sm:h-3 leading-[10px] sm:leading-3">Wed</span>
               <span className="h-[10px] sm:h-3"></span>
               <span className="h-[10px] sm:h-3 leading-[10px] sm:leading-3">Fri</span>
               <span className="h-[10px] sm:h-3"></span>
            </div>

            <div className="flex flex-col">
               {/* Month Labels (Top Row) */}
               <div className="flex gap-[3px] sm:gap-1 mb-2 sm:mb-3 h-4 relative">
                  {weeks.map((week, i) => (
                     <div key={`month-${i}`} className="w-[10px] sm:w-3 shrink-0 relative">
                        {week.monthLabel && (
                           <span className="absolute text-[9px] sm:text-[10px] text-text-muted font-medium whitespace-nowrap bottom-0 left-0 translate-y-1">
                              {week.monthLabel}
                           </span>
                        )}
                     </div>
                  ))}
               </div>
               
               {/* Heatmap Grid */}
               <div className="flex gap-[3px] sm:gap-1">
                  {weeks.map((week, w) => (
                     <div key={`week-${w}`} className="flex flex-col gap-[3px] sm:gap-1 shrink-0">
                        {week.days.map((day, d) => {
                           if (!day) return <div key={`pad-${w}-${d}`} className="w-[10px] h-[10px] sm:w-3 sm:h-3 bg-transparent rounded-[2px] sm:rounded-sm" />;
                           
                           let bgClass = "bg-border-subtle/30"; 
                           if (day.count > 0) {
                              const intensity = day.count / maxCount;
                              if (intensity < 0.25) bgClass = "bg-accent/30";
                              else if (intensity < 0.5) bgClass = "bg-accent/60";
                              else if (intensity < 0.75) bgClass = "bg-accent/80";
                              else bgClass = "bg-accent";
                           }
                           
                           return (
                              <motion.div 
                                key={day.dateStr}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "50px" }}
                                transition={{ duration: 0.2, delay: (w * 7 + d) * 0.0015 }}
                                className={`w-[10px] h-[10px] sm:w-3 sm:h-3 rounded-[2px] sm:rounded-sm ${bgClass} cursor-help transition-all hover:ring-2 hover:ring-white z-10 relative`}
                                title={`${day.count} submissions on ${day.dateStr}`}
                              />
                           );
                        })}
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
    );
  };

  return (
    <section id="leetcode" className="relative py-24 bg-bg overflow-hidden flex justify-center">
      <DotGrid absolute />
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
         <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, margin: "-100px" }} 
            transition={{ duration: 0.6 }}
         >
            <div className="text-center mb-12 sm:mb-16">
              <div className="inline-block">
                <SectionHeading title="LeetCode Journey." />
              </div>
              <p className="text-text-muted text-lg mt-2 max-w-2xl mx-auto -mt-6">
                 Tracking my problem-solving consistency and algorithmic growth.
              </p>
            </div>
            
            <GlassCard className="p-6 md:p-10 lg:p-12 relative flex flex-col gap-10 overflow-hidden" hover={false}>
              
              {/* Skeleton Loader */}
              {isLoading && (
                <div className="animate-pulse flex flex-col gap-12 w-full">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                      <div className="flex flex-col gap-4 items-center lg:items-start text-center lg:text-left">
                          <div className="h-4 bg-white/10 rounded w-32" />
                          <div className="h-20 md:h-24 bg-white/10 rounded w-48 lg:w-64" />
                          <div className="h-4 bg-white/10 rounded w-64" />
                      </div>
                      <div className="flex flex-wrap gap-6 sm:gap-8 justify-center">
                          <div className="w-24 h-24 rounded-full bg-white/10" />
                          <div className="w-24 h-24 rounded-full bg-white/10" />
                          <div className="w-24 h-24 rounded-full bg-white/10" />
                      </div>
                  </div>
                  <div className="w-full h-px bg-white/5" />
                  <div className="h-40 bg-white/10 rounded w-full" />
                </div>
              )}

              {/* Error State */}
              {!isLoading && error && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                     <span className="text-red-400 text-2xl">!</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Failed to load statistics</h3>
                  <p className="text-text-muted max-w-md">
                     The LeetCode GraphQL API might be unreachable. Ensure the proxy config is applied and dev server restarted.
                  </p>
                </div>
              )}

              {/* Success Data Render */}
              {!isLoading && !error && data && (
                <>
                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                      <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                         <span className="text-accent uppercase tracking-widest text-sm font-bold mb-3">Total Solved</span>
                         <div className="text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-white/90 to-white/30 mb-4 tracking-tight drop-shadow-sm">
                            <AnimatedCount value={data.solvedProblem} />
                         </div>
                         <p className="text-text-muted text-base md:text-lg flex items-center gap-2">
                           Consistency is key to algorithmic mastery.
                         </p>
                      </div>
                      
                      <div className="flex flex-wrap justify-center lg:justify-end gap-6 sm:gap-8 lg:gap-10">
                         <RadialMeter label="Easy" value={data.easySolved} max={data.totalEasy} colorClass="text-emerald-400" delay={0} />
                         <RadialMeter label="Medium" value={data.mediumSolved} max={data.totalMedium} colorClass="text-yellow-400" delay={0.15} />
                         <RadialMeter label="Hard" value={data.hardSolved} max={data.totalHard} colorClass="text-rose-500" delay={0.3} />
                      </div>
                   </div>

                   <div className="w-full h-px bg-border-subtle/50" />

                   <div className="flex flex-col">
                      <h3 className="text-lg md:text-xl font-bold mb-6 flex items-center gap-3">
                         <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
                         Submission Calendar
                      </h3>
                      
                      {renderCalendar()}
                      
                      <div className="flex items-center justify-end gap-1.5 sm:gap-2 mt-4 text-[10px] sm:text-xs text-text-muted">
                         <span className="mr-1">Less</span>
                         <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] bg-border-subtle/30" />
                         <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] bg-accent/30" />
                         <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] bg-accent/60" />
                         <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] bg-accent/80" />
                         <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] bg-accent" />
                         <span className="ml-1">More</span>
                      </div>
                   </div>
                </>
              )}
              
              {/* Decorative background glow */}
              <div className="pointer-events-none absolute -inset-px rounded-2xl transition duration-300 group-hover:bg-[rgba(29,185,84,0.02)] border border-white/5" />
            </GlassCard>
         </motion.div>
      </div>
    </section>
  );
}
