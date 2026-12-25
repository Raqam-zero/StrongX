"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Phone, MapPin } from "lucide-react";
import styles from "./AboutBranchesMapSection.module.css";

interface BranchDot {
  id: string;
  name: string;
  phone: string;
  whatsappHref: string;
  address: string;
  image: string;
  left: string;
  top: string;
  placeBelow?: boolean;
}

const WHATSAPP_URL = "https://wa.me/966544477777";

const MAP_DOTS: BranchDot[] = [
  {
    id: "al-shweikah-qatif",
    name: "Al-Shweikah — Qatif",
    phone: "055 947 2039",
    whatsappHref: WHATSAPP_URL,
    address: "Open 24 hours",
    image: "/images/powergym/branches/06-alshweikah-cover.jpg",
    left: "65.8%",
    top: "22.8%",
    placeBelow: true,
  },
  {
    id: "al-shati-corniche-dammam",
    name: "Al-Shati Corniche — Dammam",
    phone: "055 982 4903",
    whatsappHref: WHATSAPP_URL,
    address: "Category A — Open 24 hours",
    image: "/images/powergym/branches/01-alshati-cover.jpg",
    left: "73.7%",
    top: "27.0%",
    placeBelow: true,
  },
  {
    id: "al-noor-dammam",
    name: "Al-Noor — Dammam",
    phone: "055 918 7516",
    whatsappHref: WHATSAPP_URL,
    address: "Category B+ — Open 24 hours",
    image: "/images/powergym/branches/02-alnoor-cover.jpg",
    left: "62.6%",
    top: "29.8%",
    placeBelow: true,
  },
  {
    id: "al-khaleej-dammam",
    name: "Al-Khaleej — Dammam",
    phone: "055 948 2513",
    whatsappHref: WHATSAPP_URL,
    address: "Category B — Sat-Thu 7:00 AM-12:00 AM, Fri 2:00 PM-12:00 AM",
    image: "/images/powergym/branches/03-alkhaleej-cover.jpg",
    left: "72.6%",
    top: "31.6%",
    placeBelow: true,
  },
  {
    id: "ibn-khaldun-dammam",
    name: "Ibn Khaldun — Dammam",
    phone: "050 840 9349",
    whatsappHref: WHATSAPP_URL,
    address: "Sat-Thu 7:00 AM-12:00 AM, Fri 2:00 PM-12:00 AM",
    image: "/images/powergym/branches/04-ibnkhaldun-cover.jpg",
    left: "66.3%",
    top: "33.5%",
  },
  {
    id: "al-thuqba-khobar",
    name: "Al-Thuqba — Al Khobar",
    phone: "055 947 3846",
    whatsappHref: WHATSAPP_URL,
    address: "Category B+ — Open 24 hours",
    image: "/images/powergym/branches/05-althuqba-cover.jpg",
    left: "75.8%",
    top: "37.2%",
  },
  {
    id: "al-hyper-rashidiyah-ahsa",
    name: "Al-Hyper, Al-Rashidiyah — Al-Ahsa",
    phone: "+966 54 447 7777",
    whatsappHref: WHATSAPP_URL,
    address: "Open 24 hours",
    image: "/images/powergym/branches/07-hyper-cover.jpg",
    left: "42.1%",
    top: "75.3%",
  },
  {
    id: "al-shahabiyah-ahsa",
    name: "Al-Shahabiyah — Al-Ahsa",
    phone: "050 836 4367",
    whatsappHref: WHATSAPP_URL,
    address: "Category B — Open 24 hours",
    image: "/images/powergym/branches/08-alshahabiyah-cover.jpg",
    left: "45.8%",
    top: "80.5%",
  },
  {
    id: "al-bandariyah-ahsa",
    name: "Al-Bandariyah — Al-Ahsa",
    phone: "050 976 0943",
    whatsappHref: WHATSAPP_URL,
    address: "Category B — Open 24 hours",
    image: "/images/powergym/branches/09-albandariyah-cover.jpg",
    left: "39.5%",
    top: "83.7%",
  },
  {
    id: "eastern-cities-villages-ahsa",
    name: "Eastern Cities & Villages — Al-Ahsa",
    phone: "+966 54 447 7777",
    whatsappHref: WHATSAPP_URL,
    address: "Open 24 hours",
    image: "/images/powergym/branches/10-eastern-villages-cover.jpg",
    left: "51.1%",
    top: "77.7%",
  },
];

export function AboutBranchesMapSection() {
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
            ALL BRANCHES
          </h2>
          <p className={styles.subtext}>
            We are the leading fitness system in Saudi Arabia with 10
            fitness centers to help you easily choose the right one for you.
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
            src="/images/powergym/saudi-dotted-map.svg"
            alt="Power Gym 10 branches across Saudi Arabia"
            width={1120}
            height={701}
            unoptimized
            sizes="(max-width: 1199px) 100vw, 1120px"
            className={styles.mapImg}
          />

          {MAP_DOTS.map((dot) => {
            const isOpen = activeDotId === dot.id;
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
                  aria-label={dot.name}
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
                      aria-label={dot.name}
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
                          alt={dot.name}
                          fill
                          sizes="240px"
                          className={styles.tooltipImg}
                        />
                      </div>
                      <div className={styles.tooltipBody}>
                        <p className={styles.tooltipTitle}>{dot.name}</p>
                        <a
                          href={dot.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.tooltipPhoneLink}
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
                          <span>{dot.address}</span>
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
