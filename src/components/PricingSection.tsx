"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./PricingSection.module.css";

type PricingFilter = "memberships" | "massage" | "daypass";
type DurationKey = "1m" | "3m" | "6m" | "12m";

interface MembershipPlan {
  id: string;
  title: string;
  titleAr: string;
  badge?: string;
  badgeAr?: string;
  branches: string;
  branchesAr: string;
  prices: Record<DurationKey, number>;
  featured?: boolean;
  delay: number;
}

interface MassagePlan {
  id: string;
  title: string;
  titleAr: string;
  badge?: string;
  badgeAr?: string;
  subtitle: string;
  subtitleAr: string;
  price: number;
  unit: string;
  unitAr: string;
  features: string[];
  featuresAr: string[];
  featured?: boolean;
  delay: number;
}

const WHATSAPP_URL = "https://wa.me/966544477777";

const FILTER_OPTIONS: { key: PricingFilter; label: string; labelAr: string }[] = [
  { key: "memberships", label: "Memberships", labelAr: "الاشتراكات" },
  { key: "massage", label: "Massage", labelAr: "المساج" },
  { key: "daypass", label: "One-Day Pass", labelAr: "تذكرة اليوم" },
];

const DURATION_OPTIONS: {
  key: DurationKey;
  label: string;
  labelAr: string;
  unit: string;
  unitAr: string;
  badge?: string;
  badgeAr?: string;
}[] = [
  { key: "1m", label: "1 Month", labelAr: "شهر", unit: "SAR / 1 month", unitAr: "ر.س / شهر" },
  { key: "3m", label: "3 Months", labelAr: "3 أشهر", unit: "SAR / 3 months", unitAr: "ر.س / 3 أشهر" },
  { key: "6m", label: "6 Months", labelAr: "6 أشهر", unit: "SAR / 6 months", unitAr: "ر.س / 6 أشهر" },
  {
    key: "12m",
    label: "12 Months",
    labelAr: "12 شهراً",
    unit: "SAR / 1 year",
    unitAr: "ر.س / سنة",
    badge: "Best Value",
    badgeAr: "الأوفر",
  },
];

const SHARED_FEATURES_EN = [
  "Gym, cardio and free weights",
  "Swimming pool, hot & cold jacuzzi, steam room",
  "CrossFit and Swedish group classes",
  "Free monthly nutrition plan",
  "Free monthly training plan",
  "Free coach guidance",
  "Free monthly InBody scan",
];

const SHARED_FEATURES_AR = [
  "صالات الحديد والكارديو والأوزان الحرة",
  "المسبح والجاكوزي الحار والبارد وغرفة البخار",
  "حصص الكروس فت والسويدي الجماعية",
  "نظام غذائي شهري مجاناً",
  "جدول تدريبي شهري مجاناً",
  "إشراف ومتابعة المدربين مجاناً",
  "فحص InBody شهري مجاناً",
];

const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "category-b",
    title: "CATEGORY B",
    titleAr: "الفئة B",
    branches: "Branches: Al-Khaleej, Al-Shahabiyah, Al-Bandariyah",
    branchesAr: "الفروع: الخليج، الشهابية، البندرية",
    prices: { "1m": 300, "3m": 600, "6m": 800, "12m": 1300 },
    delay: 0.2,
  },
  {
    id: "category-b-plus",
    title: "CATEGORY B+",
    titleAr: "الفئة B+",
    badge: "Most Popular",
    badgeAr: "الأكثر طلباً",
    branches: "Branches: Al-Noor, Al-Thuqba, Al-Hyper, Eastern Cities & Villages",
    branchesAr: "الفروع: حي النور، الثقبة، الهايبر، المدن والقرى الشرقية",
    prices: { "1m": 400, "3m": 700, "6m": 1000, "12m": 1500 },
    featured: true,
    delay: 0.3,
  },
  {
    id: "category-a",
    title: "CATEGORY A",
    titleAr: "الفئة A",
    branches: "Branch: Al-Shati Corniche, Dammam",
    branchesAr: "الفرع: كورنيش الشاطئ — الدمام",
    prices: { "1m": 700, "3m": 1100, "6m": 1500, "12m": 2000 },
    delay: 0.4,
  },
];

