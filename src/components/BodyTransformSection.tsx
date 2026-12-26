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
import { useLanguage } from "@/context/LanguageContext";
import styles from "./BodyTransformSection.module.css";

interface TransformationItem {
  id: string;
  name: string;
  nameAr: string;
  subtitle: string;
  subtitleAr: string;
  deltaNum: string;
  deltaUnit: string;
  deltaUnitAr: string;
  deltaLabel: string;
  deltaLabelAr: string;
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
    nameAr: "داوود",
    subtitle: "Age 32 · 9 weeks · 84kg → 75kg",
    subtitleAr: "العمر 32 · 9\u00A0أسابيع · 84\u00A0كجم ← 75\u00A0كجم",
    deltaNum: "-9",
    deltaUnit: "kg",
    deltaUnitAr: " كجم",
    deltaLabel: "WEIGHT",
    deltaLabelAr: "الوزن",
    beforeImage: {
      src: "/images/C1L73jv5kSygRY7CLsvDz5CD8.png",
      width: 1536,
      height: 1536,
      alt: "Before training at Power Gym",
    },
    afterImage: {
      src: "/images/6SCzegXOUU039IxoWekc8Npd0A.png",
      width: 1536,
      height: 1536,
      alt: "After 9 weeks at Power Gym",
    },
  },
  {
    id: "jimmy",
    name: "JIMMY",
    nameAr: "جميل",
    subtitle: "Age 28 · 24 weeks · 25% → 12% fat",
    subtitleAr: "العمر 28 · 24\u00A0أسبوعاً · الدهون 25% ← 12%",
    deltaNum: "-13%",
    deltaUnit: "",
    deltaUnitAr: "",
    deltaLabel: "BODY FAT",
    deltaLabelAr: "نسبة الدهون",
    beforeImage: {
      src: "/images/62A7xQmdViJaqb0zdQf0alCGBgE.png",
      width: 1453,
      height: 1536,
      alt: "Before training at Power Gym",
    },
    afterImage: {
      src: "/images/DfZVAWUharKP1TLVdrdGLWV1Y.png",
      width: 1536,
      height: 1536,
      alt: "After 24 weeks at Power Gym",
    },
  },
  {
    id: "johnathan",
    name: "JOHNATHAN",
    nameAr: "يوسف",
    subtitle: "Age 25 · 36 weeks · 85kg → 74kg",
    subtitleAr: "العمر 25 · 36\u00A0أسبوعاً · 85\u00A0كجم ← 74\u00A0كجم",
    deltaNum: "-11",
    deltaUnit: "kg",
    deltaUnitAr: " كجم",
    deltaLabel: "WEIGHT",
    deltaLabelAr: "الوزن",
    beforeImage: {
      src: "/images/1Qo2J0STBFnLSCmgXzgjSyQTF4.png",
      width: 1384,
      height: 1536,
      alt: "Before training at Power Gym",
    },
    afterImage: {
      src: "/images/BmR2bK2QlcPCdG2Y7zi5uwQweIo.png",
      width: 1424,
      height: 1536,
      alt: "After 36 weeks at Power Gym",
    },
  },
];

