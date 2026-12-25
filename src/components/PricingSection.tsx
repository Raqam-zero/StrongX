"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import styles from "./PricingSection.module.css";

type PricingFilter = "memberships" | "massage" | "daypass";
type DurationKey = "1m" | "3m" | "6m" | "12m";

interface MembershipPlan {
  id: string;
  title: string;
  badge?: string;
  branches: string;
  prices: Record<DurationKey, number>;
  featured?: boolean;
  delay: number;
}

interface MassagePlan {
  id: string;
  title: string;
  badge?: string;
  subtitle: string;
  price: number;
  unit: string;
  features: string[];
  featured?: boolean;
  delay: number;
}

const WHATSAPP_URL = "https://wa.me/966544477777";

const FILTER_OPTIONS: { key: PricingFilter; label: string }[] = [
  { key: "memberships", label: "Memberships" },
  { key: "massage", label: "Massage" },
  { key: "daypass", label: "One-Day Pass" },
];

const DURATION_OPTIONS: {
  key: DurationKey;
  label: string;
  unit: string;
  badge?: string;
}[] = [
  { key: "1m", label: "1 Month", unit: "SAR / 1 month" },
  { key: "3m", label: "3 Months", unit: "SAR / 3 months" },
  { key: "6m", label: "6 Months", unit: "SAR / 6 months" },
  { key: "12m", label: "12 Months", unit: "SAR / 1 year", badge: "Best Value" },
];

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
    prices: { "1m": 300, "3m": 600, "6m": 800, "12m": 1300 },
    delay: 0.2,
  },
  {
    id: "category-b-plus",
    title: "CATEGORY B+",
    badge: "Most Popular",
    branches: "Branches: Al-Noor, Al-Thuqba, Al-Hyper, Eastern Cities & Villages",
    prices: { "1m": 400, "3m": 700, "6m": 1000, "12m": 1500 },
    featured: true,
    delay: 0.3,
  },
  {
    id: "category-a",
    title: "CATEGORY A",
    branches: "Branch: Al-Shati Corniche, Dammam",
    prices: { "1m": 700, "3m": 1100, "6m": 1500, "12m": 2000 },
    delay: 0.4,
  },
];

