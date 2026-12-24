"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./BodyTransformSection.module.css";

interface TransformationSlide {
  id: string;
  name: string;
  age: number;
  duration: string;
  weightBefore: number;
  weightAfter: number;
  bodyFatBefore: number;
  bodyFatAfter: number;
  beforeImage: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  afterImage: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
}

// Exact live site desktop slide order & spellings (including "Johnathan" and "Body fast")
const SLIDES: TransformationSlide[] = [
  {
    id: "david",
    name: "David",
    age: 32,
    duration: "9 weeks",
    weightBefore: 84,
    weightAfter: 75,
    bodyFatBefore: 27,
    bodyFatAfter: 15,
    beforeImage: {
      src: "/images/C1L73jv5kSygRY7CLsvDz5CD8.png",
      width: 1536,
      height: 1536,
      alt: "David before training at StrongX",
    },
    afterImage: {
      src: "/images/6SCzegXOUU039IxoWekc8Npd0A.png",
      width: 1536,
      height: 1536,
      alt: "David after 9 weeks at StrongX",
    },
  },
  {
    id: "jimmy",
    name: "Jimmy",
    age: 28,
    duration: "24 weeks",
    weightBefore: 80,
    weightAfter: 78,
    bodyFatBefore: 25,
    bodyFatAfter: 12,
    beforeImage: {
      src: "/images/62A7xQmdViJaqb0zdQf0alCGBgE.png",
      width: 1453,
      height: 1536,
      alt: "Jimmy before training at StrongX",
    },
    afterImage: {
      src: "/images/DfZVAWUharKP1TLVdrdGLWV1Y.png",
      width: 1536,
      height: 1536,
      alt: "Jimmy after 24 weeks at StrongX",
    },
  },
  {
    id: "johnathan",
    name: "Johnathan",
    age: 25,
    duration: "36 weeks",
    weightBefore: 85,
    weightAfter: 74,
    bodyFatBefore: 35,
    bodyFatAfter: 15,
    beforeImage: {
      src: "/images/1Qo2J0STBFnLSCmgXzgjSyQTF4.png",
      width: 1384,
      height: 1536,
      alt: "Johnathan before training at StrongX",
    },
    afterImage: {
      src: "/images/BmR2bK2QlcPCdG2Y7zi5uwQweIo.png",
      width: 1424,
      height: 1536,
      alt: "Johnathan after 36 weeks at StrongX",
    },
  },
];

// Clone first & last for seamless infinite horizontal track sliding
const EXTENDED_SLIDES = [
  SLIDES[SLIDES.length - 1],
  ...SLIDES,
  SLIDES[0],
];

const SLIDE_SPRING = {
  type: "spring" as const,
  stiffness: 200,
  damping: 40,
  mass: 1,
};

function WhiteBadgeLogo() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 42"
      className={styles.badgeLogo}
      aria-hidden="true"
    >
      <g transform="translate(0 0.176)">
        <path d="M 0 41.648 L 0 0 L 48 0 L 48 41.648 Z" fill="transparent" />
        <path
          d="M 11.304 32.093 C 10.248 30.942 9.351 29.646 8.648 28.241 L 6.077 30.909 L 5.715 31.286 C 6.507 32.624 7.449 33.869 8.515 34.996 C 8.61 35.097 8.707 35.197 8.804 35.297 L 9.094 34.996 L 11.591 32.398 C 11.493 32.297 11.398 32.196 11.304 32.093 Z M 7.857 26.388 L 4.799 29.559 C 4.861 29.693 4.926 29.826 4.993 29.959 L 5.379 29.559 L 8.019 26.822 C 7.962 26.678 7.909 26.534 7.857 26.388 Z M 43.007 11.689 L 42.621 12.089 L 39.981 14.826 C 40.037 14.97 40.091 15.114 40.143 15.26 L 43.201 12.089 C 43.139 11.954 43.073 11.822 43.007 11.689 Z M 39.487 6.652 C 39.391 6.551 39.294 6.451 39.195 6.351 L 38.907 6.652 L 36.41 9.25 C 36.507 9.35 36.603 9.451 36.697 9.554 C 37.752 10.705 38.649 12 39.352 13.408 L 41.924 10.739 L 42.286 10.364 C 41.492 9.024 40.553 7.782 39.487 6.652 Z"
          fill="#ffffff"
        />
        <path
          d="M 45.154 20.823 C 45.154 32.305 35.663 41.648 24 41.648 C 18.563 41.648 13.598 39.618 9.848 36.287 L 10.117 36.006 L 12.632 33.391 C 15.656 36.046 19.64 37.661 24 37.661 C 32.094 37.661 38.892 32.099 40.657 24.652 C 40.75 24.26 40.83 23.863 40.894 23.462 C 41.033 22.602 41.104 21.721 41.104 20.823 C 41.104 18.875 40.766 17.002 40.143 15.26 L 43.201 12.089 C 44.454 14.746 45.154 17.706 45.154 20.823 Z"
          fill="#ffffff"
        />
        <path
          d="M 38.153 5.36 L 37.883 5.641 L 35.368 8.257 C 32.343 5.601 28.361 3.987 24 3.987 C 15.905 3.987 9.107 9.549 7.342 16.996 C 7.249 17.387 7.169 17.783 7.106 18.186 C 6.967 19.044 6.896 19.926 6.896 20.823 C 6.896 22.773 7.233 24.646 7.856 26.388 L 4.799 29.559 C 3.545 26.902 2.845 23.942 2.845 20.823 C 2.845 9.342 12.336 0 24 0 C 29.438 0 34.403 2.03 38.153 5.36 Z"
          fill="#ffffff"
        />
        <path
          d="M 31.753 11.424 L 11.883 32.093 L 11.591 32.398 L 9.094 34.996 L 8.804 35.297 L 6.96 37.214 L 0 37.214 L 5.714 31.286 L 6.076 30.909 L 8.647 28.241 L 9.033 27.84 L 19.705 16.766 L 10.136 16.76 L 15.167 11.494 Z"
          fill="#ffffff"
        />
        <path
          d="M 48 4.434 L 42.286 10.364 L 41.923 10.739 L 39.351 13.408 L 38.966 13.807 L 28.294 24.88 L 37.863 24.887 L 32.831 30.154 L 16.247 30.224 L 36.117 9.554 L 36.409 9.25 L 38.906 6.652 L 39.195 6.351 L 41.038 4.434 Z"
          fill="#ffffff"
        />
      </g>
    </svg>
  );
}

