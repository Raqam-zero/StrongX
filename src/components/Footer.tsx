"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import styles from "./Footer.module.css";

const WHATSAPP_URL = "https://wa.me/966544477777";

const EXPLORE_LINKS = [
  { label: "Services", href: "/#our-services" },
  { label: "Schedule", href: "/schedule" },
  { label: "Gym", href: "/gym" },
  { label: "About", href: "/about-us" },
  { label: "Trainers", href: "/trainers" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Branches", href: "/#branches" },
  { label: "Contact", href: "/contact-us" },
];

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

const SOCIAL_BOXES = [
  {
    platform: "Instagram",
    handle: "@powergym.sa",
    href: "https://www.instagram.com/powergym.sa/",
    icon: <InstagramIcon />,
  },
  {
    platform: "Facebook",
    handle: "/PowerGym.sa",
    href: "https://www.facebook.com/PowerGym.sa/",
    icon: <FacebookIcon />,
  },
  {
    platform: "YouTube",
    handle: "@PowerGym_sa",
    href: "https://www.youtube.com/@PowerGym_sa",
    icon: <YouTubeIcon />,
  },
  {
    platform: "WhatsApp",
    handle: "+966 54 447 7777",
    href: WHATSAPP_URL,
    icon: <MessageCircle size={18} strokeWidth={1.8} aria-hidden="true" />,
  },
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
      {/* Row 1: Fitlee 3-Column Grid (CTA Left | Explore | Visit) */}
      <div className={styles.topGrid}>
        <div className={styles.ctaCell}>
          <h2 className={styles.ctaHeading}>
            START YOUR JOURNEY
            <br />
            AT POWER GYM.
          </h2>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaBtn}
          >
            <RollingLabel text="JOIN NOW" />
            <ArrowRight size={15} strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.navCell}>
          <h3 className={styles.cellLabel}>EXPLORE</h3>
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

        <div className={styles.navCell}>
          <h3 className={styles.cellLabel}>VISIT</h3>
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
      </div>

      {/* Row 2: Fitlee 6-Column Strip (Hours | 4 Square Social Boxes | Copyright & Credit) */}
      <div className={styles.bottomGrid}>
        <div className={styles.hoursCell}>
          <h3 className={styles.cellLabel}>HOURS</h3>
          <p className={styles.hoursText}>
            Flagship branches open 24 hours.
            <br />
            Closed Fri 1 AM–2 PM (maintenance).
            <br />
            Al-Khaleej &amp; Ibn Khaldun: Sat–Thu 7 AM–12 AM, Fri 2 PM–12 AM.
          </p>
        </div>

        {SOCIAL_BOXES.map((box) => (
          <a
            key={box.platform}
            href={box.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBox}
          >
            <div className={styles.socialBoxTop}>
              <span className={styles.socialIcon}>{box.icon}</span>
              <ArrowUpRight size={15} className={styles.socialArrow} aria-hidden="true" />
            </div>
            <div className={styles.socialBoxBottom}>
              <span className={styles.socialName}>
                <RollingLabel text={box.platform} />
              </span>
              <span className={styles.socialHandle}>{box.handle}</span>
            </div>
          </a>
        ))}

        <div className={styles.metaCell}>
          <p className={styles.copyright}>
            © 2026 POWER GYM. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <Link href="/support/privacy-policy" prefetch={false} className={styles.legalLink}>
              Privacy
            </Link>
            <Link href="/support/terms-of-service" prefetch={false} className={styles.legalLink}>
              Terms
            </Link>
            <Link href="/support/refund-policy" prefetch={false} className={styles.legalLink}>
              Refund
            </Link>
          </div>
          <a
            href="https://raqamzero.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.creditPill}
          >
            <span>Created by</span>
            <strong>Raqam Zero</strong>
          </a>
        </div>
      </div>
    </footer>
  );
}
