"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./DoubleTicker.module.css";

const ITEMS_EN = [
  "GYM",
  "CHEST ZONE",
  "SHOULDERS ZONE",
  "LEGS ZONE",
  "FREE WEIGHTS",
  "CARDIO",
  "GROUP X",
  "AEROBICS",
  "CROSSFIT",
  "FUNCTIONAL TRAINING",
  "SWIMMING",
  "HOT JACUZZI",
  "COLD JACUZZI",
  "STEAM ROOM",
  "MASSAGE",
  "POSING ROOM",
  "INBODY",
  "NUTRITION",
  "TRAINING PLAN",
  "COACHING",
  "PRAYER ROOM",
  "LOCKERS",
  "SHOWERS",
  "SPORT FASHION STORE",
  "OPEN 24 HOURS",
  "CHAMPIONSHIPS",
];

const ITEMS_AR = [
  "الجيم",
  "منطقة الصدر",
  "منطقة الأكتاف",
  "منطقة الأرجل",
  "الأوزان الحرة",
  "الكارديو",
  "الحصص الجماعية",
  "السويدي والأيروبكس",
  "كروس فت",
  "التدريب الوظيفي",
  "المسبح",
  "الجاكوزي الحار",
  "الجاكوزي البارد",
  "غرفة البخار",
  "المساج",
  "غرفة البوزنج",
  "فحص InBody",
  "التغذية",
  "جدول التدريب",
  "إشراف المدربين",
  "المصلى",
  "الخزائن",
  "الاستحمام",
  "متجر الملابس الرياضية",
  "مفتوح 24 ساعة",
  "البطولات",
];

function TickerSequence({ items }: { items: string[] }) {
  return (
    <div className={styles.sequence}>
      {items.map((label) => (
        <React.Fragment key={label}>
          <span className={styles.itemText}>{label}</span>
          <span className={styles.dot} aria-hidden="true" />
        </React.Fragment>
      ))}
    </div>
  );
}

function RibbonTrack({
  direction,
  items,
}: {
  direction: "left" | "right";
  items: string[];
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={styles.trackStatic} dir="ltr">
        <TickerSequence items={items} />
        <TickerSequence items={items} />
        <TickerSequence items={items} />
      </div>
    );
  }

  return (
    <div
      dir="ltr"
      className={`${styles.track} ${
        direction === "left" ? styles.trackLeft : styles.trackRight
      }`}
    >
      <div className={styles.half}>
        <TickerSequence items={items} />
        <TickerSequence items={items} />
      </div>
      <div className={styles.half} aria-hidden="true">
        <TickerSequence items={items} />
        <TickerSequence items={items} />
      </div>
    </div>
  );
}

export function DoubleTicker() {
  const { isAr, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.05 });
  const items = isAr ? ITEMS_AR : ITEMS_EN;

  return (
    <section
      ref={sectionRef}
      id="double-ticker"
      className={styles.section}
      aria-label={t("شريط الخدمات", "Services marquee")}
    >
      <motion.div
        dir="ltr"
        className={styles.stage}
        initial={prefersReduced ? false : { opacity: 0, y: 64 }}
        animate={prefersReduced || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 64 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 30,
          mass: 1,
          delay: 0.05,
        }}
      >
        <div dir="ltr" className={`${styles.ribbon} ${styles.whiteRibbon}`}>
          <RibbonTrack direction="left" items={items} />
        </div>
        <div dir="ltr" className={`${styles.ribbon} ${styles.yellowRibbon}`}>
          <RibbonTrack direction="right" items={items} />
        </div>
      </motion.div>
    </section>
  );
}
