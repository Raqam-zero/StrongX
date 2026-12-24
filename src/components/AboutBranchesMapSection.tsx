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
  address: string;
  left: string;
  top: string;
}

const MAP_DOTS: BranchDot[] = [
  {
    id: "washington",
    name: "StrongX Washington",
    phone: "+259 (0) 256 215",
    address: "2801 14th St NW, Washington, DC 20009",
    left: "14.5%",
    top: "24%",
  },
  {
    id: "california",
    name: "StrongX California",
    phone: "+259 (0) 256 215",
    address: "28345 Industrial Blvd, Hayward, CA 94545",
    left: "10.5%",
    top: "45%",
  },
  {
    id: "montana",
    name: "StrongX Montana",
    phone: "+259 (0) 256 215",
    address: "1921 Wichman Rd, Moore, MT 59464",
    left: "31%",
    top: "17%",
  },
  {
    id: "arizona",
    name: "StrongX Arizona",
    phone: "+259 (0) 256 215",
    address: "1921 Wichman Rd, Phoenix, AZ 85001",
    left: "29%",
    top: "59%",
  },
  {
    id: "colorado",
    name: "StrongX Colorado",
    phone: "+259 (0) 256 215",
    address: "1600 Broadway, Denver, CO 80202",
    left: "38.5%",
    top: "48%",
  },
  {
    id: "new-mexico",
    name: "StrongX New Mexico",
    phone: "+259 (0) 256 215",
    address: "400 Tijeras Ave NW, Albuquerque, NM 87102",
    left: "38.5%",
    top: "64%",
  },
  {
    id: "texas",
    name: "StrongX Texas",
    phone: "+259 (0) 256 215",
    address: "1500 Main St, Dallas, TX 75201",
    left: "48.5%",
    top: "73%",
  },
  {
    id: "new-york",
    name: "StrongX New York",
    phone: "+259 (0) 256 215",
    address: "159 Pioneer St, Brooklyn, NY 11231",
    left: "77%",
    top: "30%",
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
            alt="StrongX 8 branches across the United States"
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
                      className={styles.tooltip}
                      role="tooltip"
                      initial={
                        prefersReduced ? false : { opacity: 0, y: 8, scale: 0.94 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, y: 6, scale: 0.94 }
                      }
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className={styles.tooltipTitle}>{dot.name}</p>
                      <div className={styles.tooltipRow}>
                        <Phone size={12} className={styles.tooltipIcon} aria-hidden="true" />
                        <span>{dot.phone}</span>
                      </div>
                      <div className={styles.tooltipRow}>
                        <MapPin size={12} className={styles.tooltipIcon} aria-hidden="true" />
                        <span>{dot.address}</span>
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
