"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Header } from "@/components/Header";
import styles from "./ServiceHeroSection.module.css";

interface ServiceHeroSectionProps {
  title: string;
  heroImage: string;
}

export function ServiceHeroSection({
  title,
  heroImage,
}: ServiceHeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className={styles.section} aria-label={`${title} Hero`}>
      <Header variant="hero" />
      <div className={styles.mobileHeaderSpacer} aria-hidden="true" />

      <div className={styles.banner}>
        <Image
          src={heroImage}
          alt={`Power Gym ${title}`}
          fill
          priority
          sizes="100vw"
          className={styles.bgImage}
        />
        <div className={styles.overlay} aria-hidden="true" />

        <motion.h1
          className={styles.heading}
          initial={prefersReduced ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.h1>
      </div>
    </section>
  );
}
