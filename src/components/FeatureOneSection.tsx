"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import styles from "./FeatureOneSection.module.css";

interface StatConfig {
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  delay: number;
}

const STATS: StatConfig[] = [
  { target: 100, prefix: "+", suffix: "K", label: "Clients", delay: 0.3 },
  { target: 80, label: "Expert trainers", delay: 0.4 },
  { target: 10, label: "Branches", delay: 0.5 },
  { target: 30, label: "Years of experience", delay: 0.6 },
];

const CAROUSEL_SLIDES = [
  {
    src: "/images/powergym/carousel/slide-1.jpg",
    width: 2000,
    height: 1125,
    alt: "Power Gym champions in front of Power Gym 24 Hours flagship hall",
  },
  {
    src: "/images/powergym/carousel/slide-2.jpg",
    width: 2000,
    height: 1125,
    alt: "Power Gym athlete training on leg press machine",
  },
  {
    src: "/images/powergym/carousel/slide-3.jpg",
    width: 2000,
    height: 1125,
    alt: "Power Gym athlete and rowing machines training hall",
  },
];

const SLIDE_GAP = 32;
const CAROUSEL_SPRING = {
  type: "spring" as const,
  stiffness: 200,
  damping: 40,
  mass: 1,
};

function springDelay(delay: number) {
  return {
    type: "spring" as const,
    stiffness: 100,
    damping: 30,
    mass: 1,
    delay,
  };
}

function StatItem({
  stat,
  active,
  prefersReduced,
}: {
  stat: StatConfig;
  active: boolean;
  prefersReduced: boolean | null;
}) {
  const [count, setCount] = useState(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (prefersReduced || !active || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const duration = 1400;
    const startTime = performance.now();
    let rafId = 0;

    function tick(now: number) {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.round(eased * stat.target));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, prefersReduced, stat.target]);

  const displayCount = prefersReduced ? stat.target : count;

  return (
    <motion.div
      className={styles.statItem}
      initial={prefersReduced ? false : { opacity: 0, x: -64 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{
        type: "spring",
        stiffness: 500,
        damping: 60,
        mass: 1,
        delay: stat.delay,
      }}
    >
      <div className={styles.statNumber}>
        {stat.prefix ?? ""}
        {displayCount}
        {stat.suffix ?? ""}
      </div>
      <p className={styles.statLabel}>{stat.label}</p>
    </motion.div>
  );
}

export function FeatureOneSection() {
  const prefersReduced = useReducedMotion();
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.4 });

  const carouselRef = useRef<HTMLDivElement>(null);
  const [slideWidth, setSlideWidth] = useState(1080);
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const count = CAROUSEL_SLIDES.length;
  const activeIndex = ((virtualIndex % count) + count) % count;

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const updateWidth = () => {
      if (el.offsetWidth > 0) {
        setSlideWidth(el.offsetWidth);
      }
    };
    updateWidth();

    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const step = useCallback((delta: number) => {
    setVirtualIndex((prev) => prev + delta);
  }, []);

  const goToSlide = useCallback(
    (targetIdx: number) => {
      const diff = targetIdx - activeIndex;
      if (diff === 0) return;
      setVirtualIndex((prev) => prev + diff);
    },
    [activeIndex]
  );

  // Auto-advance every 5 seconds unless hovered or reduced motion
  useEffect(() => {
    if (prefersReduced || hovered) return;
    const timer = setInterval(() => {
      setVirtualIndex((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(timer);
  }, [prefersReduced, hovered]);

  const slotOffsets = [-2, -1, 0, 1, 2];

  return (
    <section
      id="feature-1"
      className={styles.section}
      aria-label="Fitness journey stats and facility gallery"
    >
      <div className={styles.headerBlock}>
        <motion.h2
          className={styles.heading}
          initial={prefersReduced ? false : { opacity: 0, y: 104 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={springDelay(0.1)}
        >
          Let&apos;s us Transform Your
          <br />
          Fitness Journey
        </motion.h2>

        <motion.p
          className={styles.subtext}
          initial={prefersReduced ? false : { opacity: 0, y: 104 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={springDelay(0.2)}
        >
          We are a leading fitness system in Saudi Arabia, with 30 years of
          experience in the fitness industry and trusted by over 100.000
          customers.
        </motion.p>
      </div>

      {/* 4 Counters */}
      <div className={styles.statsRow} ref={statsRef}>
        <div className={styles.statsPair}>
          <StatItem
            stat={STATS[0]}
            active={statsInView}
            prefersReduced={prefersReduced}
          />
          <StatItem
            stat={STATS[1]}
            active={statsInView}
            prefersReduced={prefersReduced}
          />
        </div>
        <div className={styles.statsPair}>
          <StatItem
            stat={STATS[2]}
            active={statsInView}
            prefersReduced={prefersReduced}
          />
          <StatItem
            stat={STATS[3]}
            active={statsInView}
            prefersReduced={prefersReduced}
          />
        </div>
      </div>

      {/* Infinite Carousel with Peeking Side Slides */}
      <motion.div
        ref={carouselRef}
        className={styles.carouselViewport}
        initial={prefersReduced ? false : { opacity: 0, y: 104 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={springDelay(0.7)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-roledescription="carousel"
        aria-label="Facility gallery"
      >
        <div className={styles.slidesTrack}>
          {slotOffsets.map((offset) => {
            const k = virtualIndex + offset;
            const slideIdx = ((k % count) + count) % count;
            const slide = CAROUSEL_SLIDES[slideIdx];
            const isActive = offset === 0;
            const scaleShift =
              offset < 0
                ? slideWidth * 0.1
                : offset > 0
                  ? -slideWidth * 0.1
                  : 0;
            const targetX = offset * (slideWidth + SLIDE_GAP) + scaleShift;

            return (
              <motion.div
                key={k}
                className={styles.slideItem}
                initial={false}
                animate={{
                  x: targetX,
                  scale: isActive ? 1 : 0.8,
                  opacity: isActive ? 1 : 0.5,
                }}
                transition={
                  prefersReduced ? { duration: 0 } : CAROUSEL_SPRING
                }
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50 || info.velocity.x < -250) {
                    step(1);
                  } else if (info.offset.x > 50 || info.velocity.x > 250) {
                    step(-1);
                  }
                }}
                aria-hidden={!isActive}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  sizes="(min-width: 1200px) 1080px, 100vw"
                  className={styles.slideImage}
                  priority={slideIdx === 0}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Arrow Controls (Desktop & Tablet) */}
        <div className={styles.arrowsLayer}>
          <motion.button
            type="button"
            className={styles.arrowBtn}
            onClick={() => step(-1)}
            aria-label="Previous"
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.15 }}
          >
            <Image
              src="/icons/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg"
              alt="Back Arrow"
              width={40}
              height={40}
              unoptimized
            />
          </motion.button>

          <motion.button
            type="button"
            className={styles.arrowBtn}
            onClick={() => step(1)}
            aria-label="Next"
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.15 }}
          >
            <Image
              src="/icons/11KSGbIZoRSg4pjdnUoif6MKHI.svg"
              alt="Next Arrow"
              width={40}
              height={40}
              unoptimized
            />
          </motion.button>
        </div>

        {/* Pagination Dots */}
        <div className={styles.dotsContainer} role="tablist" aria-label="Slide indicators">
          {CAROUSEL_SLIDES.map((slide, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Slide ${idx + 1}`}
                className={styles.dotButton}
                onClick={() => goToSlide(idx)}
              >
                <span
                  className={`${styles.dotCircle} ${selected ? styles.dotActive : ""}`}
                />
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
