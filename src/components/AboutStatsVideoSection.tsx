"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import styles from "./AboutStatsVideoSection.module.css";

interface StatItem {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

const STATS: StatItem[] = [
  { target: 100, prefix: "+", suffix: "K", label: "Clients" },
  { target: 80, label: "Expert trainers" },
  { target: 10, label: "Branches" },
  { target: 30, label: "Years of experience" },
];

function StatCounter({
  stat,
  trigger,
  prefersReduced,
}: {
  stat: StatItem;
  trigger: boolean;
  prefersReduced: boolean | null;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    if (prefersReduced) return;

    let rafId = 0;
    const duration = 1200;
    const start = performance.now();

    function step(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * stat.target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCount(stat.target);
      }
    }

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [trigger, prefersReduced, stat.target]);

  const shown = prefersReduced && trigger ? stat.target : count;

  return (
    <div className={styles.statItem}>
      <h2 className={styles.statValue}>
        {stat.prefix ?? ""}
        {shown}
        {stat.suffix ?? ""}
      </h2>
      <p className={styles.statLabel}>{stat.label}</p>
    </div>
  );
}

export function AboutStatsVideoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const prefersReduced = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-label="Power Gym Stats and Video"
    >
      <div className={styles.container}>
        <motion.div
          className={styles.headerBlock}
          initial={prefersReduced ? false : { opacity: 0, y: 40 }}
          animate={
            inView || prefersReduced
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 40 }
          }
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h3 className={styles.heading}>
            <span className={styles.headingLine}>
              LET&apos;S US TRANSFORM YOUR
            </span>
            <span className={styles.headingLine}>FITNESS JOURNEY</span>
          </h3>
          <p className={styles.subtext}>
            We are a leading fitness system in Saudi Arabia, with 30 years
            of experience in the fitness industry and trusted by over 100.000
            customers.
          </p>
        </motion.div>

        <div className={styles.statsGrid}>
          {STATS.map((stat) => (
            <StatCounter
              key={stat.label}
              stat={stat}
              trigger={inView}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>

        <motion.div
          className={styles.videoWrap}
          initial={prefersReduced ? false : { opacity: 0, y: 32 }}
          animate={
            inView || prefersReduced
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 32 }
          }
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {isPlaying ? (
            <iframe
              className={styles.videoIframe}
              src="https://www.youtube.com/embed/HHhUZw5XEZw?autoplay=1&rel=0"
              title="Power Gym Fitness Center Tour"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className={styles.posterButton}
              onClick={() => setIsPlaying(true)}
              aria-label="Play Power Gym introduction video"
            >
              <Image
                src="/images/powergym/about-video-poster.jpg"
                alt="Power Gym Fitness Center — Eastern Cities & Villages Opening"
                fill
                sizes="(max-width: 1199px) 100vw, 1120px"
                className={styles.posterImage}
              />
              <span className={styles.playOverlay} aria-hidden="true">
                <span className={styles.playCircle}>
                  <Play size={28} fill="currentColor" strokeWidth={0} />
                </span>
              </span>
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