function BeforeAfterCard({
  item,
  isAr,
}: {
  item: TransformationItem;
  isAr: boolean;
}) {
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

  const displayName = isAr ? item.nameAr : item.name;
  // In English (LTR): BEFORE on LEFT (0..splitPct), AFTER on RIGHT (splitPct..100).
  // In Arabic (RTL):  BEFORE on RIGHT (splitPct..100), AFTER on LEFT (0..splitPct).
  const beforeClip = isAr
    ? `inset(0 0 0 ${splitPct}%)`
    : `inset(0 ${100 - splitPct}% 0 0)`;

  return (
    <article className={styles.card}>
      <div
        ref={frameRef}
        dir="ltr"
        className={styles.compareFrame}
        aria-label={
          isAr
            ? `مقارنة قبل وبعد لـ ${displayName}`
            : `${item.name} before and after comparison`
        }
      >
        <Image
          src={item.afterImage.src}
          alt={item.afterImage.alt}
          width={item.afterImage.width}
          height={item.afterImage.height}
          sizes="(max-width: 959px) 92vw, 420px"
          className={styles.compareImg}
          draggable={false}
        />

        <div
          className={styles.beforeClipLayer}
          style={{ clipPath: beforeClip }}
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

        {/* Pills: in Arabic BEFORE is top-right, AFTER is top-left */}
        <span
          className={styles.pillBefore}
          style={isAr ? { left: "auto", right: 16 } : undefined}
        >
          {isAr ? "قبل" : "BEFORE"}
        </span>
        <span
          className={styles.pillAfter}
          style={isAr ? { right: "auto", left: 16 } : undefined}
        >
          {isAr ? "بعد" : "AFTER"}
        </span>

        <div
          className={styles.dividerHitArea}
          style={{ left: `${splitPct}%` }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="slider"
          aria-label={
            isAr
              ? `اسحب للمقارنة قبل وبعد لـ ${displayName}`
              : `Drag to compare ${item.name} before and after`
          }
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

      <div className={styles.cardFooter}>
        <div className={styles.memberInfo}>
          <h3 className={styles.memberName}>{displayName}</h3>
          <p className={styles.memberSub}>
            {isAr ? item.subtitleAr : item.subtitle}
          </p>
        </div>

        <div className={styles.metricBlock}>
          <span className={styles.metricDelta}>
            <span className="ltr-isolate">{item.deltaNum}</span>
            {isAr ? item.deltaUnitAr : item.deltaUnit}
          </span>
          <span className={styles.metricLabel}>
            {isAr ? item.deltaLabelAr : item.deltaLabel}
          </span>
        </div>
      </div>
    </article>
  );
}

export function BodyTransformSection() {
  const { isAr, t } = useLanguage();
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

  const leftWordX = useTransform(progress, [0, 0.18], ["0vw", "-31vw"]);
  const rightWordX = useTransform(progress, [0, 0.18], ["0vw", "31vw"]);
  const cardsY = useTransform(progress, [0.14, 1], ["112vh", "-92vh"]);
  const cardsOpacity = useTransform(progress, [0.11, 0.22], [0, 1]);

  return (
    <section
      ref={runwayRef}
      id="results"
      className={styles.section}
      aria-label={t("نتائج حقيقية — قبل وبعد", "Genuine Results — Before and After")}
    >
      <div className={styles.desktopStage}>
        <div className={styles.spotlightBeam} aria-hidden="true" />

        <div className={styles.splitHeadlineWrap} dir="ltr" aria-hidden="true">
          <motion.span className={styles.splitWord} style={{ x: leftWordX }}>
            {isAr ? "حقيقية" : "GENUINE"}
          </motion.span>
          <motion.span className={styles.splitWord} style={{ x: rightWordX }}>
            {isAr ? "نتائج" : "RESULTS"}
          </motion.span>
        </div>

        <h2 className={styles.srOnly}>
          {t("نتائج حقيقية — قبل وبعد", "Genuine Results — Before and After")}
        </h2>

        <motion.div
          className={styles.desktopCardsColumn}
          style={{ y: cardsY, opacity: cardsOpacity }}
        >
          {TRANSFORMATIONS.map((item) => (
            <BeforeAfterCard key={item.id} item={item} isAr={isAr} />
          ))}
        </motion.div>
      </div>

      <div className={styles.mobileStage}>
        <div className={styles.spotlightBeam} aria-hidden="true" />
        <h2 className={styles.mobileHeading}>
          {t("نتائج حقيقية", "GENUINE RESULTS")}
        </h2>
        <div className={styles.mobileCardsStack}>
          {TRANSFORMATIONS.map((item) => (
            <BeforeAfterCard key={item.id} item={item} isAr={isAr} />
          ))}
        </div>
      </div>
    </section>
  );
}
