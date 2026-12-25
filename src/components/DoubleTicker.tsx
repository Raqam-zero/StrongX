"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import styles from "./DoubleTicker.module.css";

const ITEMS = [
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

function TickerSequence() {
  return (
    <div className={styles.sequence}>
      {ITEMS.map((label) => (
        <React.Fragment key={label}>
          <span className={styles.itemText}>{label}</span>
          <span className={styles.dot} aria-hidden="true" />
        </React.Fragment>
      ))}
    </div>
  );
}

function RibbonTrack({ direction }: { direction: "left" | "right" }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={styles.trackStatic}>
        <TickerSequence />
        <TickerSequence />
        <TickerSequence />
      </div>
    );
  }

  return (
    <motion.div
      className={styles.track}
      animate={{
        x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
      }}
      transition={{
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 78,
          ease: "linear",
        },
      }}
    >
      <div className={styles.half}>
        <TickerSequence />
        <TickerSequence />
      </div>
      <div className={styles.half} aria-hidden="true">
        <TickerSequence />
        <TickerSequence />
      </div>
    </motion.div>
  );
}

export function DoubleTicker() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.05 });

  return (
    <section
      ref={sectionRef}
      id="double-ticker"
      className={styles.section}
      aria-label="Services marquee"
    >
      <motion.div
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
        <div className={`${styles.ribbon} ${styles.whiteRibbon}`}>
          <RibbonTrack direction="left" />
        </div>
        <div className={`${styles.ribbon} ${styles.yellowRibbon}`}>
          <RibbonTrack direction="right" />
        </div>
      </motion.div>
    </section>
  );
}
