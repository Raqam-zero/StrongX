"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./Footer.module.css";

const WHATSAPP_URL = "https://wa.me/966544477777";

const EXPLORE_LINKS = [
  { label: "Services", href: "/#our-services" },
  { label: "Gym", href: "/gym" },
  { label: "About", href: "/about-us" },
  { label: "Trainers", href: "/trainers" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Branches", href: "/#branches" },
  { label: "Contact", href: "/contact-us" },
];

const SOCIAL_CARDS = [
  {
    platform: "Instagram",
    handle: "@powergym.sa",
    href: "https://www.instagram.com/powergym.sa/",
  },
  {
    platform: "Facebook",
    handle: "/PowerGym.sa",
    href: "https://www.facebook.com/PowerGym.sa/",
  },
  {
    platform: "YouTube",
    handle: "@PowerGym_sa",
    href: "https://www.youtube.com/@PowerGym_sa",
  },
  {
    platform: "WhatsApp",
    handle: "+966 54 447 7777",
    href: WHATSAPP_URL,
  },
];

const SUPPORT_LINKS = [
  { label: "Terms of service", href: "/support/terms-of-service" },
  { label: "Privacy policy", href: "/support/privacy-policy" },
  { label: "Refund policy", href: "/support/refund-policy" },
];

function RollingLabel({ text }: { text: string }) {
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

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Fitlee Row 1: Bold CTA Headline + Rolling Action Button */}
        <div className={styles.ctaRow}>
          <h2 className={styles.ctaHeading}>
            START YOUR JOURNEY AT POWER GYM.
          </h2>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaBtn}
          >
            <RollingLabel text="Join Now" />
            <ArrowUpRight size={18} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>

        {/* Fitlee Row 2: 3 Structured Columns — Explore | Visit | Hours */}
        <div className={styles.infoGrid}>
          <div className={styles.col}>
            <h3 className={styles.colHeading}>Explore</h3>
            <ul className={styles.linkList}>
              {EXPLORE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={styles.rollingLink}>
                    <RollingLabel text={item.label} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colHeading}>Visit</h3>
            <ul className={styles.linkList}>
              <li>
                <span className={styles.staticLine}>Eastern Province</span>
              </li>
              <li>
                <span className={styles.staticLine}>
                  Dammam · Al Khobar · Al-Ahsa · Qatif
                </span>
              </li>
              <li>
                <a href="tel:+966544477777" className={styles.rollingLink}>
                  <RollingLabel text="+966 54 447 7777" />
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.rollingLink}
                >
                  <RollingLabel text="WhatsApp Support" />
                </a>
              </li>
            </ul>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colHeading}>Hours</h3>
            <div className={styles.hoursBlock}>
              <p className={styles.hoursLine}>
                Flagship branches open 24 hours daily.
              </p>
              <p className={styles.hoursLineMuted}>
                Closed Fri 1:00 AM – 2:00 PM for maintenance.
              </p>
              <p className={styles.hoursLineMuted}>
                Al-Khaleej &amp; Ibn Khaldun: Sat–Thu 7:00 AM – 12:00 AM, Fri
                2:00 PM – 12:00 AM.
              </p>
            </div>
          </div>
        </div>

        {/* Fitlee Row 3: Social Strip Cards */}
        <div className={styles.socialGrid}>
          {SOCIAL_CARDS.map((card) => (
            <a
              key={card.platform}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialCard}
            >
              <div className={styles.socialCardTop}>
                <span className={styles.socialPlatform}>
                  <RollingLabel text={card.platform} />
                </span>
                <ArrowUpRight
                  size={16}
                  className={styles.socialArrow}
                  aria-hidden="true"
                />
              </div>
              <span className={styles.socialHandle}>{card.handle}</span>
            </a>
          ))}
        </div>

        {/* Fitlee Row 4: Full-Width Giant Display Wordmark */}
        <div className={styles.wordmarkRow} aria-hidden="true">
          <span className={styles.wordmark}>POWER GYM</span>
        </div>

        {/* Fitlee Row 5: Legal & Raqam Zero Credit */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © 2026 Power Gym — صالة القوة الرياضية. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            {SUPPORT_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className={styles.legalLink}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <p className={styles.credit}>
            Created by{" "}
            <a
              href="https://raqamzero.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.creditLink}
            >
              Raqam Zero
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
