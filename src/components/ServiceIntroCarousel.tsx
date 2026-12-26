"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./ServiceIntroCarousel.module.css";

interface ServiceIntroCarouselProps {
  heading: string;
  headingAr?: string;
  description: string;
  descriptionAr?: string;
  images: string[];
  title: string;
}

const SLIDE_GAP = 32;

const CAROUSEL_SPRING = {
  type: "spring" as const,
  stiffness: 200,
  damping: 40,
  mass: 1,
};

export function ServiceIntroCarousel({
  heading,
  headingAr,
  description,
  descriptionAr,
  images,
  title,
}: ServiceIntroCarouselProps) {
  const { isAr } = useLanguage();
  const prefersReduced = useReducedMotion();
  const carouselRef = useRef<HTMLDivElement>(null);
  const [slideWidth, setSlideWidth] = useState(1080);
  const [virtualIndex, setVirtualIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const displayHeading = isAr && headingAr ? headingAr : heading;
  const displayDesc = isAr && descriptionAr ? descriptionAr : description;

  const count = images.length;
  const activeIndex = count > 0 ? ((virtualIndex % count) + count) % count : 0;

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
    if (prefersReduced || hovered || count <= 1) return;
    const timer = setInterval(() => {
      setVirtualIndex((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(timer);
  }, [prefersReduced, hovered, count]);

  const slotOffsets = [-2, -1, 0, 1, 2];

  return (
    <section className={styles.section} aria-label={displayHeading}>
      <div className={styles.headerBlock}>
        <motion.h2
          className={styles.heading}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {displayHeading}
        </motion.h2>
        <motion.p
          className={styles.description}
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {displayDesc}
        </motion.p>
      </div>

      {/* Infinite Carousel with Peeking Side Slides — identical to Homepage FeatureOneSection */}
      <motion.div
        ref={carouselRef}
        className={styles.carouselViewport}
        initial={prefersReduced ? false : { opacity: 0, y: 64 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 30,
          mass: 1,
          delay: 0.15,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-roledescription="carousel"
        aria-label={`${title} gallery`}
      >
        <div className={styles.slidesTrack}>
          {slotOffsets.map((offset) => {
            const k = virtualIndex + offset;
            const slideIdx = ((k % count) + count) % count;
            const src = images[slideIdx];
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
                transition={prefersReduced ? { duration: 0 } : CAROUSEL_SPRING}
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
                  src={src}
                  alt={`Power Gym ${title} showcase ${slideIdx + 1}`}
                  fill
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
        <div
          className={styles.dotsContainer}
          role="tablist"
          aria-label="Slide indicators"
        >
          {images.map((src, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={`${src}-${idx}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Slide ${idx + 1}`}
                className={styles.dotButton}
                onClick={() => goToSlide(idx)}
              >
                <span
                  className={`${styles.dotCircle} ${
                    selected ? styles.dotActive : ""
                  }`}
                />
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
