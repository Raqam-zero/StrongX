"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Dumbbell,
  UserCheck,
  HeartHandshake,
  Sparkles,
  Activity,
  Waves,
  Zap,
  ShieldCheck,
  Radio,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./ServicePillarsSection.module.css";

interface ServicePillarsSectionProps {
  heading: string;
  headingAr?: string;
  pillars: string[];
  pillarsAr?: string[];
  hasBrandMarquee?: boolean;
}

const PILLAR_ICONS = [Dumbbell, UserCheck, HeartHandshake];

const BRAND_LOGOS = [
  { name: "Euphoria Fitness", Icon: Sparkles },
  { name: "GrooveFit", Icon: Activity },
  { name: "BeatPulse", Icon: Radio },
  { name: "RhythmGear", Icon: Zap },
  { name: "Fitness Symphony", Icon: Waves },
  { name: "ApexStrength", Icon: ShieldCheck },
];

export function ServicePillarsSection({
  heading,
  headingAr,
  pillars,
  pillarsAr,
  hasBrandMarquee = false,
}: ServicePillarsSectionProps) {
  const { isAr, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const displayHeading = isAr && headingAr ? headingAr : heading;
  const displayPillars = isAr && pillarsAr ? pillarsAr : pillars;

  return (
    <section className={styles.section} aria-label={displayHeading}>
      <div className={styles.container}>
        <motion.h2
          className={styles.heading}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {displayHeading}
        </motion.h2>

        <div className={styles.pillarsGrid}>
          {displayPillars.map((text, idx) => {
            const IconComp = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <motion.div
                key={text}
                className={styles.pillarCard}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className={styles.iconBox} aria-hidden="true">
                  <IconComp size={24} strokeWidth={1.75} />
                </div>
                <p className={styles.pillarText}>{text}</p>
              </motion.div>
            );
          })}
        </div>

        {hasBrandMarquee && (
          <div className={styles.brandsBlock}>
            <p className={styles.brandsSubheading}>
              {t(
                "أحدث أجهزة اللياقة والحديد من أبرز العلامات العالمية.",
                "State-of-the-art gym equipment from world-leading brands."
              )}
            </p>
            <div className={styles.marqueeWrap} dir="ltr">
              <div
                className={
                  prefersReduced ? styles.marqueeTrackStatic : styles.marqueeTrack
                }
              >
                {[0, 1].map((dup) => (
                  <div key={dup} className={styles.marqueeGroup} aria-hidden={dup === 1}>
                    {BRAND_LOGOS.map(({ name, Icon }) => (
                      <div key={`${dup}-${name}`} className={styles.brandItem}>
                        <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                        <span>{name}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
