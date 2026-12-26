"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { HeartPulse, UserCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./OurMissionSection.module.css";

function CommunityInstagramIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const MISSION_SLIDES = [
  {
    src: "/images/uN6mczPo2gabHReMmO5cKBhbU.png",
    alt: "Power Gym personalized training with resistance band",
  },
  {
    src: "/images/QCoTSMtHpimr9lp2CmaQOtriXU.png",
    alt: "Power Gym modern gym workout",
  },
  {
    src: "/images/g6miVJN8rT1ZehSYPVkuGNXTck.png",
    alt: "Power Gym group aerobics class",
  },
  {
    src: "/images/Nwpxc7wyCpWIf8SpIOerBWlWAuE.png",
    alt: "Power Gym kickfit training",
  },
  {
    src: "/images/tPwLBM9InE21A02iH6qGPQahPM.png",
    alt: "Power Gym swimming pool",
  },
];

const MISSION_PILLARS = [
  {
    id: "wellbeing",
    icon: HeartPulse,
    text: "Empowering a life of physical and mental well-being",
    textAr: "تمكين أسلوب حياة صحي يجمع بين القوة البدنية والصفاء الذهني",
  },
  {
    id: "guidance",
    icon: UserCheck,
    text: "Personalized training programs with expert guidance",
    textAr: "برامج تدريبية وغذائية مخصصة بإشراف نخبة من المدربين الخبراء",
  },
  {
    id: "community",
    icon: CommunityInstagramIcon,
    text: "Thriving online communities foster individual empowerment",
    textAr: "مجتمع رياضي محفّز يدعم التطور المستمر لجميع الأعضاء",
  },
];

const SLIDE_SPRING = {
  type: "spring" as const,
  stiffness: 200,
  damping: 40,
  mass: 1,
};

export function OurMissionSection() {
  const { isAr, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (prefersReduced || isHovered) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MISSION_SLIDES.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [prefersReduced, isHovered]);

  const total = MISSION_SLIDES.length;
  const prevIndex = (activeIndex - 1 + total) % total;

  return (
    <section className={styles.section} aria-labelledby="our-mission-heading">
      <Image
        src="/images/64IsefqJykeOf5kk2ETV1gkGQ.jpg"
        alt=""
        fill
        sizes="100vw"
        className={styles.bgImage}
      />
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.container}>
        <div className={styles.topRow}>
          <motion.div
            className={styles.textCol}
            initial={prefersReduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 id="our-mission-heading" className={styles.heading}>
              {t("رسالتنا", "OUR MISSION")}
            </h2>
            <p className={styles.paragraph}>
              {t(
                "نؤمن بأن اللياقة البدنية هي الأساس لحياة صحية مليئة بالنشاط والحيوية.",
                "We believe that fitness is the foundation for a healthy and happy life."
              )}
            </p>
            <p className={styles.paragraph}>
              {t(
                "رسالتنا في صالات القوة الرياضية هي مساعدة جميع المستويات على تحقيق أهدافهم عبر برامج تدريبية متكاملة، إشراف احترافي، ومرافق عالمية.",
                "Our mission is to help people of all fitness levels achieve their goals through personalized training programs, expert guidance, and a supportive community."
              )}
            </p>
          </motion.div>

          <motion.div
            className={styles.slideshowCol}
            initial={prefersReduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className={styles.slideshowViewport}>
              {MISSION_SLIDES.map((slide, i) => {
                let offset = activeIndex - i;
                if (offset > Math.floor(total / 2)) offset -= total;
                if (offset < -Math.floor(total / 2)) offset += total;

                let prevOffset = prevIndex - i;
                if (prevOffset > Math.floor(total / 2)) prevOffset -= total;
                if (prevOffset < -Math.floor(total / 2)) prevOffset += total;

                const isCenter = offset === 0;
                const isWrapping = prevOffset >= 1 && offset <= -1;
                const translateY = `calc(${offset * 100}% + ${offset * 24}px)`;

                return (
                  <motion.div
                    key={slide.src}
                    className={styles.slideItem}
                    aria-hidden={!isCenter}
                    initial={false}
                    animate={{
                      y: translateY,
                      opacity: isCenter ? 1 : 0.1,
                      scale: isCenter ? 1 : 0.8,
                    }}
                    transition={
                      prefersReduced || isWrapping ? { duration: 0 } : SLIDE_SPRING
                    }
                  >
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      sizes="(max-width: 1199px) 100vw, 576px"
                      className={styles.slideImg}
                    />
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          className={styles.pillarsRow}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {MISSION_PILLARS.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <div key={pillar.id} className={styles.pillarItem}>
                <div className={styles.iconBox} aria-hidden="true">
                  <IconComponent size={24} strokeWidth={1.75} />
                </div>
                <p className={styles.pillarText}>
                  {isAr ? pillar.textAr : pillar.text}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
