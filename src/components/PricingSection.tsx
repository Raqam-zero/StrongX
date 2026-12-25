"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import styles from "./PricingSection.module.css";

export type PricingService =
  | "Gym"
  | "Aerobics"
  | "CrossFit"
  | "Group X"
  | "Swimming"
  | "Cardio"
  | "Jacuzzi"
  | "Massage"
  | "InBody";

interface ServicePricing {
  label: string;
  annualPrice: number;
  monthlyPrice: number;
  personalTrainerPrice: number;
  features: string[];
}

// Complete extracted pricing matrix (verified against live site & home_page.mjs)
const SERVICE_PRICING: Record<PricingService, ServicePricing> = {
  Gym: {
    label: "GYM",
    annualPrice: 24,
    monthlyPrice: 30,
    personalTrainerPrice: 20,
    features: [
      "Use the gym equipment",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
  },
  Aerobics: {
    label: "AEROBICS",
    annualPrice: 20,
    monthlyPrice: 25,
    personalTrainerPrice: 18,
    features: [
      "Take Aerobics classes",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
  },
  CrossFit: {
    label: "CROSSFIT",
    annualPrice: 24,
    monthlyPrice: 30,
    personalTrainerPrice: 16,
    features: [
      "Use the gym equipment",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
  },
  "Group X": {
    label: "GROUP X",
    annualPrice: 16,
    monthlyPrice: 20,
    personalTrainerPrice: 20,
    features: [
      "Take Group X classes",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
  },
  Swimming: {
    label: "SWIMMING",
    annualPrice: 15,
    monthlyPrice: 20,
    personalTrainerPrice: 16,
    features: [
      "Use the swimming pool",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
  },
  Cardio: {
    label: "CARDIO",
    annualPrice: 20,
    monthlyPrice: 25,
    personalTrainerPrice: 18,
    features: [
      "Use the cardio zone",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
  },
  Jacuzzi: {
    label: "JACUZZI",
    annualPrice: 18,
    monthlyPrice: 22,
    personalTrainerPrice: 18,
    features: [
      "Use hot & cold jacuzzi",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
  },
  Massage: {
    label: "MASSAGE",
    annualPrice: 25,
    monthlyPrice: 30,
    personalTrainerPrice: 20,
    features: [
      "Sports recovery massage",
      "Use steam room",
      "Use the shower",
      "Use the locker",
    ],
  },
  InBody: {
    label: "INBODY",
    annualPrice: 15,
    monthlyPrice: 20,
    personalTrainerPrice: 18,
    features: [
      "Monthly InBody scan",
      "Nutrition & training plan",
      "Use the shower",
      "Use the locker",
    ],
  },
};

const FULL_SERVICES_FEATURES = [
  "Use the gym equipment",
  "Use the swimming pool",
  "Take Group X classes",
  "Take Aerobics classes",
  "Use steam room",
  "Use the shower",
  "Use the locker",
];

const PERSONAL_TRAINER_FEATURES = [
  "Personalize exercises",
  "Use the swimming pool",
  "Use steam room",
  "Use the shower",
  "Use the locker",
];

const SERVICES_ORDER: PricingService[] = [
  "Gym",
  "Aerobics",
  "CrossFit",
  "Group X",
  "Swimming",
  "Cardio",
  "Jacuzzi",
  "Massage",
  "InBody",
];

const STRIPE_URL = "https://stripe.com/";
const CALENDLY_URL =
  "https://calendly.com/hello-truonghuy/personal-trainer-at-Power Gym";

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

  return <>${prefersReduced ? value : display}</>;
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
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();

  const [selectedService, setSelectedService] = useState<PricingService>("Gym");
  const [isAnnual, setIsAnnual] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    if (!dropdownOpen) return;
    function onDocClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [dropdownOpen]);

  const serviceData = SERVICE_PRICING[selectedService];
  const leftPrice = isAnnual
    ? serviceData.annualPrice
    : serviceData.monthlyPrice;
  const fullServicesPrice = isAnnual ? 48 : 64;

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className={styles.section}
      data-section="pricing"
      aria-label="Pricing"
    >
      {/* Faint Olive Dollar Watermarks (Space Grotesk, matching reference positions & sizes) */}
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
          {/* Service selector dropdown */}
          <div className={styles.serviceRow}>
            <span className={styles.controlLabel}>Choose service:</span>
            <div className={styles.dropdownWrap} ref={dropdownRef}>
              <button
                type="button"
                className={styles.dropdownBtn}
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
                onClick={() => setDropdownOpen((o) => !o)}
              >
                <span>{selectedService}</span>
                <ChevronDown size={16} strokeWidth={2} aria-hidden="true" />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    role="listbox"
                    aria-label="Select service"
                    className={styles.dropdownMenu}
                    initial={prefersReduced ? false : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                  >
                    {SERVICES_ORDER.map((svc) => (
                      <button
                        key={svc}
                        type="button"
                        role="option"
                        aria-selected={svc === selectedService}
                        className={`${styles.dropdownItem} ${
                          svc === selectedService ? styles.dropdownItemActive : ""
                        }`}
                        onClick={() => {
                          setSelectedService(svc);
                          setDropdownOpen(false);
                        }}
                      >
                        {svc}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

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
            <span className={styles.saveBadge}>Save 20%</span>
          </div>
        </div>

        {/* 3 Plan Cards */}
        <div className={styles.cardsGrid}>
          {/* Left Card: Selected Service */}
          <motion.div
            className={styles.cardBorderWrap}
            initial={prefersReduced ? false : { opacity: 0, y: 104 }}
            animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
            transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.25 }}
          >
            <div className={styles.cardBorderBeam} aria-hidden="true" />
            <div className={styles.cardDark}>
              <div className={styles.cardTop}>
                <h4 className={styles.planTitleWhite}>{serviceData.label}</h4>
                <div className={styles.priceRow}>
                  <span className={styles.priceYellow}>
                    <AnimatedPriceNumber
                      value={leftPrice}
                      prefersReduced={prefersReduced}
                    />
                  </span>
                  <span className={styles.priceUnitDark}>/month</span>
                </div>
                <ul className={styles.featuresList}>
                  {serviceData.features.map((feat) => (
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
                href={STRIPE_URL}
                label="Choose this plan"
                variant="olive"
              />
            </div>
          </motion.div>

          {/* Center Card: Full Services (Highlighted Yellow) */}
          <motion.div
            className={styles.cardFeatured}
            initial={prefersReduced ? false : { opacity: 0, y: 104 }}
            animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
            transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.35 }}
          >
            <div className={styles.cardTop}>
              <h4 className={styles.planTitleBlack}>FULL SERVICES</h4>
              <div className={styles.priceRow}>
                <span className={styles.priceBlack}>
                  <AnimatedPriceNumber
                    value={fullServicesPrice}
                    prefersReduced={prefersReduced}
                  />
                </span>
                <span className={styles.priceUnitLight}>/month</span>
              </div>
              <ul className={styles.featuresList}>
                {FULL_SERVICES_FEATURES.map((feat) => (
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
              href={STRIPE_URL}
              label="Choose this plan"
              variant="black"
            />
          </motion.div>

          {/* Right Card: Personal Trainer */}
          <motion.div
            className={styles.cardBorderWrap}
            initial={prefersReduced ? false : { opacity: 0, y: 104 }}
            animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
            transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.45 }}
          >
            <div className={styles.cardBorderBeam} aria-hidden="true" />
            <div className={styles.cardDark}>
              <div className={styles.cardTop}>
                <h4 className={styles.planTitleWhite}>PERSONAL TRAINER</h4>
                <div className={styles.priceRow}>
                  <span className={styles.priceYellow}>
                    <AnimatedPriceNumber
                      value={serviceData.personalTrainerPrice}
                      prefersReduced={prefersReduced}
                    />
                    +
                  </span>
                  <span className={styles.priceUnitDark}>/session</span>
                </div>
                <ul className={styles.featuresList}>
                  {PERSONAL_TRAINER_FEATURES.map((feat) => (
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
                href={CALENDLY_URL}
                label="Book a call"
                variant="olive"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
