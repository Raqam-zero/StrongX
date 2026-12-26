"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { AMENITIES } from "@/data/services";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./ServiceAmenitiesSection.module.css";

export function ServiceAmenitiesSection() {
  const { isAr, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section
      className={styles.section}
      aria-label={t(
        "استمتع بأفضل المرافق مجاناً في باور جيم",
        "Enjoy the best amenities for free at Power Gym"
      )}
    >
      <div className={styles.container}>
        <motion.div
          className={styles.headerBlock}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className={styles.heading}>
            {t(
              "استمتع بأفضل المرافق مجاناً في صالات القوة",
              "ENJOY THE BEST AMENITIES FOR FREE AT POWER GYM"
            )}
          </h2>
          <p className={styles.subtext}>
            {t(
              "يستمتع أعضاؤنا بدخول مجاني ومريح لأفضل المرافق، بما في ذلك غرف البخار، الاستحمام، والخزائن الشخصية.",
              "At Power Gym, guests enjoy comfortable access to our amenities, including: steam rooms, showers, and personal lockers."
            )}
          </p>
        </motion.div>

        <div className={styles.grid}>
          {AMENITIES.map((item, idx) => {
            const cardTitle = isAr ? item.titleAr : item.title;
            const cardDesc = isAr ? item.descriptionAr : item.description;
            return (
              <motion.div
                key={item.title}
                className={`${styles.card} ${
                  item.staggered ? styles.cardStaggered : ""
                }`}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Image
                  src={item.image}
                  alt={cardTitle}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 25vw"
                  className={styles.image}
                />
                <div className={styles.gradient} aria-hidden="true" />
                <div className={styles.content}>
                  <h3 className={styles.cardTitle}>{cardTitle}</h3>
                  <p className={styles.cardDesc}>{cardDesc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
