"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Header } from "@/components/Header";
import styles from "./AboutHeroSection.module.css";

export function AboutHeroSection() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section className={styles.section} aria-label={t("من نحن", "About Us Hero")}>
      <Header variant="hero" />
      <div className={styles.mobileHeaderSpacer} aria-hidden="true" />

      <div className={styles.banner}>
        <Image
          src="/images/rYtirwccU4e7Jn2v7jhncPKF668.png"
          alt={t("صالات القوة الرياضية — من نحن", "Power Gym athlete holding barbell weight plate")}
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
          {t("من نحن", "ABOUT US")}
        </motion.h1>
      </div>
    </section>
  );
}
