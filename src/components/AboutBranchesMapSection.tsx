"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./AboutBranchesMapSection.module.css";

interface BranchDot {
  id: string;
  name: string;
  nameAr: string;
  phone: string;
  address: string;
  addressAr: string;
  image: string;
  left: string;
  top: string;
  placeBelow?: boolean;
}

function toTelHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const intl = digits.startsWith("0")
    ? `966${digits.slice(1)}`
    : digits.startsWith("966")
    ? digits
    : `966${digits}`;
  return `tel:+${intl}`;
}

const MAP_DOTS: BranchDot[] = [
  {
    id: "al-shweikah-qatif",
    name: "Al-Shweikah — Qatif",
    nameAr: "الشويكة — القطيف",
    phone: "055 947 2039",
    address: "Open 24 hours",
    addressAr: "مفتوح 24 ساعة",
    image: "/images/powergym/branches/06-alshweikah-cover.jpg",
    left: "69.71%",
    top: "34.38%",
    placeBelow: true,
  },
  {
    id: "al-shati-corniche-dammam",
    name: "Al-Shati Corniche — Dammam",
    nameAr: "كورنيش الشاطئ — الدمام",
    phone: "055 982 4903",
    address: "Category A — Open 24 hours",
    addressAr: "الفئة A — مفتوح 24 ساعة",
    image: "/images/powergym/branches/01-alshati-cover.jpg",
    left: "71.67%",
    top: "36.78%",
    placeBelow: true,
  },
  {
    id: "al-noor-dammam",
    name: "Al-Noor — Dammam",
    nameAr: "حي النور — الدمام",
    phone: "055 918 7516",
    address: "Category B+ — Open 24 hours",
    addressAr: "الفئة B+ — مفتوح 24 ساعة",
    image: "/images/powergym/branches/02-alnoor-cover.jpg",
    left: "67.72%",
    top: "36.78%",
    placeBelow: true,
  },
  {
    id: "al-khaleej-dammam",
    name: "Al-Khaleej — Dammam",
    nameAr: "حي الخليج — الدمام",
    phone: "055 948 2513",
    address: "Category B — Sat-Thu 7:00 AM-12:00 AM, Fri 2:00 PM-12:00 AM",
    addressAr: "الفئة B — السبت–الخميس 7:00 ص–12:00 ص · الجمعة 2:00 م–12:00 ص",
    image: "/images/powergym/branches/03-alkhaleej-cover.jpg",
    left: "71.67%",
    top: "39.18%",
    placeBelow: true,
  },
  {
    id: "ibn-khaldun-dammam",
    name: "Ibn Khaldun — Dammam",
    nameAr: "ابن خلدون — الدمام",
    phone: "050 840 9349",
    address: "Sat-Thu 7:00 AM-12:00 AM, Fri 2:00 PM-12:00 AM",
    addressAr: "السبت–الخميس 7:00 ص–12:00 ص · الجمعة 2:00 م–12:00 ص",
    image: "/images/powergym/branches/04-ibnkhaldun-cover.jpg",
    left: "67.75%",
    top: "41.58%",
  },
  {
    id: "al-thuqba-khobar",
    name: "Al-Thuqba — Al Khobar",
    nameAr: "الثقبة — الخبر",
    phone: "055 947 3846",
    address: "Category B+ — Open 24 hours",
    addressAr: "الفئة B+ — مفتوح 24 ساعة",
    image: "/images/powergym/branches/05-althuqba-cover.jpg",
    left: "73.65%",
    top: "43.97%",
  },
  {
    id: "al-hyper-rashidiyah-ahsa",
    name: "Al-Hyper, Al-Rashidiyah — Al-Ahsa",
    nameAr: "الهايبر، الراشدية — الأحساء",
    phone: "+966 54 447 7777",
    address: "Open 24 hours",
    addressAr: "مفتوح 24 ساعة",
    image: "/images/powergym/branches/07-hyper-cover.jpg",
    left: "67.77%",
    top: "46.37%",
  },
  {
    id: "al-shahabiyah-ahsa",
    name: "Al-Shahabiyah — Al-Ahsa",
    nameAr: "الشهابية — الأحساء",
    phone: "050 836 4367",
    address: "Category B — Open 24 hours",
    addressAr: "الفئة B — مفتوح 24 ساعة",
    image: "/images/powergym/branches/08-alshahabiyah-cover.jpg",
    left: "69.70%",
    top: "48.78%",
  },
  {
    id: "al-bandariyah-ahsa",
    name: "Al-Bandariyah — Al-Ahsa",
    nameAr: "البندرية — الأحساء",
    phone: "050 976 0943",
    address: "Category B — Open 24 hours",
    addressAr: "الفئة B — مفتوح 24 ساعة",
    image: "/images/powergym/branches/09-albandariyah-cover.jpg",
    left: "65.74%",
    top: "51.17%",
  },
  {
    id: "eastern-cities-villages-ahsa",
    name: "Eastern Cities & Villages — Al-Ahsa",
    nameAr: "المدن والقرى الشرقية — الأحساء",
    phone: "+966 54 447 7777",
    address: "Open 24 hours",
    addressAr: "مفتوح 24 ساعة",
    image: "/images/powergym/branches/10-eastern-villages-cover.jpg",
    left: "73.65%",
    top: "51.15%",
  },
];