const MASSAGE_PLANS: MassagePlan[] = [
  {
    id: "massage-1",
    title: "1 SESSION",
    subtitle: "Members recovery session",
    price: 115,
    unit: "SAR / session",
    features: [
      "Full sports & relaxation recovery massage",
      "Muscle tension & soreness relief",
      "Available for Power Gym members",
    ],
    delay: 0.2,
  },
  {
    id: "massage-5",
    title: "5 SESSIONS",
    badge: "Most Popular",
    subtitle: "100 SAR per session — Save 75 SAR",
    price: 500,
    unit: "SAR / 5 sessions",
    features: [
      "5 sports & relaxation recovery sessions",
      "Post-workout muscle recovery support",
      "Flexible scheduling for members",
    ],
    featured: true,
    delay: 0.3,
  },
  {
    id: "massage-10",
    title: "10 SESSIONS",
    subtitle: "90 SAR per session — Save 250 SAR",
    price: 900,
    unit: "SAR / 10 sessions",
    features: [
      "10 sports & relaxation recovery sessions",
      "Lowest per-session member rate",
      "Ideal for ongoing athletic recovery",
    ],
    delay: 0.4,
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

    const duration = 380;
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

type CityKey = "all" | "dammam" | "khobar" | "qatif" | "ahsa";

interface PricingBranchOption {
  id: string;
  name: string;
  city: Exclude<CityKey, "all">;
  planId?: "category-a" | "category-b-plus" | "category-b";
  hours: string;
}

const CITY_OPTIONS: { key: CityKey; label: string }[] = [
  { key: "all", label: "All Cities" },
  { key: "dammam", label: "Dammam" },
  { key: "khobar", label: "Al Khobar" },
  { key: "qatif", label: "Qatif" },
  { key: "ahsa", label: "Al-Ahsa" },
];

const PRICING_BRANCHES: PricingBranchOption[] = [
  {
    id: "al-shati",
    name: "Al-Shati Corniche",
    city: "dammam",
    planId: "category-a",
    hours: "Open 24 Hours (Fri 1 AM–2 PM maintenance)",
  },
  {
    id: "al-noor",
    name: "Al-Noor",
    city: "dammam",
    planId: "category-b-plus",
    hours: "Open 24 Hours (Fri 1 AM–2 PM maintenance)",
  },
  {
    id: "al-khaleej",
    name: "Al-Khaleej",
    city: "dammam",
    planId: "category-b",
    hours: "Sat–Thu 7:00 AM–12:00 AM · Fri 2:00 PM–12:00 AM",
  },
  {
    id: "ibn-khaldun",
    name: "Ibn Khaldun",
    city: "dammam",
    hours: "Sat–Thu 7:00 AM–12:00 AM · Fri 2:00 PM–12:00 AM",
  },
  {
    id: "al-thuqba",
    name: "Al-Thuqba",
    city: "khobar",
    planId: "category-b-plus",
    hours: "Open 24 Hours (Fri 1 AM–2 PM maintenance)",
  },
  {
    id: "al-shweikah",
    name: "Al-Shweikah",
    city: "qatif",
    hours: "Open 24 Hours (Fri 1 AM–2 PM maintenance)",
  },
  {
    id: "al-hyper",
    name: "Al-Hyper, Al-Rashidiyah",
    city: "ahsa",
    planId: "category-b-plus",
    hours: "Open 24 Hours (Fri 1 AM–2 PM maintenance)",
  },
  {
    id: "al-shahabiyah",
    name: "Al-Shahabiyah",
    city: "ahsa",
    planId: "category-b",
    hours: "Open 24 Hours (Fri 1 AM–2 PM maintenance)",
  },
  {
    id: "al-bandariyah",
    name: "Al-Bandariyah",
    city: "ahsa",
    planId: "category-b",
    hours: "Open 24 Hours (Fri 1 AM–2 PM maintenance)",
  },
  {
    id: "eastern-villages",
    name: "Eastern Cities & Villages",
    city: "ahsa",
    planId: "category-b-plus",
    hours: "Open 24 Hours (Fri 1 AM–2 PM maintenance)",
  },
];

export function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();

  const [selectedCity, setSelectedCity] = useState<CityKey>("all");
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<PricingFilter>("memberships");
  const [duration, setDuration] = useState<DurationKey>("12m");

  const cityBranches =
    selectedCity === "all"
      ? []
      : PRICING_BRANCHES.filter((b) => b.city === selectedCity);

  const selectedBranch =
    PRICING_BRANCHES.find((b) => b.id === selectedBranchId) ?? null;

  const activeDurationObj =
    DURATION_OPTIONS.find((d) => d.key === duration) ?? DURATION_OPTIONS[3];

  const handleCitySelect = (city: CityKey) => {
    setSelectedCity(city);
    if (city === "all") {
      setSelectedBranchId(null);
    } else {
      const firstInCity = PRICING_BRANCHES.find((b) => b.city === city);
      setSelectedBranchId(firstInCity ? firstInCity.id : null);
    }
  };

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
          {/* Step 1: Filter by City */}
          <div className={styles.cascadeGroup}>
            <span className={styles.cascadeLabel}>1. Choose City</span>
            <div className={styles.durationBar} role="group" aria-label="Filter by city">
              {CITY_OPTIONS.map((city) => {
                const isActive = selectedCity === city.key;
                return (
                  <button
                    key={city.key}
                    type="button"
                    aria-pressed={isActive}
                    className={`${styles.durationBtn} ${
                      isActive ? styles.durationBtnActive : ""
                    }`}
                    onClick={() => handleCitySelect(city.key)}
                  >
                    {city.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 1b: Cascading Branch Selector for chosen City */}
          {cityBranches.length > 0 && (
            <div className={styles.cascadeGroup}>
              <span className={styles.cascadeLabel}>2. Choose Branch</span>
              <div className={styles.durationBar} role="group" aria-label="Filter by branch">
                {cityBranches.map((branch) => {
                  const isActive = selectedBranchId === branch.id;
                  return (
                    <button
                      key={branch.id}
                      type="button"
                      aria-pressed={isActive}
                      className={`${styles.branchPill} ${
                        isActive ? styles.branchPillActive : ""
                      }`}
                      onClick={() => setSelectedBranchId(branch.id)}
                    >
                      {branch.name}
                    </button>
                  );
                })}
              </div>
              {selectedBranch && (
                <p className={styles.selectedBranchInfo}>
                  <strong>{selectedBranch.name}</strong> — {selectedBranch.hours}
                </p>
              )}
            </div>
          )}

          {/* Service Category Filter Tabs */}
          <div className={styles.filterTabs} role="tablist" aria-label="Pricing category">
            {FILTER_OPTIONS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.filterTab} ${
                    isActive ? styles.filterTabActive : ""
                  }`}
                  onClick={() => setActiveFilter(tab.key)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 4-Duration Selector (shown for Memberships) */}
          {activeFilter === "memberships" && (
            <div className={styles.durationBar} role="group" aria-label="Membership duration">
              {DURATION_OPTIONS.map((opt) => {
                const isActive = duration === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={isActive}
                    className={`${styles.durationBtn} ${
                      isActive ? styles.durationBtnActive : ""
                    }`}
                    onClick={() => setDuration(opt.key)}
                  >
                    <span>{opt.label}</span>
                    {opt.badge && (
                      <span className={styles.durationBadge}>{opt.badge}</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Memberships View (Categories B, B+, A) */}
        {activeFilter === "memberships" && (
          <>
            <div className={styles.cardsGrid}>
              {MEMBERSHIP_PLANS.map((plan) => {
                const price = plan.prices[duration];
                const isBranchMatch =
                  selectedBranch?.planId !== undefined &&
                  selectedBranch.planId === plan.id;
                const isBranchDimmed =
                  selectedBranch?.planId !== undefined &&
                  selectedBranch.planId !== plan.id;

                if (plan.featured) {
                  return (
                    <motion.div
                      key={plan.id}
                      className={`${styles.cardFeatured} ${
                        isBranchDimmed ? styles.cardDimmed : ""
                      } ${isBranchMatch ? styles.cardMatched : ""}`}
                      initial={prefersReduced ? false : { opacity: 0, y: 60 }}
                      animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: plan.delay }}
                    >
                      {(isBranchMatch || plan.badge) && (
                        <span className={styles.popularBadge}>
                          {isBranchMatch
                            ? `Selected: ${selectedBranch?.name}`
                            : plan.badge}
                        </span>
                      )}
                      <div className={styles.cardTop}>
                        <h4 className={styles.planTitleBlack}>{plan.title}</h4>
                        <p className={styles.branchesLineLight}>{plan.branches}</p>
                        <div className={styles.priceRow}>
                          <span className={styles.priceBlack}>
                            <AnimatedPriceNumber
                              value={price}
                              prefersReduced={prefersReduced}
                            />
                          </span>
                          <span className={styles.priceUnitLight}>
                            {activeDurationObj.unit}
                          </span>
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
                    className={`${styles.cardBorderWrap} ${
                      isBranchDimmed ? styles.cardDimmed : ""
                    } ${isBranchMatch ? styles.cardMatchedDark : ""}`}
                    initial={prefersReduced ? false : { opacity: 0, y: 60 }}
                    animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: plan.delay }}
                  >
                    <div className={styles.cardBorderBeam} aria-hidden="true" />
                    <div className={styles.cardDark}>
                      {isBranchMatch && (
                        <span className={styles.branchMatchBadge}>
                          Selected: {selectedBranch?.name}
                        </span>
                      )}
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
                          <span className={styles.priceUnitDark}>
                            {activeDurationObj.unit}
                          </span>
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

            <div className={styles.hoursStrip}>
              <span className={styles.hoursStripHighlight}>Open 24 Hours: </span>
              Al-Shati Corniche &amp; Al-Noor (Dammam), Al-Thuqba (Al Khobar),
              Al-Shweikah (Qatif), Al-Shahabiyah, Al-Bandariyah, Al-Hyper &amp;
              Eastern Cities &amp; Villages (Al-Ahsa).
            </div>
          </>
        )}

        {/* Massage Packages View */}
        {activeFilter === "massage" && (
          <div className={styles.cardsGrid}>
            {MASSAGE_PLANS.map((plan) => {
              if (plan.featured) {
                return (
                  <motion.div
                    key={plan.id}
                    className={styles.cardFeatured}
                    initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {plan.badge && (
                      <span className={styles.popularBadge}>{plan.badge}</span>
                    )}
                    <div className={styles.cardTop}>
                      <h4 className={styles.planTitleBlack}>{plan.title}</h4>
                      <p className={styles.branchesLineLight}>{plan.subtitle}</p>
                      <div className={styles.priceRow}>
                        <span className={styles.priceBlack}>{plan.price}</span>
                        <span className={styles.priceUnitLight}>{plan.unit}</span>
                      </div>
                      <ul className={styles.featuresList}>
                        {plan.features.map((feat) => (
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
                      label="Book Massage"
                      variant="black"
                    />
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={plan.id}
                  className={styles.cardBorderWrap}
                  initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className={styles.cardBorderBeam} aria-hidden="true" />
                  <div className={styles.cardDark}>
                    <div className={styles.cardTop}>
                      <h4 className={styles.planTitleWhite}>{plan.title}</h4>
                      <p className={styles.branchesLineDark}>{plan.subtitle}</p>
                      <div className={styles.priceRow}>
                        <span className={styles.priceYellow}>{plan.price}</span>
                        <span className={styles.priceUnitDark}>{plan.unit}</span>
                      </div>
                      <ul className={styles.featuresList}>
                        {plan.features.map((feat) => (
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
                      label="Book Massage"
                      variant="olive"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* One-Day Pass View */}
        {activeFilter === "daypass" && (
          <div className={styles.singleCardWrap}>
            <motion.div
              className={styles.cardFeatured}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={styles.popularBadge}>Try Power Gym</span>
              <div className={styles.cardTop}>
                <h4 className={styles.planTitleBlack}>ONE-DAY PASS</h4>
                <p className={styles.branchesLineLight}>
                  Available at Category B+ branches (Al-Noor, Al-Thuqba, Al-Hyper, Eastern Cities &amp; Villages)
                </p>
                <div className={styles.priceRow}>
                  <span className={styles.priceBlack}>130</span>
                  <span className={styles.priceUnitLight}>SAR / day</span>
                </div>
                <ul className={styles.featuresList}>
                  <li className={styles.featureItem}>
                    <span className={styles.featureCheckLight} aria-hidden="true">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span className={styles.featureTextLight}>Full gym, cardio &amp; free weights access</span>
                  </li>
                  <li className={styles.featureItem}>
                    <span className={styles.featureCheckLight} aria-hidden="true">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span className={styles.featureTextLight}>Swimming pool, hot &amp; cold jacuzzi &amp; steam room</span>
                  </li>
                  <li className={styles.featureItem}>
                    <span className={styles.featureCheckLight} aria-hidden="true">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span className={styles.featureTextLight}>CrossFit &amp; Swedish group classes included</span>
                  </li>
                </ul>
              </div>
              <RollingPlanButton
                href={WHATSAPP_URL}
                label="Get One-Day Pass"
                variant="black"
              />
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
