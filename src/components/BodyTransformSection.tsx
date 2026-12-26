"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./BodyTransformSection.module.css";

interface TransformationItem {
  id: string;
  name: string;
  subtitle: string;
  deltaValue: string;
  deltaLabel: string;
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

const TRANSFORMATIONS: TransformationItem[] = [
  {
    id: "david",
    name: "DAVID",
    subtitle: "Age 32 · 9 weeks · 84kg → 75kg",
    deltaValue: "-9kg",
    deltaLabel: "WEIGHT",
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
    name: "JIMMY",
    subtitle: "Age 28 · 24 weeks · 25% → 12% fat",
    deltaValue: "-13%",
    deltaLabel: "BODY FAT",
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
    name: "JOHNATHAN",
    subtitle: "Age 25 · 36 weeks · 85kg → 74kg",
    deltaValue: "-11kg",
    deltaLabel: "WEIGHT",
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

function BeforeAfterCard({ item }: { item: TransformationItem }) {
  const [splitPct, setSplitPct] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateSplit = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(8, Math.min(92, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSplit(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSplit(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <article className={styles.card}>
      <div
        ref={frameRef}
        className={styles.compareFrame}
        aria-label={`${item.name} before and after comparison`}
      >
        {/* Base Layer: AFTER photo */}
        <Image
          src={item.afterImage.src}
          alt={item.afterImage.alt}
          width={item.afterImage.width}
          height={item.afterImage.height}
          sizes="(max-width: 959px) 92vw, 420px"
          className={styles.compareImg}
          draggable={false}
        />

        {/* Clipped Layer: BEFORE photo */}
        <div
          className={styles.beforeClipLayer}
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
        >
          <Image
            src={item.beforeImage.src}
            alt={item.beforeImage.alt}
            width={item.beforeImage.width}
            height={item.beforeImage.height}
            sizes="(max-width: 959px) 92vw, 420px"
            className={styles.compareImg}
            draggable={false}
          />
        </div>

        {/* BEFORE / AFTER Corner Pills */}
        <span className={styles.pillBefore}>BEFORE</span>
        <span className={styles.pillAfter}>AFTER</span>

        {/* Draggable Yellow Divider Line + Generous Handle Hit Zone (never hijacks vertical page scroll) */}
        <div
          className={styles.dividerHitArea}
          style={{ left: `${splitPct}%` }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="slider"
          aria-label={`Drag to compare ${item.name} before and after`}
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={Math.round(splitPct)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setSplitPct((p) => Math.max(8, p - 5));
            if (e.key === "ArrowRight") setSplitPct((p) => Math.min(92, p + 5));
          }}
        >
          <div className={styles.dividerLine} aria-hidden="true" />
          <div className={styles.dividerHandle} aria-hidden="true">
            <ChevronLeft size={14} strokeWidth={2.6} />
            <ChevronRight size={14} strokeWidth={2.6} />
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className={styles.cardFooter}>
        <div className={styles.memberInfo}>
          <h3 className={styles.memberName}>{item.name}</h3>
          <p className={styles.memberSub}>{item.subtitle}</p>
        </div>

        <div className={styles.metricBlock}>
          <span className={styles.metricDelta}>{item.deltaValue}</span>
          <span className={styles.metricLabel}>{item.deltaLabel}</span>
        </div>
      </div>
    </article>
  );
}

export function BodyTransformSection() {
  const prefersReduced = useReducedMotion();
  const runwayRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.0005,
  });

  const progress = prefersReduced ? scrollYProgress : smoothProgress;

  // Fitlee scroll choreography: GENUINE & RESULTS part outward as Before/After cards glide upward
  const leftWordX = useTransform(progress, [0, 0.24], ["0vw", "-21vw"]);
  const rightWordX = useTransform(progress, [0, 0.24], ["0vw", "21vw"]);
  const cardsY = useTransform(progress, [0.06, 1], ["72vh", "-76vh"]);
  const cardsOpacity = useTransform(progress, [0.04, 0.14], [0, 1]);

  return (
    <section
      ref={runwayRef}
      id="results"
      className={styles.section}
      aria-label="Genuine Results — Before and After"
    >
      {/* Desktop Sticky Scroll-Driven Runway (exact Fitlee Results choreography) */}
      <div className={styles.desktopStage}>
        <div className={styles.spotlightBeam} aria-hidden="true" />

        <div className={styles.splitHeadlineWrap} aria-hidden="true">
          <motion.span className={styles.splitWord} style={{ x: leftWordX }}>
            GENUINE
          </motion.span>
          <motion.span className={styles.splitWord} style={{ x: rightWordX }}>
            RESULTS
          </motion.span>
        </div>

        <h2 className={styles.srOnly}>Genuine Results — Before and After</h2>

        <motion.div
          className={styles.desktopCardsColumn}
          style={{ y: cardsY, opacity: cardsOpacity }}
        >
          {TRANSFORMATIONS.map((item) => (
            <BeforeAfterCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>

      {/* Mobile / Tablet Clean Vertical Stack */}
      <div className={styles.mobileStage}>
        <div className={styles.spotlightBeam} aria-hidden="true" />
        <h2 className={styles.mobileHeading}>GENUINE RESULTS</h2>
        <div className={styles.mobileCardsStack}>
          {TRANSFORMATIONS.map((item) => (
            <BeforeAfterCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
