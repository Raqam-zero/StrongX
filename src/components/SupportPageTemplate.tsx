"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Header } from "@/components/Header";
import { ServiceHeroSection } from "@/components/ServiceHeroSection";
import { Footer } from "@/components/Footer";
import type { SupportPageData } from "@/data/support";
import styles from "./SupportPageTemplate.module.css";

interface SupportPageTemplateProps {
  page: SupportPageData;
}

export function SupportPageTemplate({ page }: SupportPageTemplateProps) {
  const prefersReduced = useReducedMotion();

  return (
    <main className={styles.main}>
      <Header variant="sticky" />
      <ServiceHeroSection title={page.title} heroImage={page.heroImage} />

      <section className={styles.contentSection} aria-label={page.title}>
        <motion.div
          className={styles.container}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {page.blocks.map((block, idx) => {
            if (block.type === "list" && block.items) {
              return (
                <ul key={idx} className={styles.list}>
                  {block.items.map((item, i) => (
                    <li key={i} className={styles.listItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.isDisplay) {
              return (
                <h2 key={idx} className={styles.sectionHeading}>
                  {block.text}
                </h2>
              );
            }
            return (
              <p key={idx} className={styles.paragraph}>
                {block.text}
              </p>
            );
          })}
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
