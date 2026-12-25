"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Star } from "lucide-react";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import styles from "./PricingPageClient.module.css";

const WHATSAPP_URL = "https://wa.me/966544477777";

const QUICK_NAV_LINKS = [
  { label: "Services", href: "/#our-services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Trainers", href: "/trainers" },
  { label: "Branches", href: "/#branches" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

type ServiceTab = "memberships" | "massage" | "daypass";
type DurationKey = "1m" | "3m" | "6m" | "12m";
type CityKey = "all" | "dammam" | "khobar" | "qatif" | "ahsa";

interface BranchOption {
  id: string;
  name: string;
  city: Exclude<CityKey, "all">;
  planId?: "category-b" | "category-b-plus" | "category-a";
  hours: string;
}

const CITY_OPTIONS: { key: CityKey; label: string }[] = [
  { key: "all", label: "All Cities" },
  { key: "dammam", label: "Dammam" },
  { key: "khobar", label: "Al Khobar" },
  { key: "qatif", label: "Qatif" },
  { key: "ahsa", label: "Al-Ahsa" },
];

const BRANCH_OPTIONS: BranchOption[] = [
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

const DURATIONS: { key: DurationKey; label: string; unit: string; tag?: string }[] = [
  { key: "1m", label: "1 Month", unit: "/ 1 mo" },
  { key: "3m", label: "3 Months", unit: "/ 3 mos" },
  { key: "6m", label: "6 Months", unit: "/ 6 mos" },
  { key: "12m", label: "12 Months", unit: "/ year", tag: "BEST VALUE" },
];

const SHARED_FEATURES = [
  "Gym, cardio and free weights",
  "Swimming pool, hot & cold jacuzzi, steam room",
  "CrossFit and Swedish group classes",
  "Free monthly nutrition & training plan",
  "Free coach guidance & monthly InBody scan",
];

const MEMBERSHIP_PASSES = [
  {
    id: "category-b" as const,
    passNum: "01",
    tierTag: "Member",
    title: "CATEGORY B",
    subtitle: "Al-Khaleej, Al-Shahabiyah, Al-Bandariyah",
    prices: { "1m": 300, "3m": 600, "6m": 800, "12m": 1300 },
    cta: "Get started",
    featured: false,
  },
  {
    id: "category-b-plus" as const,
    passNum: "02",
    tierTag: "Most popular",
    title: "CATEGORY B+",
    subtitle: "Al-Noor, Al-Thuqba, Al-Hyper, Eastern Cities & Villages",
    prices: { "1m": 400, "3m": 700, "6m": 1000, "12m": 1500 },
    cta: "Join Category B+",
    featured: true,
  },
  {
    id: "category-a" as const,
    passNum: "03",
    tierTag: "Flagship",
    title: "CATEGORY A",
    subtitle: "Al-Shati Corniche, Dammam",
    prices: { "1m": 700, "3m": 1100, "6m": 1500, "12m": 2000 },
    cta: "Join Category A",
    featured: false,
  },
];

const MASSAGE_PASSES = [
  {
    id: "massage-1",
    passNum: "01",
    tierTag: "Single",
    title: "1 SESSION",
    subtitle: "Sports & relaxation recovery for members",
    price: 115,
    unit: "/ session",
    features: [
      "Full post-workout recovery massage",
      "Relieves muscle tension & soreness",
      "Available exclusively for Power Gym members",
    ],
    featured: false,
  },
  {
    id: "massage-5",
    passNum: "02",
    tierTag: "Most popular",
    title: "5 SESSIONS",
    subtitle: "100 SAR per session — Save 75 SAR",
    price: 500,
    unit: "/ 5 sessions",
    features: [
      "5 sports & relaxation recovery sessions",
      "Flexible scheduling across your membership",
      "Available exclusively for Power Gym members",
    ],
    featured: true,
  },
  {
    id: "massage-10",
    passNum: "03",
    tierTag: "Best rate",
    title: "10 SESSIONS",
    subtitle: "90 SAR per session — Save 250 SAR",
    price: 900,
    unit: "/ 10 sessions",
    features: [
      "10 sports & relaxation recovery sessions",
      "Lowest per-session member recovery rate",
      "Ideal for ongoing athletic performance",
    ],
    featured: false,
  },
];

const COMPARISON_ROWS: {
  label: string;
  catB: string | boolean;
  catBPlus: string | boolean;
  catA: string | boolean;
}[] = [
  { label: "1 Month Membership", catB: "300 SAR", catBPlus: "400 SAR", catA: "700 SAR" },
  { label: "3 Months Membership", catB: "600 SAR", catBPlus: "700 SAR", catA: "1,100 SAR" },
  { label: "6 Months Membership", catB: "800 SAR", catBPlus: "1,000 SAR", catA: "1,500 SAR" },
  { label: "12 Months Membership", catB: "1,300 SAR", catBPlus: "1,500 SAR", catA: "2,000 SAR" },
  { label: "Gym, Cardio & Free Weights", catB: true, catBPlus: true, catA: true },
  { label: "Swimming Pool, Hot & Cold Jacuzzi, Steam Room", catB: true, catBPlus: true, catA: true },
  { label: "CrossFit & Swedish Group Classes", catB: true, catBPlus: true, catA: true },
  { label: "Free Monthly Nutrition & Training Plan", catB: true, catBPlus: true, catA: true },
  { label: "Free Coach Guidance & Monthly InBody Scan", catB: true, catBPlus: true, catA: true },
  {
    label: "Included Branches",
    catB: "Al-Khaleej, Al-Shahabiyah, Al-Bandariyah",
    catBPlus: "Al-Noor, Al-Thuqba, Al-Hyper, Eastern Cities",
    catA: "Al-Shati Corniche, Dammam",
  },
];

const SMALL_PRINT_CARDS = [
  {
    num: "01",
    title: "OPEN 24 HOURS.",
    desc: "Flagship branches in Dammam, Al Khobar, Qatif, and Al-Ahsa operate 24 hours daily (closed Friday 1:00 AM–2:00 PM for weekly maintenance).",
  },
  {
    num: "02",
    title: "ONE-DAY PASS: 130 SAR.",
    desc: "Experience our training halls, pool, jacuzzi, steam room, and classes with a single-day pass at Category B+ branches for 130 SAR.",
  },
  {
    num: "03",
    title: "MEMBER MASSAGE PACKS.",
    desc: "Recovery massage sessions are available as an optional add-on for members: 1 session 115 SAR, 5 sessions 500 SAR, or 10 sessions 900 SAR.",
  },
];

function RollingText({ text }: { text: string }) {
  return (
    <span className={styles.rollMask}>
      <span className={styles.rollTrack}>
        <span className={styles.rollLine}>{text}</span>
        <span className={styles.rollLine} aria-hidden="true">
          {text}
        </span>
      </span>
    </span>
  );
}

export function PricingPageClient() {
  const prefersReduced = useReducedMotion();
  const [serviceTab, setServiceTab] = useState<ServiceTab>("memberships");
  const [duration, setDuration] = useState<DurationKey>("12m");
  const [selectedCity, setSelectedCity] = useState<CityKey>("all");
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);

  const cityBranches =
    selectedCity === "all"
      ? []
      : BRANCH_OPTIONS.filter((b) => b.city === selectedCity);

  const selectedBranch =
    BRANCH_OPTIONS.find((b) => b.id === selectedBranchId) ?? null;

  const activeDuration =
    DURATIONS.find((d) => d.key === duration) ?? DURATIONS[3];

  const handleCityChange = (city: CityKey) => {
    setSelectedCity(city);
    if (city === "all") {
      setSelectedBranchId(null);
    } else {
      const first = BRANCH_OPTIONS.find((b) => b.city === city);
      setSelectedBranchId(first ? first.id : null);
    }
  };

  return (
    <div className={styles.page}>
      {/* 1. Fitlee-style Dramatic Pricing Hero Banner */}
      <section className={styles.hero} aria-label="Power Gym Pricing Hero">
        {/* Top Frosted Nav Pills (non-sticky, identical to Home Hero) */}
        <nav className={styles.quickNav} aria-label="Quick navigation">
          {QUICK_NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`${styles.quickNavLink} ${
                item.href === "/pricing" ? styles.quickNavLinkActive : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Atmospheric Yellow Spotlight Beam */}
        <div className={styles.heroBeam} aria-hidden="true" />

        {/* Centered Stacked Display Title */}
        <div className={styles.heroTitleWrap}>
          <motion.h1
            className={styles.heroTitle}
            initial={prefersReduced ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.heroTitleTop}>TRAIN AT POWER GYM.</span>
            <span className={styles.heroTitleFade}>START FROM 300 SAR.</span>
          </motion.h1>
        </div>

        {/* Focal Athlete Portrait Blended into Obsidian Base */}
        <div className={styles.heroPortraitWrap} aria-hidden="true">
          <Image
            src="/images/powergym/trainers/01-hassan-alqaisoom-cover.jpg"
            alt="Power Gym IFBB Pro champion"
            width={1408}
            height={1760}
            priority
            className={styles.heroPortrait}
          />
          <div className={styles.heroPortraitFade} />
        </div>

        {/* Bottom Split Row: Subtitle Left + Yellow CTA Right */}
        <div className={styles.heroBottomRow}>
          <p className={styles.heroSubtext}>
            All-access halls across Dammam, Al Khobar, Al-Ahsa &amp; Qatif.
            Pool, jacuzzi, steam room, CrossFit, classes &amp; monthly InBody included.
          </p>
          <a href="#plans" className={styles.heroCtaBtn}>
            <RollingText text="See the passes" />
            <ArrowRight size={17} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 2. Pick Your Plan (Fitlee Pass Cards + Cascading Branch Filter) */}
      <section id="plans" className={styles.plansSection} aria-label="Membership plans">
        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>MEMBERSHIP</span>
          <h2 className={styles.sectionTitle}>PICK YOUR PLAN.</h2>
          <p className={styles.sectionSubtext}>
            Three branch categories with full training, pool, recovery, and monthly coaching plans included.
          </p>
        </div>

        {/* Interactive Controls: City -> Branch + Service Tabs + Duration Toggle */}
        <div className={styles.controlsStack}>
          <div className={styles.controlRow} role="group" aria-label="Filter by city">
            {CITY_OPTIONS.map((c) => (
              <button
                key={c.key}
                type="button"
                aria-pressed={selectedCity === c.key}
                className={`${styles.pillBtn} ${
                  selectedCity === c.key ? styles.pillBtnActive : ""
                }`}
                onClick={() => handleCityChange(c.key)}
              >
                {c.label}
              </button>
            ))}
          </div>

          {cityBranches.length > 0 && (
            <div className={styles.branchRowWrap}>
              <div className={styles.controlRow} role="group" aria-label="Filter by branch">
                {cityBranches.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={selectedBranchId === b.id}
                    className={`${styles.branchBtn} ${
                      selectedBranchId === b.id ? styles.branchBtnActive : ""
                    }`}
                    onClick={() => setSelectedBranchId(b.id)}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
              {selectedBranch && (
                <p className={styles.branchHoursNote}>
                  <strong>{selectedBranch.name}</strong> — {selectedBranch.hours}
                </p>
              )}
            </div>
          )}

          {/* Service Tabs */}
          <div className={styles.segmentedTabs} role="tablist" aria-label="Service type">
            {(
              [
                { key: "memberships", label: "Memberships" },
                { key: "massage", label: "Massage" },
                { key: "daypass", label: "One-Day Pass" },
              ] as const
            ).map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={serviceTab === t.key}
                className={`${styles.segTab} ${
                  serviceTab === t.key ? styles.segTabActive : ""
                }`}
                onClick={() => setServiceTab(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* 4-Duration Selector for Memberships */}
          {serviceTab === "memberships" && (
            <div className={styles.controlRow} role="group" aria-label="Billing duration">
              {DURATIONS.map((d) => (
                <button
                  key={d.key}
                  type="button"
                  aria-pressed={duration === d.key}
                  className={`${styles.pillBtn} ${
                    duration === d.key ? styles.pillBtnActive : ""
                  }`}
                  onClick={() => setDuration(d.key)}
                >
                  <span>{d.label}</span>
                  {d.tag && <span className={styles.saveTag}>{d.tag}</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Pass Cards Grid */}
        {serviceTab === "memberships" && (
          <div className={styles.passesGrid}>
            {MEMBERSHIP_PASSES.map((pass) => {
              const isMatch =
                selectedBranch?.planId !== undefined &&
                selectedBranch.planId === pass.id;
              const isDimmed =
                selectedBranch?.planId !== undefined &&
                selectedBranch.planId !== pass.id;

              return (
                <article
                  key={pass.id}
                  className={`${styles.passCard} ${
                    pass.featured ? styles.passCardFeatured : ""
                  } ${isMatch ? styles.passCardMatched : ""} ${
                    isDimmed ? styles.passCardDimmed : ""
                  }`}
                >
                  <div className={styles.passTopMeta}>
                    <span className={styles.passCode}>
                      POWER GYM PASS · {pass.passNum}
                    </span>
                    <span
                      className={`${styles.passBadge} ${
                        pass.featured || isMatch ? styles.passBadgeYellow : ""
                      }`}
                    >
                      {(pass.featured || isMatch) && (
                        <Star size={11} fill="currentColor" aria-hidden="true" />
                      )}
                      <span>
                        {isMatch
                          ? `Matches: ${selectedBranch?.name}`
                          : pass.tierTag}
                      </span>
                    </span>
                  </div>

                  <div className={styles.passHeader}>
                    <h3 className={styles.passName}>{pass.title}</h3>
                    <p className={styles.passSub}>{pass.subtitle}</p>
                  </div>

                  <ul className={styles.passList}>
                    {SHARED_FEATURES.map((feat) => (
                      <li key={feat} className={styles.passListItem}>
                        <Check
                          size={15}
                          strokeWidth={2.6}
                          className={styles.passCheck}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={styles.passFooter}>
                    <div className={styles.passPriceRow}>
                      <span className={styles.passPriceNum}>
                        {pass.prices[duration].toLocaleString("en-US")}
                      </span>
                      <span className={styles.passPriceUnit}>
                        SAR {activeDuration.unit}
                      </span>
                    </div>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.passCta} ${
                        pass.featured || isMatch ? styles.passCtaYellow : ""
                      }`}
                    >
                      <RollingText text={pass.cta} />
                      <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {serviceTab === "massage" && (
          <div className={styles.passesGrid}>
            {MASSAGE_PASSES.map((pass) => (
              <article
                key={pass.id}
                className={`${styles.passCard} ${
                  pass.featured ? styles.passCardFeatured : ""
                }`}
              >
                <div className={styles.passTopMeta}>
                  <span className={styles.passCode}>
                    MASSAGE PACK · {pass.passNum}
                  </span>
                  <span
                    className={`${styles.passBadge} ${
                      pass.featured ? styles.passBadgeYellow : ""
                    }`}
                  >
                    {pass.featured && (
                      <Star size={11} fill="currentColor" aria-hidden="true" />
                    )}
                    <span>{pass.tierTag}</span>
                  </span>
                </div>
                <div className={styles.passHeader}>
                  <h3 className={styles.passName}>{pass.title}</h3>
                  <p className={styles.passSub}>{pass.subtitle}</p>
                </div>
                <ul className={styles.passList}>
                  {pass.features.map((feat) => (
                    <li key={feat} className={styles.passListItem}>
                      <Check
                        size={15}
                        strokeWidth={2.6}
                        className={styles.passCheck}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className={styles.passFooter}>
                  <div className={styles.passPriceRow}>
                    <span className={styles.passPriceNum}>{pass.price}</span>
                    <span className={styles.passPriceUnit}>SAR {pass.unit}</span>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.passCta} ${
                      pass.featured ? styles.passCtaYellow : ""
                    }`}
                  >
                    <RollingText text="Book via WhatsApp" />
                    <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {serviceTab === "daypass" && (
          <div className={styles.singlePassWrap}>
            <article className={`${styles.passCard} ${styles.passCardFeatured}`}>
              <div className={styles.passTopMeta}>
                <span className={styles.passCode}>SINGLE VISIT · DAY PASS</span>
                <span className={`${styles.passBadge} ${styles.passBadgeYellow}`}>
                  Category B+ Branches
                </span>
              </div>
              <div className={styles.passHeader}>
                <h3 className={styles.passName}>ONE-DAY PASS</h3>
                <p className={styles.passSub}>
                  Try Power Gym for a full day before choosing a membership.
                </p>
              </div>
              <ul className={styles.passList}>
                {SHARED_FEATURES.slice(0, 3).map((feat) => (
                  <li key={feat} className={styles.passListItem}>
                    <Check
                      size={15}
                      strokeWidth={2.6}
                      className={styles.passCheck}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <div className={styles.passFooter}>
                <div className={styles.passPriceRow}>
                  <span className={styles.passPriceNum}>130</span>
                  <span className={styles.passPriceUnit}>SAR / 1 day</span>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.passCta} ${styles.passCtaYellow}`}
                >
                  <RollingText text="Get One-Day Pass" />
                  <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        )}
      </section>

      {/* 3. Side by Side Comparison Matrix (Fitlee exact table) */}
      <section className={styles.compareSection} aria-label="Side by side comparison">
        <div className={styles.sectionHeaderLeft}>
          <span className={styles.eyebrow}>COMPARE</span>
          <h2 className={styles.sectionTitleLeft}>SIDE BY SIDE.</h2>
          <p className={styles.sectionSubtextLeft}>
            Not sure which category fits your nearest branch? Compare all three tiers below.
          </p>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.compareTable}>
            <thead>
              <tr>
                <th scope="col" className={styles.colFeature}>Feature</th>
                <th scope="col">Category B</th>
                <th scope="col" className={styles.colHighlight}>Category B+</th>
                <th scope="col">Category A</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className={styles.rowLabel}>{row.label}</th>
                  {[row.catB, row.catBPlus, row.catA].map((val, idx) => (
                    <td
                      key={idx}
                      className={idx === 1 ? styles.colHighlightCell : undefined}
                    >
                      {val === true ? (
                        <Check
                          size={18}
                          strokeWidth={2.5}
                          className={styles.tableCheck}
                          aria-label="Included"
                        />
                      ) : (
                        val
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. The Small Print / Key Facts (3-Column Bordered Strip like Fitlee) */}
      <section className={styles.smallPrintSection} aria-label="Membership details">
        <div className={styles.sectionHeaderLeft}>
          <span className={styles.eyebrow}>GOOD TO KNOW</span>
          <h2 className={styles.sectionTitleLeft}>THE DETAILS.</h2>
        </div>

        <div className={styles.smallPrintGrid}>
          {SMALL_PRINT_CARDS.map((card) => (
            <div key={card.num} className={styles.smallPrintCard}>
              <span className={styles.smallPrintNum}>{card.num}</span>
              <h3 className={styles.smallPrintTitle}>{card.title}</h3>
              <p className={styles.smallPrintDesc}>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Shared Real Power Gym FAQ */}
      <FaqSection />

      {/* 6. Shared Fitlee-style Full-Bleed Footer */}
      <Footer />
    </div>
  );
}
