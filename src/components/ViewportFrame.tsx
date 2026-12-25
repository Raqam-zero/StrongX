"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { StrongXLogo } from "./StrongXLogo";
import styles from "./ViewportFrame.module.css";

const WHATSAPP_URL = "https://wa.me/966544477777";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact-us" },
];

const SERVICE_LINKS = [
  { label: "Gym", href: "/gym" },
  { label: "Aerobics", href: "/yoga" },
  { label: "CrossFit", href: "/kickfit" },
  { label: "Group X", href: "/group-x" },
  { label: "Swimming", href: "/swimming" },
];

function CornerFillet({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${styles.cornerSvg} ${className ?? ""}`}
      aria-hidden="true"
    >
      <path d="M0 0L0 20C0 8.95431 8.95431 0 20 0L0 0Z" fill="currentColor" />
    </svg>
  );
}

function LogoWing() {
  return (
    <svg
      viewBox="0 0 56 74"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.logoWingSvg}
      aria-hidden="true"
    >
      <path
        d="M0 0H56V14H44C35 14 29 19 26 27L16 60C13 69 7 74 0 74V0Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MenuWing() {
  return (
    <svg
      viewBox="0 0 52 74"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.menuWingSvg}
      aria-hidden="true"
    >
      <path
        d="M52 0H0V14H10C19 14 25 19 28 27L38 60C41 69 46 74 52 74V0Z"
        fill="currentColor"
      />
    </svg>
  );
}

function CtaWing() {
  return (
    <svg
      viewBox="0 0 60 80"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.ctaWingSvg}
      aria-hidden="true"
    >
      <path
        d="M60 0H42C33 0 27 5 24 14L14 52C11 61 6 66 0 66V80H60V0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ViewportFrame() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // Lock body scroll while menu is open
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  const sweepEase = [0.76, 0, 0.24, 1] as const;

  return (
    <div className={styles.frameRoot} data-component="viewport-frame">
      {/* 4 Fixed Viewport Bezel Edges */}
      <div className={styles.edgeTop} aria-hidden="true" />
      <div className={styles.edgeBottom} aria-hidden="true" />
      <div className={styles.edgeLeft} aria-hidden="true" />
      <div className={styles.edgeRight} aria-hidden="true" />

      {/* Bottom-left inner rounded corner */}
      <CornerFillet className={styles.viewportCornerBL} />

      {/* Top-Left Logo Notch with continuous curved wing */}
      <div className={styles.logoNotchWrap}>
        <Link
          href="/"
          className={styles.logoNotch}
          aria-label="Power Gym Home"
          onClick={() => setMenuOpen(false)}
        >
          <span className={styles.logoInner}>
            <StrongXLogo compact variant="black" />
          </span>
        </Link>
        <LogoWing />
        <CornerFillet className={styles.logoCornerBottom} />
      </div>

      {/* Top-Right Menu Toggle Notch with continuous curved wing */}
      <div className={styles.menuNotchWrap}>
        <MenuWing />
        <button
          type="button"
          className={`${styles.menuToggleBtn} ${
            menuOpen ? styles.menuToggleBtnOpen : ""
          }`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="powergym-fullscreen-menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className={styles.hamburgerLineTop} aria-hidden="true" />
          <span className={styles.hamburgerLineBottom} aria-hidden="true" />
        </button>
        <CornerFillet className={styles.menuCornerBottom} />
      </div>

      {/* Bottom-Right Fixed CTA Notch hugging the slanted Join Now button */}
      <div className={styles.ctaNotchWrap}>
        <CornerFillet className={styles.ctaCornerTop} />
        <CtaWing />
        <div className={styles.ctaNotch}>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaBtn}
          >
            <span className={styles.ctaBtnLabel}>
              <span>Join Now</span>
              <ArrowUpRight size={16} strokeWidth={2.5} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      {/* Full-Screen Layered Slide-Out Navigation Menu */}
      <AnimatePresence>
        {menuOpen && (
          <div
            id="powergym-fullscreen-menu"
            className={styles.menuOverlayRoot}
            role="dialog"
            aria-modal="true"
            aria-label="Power Gym navigation menu"
          >
            {/* Layered sweep backgrounds matching Fightness 3-layer transition */}
            <motion.div
              className={styles.menuSweepLayer3}
              initial={prefersReduced ? { opacity: 0 } : { x: "-100%" }}
              animate={prefersReduced ? { opacity: 1 } : { x: "0%" }}
              exit={prefersReduced ? { opacity: 0 } : { x: "-100%" }}
              transition={{ duration: 0.45, ease: sweepEase }}
              aria-hidden="true"
            />
            <motion.div
              className={styles.menuSweepLayer2}
              initial={prefersReduced ? { opacity: 0 } : { x: "-100%" }}
              animate={prefersReduced ? { opacity: 1 } : { x: "0%" }}
              exit={prefersReduced ? { opacity: 0 } : { x: "-100%" }}
              transition={{ duration: 0.48, delay: 0.06, ease: sweepEase }}
              aria-hidden="true"
            />
            <motion.nav
              className={styles.menuSweepLayer1}
              initial={prefersReduced ? { opacity: 0 } : { x: "-100%" }}
              animate={prefersReduced ? { opacity: 1 } : { x: "0%" }}
              exit={prefersReduced ? { opacity: 0 } : { x: "-100%" }}
              transition={{ duration: 0.52, delay: 0.12, ease: sweepEase }}
              aria-label="Main navigation"
            >
              <div className={styles.menuInner}>
                <ul className={styles.menuNavList}>
                  {NAV_LINKS.slice(0, 2).map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`${styles.menuNavLink} ${
                          pathname === item.href ? styles.menuNavLinkActive : ""
                        }`}
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}

                  <li>
                    <Link
                      href="/gym"
                      className={`${styles.menuNavLink} ${
                        SERVICE_LINKS.some((s) => s.href === pathname)
                          ? styles.menuNavLinkActive
                          : ""
                      }`}
                      onClick={() => setMenuOpen(false)}
                    >
                      Services
                    </Link>
                    <div className={styles.menuServicesRow}>
                      {SERVICE_LINKS.map((svc) => (
                        <Link
                          key={svc.href}
                          href={svc.href}
                          className={styles.menuServiceChip}
                          onClick={() => setMenuOpen(false)}
                        >
                          {svc.label}
                        </Link>
                      ))}
                    </div>
                  </li>

                  {NAV_LINKS.slice(2).map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`${styles.menuNavLink} ${
                          pathname === item.href ? styles.menuNavLinkActive : ""
                        }`}
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className={styles.menuMetaCol}>
                  <div className={styles.menuMetaBlock}>
                    <span className={styles.menuMetaLabel}>Opening Hours</span>
                    <span className={styles.menuMetaValue}>
                      Open 24 Hours · Flagship Branches
                      <br />
                      Closed Fri 1:00 AM–2:00 PM for maintenance
                    </span>
                  </div>

                  <div className={styles.menuMetaBlock}>
                    <span className={styles.menuMetaLabel}>Contact</span>
                    <a
                      href="tel:+966544477777"
                      className={`${styles.menuMetaValue} ${styles.menuMetaLink}`}
                    >
                      +966 54 447 7777
                    </a>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.menuMetaValue} ${styles.menuMetaLink}`}
                    >
                      WhatsApp Support
                    </a>
                  </div>

                  <div className={styles.menuMetaBlock}>
                    <span className={styles.menuMetaLabel}>Follow Us</span>
                    <div className={styles.menuSocialRow}>
                      <a
                        href="https://www.instagram.com/powergym.sa/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.menuSocialLink}
                      >
                        Instagram
                      </a>
                      <a
                        href="https://www.facebook.com/PowerGym.sa/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.menuSocialLink}
                      >
                        Facebook
                      </a>
                      <a
                        href="https://www.youtube.com/@PowerGym_sa"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.menuSocialLink}
                      >
                        YouTube
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
