"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { HeartPulse, Flame, Smile } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./ServiceBenefitsSection.module.css";

interface ServiceBenefitsSectionProps {
  headingLines: [string, string];
  headingLinesAr?: [string, string];
  bgImage: string;
  benefits: string[];
  benefitsAr?: string[];
  slides: string[];
  title: string;
}

const BENEFIT_ICONS = [HeartPulse, Flame, Smile];

const SLIDE_SPRING = {
  type: "spring" as const,
  stiffness: 200,
  damping: 40,
  mass: 1,
};

export function ServiceBenefitsSection({
  headingLines,
  headingLinesAr,
  bgImage,
  benefits,
  benefitsAr,
  slides,
  title,
}: ServiceBenefitsSectionProps) {
  const { isAr } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const displayLines = isAr && headingLinesAr ? headingLinesAr : headingLines;
  const displayBenefits = isAr && benefitsAr ? benefitsAr : benefits;

  const total = slides.length;
  const prevIndex = (activeIndex - 1 + total) % total;

  useEffect(() => {
    if (prefersReduced || isHovered || total <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 1800);
    return () => window.clearInterval(id);
  }, [prefersReduced, isHovered, total]);

  return (
    <section
      className={styles.section}
      aria-label={`${displayLines[0]} ${displayLines[1]}`}
    >
      <Image
        src={bgImage}
        alt=""
        fill
        sizes="100vw"
        className={styles.bgImage}
      />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.leftCol}>
          <motion.h2
            className={styles.heading}
            initial={prefersReduced ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.headingLine}>{displayLines[0]}</span>
            <span className={styles.headingLine}>{displayLines[1]}</span>
          </motion.h2>

          <div className={styles.list}>
            {displayBenefits.map((text, idx) => {
              const IconComp = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
              return (
                <motion.div
                  key={text}
                  className={styles.row}
                  initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className={styles.iconBox} aria-hidden="true">
                    <IconComp size={24} strokeWidth={1.75} />
                  </div>
                  <p className={styles.rowText}>{text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          className={styles.slideshowWrap}
          initial={prefersReduced ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className={styles.slideshowViewport}>
            {slides.map((src, i) => {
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
                  key={src}
                  className={styles.slideCard}
                  aria-hidden={!isCenter}
                  initial={false}
                  animate={{
                    y: translateY,
                    opacity: isCenter ? 1 : 0.1,
                    scale: isCenter ? 1 : 0.8,
                  }}
                  transition={
                    prefersReduced || isWrapping ? { duration: 0 } : SLIDE_SPRING
                  }
                >
                  <Image
                    src={src}
                    alt={`Power Gym ${title} benefit ${i + 1}`}
                    fill
                    sizes="(max-width: 1199px) 100vw, 576px"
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
