"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Phone, MessageCircle, MapPin } from "lucide-react";
import { StrongXLogo } from "./StrongXLogo";
import styles from "./Footer.module.css";

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

const TOP_PILL_LINKS = [
  { label: "ABOUT US", href: "/about-us" },
  { label: "SERVICES", href: "/#our-services" },
  { label: "TRAINERS", href: "/trainers" },
  { label: "PRICING", href: "/#pricing" },
  { label: "CONTACT US", href: "/contact-us" },
];

const SERVICE_LINKS = [
  { label: "Gym", href: "/gym" },
  { label: "Aerobics", href: "/yoga" },
  { label: "CrossFit", href: "/kickfit" },
  { label: "Group X", href: "/group-x" },
  { label: "Swimming", href: "/swimming" },
];

const SUPPORT_LINKS = [
  { label: "Terms of service", href: "/support/terms-of-service" },
  { label: "Privacy policy", href: "/support/privacy-policy" },
  { label: "Refund policy", href: "/support/refund-policy" },
];

export function Footer() {
  const prefersReduced = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Hyperfit-exact Top Row: Logo | Frosted Pill Nav Cluster | Split BACK TO TOP ↑ Button */}
        <motion.div
          className={styles.hyperTopBar}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link href="/" className={styles.logoLink} aria-label="Power Gym Home">
            <StrongXLogo />
          </Link>

          <nav className={styles.pillNav} aria-label="Footer quick links">
            {TOP_PILL_LINKS.map((item) => (
              <Link key={item.label} href={item.href} className={styles.pillLink}>
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className={styles.backToTopSplit}
            aria-label="Back to top"
          >
            <span className={styles.backToTopPill}>BACK TO TOP</span>
            <span className={styles.backToTopCircle} aria-hidden="true">
              <ArrowUp size={16} strokeWidth={2.5} />
            </span>
          </button>
        </motion.div>

        {/* Middle Info Row: Power Gym Mission + Contacts + Socials | Services & Resources */}
        <motion.div
          className={styles.middleGrid}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.brandCol}>
            <p className={styles.brandDesc}>
              Power Gym — صالة القوة الرياضية. Purposeful training halls across
              Dammam, Al Khobar, Al-Ahsa &amp; Qatif — 30 years of experience
              helping you build strength, recover better, and progress long term.
            </p>

            <div className={styles.contactBlock}>
              <a href="tel:+966544477777" className={styles.contactLine}>
                <Phone size={15} className={styles.contactIcon} aria-hidden="true" />
                <span>+966 54 447 7777</span>
              </a>
              <a
                href="https://wa.me/966544477777"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactLine}
              >
                <MessageCircle size={15} className={styles.contactIcon} aria-hidden="true" />
                <span>WhatsApp Support</span>
                <ArrowUpRight size={14} className={styles.extIcon} aria-hidden="true" />
              </a>
              <div className={styles.contactLineStatic}>
                <MapPin size={15} className={styles.contactIcon} aria-hidden="true" />
                <span>Eastern Province, Saudi Arabia · Open 24 Hours (Flagship)</span>
              </div>
            </div>

            <div className={styles.socialRow}>
              <a
                href="https://www.instagram.com/powergym.sa/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Power Gym on Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.facebook.com/PowerGym.sa/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Power Gym on Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://www.youtube.com/@PowerGym_sa"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Power Gym on YouTube"
              >
                <YouTubeIcon />
              </a>
            </div>
          </div>

          <div className={styles.navCols}>
            <div className={styles.col}>
              <h3 className={styles.colHeading}>Services</h3>
              <ul className={styles.linkList}>
                {SERVICE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.col}>
              <h3 className={styles.colHeading}>Resources</h3>
              <ul className={styles.linkList}>
                {SUPPORT_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} prefetch={false} className={styles.link}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Bottom Copyright & Agency Credit */}
        <div className={styles.bottomBar}>
          <p className={styles.credit}>
            Design &amp; Developed by{" "}
            <a
              href="https://raqamzero.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.creditLink}
            >
              Raqam Zero
            </a>
          </p>
          <p className={styles.copyright}>
            © 2026 POWER GYM — صالة القوة الرياضية. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
