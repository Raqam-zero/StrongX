"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import styles from "./FaqSection.module.css";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-membership-pricing",
    question: "How much is a membership?",
    answer:
      "Category A: 1 year 2,000 SAR / 6 months 1,500 SAR / 3 months 1,100 SAR / 1 month 700 SAR. Category B+: 1,500 / 1,000 / 700 / 400 SAR. Category B: 1,300 / 800 / 600 / 300 SAR.",
  },
  {
    id: "faq-one-day-pass",
    question: "Can I try the gym for one day?",
    answer: "Yes, a one-day pass at Category B+ branches is 130 SAR.",
  },
  {
    id: "faq-membership-included",
    question: "What is included in my membership?",
    answer:
      "A free monthly nutrition plan, a free monthly training plan, free coach guidance and a free monthly InBody scan, plus the pool, jacuzzi, steam room, CrossFit and Swedish classes.",
  },
  {
    id: "faq-24-hours",
    question: "Which branches are open 24 hours?",
    answer:
      "Al-Shati Corniche and Al-Noor in Dammam, Al-Thuqba in Al Khobar, Qatif, and Al-Shahabiyah, Al-Bandariyah and Al-Hyper in Al-Ahsa are open 24 hours, except Friday from 1:00 AM to 2:00 PM for maintenance.",
  },
  {
    id: "faq-other-hours",
    question: "What are the opening hours of the other branches?",
    answer:
      "Ibn Khaldun and Al-Khaleej in Dammam: Saturday to Thursday 7:00 AM to 12:00 AM, Friday 2:00 PM to 12:00 AM.",
  },
  {
    id: "faq-massage-session",
    question: "How much is a massage session?",
    answer:
      "For members: 1 session 115 SAR, 5 sessions 500 SAR, 10 sessions 900 SAR.",
  },
  {
    id: "faq-branches-location",
    question: "Where are your branches?",
    answer:
      "Across the Eastern Province: Dammam, Al Khobar, Al-Ahsa and Qatif. Call or WhatsApp us on +966 54 447 7777 for your nearest branch.",
  },
];

function StrongXWatermark({ className }: { className: string }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/images/powergym/logo-black.png"
      alt=""
      aria-hidden="true"
      className={className}
    />
  );
}

export function FaqSection({ items = FAQ_ITEMS }: { items?: FaqItem[] } = {}) {
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className={styles.section} aria-labelledby="faq-heading">
      {/* Top-right and bottom-left faint darker-yellow Power Gym logo watermarks */}
      <StrongXWatermark className={styles.watermarkTopRight} />
      <StrongXWatermark className={styles.watermarkBottomLeft} />

      <div className={styles.container}>
        <motion.h2
          id="faq-heading"
          className={styles.heading}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.headingLine}>FREQUENTLY</span>
          <span className={styles.headingLine}>ASKED QUESTIONS</span>
        </motion.h2>

        <motion.div
          className={styles.accordion}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${item.id}-panel`;
            const buttonId = `${item.id}-button`;

            return (
              <div
                key={item.id}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
              >
                <button
                  id={buttonId}
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleIndex(idx)}
                >
                  <span
                    className={`${styles.iconWrap} ${
                      isOpen ? styles.iconWrapOpen : ""
                    }`}
                    aria-hidden="true"
                  >
                    <Plus size={18} strokeWidth={2.25} />
                  </span>
                  <span className={styles.question}>{item.question}</span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={styles.answerWrap}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, height: "auto" }
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0, height: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                      }
                    >
                      <p className={styles.answer}>{item.answer}</p>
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
