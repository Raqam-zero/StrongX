"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { ServiceAreaCard } from "@/data/services";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./ServiceAreasGrid.module.css";

interface ServiceAreasGridProps {
  heading: string;
  headingAr?: string;
  subtext: string;
  subtextAr?: string;
  bgImage: string;
  areas: ServiceAreaCard[];
}

export function ServiceAreasGrid({
  heading,
  headingAr,
  subtext,
  subtextAr,
  bgImage,
  areas,
}: ServiceAreasGridProps) {
  const { isAr } = useLanguage();
  const prefersReduced = useReducedMotion();
  const displayHeading = isAr && headingAr ? headingAr : heading;
  const displaySubtext = isAr && subtextAr ? subtextAr : subtext;
  const leftCards = areas.filter((a) => a.column === "left");
  const rightCards = areas.filter((a) => a.column === "right");

  const renderCard = (card: ServiceAreaCard, idx: number) => {
    const cardTitle = isAr && card.titleAr ? card.titleAr : card.title;
    const cardDesc = isAr && card.descriptionAr ? card.descriptionAr : card.description;
    return (
      <motion.article
        key={card.title}
        className={styles.card}
        initial={prefersReduced ? false : { opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.55,
          delay: idx * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className={styles.imageWrap}>
          <Image
            src={card.image}
            alt={cardTitle}
            fill
            sizes="(max-width: 809px) 100vw, 540px"
            className={styles.cardImage}
          />
        </div>
        <div className={styles.cardBody}>
          <h3 className={styles.cardTitle}>{cardTitle}</h3>
          <p className={styles.cardDesc}>{cardDesc}</p>
        </div>
      </motion.article>
    );
  };

  return (
    <section className={styles.section} aria-label={displayHeading}>
      <Image
        src={bgImage}
        alt=""
        fill
        sizes="100vw"
        className={styles.bgImage}
      />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.container}>
        <motion.div
          className={styles.headerBlock}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className={styles.heading}>{displayHeading}</h2>
          <p className={styles.subtext}>{displaySubtext}</p>
        </motion.div>

        <div className={styles.staggeredGrid}>
          <div className={styles.colLeft}>
            {leftCards.map((c, idx) => renderCard(c, idx))}
          </div>
          <div className={styles.colRight}>
            {rightCards.map((c, idx) => renderCard(c, idx))}
          </div>
        </div>
      </div>
    </section>
  );
}
