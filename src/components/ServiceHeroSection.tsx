"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Header } from "@/components/Header";
import styles from "./ServiceHeroSection.module.css";

interface ServiceHeroSectionProps {
  title: string;
  titleAr?: string;
  heroImage: string;
}

const TITLE_AR_MAP: Record<string, string> = {
  "CONTACT US": "تواصل معنا",
  "EXPERT TRAINERS": "مدربون وأبطال خبراء",
  SCHEDULE: "جدول ومواعيد العمل",
  GYM: "صالات الحديد والجيم",
  AEROBICS: "الأيروبكس والسويدي",
  CROSSFIT: "كروس فت",
  "GROUP X": "الحصص الجماعية",
  SWIMMING: "المسبح",
  CARDIO: "الكارديو",
  JACUZZI: "الجاكوزي الحار والبارد",
  MASSAGE: "المساج والاستشفاء",
  INBODY: "فحص InBody",
  "TERMS OF SERVICE": "شروط الخدمة",
  "PRIVACY POLICY": "سياسة الخصوصية",
  "REFUND POLICY": "سياسة الاسترجاع",
};

export function ServiceHeroSection({
  title,
  titleAr,
  heroImage,
}: ServiceHeroSectionProps) {
  const { isAr } = useLanguage();
  const prefersReduced = useReducedMotion();
  const displayTitle = isAr
    ? titleAr ?? TITLE_AR_MAP[title.toUpperCase()] ?? title
    : title;

  return (
    <section className={styles.section} aria-label={displayTitle}>
      <Header variant="hero" />
      <div className={styles.mobileHeaderSpacer} aria-hidden="true" />

      <div className={styles.banner}>
        <Image
          src={heroImage}
          alt={displayTitle}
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
          {displayTitle}
        </motion.h1>
      </div>
    </section>
  );
}