function RotatingCertificateBadge({
  prefersReduced,
  pathId,
}: {
  prefersReduced: boolean | null;
  pathId: string;
}) {
  return (
    <div className={styles.badgeWrap} aria-hidden="true">
      <WhiteBadgeLogo />
      <motion.div
        className={styles.badgeRing}
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={
          prefersReduced
            ? undefined
            : { duration: 16, ease: "linear", repeat: Infinity }
        }
      >
        <svg viewBox="0 0 100 100" className={styles.badgeRingSvg} overflow="visible">
          <path
            id={pathId}
            d="M 0 50 A 1 1 0 0 1 100 50 A 1 1 0 0 1 0 50"
            fill="transparent"
          />
          <text>
            <textPath
              href={`#${pathId}`}
              startOffset="0"
              dominantBaseline="hanging"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "10.5px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                fill: "#ffffff",
              }}
            >
              TRAINED BY STRONGX · TRAINED BY STRONGX
            </textPath>
          </text>
        </svg>
      </motion.div>
    </div>
  );
}

export function BodyTransformSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();

  // trackIndex 1..SLIDES.length maps to real slides (0 and length+1 are edge clones)
  const [trackIndex, setTrackIndex] = useState(1);
  const [instant, setInstant] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const activeSlideIndex =
    (trackIndex - 1 + SLIDES.length) % SLIDES.length;

  const goNext = useCallback(() => {
    setInstant(false);
    setTrackIndex((prev) => (prev >= EXTENDED_SLIDES.length - 1 ? 1 : prev + 1));
  }, []);

  const goPrev = useCallback(() => {
    setInstant(false);
    setTrackIndex((prev) => (prev <= 0 ? SLIDES.length : prev - 1));
  }, []);

  const goToDot = (idx: number) => {
    setInstant(false);
    setTrackIndex(idx + 1);
  };

  // Auto-advance every 5s (matching Framer intervalControl: 5, autoPlayControl: true)
  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const id = window.setInterval(goNext, 5000);
    return () => window.clearInterval(id);
  }, [prefersReduced, isPaused, goNext]);

  const handleAnimationComplete = () => {
    if (trackIndex === 0) {
      setInstant(true);
      setTrackIndex(SLIDES.length);
    } else if (trackIndex === EXTENDED_SLIDES.length - 1) {
      setInstant(true);
      setTrackIndex(1);
    }
  };

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      data-section="body-transform"
      aria-label="Student transformations"
    >
      <motion.h3
        className={styles.heading}
        initial={prefersReduced ? false : { opacity: 0, y: 104 }}
        animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
        transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.1 }}
      >
        LET&apos;S SEE OUR STUDENTS HAVE TRANSFORMED
      </motion.h3>

      <div
        className={styles.sliderOuter}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Left/Right Navigation Chevrons */}
        <button
          type="button"
          className={`${styles.arrowBtn} ${styles.arrowPrev}`}
          aria-label="Previous transformation"
          onClick={goPrev}
        >
          <ChevronLeft size={20} strokeWidth={2.2} />
        </button>

        <button
          type="button"
          className={`${styles.arrowBtn} ${styles.arrowNext}`}
          aria-label="Next transformation"
          onClick={goNext}
        >
          <ChevronRight size={20} strokeWidth={2.2} />
        </button>

        <div className={styles.viewport}>
          <div className={styles.viewportClip}>
            <motion.div
              className={styles.track}
              initial={false}
              animate={{ x: `calc(-${trackIndex} * (100% + 120px))` }}
              transition={
                instant || prefersReduced ? { duration: 0 } : SLIDE_SPRING
              }
              onAnimationComplete={handleAnimationComplete}
            >
              {EXTENDED_SLIDES.map((slide, idx) => (
                <div
                  key={`${slide.id}-${idx}`}
                  className={styles.slide}
                  aria-hidden={idx !== trackIndex}
                >
                  {/* Faint StrongX Watermark behind left stats column */}
                  <Image
                    src="/images/5kkBdwI23n9LYVUgusefmERsHU.png"
                    width={3228}
                    height={2848}
                    alt=""
                    aria-hidden="true"
                    className={styles.watermark}
                  />

                  <div className={styles.slideRow}>
                    {/* Left Data Block */}
                    <div className={styles.statsCol}>
                      <div className={styles.personHeader}>
                        <div className={styles.yellowBar} aria-hidden="true" />
                        <div className={styles.personMeta}>
                          <div className={styles.metaCol}>
                            <p className={styles.metaLabel}>Name:</p>
                            <p className={styles.metaLabel}>Age:</p>
                          </div>
                          <div className={styles.metaCol}>
                            <p className={styles.metaValue}>{slide.name}</p>
                            <p className={styles.metaValue}>{slide.age}</p>
                          </div>
                        </div>
                      </div>

                      <div className={styles.metricsBlock}>
                        <div className={styles.metricsHeaderWrap}>
                          <div className={styles.metricsHeaderRow}>
                            <div className={styles.pillCol}>
                              <span className={styles.durationPill}>
                                {slide.duration}
                              </span>
                            </div>
                            <span className={styles.colBefore}>Before</span>
                            <span className={styles.colAfter}>After</span>
                          </div>
                          <div className={styles.divider} aria-hidden="true" />
                        </div>

                        <div className={styles.metricRow}>
                          <span className={styles.metricLabelCol}>Weight</span>
                          <div className={styles.metricValColBefore}>
                            <span className={styles.metricNum}>
                              {slide.weightBefore}
                            </span>
                            <span className={styles.metricUnit}>kg</span>
                          </div>
                          <div className={styles.metricValColAfter}>
                            <span className={styles.metricNum}>
                              {slide.weightAfter}
                            </span>
                            <span className={styles.metricUnit}>kg</span>
                          </div>
                        </div>

                        <div className={styles.metricRow}>
                          <span className={styles.metricLabelCol}>Body fast</span>
                          <div className={styles.metricValColBefore}>
                            <span className={styles.metricNum}>
                              {slide.bodyFatBefore}
                            </span>
                            <span className={styles.metricUnit}>%</span>
                          </div>
                          <div className={styles.metricValColAfter}>
                            <span className={styles.metricNum}>
                              {slide.bodyFatAfter}
                            </span>
                            <span className={styles.metricUnit}>%</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Photos Block */}
                    <div className={styles.photosCol}>
                      <div className={styles.photoCard}>
                        <div className={styles.photoFrame}>
                          <Image
                            src={slide.beforeImage.src}
                            width={slide.beforeImage.width}
                            height={slide.beforeImage.height}
                            alt={slide.beforeImage.alt}
                            sizes="(max-width: 809px) 100vw, 296px"
                            className={styles.photoImg}
                          />
                        </div>
                        <p className={styles.photoCaption}>BEFORE</p>
                      </div>

                      <div className={styles.photoCard}>
                        <RotatingCertificateBadge
                          prefersReduced={prefersReduced}
                          pathId={`trained-badge-${slide.id}-${idx}`}
                        />
                        <div className={styles.photoFrame}>
                          <Image
                            src={slide.afterImage.src}
                            width={slide.afterImage.width}
                            height={slide.afterImage.height}
                            alt={slide.afterImage.alt}
                            sizes="(max-width: 809px) 100vw, 296px"
                            className={styles.photoImg}
                          />
                        </div>
                        <p className={styles.photoCaption}>AFTER</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom Dot Indicators */}
        <div className={styles.dotsRow} role="tablist" aria-label="Transformation slides">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeSlideIndex}
              aria-label={`Show ${slide.name} transformation`}
              className={`${styles.dotBtn} ${
                idx === activeSlideIndex ? styles.dotBtnActive : ""
              }`}
              onClick={() => goToDot(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
