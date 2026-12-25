"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import styles from "./FeatureTwoSection.module.css";

interface FeatureRow {
  icon: string;
  iconW: number;
  iconH: number;
  text: string;
  delay: number;
}

const FEATURES: FeatureRow[] = [
  {
    icon: "/icons/feature-modern.svg",
    iconW: 28,
    iconH: 28,
    text: "Modern facilities with full equipment. Spacious and comfortable space.",
    delay: 0.2,
  },
  {
    icon: "/icons/feature-shower.svg",
    iconW: 30,
    iconH: 27,
    text: "Including showers, steam room, hot & cold jacuzzi & lockers for post-workout recovery.",
    delay: 0.3,
  },
  {
    icon: "/icons/feature-locker.svg",
    iconW: 29,
    iconH: 26,
    text: "Smart lockers keep your personal belongings safe and secure.",
    delay: 0.4,
  },
];

const FACILITY_IMAGES = [
  {
    src: "/images/powergym/facilities/facility-1.jpg",
    width: 2000,
    height: 1125,
    alt: "Power Gym luxury washroom, drinking water, and recovery area",
  },
  {
    src: "/images/powergym/facilities/facility-2.jpg",
    width: 2000,
    height: 1125,
    alt: "Power Gym smart lockers and hallway to training floor",
  },
  {
    src: "/images/powergym/facilities/facility-3.jpg",
    width: 2000,
    height: 1125,
    alt: "Power Gym modern dumbbell rack and strength training floor",
  },
];

const SLIDE_SPRING = {
  type: "spring" as const,
  stiffness: 200,
  damping: 40,
  mass: 1,
};

function revealTransition(delay: number) {
  return {
    type: "spring" as const,
    stiffness: 100,
    damping: 30,
    mass: 1,
    delay,
  };
}

export function FeatureTwoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-advance every 1.5s downward (direction: "bottom", intervalControl: 1.5s in Framer)
  useEffect(() => {
    if (prefersReduced || isHovered) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FACILITY_IMAGES.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, [prefersReduced, isHovered]);

  const total = FACILITY_IMAGES.length;
  const prevIndex = (activeIndex - 1 + total) % total;

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      data-section="feature-two"
      aria-label="5-star premium fitness center"
    >
      {/* Background athlete photo + dark 85% overlay */}
      <div className={styles.bgMedia} aria-hidden="true">
        <Image
          src="/images/2AmDHmcEtUuynT8pV9nsBLAMYeU.png"
          alt=""
          fill
          sizes="100vw"
          className={styles.bgImageDesktop}
          priority={false}
        />
        <Image
          src="/images/i6uKTIBELHVGJq1QWiJqLSVgy1Q.png"
          alt=""
          fill
          sizes="100vw"
          className={styles.bgImageTablet}
          priority={false}
        />
        <Image
          src="/images/EL4yThdzsxP7vQqRvu9qxol0bjA.png"
          alt=""
          fill
          sizes="100vw"
          className={styles.bgImageMobile}
          priority={false}
        />
      </div>
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.inner}>
        {/* Left: Heading & 3 Facility Features */}
        <div className={styles.leftCol}>
          <motion.h3
            className={styles.heading}
            initial={prefersReduced ? false : { opacity: 0, y: 104 }}
            animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
            transition={revealTransition(0.1)}
          >
            5-star premium
            <br />
            fitness center
          </motion.h3>

          <div className={styles.featuresList}>
            {FEATURES.map((feat) => (
              <motion.div
                key={feat.icon}
                className={styles.featureItem}
                initial={prefersReduced ? false : { opacity: 0, y: 104 }}
                animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
                transition={revealTransition(feat.delay)}
              >
                <div className={styles.iconBox}>
                  <Image
                    src={feat.icon}
                    width={feat.iconW}
                    height={feat.iconH}
                    alt=""
                    unoptimized
                  />
                </div>
                <p className={styles.featureText}>{feat.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Vertical cycling facility slideshow (direction: bottom) */}
        <motion.div
          className={styles.slideshowWrap}
          initial={prefersReduced ? false : { opacity: 0, y: 104 }}
          animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
          transition={revealTransition(0.5)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={styles.slideshowViewport}>
            {FACILITY_IMAGES.map((img, i) => {
              // direction="bottom": next slide (activeIndex + 1) sits at top (-1), active at 0, prev at bottom (+1)
              let offset = activeIndex - i;
              if (offset > 1) offset -= total;
              if (offset < -1) offset += total;

              let prevOffset = prevIndex - i;
              if (prevOffset > 1) prevOffset -= total;
              if (prevOffset < -1) prevOffset += total;

              const isCenter = offset === 0;
              const isWrapping = prevOffset === 1 && offset === -1;
              const translateY = `calc(${offset * 100}% + ${offset * 24}px)`;

              return (
                <motion.div
                  key={img.src}
                  className={styles.slideCard}
                  aria-hidden={!isCenter}
                  initial={false}
                  animate={{
                    y: translateY,
                    opacity: isCenter ? 1 : 0.1,
                    scale: isCenter ? 1 : 0.8,
                  }}
                  transition={prefersReduced || isWrapping ? { duration: 0 } : SLIDE_SPRING}
                >
                  <Image
                    src={img.src}
                    width={img.width}
                    height={img.height}
                    alt={img.alt}
                    sizes="(max-width: 809px) 100vw, (max-width: 1199px) 800px, 640px"
                    className={styles.slideImage}
                  />
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
