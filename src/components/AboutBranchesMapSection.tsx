"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import styles from "./AboutBranchesMapSection.module.css";

const MAP_DOTS = [
  { name: "Washington", left: "14.5%", top: "24%" },
  { name: "California", left: "10.5%", top: "45%" },
  { name: "Montana", left: "31%", top: "17%" },
  { name: "Arizona", left: "29%", top: "59%" },
  { name: "Colorado", left: "38.5%", top: "48%" },
  { name: "New Mexico", left: "38.5%", top: "64%" },
  { name: "Texas", left: "48.5%", top: "73%" },
  { name: "New York", left: "77%", top: "30%" },
];

export function AboutBranchesMapSection() {
  const prefersReduced = useReducedMotion();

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
          {MAP_DOTS.map((dot) => (
            <span
              key={dot.name}
              className={styles.mapDot}
              style={{ left: dot.left, top: dot.top }}
              title={`StrongX ${dot.name}`}
              aria-hidden="true"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
