"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./ServiceIntroCarousel.module.css";

interface ServiceIntroCarouselProps {
  heading: string;
  description: string;
  images: string[];
  title: string;
}

export function ServiceIntroCarousel({
  heading,
  description,
  images,
  title,
}: ServiceIntroCarouselProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = images.length;

  useEffect(() => {
    if (prefersReduced || isPaused || total <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4000);
    return () => window.clearInterval(id);
  }, [prefersReduced, isPaused, total]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section className={styles.section} aria-label={heading}>
      <div className={styles.headerBlock}>
        <motion.h2
          className={styles.heading}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {heading}
        </motion.h2>
        <motion.p
          className={styles.description}
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {description}
        </motion.p>
      </div>

      <div
        className={styles.carouselOuter}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className={styles.carouselViewport}>
          {images.map((src, i) => {
            let offset = i - activeIndex;
            if (offset > Math.floor(total / 2)) offset -= total;
            if (offset < -Math.floor(total / 2)) offset += total;

            const isCenter = offset === 0;
            return (
              <motion.div
                key={src}
                className={styles.slideCard}
                initial={false}
                animate={{
                  x: `calc(${offset * 100}% + ${offset * 32}px)`,
                  opacity: isCenter ? 1 : 0.3,
                  scale: isCenter ? 1 : 0.9,
                }}
                transition={
                  prefersReduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 220, damping: 32 }
                }
                aria-hidden={!isCenter}
              >
                <Image
                  src={src}
                  alt={`StrongX ${title} showcase ${i + 1}`}
                  fill
                  sizes="(max-width: 809px) 100vw, 1080px"
                  className={styles.slideImage}
                />
              </motion.div>
            );
          })}

          <button
            type="button"
            className={`${styles.arrowBtn} ${styles.arrowPrev}`}
            onClick={goPrev}
            aria-label="Previous slide"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            className={`${styles.arrowBtn} ${styles.arrowNext}`}
            onClick={goNext}
            aria-label="Next slide"
          >
            <ChevronRight size={22} />
          </button>

          <div className={styles.dotsRow}>
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`${styles.dot} ${
                  i === activeIndex ? styles.dotActive : ""
                }`}
                onClick={() => setActiveIndex(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
