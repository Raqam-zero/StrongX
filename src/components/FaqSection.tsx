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
    <svg
      className={className}
      viewBox="0 0 37 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g transform="translate(0.5 0.269)">
        <path
          d="M 8.478 24.452 C 7.686 23.575 7.013 22.588 6.486 21.517 L 4.558 23.55 L 4.286 23.837 C 4.881 24.856 5.587 25.805 6.386 26.664 C 6.458 26.741 6.53 26.817 6.603 26.893 L 6.821 26.664 L 8.693 24.684 C 8.619 24.607 8.549 24.53 8.478 24.452 Z M 5.892 20.105 L 3.599 22.522 C 3.646 22.624 3.695 22.725 3.745 22.826 L 4.034 22.522 L 6.014 20.436 C 5.972 20.326 5.932 20.216 5.892 20.105 Z M 32.255 8.906 L 31.966 9.21 L 29.986 11.296 C 30.028 11.406 30.068 11.516 30.107 11.627 L 32.401 9.21 C 32.354 9.108 32.305 9.007 32.255 8.906 Z M 29.615 5.068 C 29.543 4.991 29.47 4.915 29.396 4.839 L 29.18 5.068 L 27.307 7.047 C 27.38 7.124 27.452 7.201 27.523 7.279 C 28.314 8.156 28.987 9.143 29.514 10.216 L 31.443 8.182 L 31.715 7.896 C 31.119 6.876 30.415 5.929 29.615 5.068 Z"
          fill="currentColor"
        />
        <path
          d="M 33.866 15.865 C 33.866 24.613 26.748 31.731 18 31.731 C 13.922 31.731 10.199 30.185 7.386 27.647 L 7.588 27.433 L 9.474 25.441 C 11.742 27.463 14.73 28.694 18 28.694 C 24.071 28.694 29.169 24.456 30.493 18.782 C 30.563 18.483 30.622 18.181 30.67 17.876 C 30.775 17.22 30.828 16.549 30.828 15.865 C 30.828 14.38 30.575 12.953 30.107 11.626 L 32.401 9.21 C 33.341 11.235 33.866 13.49 33.866 15.865 Z"
          fill="currentColor"
        />
        <path
          d="M 28.615 4.083 L 28.413 4.298 L 26.526 6.291 C 24.258 4.267 21.271 3.038 18 3.038 C 11.929 3.038 6.83 7.276 5.506 12.949 C 5.437 13.247 5.377 13.549 5.329 13.856 C 5.225 14.51 5.172 15.182 5.172 15.865 C 5.172 17.351 5.425 18.778 5.892 20.105 L 3.599 22.521 C 2.659 20.497 2.134 18.241 2.134 15.865 C 2.134 7.118 9.252 0 18 0 C 22.078 0 25.802 1.547 28.615 4.083 Z"
          fill="currentColor"
        />
        <path
          d="M 23.815 8.704 L 8.913 24.452 L 8.693 24.685 L 6.82 26.664 L 6.603 26.893 L 5.22 28.354 L 0 28.354 L 4.286 23.837 L 4.557 23.55 L 6.485 21.517 L 6.775 21.212 L 14.778 12.775 L 7.602 12.77 L 11.375 8.757 Z"
          fill="currentColor"
        />
        <path
          d="M 36 3.378 L 31.714 7.896 L 31.443 8.182 L 29.513 10.216 L 29.224 10.52 L 21.22 18.956 L 28.397 18.962 L 24.623 22.975 L 12.185 23.028 L 27.087 7.279 L 27.307 7.047 L 29.18 5.068 L 29.396 4.839 L 30.779 3.378 Z"
          fill="currentColor"
        />
      </g>
    </svg>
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