export function AboutBranchesMapSection() {
  const { isAr, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [activeDotId, setActiveDotId] = useState<string | null>(null);

  return (
    <section className={styles.section} aria-labelledby="about-branches-heading">
      <div className={styles.container}>
        <motion.div
          className={styles.headerBlock}
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 id="about-branches-heading" className={styles.heading}>
            {t("جميع الفروع", "ALL BRANCHES")}
          </h2>
          <p className={styles.subtext}>
            {t(
              "نحن منظومة اللياقة البدنية الرائدة في المملكة العربية السعودية عبر 10 فروع متكاملة لتختار الفرع الأقرب إليك بكل سهولة.",
              "We are the leading fitness system in Saudi Arabia with 10 fitness centers to help you easily choose the right one for you."
            )}
          </p>
        </motion.div>

        <motion.div
          className={styles.mapWrap}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/images/powergym/saudi-map-exact.png"
            alt={t(
              "فروع صالات القوة الرياضية العشرة في المملكة العربية السعودية",
              "Power Gym 10 branches across Saudi Arabia"
            )}
            width={1207}
            height={1003}
            sizes="(max-width: 1199px) 100vw, 960px"
            className={styles.mapImg}
          />

          {MAP_DOTS.map((dot) => {
            const isOpen = activeDotId === dot.id;
            const dotName = isAr ? dot.nameAr : dot.name;
            const dotAddress = isAr ? dot.addressAr : dot.address;
            return (
              <div
                key={dot.id}
                className={styles.dotAnchor}
                style={{ left: dot.left, top: dot.top }}
                onMouseEnter={() => setActiveDotId(dot.id)}
                onMouseLeave={() =>
                  setActiveDotId((prev) => (prev === dot.id ? null : prev))
                }
              >
                <button
                  type="button"
                  className={styles.dotButton}
                  aria-label={dotName}
                  aria-expanded={isOpen}
                  onClick={() =>
                    setActiveDotId((prev) => (prev === dot.id ? null : dot.id))
                  }
                >
                  <span className={styles.dotPulse} aria-hidden="true" />
                  <span className={styles.dotCore} aria-hidden="true" />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      className={`${styles.tooltip} ${
                        dot.placeBelow ? styles.tooltipBelow : styles.tooltipAbove
                      }`}
                      role="dialog"
                      aria-label={dotName}
                      initial={
                        prefersReduced ? false : { opacity: 0, scale: 0.78 }
                      }
                      animate={{
                        opacity: 1,
                        scale: 1,
                        transition: {
                          duration: 0.36,
                          delay: 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : {
                              opacity: 0,
                              scale: 0.78,
                              transition: {
                                duration: 0.25,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            }
                      }
                    >
                      <div className={styles.tooltipMedia}>
                        <Image
                          src={dot.image}
                          alt={dotName}
                          fill
                          sizes="240px"
                          className={styles.tooltipImg}
                        />
                      </div>
                      <div className={styles.tooltipBody}>
                        <p className={styles.tooltipTitle}>{dotName}</p>
                        <a
                          href={toTelHref(dot.phone)}
                          className={`${styles.tooltipPhoneLink} ltr-isolate`}
                        >
                          <Phone
                            size={13}
                            className={styles.tooltipIcon}
                            aria-hidden="true"
                          />
                          <span>{dot.phone}</span>
                        </a>
                        <div className={styles.tooltipRow}>
                          <MapPin
                            size={13}
                            className={styles.tooltipIcon}
                            aria-hidden="true"
                          />
                          <span>{dotAddress}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
