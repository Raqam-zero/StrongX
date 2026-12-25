"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import styles from "./PricingSection.module.css";

interface MembershipPlan {
  id: string;
  title: string;
  badge?: string;
  branches: string;
  monthlyPrice: number;
  annualPrice: number;
  featured?: boolean;
  delay: number;
}

const WHATSAPP_URL = "https://wa.me/966544477777";

const SHARED_FEATURES = [
  "Gym, cardio and free weights",
  "Swimming pool, hot & cold jacuzzi, steam room",
  "CrossFit and Swedish group classes",
  "Free monthly nutrition plan",
  "Free monthly training plan",
  "Free coach guidance",
  "Free monthly InBody scan",
];

const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "category-b",
    title: "CATEGORY B",
    branches: "Branches: Al-Khaleej, Al-Shahabiyah, Al-Bandariyah",
    monthlyPrice: 300,
    annualPrice: 1300,
    delay: 0.25,
  },
  {
    id: "category-b-plus",
    title: "CATEGORY B+",
    badge: "Most Popular",
    branches: "Branches: Al-Noor, Al-Thuqba, Al-Hyper, Eastern Cities & Villages",
    monthlyPrice: 400,
    annualPrice: 1500,
    featured: true,
    delay: 0.35,
  },
  {
    id: "category-a",
    title: "CATEGORY A",
    branches: "Branch: Al-Shati Corniche, Dammam",
    monthlyPrice: 700,
    annualPrice: 2000,
    delay: 0.45,
  },
];

function AnimatedPriceNumber({
  value,
  prefersReduced,
}: {
  value: number;
  prefersReduced: boolean | null;
}) {
  const [display, setDisplay] = useState(value);
  const currentRef = useRef(value);

  useEffect(() => {
    if (prefersReduced) {
      currentRef.current = value;
      return;
    }
    const startVal = currentRef.current;
    const endVal = value;
    if (startVal === endVal) return;

    const duration = 350;
    const startTime = performance.now();
    let rafId = 0;

    function tick(now: number) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(startVal + (endVal - startVal) * eased);
      currentRef.current = next;
      setDisplay(next);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, prefersReduced]);

  const shown = prefersReduced ? value : display;
  return <>{shown.toLocaleString("en-US")}</>;
}

function RollingPlanButton({
  href,
  label,
  variant,
}: {
  href: string;
  label: string;
  variant: "olive" | "black";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={variant === "olive" ? styles.planBtnOlive : styles.planBtnBlack}
    >
      <span className={styles.btnLabel}>{label}</span>
      <span className={styles.arrowWrap} aria-hidden="true">
        <ArrowRight size={16} strokeWidth={2.2} />
      </span>
    </a>
  );
}

