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
      alt: "David before training at Power Gym",
    },
    afterImage: {
      src: "/images/6SCzegXOUU039IxoWekc8Npd0A.png",
      width: 1536,
      height: 1536,
      alt: "David after 9 weeks at Power Gym",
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
      alt: "Jimmy before training at Power Gym",
    },
    afterImage: {
      src: "/images/DfZVAWUharKP1TLVdrdGLWV1Y.png",
      width: 1536,
      height: 1536,
      alt: "Jimmy after 24 weeks at Power Gym",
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
      alt: "Johnathan before training at Power Gym",
    },
    afterImage: {
      src: "/images/BmR2bK2QlcPCdG2Y7zi5uwQweIo.png",
      width: 1424,
      height: 1536,
      alt: "Johnathan after 36 weeks at Power Gym",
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
    <Image
      src="/images/powergym/logo-white.png"
      width={779}
      height={394}
      alt=""
      aria-hidden="true"
      className={styles.badgeLogo}
    />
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
              TRAINED BY POWER GYM · TRAINED BY POWER GYM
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
      {/* Full-width faint Power Gym Watermark */}
      <Image
        src="/images/powergym/logo-yellow.png"
        width={779}
        height={394}
        alt=""
        aria-hidden="true"
        className={styles.watermark}
      />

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