const MASSAGE_PLANS: MassagePlan[] = [
  {
    id: "massage-1",
    title: "1 SESSION",
    titleAr: "جلسة واحدة",
    subtitle: "Members recovery session",
    subtitleAr: "جلسة استشفاء للأعضاء",
    price: 115,
    unit: "SAR / session",
    unitAr: "ر.س / جلسة",
    features: [
      "Full sports & relaxation recovery massage",
      "Muscle tension & soreness relief",
      "Available for Power Gym members",
    ],
    featuresAr: [
      "مساج رياضي واسترخائي كامل للاستشفاء",
      "تخفيف الشد العضلي وإرهاق التمرين",
      "متاح لأعضاء صالات القوة الرياضية",
    ],
    delay: 0.2,
  },
  {
    id: "massage-5",
    title: "5 SESSIONS",
    titleAr: "5 جلسات",
    badge: "Most Popular",
    badgeAr: "الأكثر طلباً",
    subtitle: "100 SAR per session — Save 75 SAR",
    subtitleAr: "100 ر.س للجلسة — وفّر 75 ر.س",
    price: 500,
    unit: "SAR / 5 sessions",
    unitAr: "ر.س / 5 جلسات",
    features: [
      "5 sports & relaxation recovery sessions",
      "Post-workout muscle recovery support",
      "Flexible scheduling for members",
    ],
    featuresAr: [
      "5 جلسات مساج رياضي واسترخائي",
      "دعم مستمر للاستشفاء العضلي بعد التمرين",
      "مواعيد مرنة لأعضاء النادي",
    ],
    featured: true,
    delay: 0.3,
  },
  {
    id: "massage-10",
    title: "10 SESSIONS",
    titleAr: "10 جلسات",
    subtitle: "90 SAR per session — Save 250 SAR",
    subtitleAr: "90 ر.س للجلسة — وفّر 250 ر.س",
    price: 900,
    unit: "SAR / 10 sessions",
    unitAr: "ر.س / 10 جلسات",
    features: [
      "10 sports & relaxation recovery sessions",
      "Lowest per-session member rate",
      "Ideal for ongoing athletic recovery",
    ],
    featuresAr: [
      "10 جلسات مساج رياضي واسترخائي",
      "أفضل سعر للجلسة الواحدة للأعضاء",
      "مثالي للاستشفاء الرياضي المستمر",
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
      className={variant === "black" ? styles.planBtnBlack : styles.planBtnOlive}
    >
      <span className={styles.btnLabel}>{label}</span>
      <span className={styles.arrowWrap} aria-hidden="true">
        <ArrowRight size={18} strokeWidth={2.2} className="rtl-flip" />
      </span>
    </a>
  );
}

export function PricingSection() {
  const { isAr, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<PricingFilter>("memberships");
  const [duration, setDuration] = useState<DurationKey>("12m");

  const activeDurationObj =
    DURATION_OPTIONS.find((d) => d.key === duration) ?? DURATION_OPTIONS[3];
  const sharedFeatures = isAr ? SHARED_FEATURES_AR : SHARED_FEATURES_EN;

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className={styles.section}
      data-section="pricing"
      aria-label={t("الباقات والأسعار", "Pricing")}
    >
      <div className={styles.bgDollars} aria-hidden="true">
        <span className={styles.bgRingLeft} />
        <span className={styles.bgRingCenter} />
        <span className={styles.bgRingRight} />
      </div>

      <div className={styles.contentWrap}>
        <div className={styles.headerBlock}>
          <motion.h3
            className={styles.heading}
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {t("الباقات والأسعار", "PRICING")}
          </motion.h3>

          <div
            className={styles.filterTabs}
            role="tablist"
            aria-label={t("تصفية حسب الخدمة", "Filter pricing by service")}
          >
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
                  {isAr ? tab.labelAr : tab.label}
                </button>
              );
            })}
          </div>

          {activeFilter === "memberships" && (
            <div
              className={styles.durationBar}
              role="group"
              aria-label={t("مدة الاشتراك", "Membership duration")}
            >
              {DURATION_OPTIONS.map((opt) => {
                const isActive = duration === opt.key;
                const badgeText = isAr ? opt.badgeAr : opt.badge;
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
                    <span>{isAr ? opt.labelAr : opt.label}</span>
                    {badgeText && (
                      <span className={styles.durationBadge}>{badgeText}</span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {activeFilter === "memberships" && (
          <>
            <div className={styles.cardsGrid}>
              {MEMBERSHIP_PLANS.map((plan) => {
                const price = plan.prices[duration];
                const planTitle = isAr ? plan.titleAr : plan.title;
                const planBranches = isAr ? plan.branchesAr : plan.branches;
                const planBadge = isAr ? plan.badgeAr : plan.badge;
                const unitLabel = isAr ? activeDurationObj.unitAr : activeDurationObj.unit;

                if (plan.featured) {
                  return (
                    <motion.div
                      key={plan.id}
                      className={styles.cardFeatured}
                      initial={prefersReduced ? false : { opacity: 0, y: 60 }}
                      animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: plan.delay }}
                    >
                      {planBadge && (
                        <span className={styles.popularBadge}>{planBadge}</span>
                      )}
                      <div className={styles.cardTop}>
                        <h4 className={styles.planTitleBlack}>{planTitle}</h4>
                        <p className={styles.branchesLineLight}>{planBranches}</p>
                        <div className={styles.priceRow}>
                          <span className={styles.priceBlack}>
                            <AnimatedPriceNumber
                              value={price}
                              prefersReduced={prefersReduced}
                            />
                          </span>
                          <span className={styles.priceUnitLight}>{unitLabel}</span>
                        </div>
                        <ul className={styles.featuresList}>
                          {sharedFeatures.map((feat) => (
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
                        label={t("اختر هذه الباقة", "Choose this plan")}
                        variant="black"
                      />
                    </motion.div>
                  );
                }

                return (
                  <motion.div
                    key={plan.id}
                    className={styles.cardBorderWrap}
                    initial={prefersReduced ? false : { opacity: 0, y: 60 }}
                    animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: plan.delay }}
                  >
                    <div className={styles.cardBorderBeam} aria-hidden="true" />
                    <div className={styles.cardDark}>
                      <div className={styles.cardTop}>
                        <h4 className={styles.planTitleWhite}>{planTitle}</h4>
                        <p className={styles.branchesLineDark}>{planBranches}</p>
                        <div className={styles.priceRow}>
                          <span className={styles.priceYellow}>
                            <AnimatedPriceNumber
                              value={price}
                              prefersReduced={prefersReduced}
                            />
                          </span>
                          <span className={styles.priceUnitDark}>{unitLabel}</span>
                        </div>
                        <ul className={styles.featuresList}>
                          {sharedFeatures.map((feat) => (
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
                        label={t("اختر هذه الباقة", "Choose this plan")}
                        variant="olive"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className={styles.hoursStrip}>
              <span className={styles.hoursStripHighlight}>
                {t("مفتوح 24 ساعة: ", "Open 24 Hours: ")}
              </span>
              {t(
                "كورنيش الشاطئ وحي النور (الدمام)، الثقبة (الخبر)، الشويكة (القطيف)، الشهابية والبندرية والهايبر والمدن والقرى الشرقية (الأحساء).",
                "Al-Shati Corniche & Al-Noor (Dammam), Al-Thuqba (Al Khobar), Al-Shweikah (Qatif), Al-Shahabiyah, Al-Bandariyah, Al-Hyper & Eastern Cities & Villages (Al-Ahsa)."
              )}
            </div>
          </>
        )}

        {activeFilter === "massage" && (
          <div className={styles.cardsGrid}>
            {MASSAGE_PLANS.map((plan) => {
              const title = isAr ? plan.titleAr : plan.title;
              const subtitle = isAr ? plan.subtitleAr : plan.subtitle;
              const unit = isAr ? plan.unitAr : plan.unit;
              const badge = isAr ? plan.badgeAr : plan.badge;
              const feats = isAr ? plan.featuresAr : plan.features;

              if (plan.featured) {
                return (
                  <motion.div
                    key={plan.id}
                    className={styles.cardFeatured}
                    initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {badge && <span className={styles.popularBadge}>{badge}</span>}
                    <div className={styles.cardTop}>
                      <h4 className={styles.planTitleBlack}>{title}</h4>
                      <p className={styles.branchesLineLight}>{subtitle}</p>
                      <div className={styles.priceRow}>
                        <span className={styles.priceBlack}>{plan.price}</span>
                        <span className={styles.priceUnitLight}>{unit}</span>
                      </div>
                      <ul className={styles.featuresList}>
                        {feats.map((feat) => (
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
                      label={t("احجز جلسة مساج", "Book Massage")}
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
                      <h4 className={styles.planTitleWhite}>{title}</h4>
                      <p className={styles.branchesLineDark}>{subtitle}</p>
                      <div className={styles.priceRow}>
                        <span className={styles.priceYellow}>{plan.price}</span>
                        <span className={styles.priceUnitDark}>{unit}</span>
                      </div>
                      <ul className={styles.featuresList}>
                        {feats.map((feat) => (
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
                      label={t("احجز جلسة مساج", "Book Massage")}
                      variant="olive"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {activeFilter === "daypass" && (
          <div className={styles.singleCardWrap}>
            <motion.div
              className={styles.cardFeatured}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={styles.popularBadge}>
                {t("جرّب باور جيم", "Try Power Gym")}
              </span>
              <div className={styles.cardTop}>
                <h4 className={styles.planTitleBlack}>
                  {t("تذكرة اليوم الواحد", "ONE-DAY PASS")}
                </h4>
                <p className={styles.branchesLineLight}>
                  {t(
                    "متاحة في فروع الفئة B+ (حي النور، الثقبة، الهايبر، المدن والقرى الشرقية)",
                    "Available at Category B+ branches (Al-Noor, Al-Thuqba, Al-Hyper, Eastern Cities & Villages)"
                  )}
                </p>
                <div className={styles.priceRow}>
                  <span className={styles.priceBlack}>130</span>
                  <span className={styles.priceUnitLight}>
                    {t("ر.س / يوم", "SAR / day")}
                  </span>
                </div>
                <ul className={styles.featuresList}>
                  <li className={styles.featureItem}>
                    <span className={styles.featureCheckLight} aria-hidden="true">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span className={styles.featureTextLight}>
                      {t(
                        "دخول كامل لصالات الحديد والكارديو والأوزان الحرة",
                        "Full gym, cardio & free weights access"
                      )}
                    </span>
                  </li>
                  <li className={styles.featureItem}>
                    <span className={styles.featureCheckLight} aria-hidden="true">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span className={styles.featureTextLight}>
                      {t(
                        "المسبح والجاكوزي الحار والبارد وغرفة البخار",
                        "Swimming pool, hot & cold jacuzzi & steam room"
                      )}
                    </span>
                  </li>
                  <li className={styles.featureItem}>
                    <span className={styles.featureCheckLight} aria-hidden="true">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span className={styles.featureTextLight}>
                      {t(
                        "يشمل حصص الكروس فت والسويدي الجماعية",
                        "CrossFit & Swedish group classes included"
                      )}
                    </span>
                  </li>
                </ul>
              </div>
              <RollingPlanButton
                href={WHATSAPP_URL}
                label={t("احجز تذكرة اليوم", "Get One-Day Pass")}
                variant="black"
              />
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