export function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();

  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className={styles.section}
      data-section="pricing"
      aria-label="Pricing"
    >
      {/* Faint Olive Dollar Watermarks */}
      <div className={styles.bgDollars} aria-hidden="true">
        <span className={styles.dollarTopLeft}>$</span>
        <span className={styles.dollarTopCenter}>$</span>
        <span className={styles.dollarTopRight}>$</span>
        <span className={styles.dollarBottomLeft}>$</span>
        <span className={styles.dollarBottomRight}>$</span>
      </div>

      <div className={styles.inner}>
        <motion.h3
          className={styles.heading}
          initial={prefersReduced ? false : { opacity: 0, y: 104 }}
          animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
          transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.1 }}
        >
          PRICING
        </motion.h3>

        <div className={styles.controls}>
          {/* Monthly vs Annual toggle */}
          <div className={styles.billingRow}>
            <span className={styles.controlLabel}>Monthly billing</span>
            <button
              type="button"
              role="switch"
              aria-checked={isAnnual}
              aria-label="Toggle annual billing"
              className={styles.toggleTrack}
              onClick={() => setIsAnnual((a) => !a)}
            >
              <span
                className={`${styles.toggleKnob} ${
                  isAnnual ? styles.toggleKnobAnnual : styles.toggleKnobMonthly
                }`}
              />
            </button>
            <span className={styles.controlLabel}>Annual Billing</span>
          </div>
        </div>

        {/* 3 Plan Cards */}
        <div className={styles.cardsGrid}>
          {MEMBERSHIP_PLANS.map((plan) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            const unit = isAnnual ? "SAR /year" : "SAR /month";

            if (plan.featured) {
              return (
                <motion.div
                  key={plan.id}
                  className={styles.cardFeatured}
                  initial={prefersReduced ? false : { opacity: 0, y: 104 }}
                  animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
                  transition={{ type: "spring", stiffness: 100, damping: 30, delay: plan.delay }}
                >
                  <div className={styles.cardTop}>
                    <div className={styles.titleRow}>
                      <h4 className={styles.planTitleBlack}>{plan.title}</h4>
                      {plan.badge && (
                        <span className={styles.popularBadge}>{plan.badge}</span>
                      )}
                    </div>
                    <p className={styles.branchesLineLight}>{plan.branches}</p>
                    <div className={styles.priceRow}>
                      <span className={styles.priceBlack}>
                        <AnimatedPriceNumber
                          value={price}
                          prefersReduced={prefersReduced}
                        />
                      </span>
                      <span className={styles.priceUnitLight}>{unit}</span>
                    </div>
                    <ul className={styles.featuresList}>
                      {SHARED_FEATURES.map((feat) => (
                        <li key={feat} className={styles.featureItem}>
                          <span className={styles.featureCheckLight} aria-hidden="true">
                            <Check size={12} strokeWidth={2.5} />
                          </span>
                          <span className={styles.featureTextLight}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <RollingPlanButton
                    href={WHATSAPP_URL}
                    label="Choose this plan"
                    variant="black"
                  />
                </motion.div>
              );
            }

            return (
              <motion.div
                key={plan.id}
                className={styles.cardBorderWrap}
                initial={prefersReduced ? false : { opacity: 0, y: 104 }}
                animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
                transition={{ type: "spring", stiffness: 100, damping: 30, delay: plan.delay }}
              >
                <div className={styles.cardBorderBeam} aria-hidden="true" />
                <div className={styles.cardDark}>
                  <div className={styles.cardTop}>
                    <h4 className={styles.planTitleWhite}>{plan.title}</h4>
                    <p className={styles.branchesLineDark}>{plan.branches}</p>
                    <div className={styles.priceRow}>
                      <span className={styles.priceYellow}>
                        <AnimatedPriceNumber
                          value={price}
                          prefersReduced={prefersReduced}
                        />
                      </span>
                      <span className={styles.priceUnitDark}>{unit}</span>
                    </div>
                    <ul className={styles.featuresList}>
                      {SHARED_FEATURES.map((feat) => (
                        <li key={feat} className={styles.featureItem}>
                          <span className={styles.featureCheckDark} aria-hidden="true">
                            <Check size={12} strokeWidth={2.5} />
                          </span>
                          <span className={styles.featureTextDark}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <RollingPlanButton
                    href={WHATSAPP_URL}
                    label="Choose this plan"
                    variant="olive"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className={styles.addonsGrid}>
          <div className={styles.addonCard}>
            <div className={styles.addonBlock}>
              <h4 className={styles.addonTitle}>One-Day Pass</h4>
              <p className={styles.addonPrice}>130 SAR</p>
              <p className={styles.addonDetails}>Available at Category B+ branches</p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.addonsBtn}
            >
              <span>Get Day Pass</span>
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>

          <div className={styles.addonCard}>
            <div className={styles.addonBlock}>
              <h4 className={styles.addonTitle}>Massage for Members</h4>
              <p className={styles.addonPrice}>From 115 SAR</p>
              <p className={styles.addonDetails}>
                1 session 115 SAR · 5 sessions 500 SAR · 10 sessions 900 SAR
              </p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.addonsBtn}
            >
              <span>Book Session</span>
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
