"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { ServiceAreaCard } from "@/data/services";
import styles from "./ServiceAreasGrid.module.css";

interface ServiceAreasGridProps {
  heading: string;
  subtext: string;
  bgImage: string;
  areas: ServiceAreaCard[];
}

export function ServiceAreasGrid({
  heading,
  subtext,
  bgImage,
  areas,
}: ServiceAreasGridProps) {
  const prefersReduced = useReducedMotion();
  const leftCards = areas.filter((a) => a.column === "left");
  const rightCards = areas.filter((a) => a.column === "right");

  const renderCard = (card: ServiceAreaCard, idx: number) => (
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
          alt={card.title}
          fill
          sizes="(max-width: 809px) 100vw, 540px"
          className={styles.cardImage}
        />
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{card.title}</h3>
        <p className={styles.cardDesc}>{card.description}</p>
      </div>
    </motion.article>
  );

  return (
    <section className={styles.section} aria-label={heading}>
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
          <h2 className={styles.heading}>{heading}</h2>
          <p className={styles.subtext}>{subtext}</p>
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
