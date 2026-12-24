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
  telHref: string;
  address: string;
  image: string;
  left: string;
  top: string;
  placeBelow?: boolean;
}

const MAP_DOTS: BranchDot[] = [
  {
    id: "washington",
    name: "Power Gym Washington",
    phone: "+259 (0) 256 215",
    telHref: "tel:+2590256215",
    address: "2801 14th St NW, Washington",
    image: "/images/LsEJrnNgbBAk08pLHwNcDRF4oLo.jpeg",
    left: "14.5%",
    top: "24%",
    placeBelow: true,
  },
  {
    id: "california",
    name: "Power Gym California",
    phone: "+259 (0) 256 215",
    telHref: "tel:+2590256215",
    address: "28345 Industrial Blvd, Hayward",
    image: "/images/LMf0H8b1MNKO0RwpkoYqfCtUaOg.jpeg",
    left: "10.5%",
    top: "45%",
  },
  {
    id: "montana",
    name: "Power Gym Montana",
    phone: "+259 (0) 256 215",
    telHref: "tel:+2590256215",
    address: "1921 Wichman Rd, Moore",
    image: "/images/64IsefqJykeOf5kk2ETV1gkGQ.jpg",
    left: "31%",
    top: "17%",
    placeBelow: true,
  },
  {
    id: "arizona",
    name: "Power Gym Arizona",
    phone: "+259 (0) 256 215",
    telHref: "tel:+2590256215",
    address: "2043 S 3rd Dr, Phoenix",
    image: "/images/LCCMMGLq0ltGKumFa9u0MHb5o.jpg",
    left: "29%",
    top: "59%",
  },
  {
    id: "colorado",
    name: "Power Gym Colorado",
    phone: "+259 (0) 256 215",
    telHref: "tel:+2590256215",
    address: "1050 W Hampden Ave Ste 100",
    image: "/images/DOzktr1SJvtZ2JWlN1robGanA.jpg",
    left: "38.5%",
    top: "48%",
  },
  {
    id: "new-mexico",
    name: "Power Gym New Mexico",
    phone: "+259 (0) 256 215",
    telHref: "tel:+2590256215",
    address: "HC 77 Box 1A, Budville",
    image: "/images/PGAbUTA6vfEEZzEnxTdQDESoOU.png",
    left: "38.5%",
    top: "64%",
  },
  {
    id: "texas",
    name: "Power Gym Texas",
    phone: "+259 (0) 256 215",
    telHref: "tel:+2590256215",
    address: "V368+53 Las Colinas, Irving",
    image: "/images/HJRDzDi84uefoHHZYsokhFiak.png",
    left: "48.5%",
    top: "73%",
  },
  {
    id: "new-york",
    name: "Power Gym New York",
    phone: "+259 (0) 256 215",
    telHref: "tel:+2590256215",
    address: "159 Pioneer St, Brooklyn",
    image: "/images/W1L5fI4RpqurtydbmGY5crv0ItM.jpg",
    left: "77%",
    top: "30%",
    placeBelow: true,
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
            ALL BRANCHS
          </h2>
          <p className={styles.subtext}>
            We are the leading fitness system in the United States with 8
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
            src="/images/w7mvBMur7SwicQrVQAWzF5enAl8.png"
            alt="Power Gym 8 branches across the United States"
            width={1120}
            height={701}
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
                          href={dot.telHref}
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
