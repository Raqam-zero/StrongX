"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Plus, X } from "lucide-react";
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

type DurationKey = "1m" | "3m" | "6m" | "12m";

const DURATIONS: { key: DurationKey; label: string; unit: string }[] = [
  { key: "1m", label: "1M", unit: "/ 1 mo" },
  { key: "3m", label: "3M", unit: "/ 3 mos" },
  { key: "6m", label: "6M", unit: "/ 6 mos" },
  { key: "12m", label: "12M", unit: "/ year" },
];

const PASS_FEATURES = [
  "Gym, cardio & free weights",
  "Pool, hot & cold jacuzzi, steam room",
  "CrossFit & Swedish group classes",
  "Free nutrition, training plan & InBody",
];

const MEMBERSHIP_PASSES = [
  {
    id: "category-b",
    passNum: "01",
    tierTag: "MEMBER",
    title: "CATEGORY B",
    subtitle: "Al-Khaleej, Al-Shahabiyah, Al-Bandariyah",
    prices: { "1m": 300, "3m": 600, "6m": 800, "12m": 1300 },
    cta: "GET STARTED",
    featured: false,
  },
  {
    id: "category-b-plus",
    passNum: "02",
    tierTag: "★ MOST POPULAR",
    title: "CATEGORY B+",
    subtitle: "Al-Noor, Al-Thuqba, Al-Hyper, Eastern Cities",
    prices: { "1m": 400, "3m": 700, "6m": 1000, "12m": 1500 },
    cta: "JOIN CATEGORY B+",
    featured: true,
  },
  {
    id: "category-a",
    passNum: "03",
    tierTag: "FLAGSHIP",
    title: "CATEGORY A",
    subtitle: "Al-Shati Corniche, Dammam",
    prices: { "1m": 700, "3m": 1100, "6m": 1500, "12m": 2000 },
    cta: "JOIN CATEGORY A",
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
  { label: "Gym, cardio & free weights", catB: true, catBPlus: true, catA: true },
  { label: "Swimming pool, hot & cold jacuzzi, steam", catB: true, catBPlus: true, catA: true },
  { label: "CrossFit & Swedish group classes", catB: true, catBPlus: true, catA: true },
  { label: "Free monthly nutrition & training plan", catB: true, catBPlus: true, catA: true },
  { label: "Free coach guidance & monthly InBody", catB: true, catBPlus: true, catA: true },
];

const SMALL_PRINT_ROWS = [
  {
    headline: "OPEN 24 HOURS.",
    note: "Flagship branches in Dammam, Al Khobar, Qatif & Al-Ahsa (closed Fri 1:00 AM–2:00 PM for maintenance).",
  },
  {
    headline: "ONE-DAY PASS 130 SAR.",
    note: "Try any Category B+ branch for a full day before committing to a membership.",
  },
  {
    headline: "MASSAGE FROM 115 SAR.",
    note: "For members: 1 session 115 SAR · 5 sessions 500 SAR · 10 sessions 900 SAR.",
  },
];

const PRICING_FAQS = [
  {
    q: "HOW MUCH IS A MEMBERSHIP?",
    a: "Category A: 1 year 2,000 SAR / 6 months 1,500 SAR / 3 months 1,100 SAR / 1 month 700 SAR. Category B+: 1,500 / 1,000 / 700 / 400 SAR. Category B: 1,300 / 800 / 600 / 300 SAR.",
  },
  {
    q: "CAN I TRY THE GYM FOR ONE DAY?",
    a: "Yes, a one-day pass at Category B+ branches is 130 SAR.",
  },
  {
    q: "WHAT IS INCLUDED IN MY MEMBERSHIP?",
    a: "A free monthly nutrition plan, a free monthly training plan, free coach guidance and a free monthly InBody scan, plus the pool, jacuzzi, steam room, CrossFit and Swedish classes.",
  },
  {
    q: "HOW MUCH IS A MASSAGE SESSION?",
    a: "For members: 1 session 115 SAR, 5 sessions 500 SAR, 10 sessions 900 SAR.",
  },
  {
    q: "WHICH BRANCHES ARE OPEN 24 HOURS?",
    a: "Al-Shati Corniche and Al-Noor in Dammam, Al-Thuqba in Al Khobar, Qatif, and Al-Shahabiyah, Al-Bandariyah and Al-Hyper in Al-Ahsa are open 24 hours, except Friday from 1:00 AM to 2:00 PM for maintenance.",
  },
];

function TicketBarcode({ light }: { light?: boolean }) {
  const widths = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3, 1, 2, 1, 2, 3, 1, 2];
  let x = 0;
  return (
    <svg
      width="94"
      height="34"
      viewBox="0 0 94 34"
      fill="none"
      className={styles.barcode}
      aria-hidden="true"
    >
      {widths.map((w, idx) => {
        const rx = x;
        x += w + 2;
        return (
          <rect
            key={idx}
            x={rx}
            y={0}
            width={w}
            height={34}
            fill={light ? "rgba(7, 7, 8, 0.72)" : "rgba(255, 255, 255, 0.55)"}
          />
        );
      })}
    </svg>
  );
}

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
  const [duration, setDuration] = useState<DurationKey>("1m");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeDuration =
    DURATIONS.find((d) => d.key === duration) ?? DURATIONS[0];

  return (
    <div className={styles.page}>
      {/* 1. Dramatic Fitlee Hero Banner with Yellow Spotlight */}
      <section className={styles.hero} aria-label="Power Gym Pricing Hero">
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

        <div className={styles.heroBeam} aria-hidden="true" />

        <div className={styles.heroTitleWrap}>
          <motion.h1
            className={styles.heroTitle}
            initial={prefersReduced ? false : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.heroTitleTop}>TRAIN AT POWER GYM.</span>
            <span className={styles.heroTitleFade}>START FROM 300 SAR.</span>
          </motion.h1>
        </div>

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

        <div className={styles.heroBottomRow}>
          <p className={styles.heroSubtext}>
            All-access halls across Dammam, Al Khobar, Al-Ahsa &amp; Qatif.
            Pool, jacuzzi, steam room, CrossFit &amp; monthly InBody included.
          </p>
          <a href="#plans" className={styles.heroCtaBtn}>
            <RollingText text="SEE THE PASSES" />
            <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 2. PICK YOUR PLAN — Fitlee Boarding-Pass Ticket Cards */}
      <section id="plans" className={styles.plansSection} aria-label="Membership plans">
        <div className={styles.plansHeader}>
          <div className={styles.plansHeaderLeft}>
            <span className={styles.eyebrowPill}>MEMBERSHIP</span>
            <h2 className={styles.sectionTitle}>PICK YOUR PLAN.</h2>
          </div>

          <div className={styles.plansHeaderRight}>
            <p className={styles.headerNote}>
              Three branch categories. Every pass includes full facility access,
              nutrition &amp; training plans, and monthly InBody.
            </p>
            <div className={styles.durationSwitch} role="group" aria-label="Membership duration">
              {DURATIONS.map((d) => (
                <button
                  key={d.key}
                  type="button"
                  aria-pressed={duration === d.key}
                  className={`${styles.durBtn} ${
                    duration === d.key ? styles.durBtnActive : ""
                  }`}
                  onClick={() => setDuration(d.key)}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.ticketsGrid}>
          {MEMBERSHIP_PASSES.map((pass) => (
            <article
              key={pass.id}
              className={`${styles.ticketCard} ${
                pass.featured ? styles.ticketCardFeatured : ""
              }`}
            >
              {/* Top Section of Pass */}
              <div className={styles.ticketTop}>
                <div className={styles.ticketMetaRow}>
                  <span className={styles.ticketCode}>
                    POWER GYM PASS · {pass.passNum}
                  </span>
                  <span className={styles.ticketTierTag}>{pass.tierTag}</span>
                </div>

                <div className={styles.ticketTitleBlock}>
                  <h3 className={styles.ticketName}>{pass.title}</h3>
                  <p className={styles.ticketSub}>{pass.subtitle}</p>
                </div>

                <ul className={styles.ticketList}>
                  {PASS_FEATURES.map((feat) => (
                    <li key={feat} className={styles.ticketListItem}>
                      <Check
                        size={14}
                        strokeWidth={2.8}
                        className={styles.ticketCheck}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Perforated Tear Line with Left & Right Ticket Notches */}
              <div className={styles.ticketTearRow} aria-hidden="true">
                <span className={styles.notchLeft} />
                <span className={styles.tearDashed} />
                <span className={styles.notchRight} />
              </div>

              {/* Bottom Stub: Huge Price + Barcode + Full-Width CTA */}
              <div className={styles.ticketBottom}>
                <div className={styles.ticketPriceRow}>
                  <div className={styles.priceGroup}>
                    <span className={styles.priceCurrency}>SAR</span>
                    <span className={styles.priceNum}>
                      {pass.prices[duration].toLocaleString("en-US")}
                    </span>
                    <span className={styles.priceUnit}>
                      {activeDuration.unit}
                    </span>
                  </div>
                  <TicketBarcode light={pass.featured} />
                </div>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.ticketCta} ${
                    pass.featured ? styles.ticketCtaDark : styles.ticketCtaYellow
                  }`}
                >
                  <RollingText text={pass.cta} />
                  <ArrowRight size={15} strokeWidth={2.5} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. SIDE BY SIDE — Clean Borderless Fitlee Comparison Table */}
      <section className={styles.compareSection} aria-label="Side by side comparison">
        <div className={styles.splitHeader}>
          <h2 className={styles.sectionTitle}>SIDE BY SIDE.</h2>
          <p className={styles.headerNote}>
            Not sure which category fits your nearest branch? Category B+ is our
            most popular tier across Dammam, Al Khobar &amp; Al-Ahsa.
          </p>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.compareTable}>
            <thead>
              <tr>
                <th scope="col" className={styles.emptyCol} />
                <th scope="col" className={styles.tierTh}>CATEGORY B</th>
                <th scope="col" className={styles.tierThFeatured}>CATEGORY B+</th>
                <th scope="col" className={styles.tierTh}>CATEGORY A</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.label}>
                  <th scope="row" className={styles.rowLabel}>{row.label}</th>
                  {[row.catB, row.catBPlus, row.catA].map((val, idx) => (
                    <td
                      key={idx}
                      className={
                        idx === 1 ? styles.tdFeatured : styles.tdStandard
                      }
                    >
                      {val === true ? (
                        <Check
                          size={16}
                          strokeWidth={2.6}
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

      {/* 4. THE SMALL PRINT — Huge Full-Width Typographic Rows */}
      <section className={styles.smallPrintSection} aria-label="The small print">
        <div className={styles.smallPrintRow}>
          <h2 className={styles.smallPrintBig}>THE SMALL PRINT.</h2>
          <p className={styles.smallPrintNote}>
            We made it big, so nobody misses it.
          </p>
        </div>
        {SMALL_PRINT_ROWS.map((item) => (
          <div key={item.headline} className={styles.smallPrintRow}>
            <h3 className={styles.smallPrintBig}>{item.headline}</h3>
            <p className={styles.smallPrintNote}>{item.note}</p>
          </div>
        ))}
      </section>

      {/* 5. BEFORE YOU PAY — 2-Column Fitlee Dark Accordion */}
      <section className={styles.faqSection} aria-label="Before you pay">
        <div className={styles.faqLeft}>
          <h2 className={styles.faqTitle}>
            BEFORE
            <br />
            YOU PAY.
          </h2>
        </div>

        <div className={styles.faqRight}>
          {PRICING_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className={styles.faqCard}>
                <button
                  type="button"
                  className={styles.faqTrigger}
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                >
                  <span className={styles.faqQuestion}>{item.q}</span>
                  <span
                    className={`${styles.faqCircle} ${
                      isOpen ? styles.faqCircleOpen : ""
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <X size={16} strokeWidth={2.6} />
                    ) : (
                      <Plus size={16} strokeWidth={2.6} />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className={styles.faqAnswerWrap}
                    >
                      <p className={styles.faqAnswer}>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Dramatic Bottom Spotlight CTA Banner */}
      <section className={styles.bottomCta} aria-label="Join Power Gym">
        <div className={styles.bottomBeam} aria-hidden="true" />
        <div className={styles.bottomCtaInner}>
          <span className={styles.bottomBadge}>
            EASTERN PROVINCE · 10 BRANCHES
          </span>
          <h2 className={styles.bottomHeading}>
            SHOW UP ONCE.
            <br />
            WE&apos;LL DO THE REST.
          </h2>
          <p className={styles.bottomSub}>
            Walk in, tour the hall, and train with our champions across Dammam,
            Al Khobar, Al-Ahsa &amp; Qatif.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.heroCtaBtn}
          >
            <RollingText text="JOIN NOW ON WHATSAPP" />
            <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 7. Shared Fitlee-exact Footer */}
      <Footer />
    </div>
  );
}
