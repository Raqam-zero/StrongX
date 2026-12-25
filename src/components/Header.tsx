"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Phone, MessageCircle, ChevronDown } from "lucide-react";
import { StrongXLogo } from "./StrongXLogo";
import { PrimaryButton } from "./PrimaryButton";
import styles from "./Header.module.css";

interface HeaderProps {
  variant: "hero" | "sticky";
}

const SERVICE_ITEMS = [
  { label: "Gym", href: "/gym" },
  { label: "Aerobics", href: "/yoga" },
  { label: "CrossFit", href: "/kickfit" },
  { label: "Group X", href: "/group-x" },
  { label: "Swimming", href: "/swimming" },
  { label: "Cardio", href: "/gym" },
  { label: "Jacuzzi", href: "/swimming" },
  { label: "Massage", href: "/contact-us" },
  { label: "InBody", href: "/gym" },
];

const DROPDOWN_SPRING = {
  type: "spring" as const,
  stiffness: 400,
  damping: 30,
  mass: 1,
};

const ICON_SPRING = {
  type: "spring" as const,
  stiffness: 500,
  damping: 60,
  mass: 1,
};

export function Header({ variant }: HeaderProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openServices = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseServices = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 120);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (variant !== "sticky") return;
    function onScroll() {
      setScrolled(window.scrollY >= 50);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [variant]);

  useEffect(() => {
    if (!servicesOpen) return;
    function handleOutside(e: MouseEvent) {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setServicesOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [servicesOpen]);

  useEffect(() => {
    if (variant !== "sticky") return;
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, variant]);

  const isHero = variant === "hero";
  const hideStickyDesktop = !isHero && !scrolled;

  return (
    <header
      className={`${styles.header} ${isHero ? styles.heroHeader : styles.stickyHeader} ${hideStickyDesktop ? styles.stickyDesktopHidden : ""}`}
      aria-hidden={hideStickyDesktop || undefined}
    >
      {/* Clipped decorative diagonal line for the 110px in-hero desktop header */}
      {isHero && (
        <div className={styles.desktopClipLayer} aria-hidden="true">
          <div className={styles.headerInner}>
            <div className={styles.logoSpacer} />
            <div className={styles.rightStackClip}>
              <div className={styles.diagonalLine} />
            </div>
          </div>
        </div>
      )}

      {/* Desktop Header (>= 1200px) */}
      <div className={styles.desktopBar}>
        <div
          className={`${styles.headerInner} ${!isHero ? styles.stickyInner : ""}`}
        >
          <Link
            href="/"
            aria-label="Power Gym logo"
            className={styles.logoLink}
          >
            <StrongXLogo compact={!isHero} />
          </Link>

          <div className={styles.rightStack}>
            {isHero && (
              <>
                <div className={styles.utilityBar}>
                  <div className={styles.utilityItem}>
                    <span className={styles.utilityIcon}>
                      <Clock size={18} strokeWidth={2} />
                    </span>
                    <span className={styles.utilityText}>
                      Open 24 Hours — flagship branches (Closed Fri 1:00 AM–2:00 PM)
                    </span>
                  </div>

                  <div className={styles.utilityContactGroup}>
                    <div className={styles.utilityItemPhone}>
                      <span className={styles.utilityIconSmall}>
                        <Phone size={17} strokeWidth={2} />
                      </span>
                      <a href="tel:+966544477777" className={styles.utilityLink}>
                        +966 54 447 7777
                      </a>
                    </div>
                    <div className={styles.utilityItem}>
                      <span className={styles.utilityIcon}>
                        <MessageCircle size={18} strokeWidth={2} />
                      </span>
                      <a
                        href="https://wa.me/966544477777"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.utilityLink}
                      >
                        WhatsApp Support
                      </a>
                    </div>
                  </div>
                </div>
                <div className={styles.horizontalLine} />
              </>
            )}

            <nav className={styles.navBar} aria-label="Main navigation">
              <div className={styles.navMenu}>
                <Link href="/" className={styles.navLink}>
                  Home
                </Link>
                <Link href="/about-us" className={styles.navLink}>
                  About us
                </Link>

                <div
                  className={styles.servicesWrap}
                  ref={servicesRef}
                  onMouseEnter={openServices}
                  onMouseLeave={scheduleCloseServices}
                  onBlur={(e) => {
                    if (
                      !servicesRef.current?.contains(e.relatedTarget as Node)
                    ) {
                      setServicesOpen(false);
                    }
                  }}
                >
                  <button
                    type="button"
                    className={styles.servicesTrigger}
                    onClick={() => setServicesOpen((prev) => !prev)}
                    onFocus={openServices}
                    aria-expanded={servicesOpen}
                    aria-haspopup="menu"
                  >
                    <span>Services</span>
                    <motion.span
                      className={styles.chevron}
                      animate={{ rotate: servicesOpen ? 180 : 0 }}
                      transition={ICON_SPRING}
                    >
                      <ChevronDown size={16} strokeWidth={2} />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <div className={styles.dropdownPositioner}>
                        <motion.div
                          role="menu"
                          className={styles.dropdownMenu}
                          initial={{ opacity: 0, scale: 0.9, y: -4 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9, y: -4 }}
                          transition={DROPDOWN_SPRING}
                        >
                          {SERVICE_ITEMS.map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              role="menuitem"
                              className={styles.dropdownItem}
                              onClick={() => setServicesOpen(false)}
                            >
                              {item.label}
                            </Link>
                          ))}
                        </motion.div>
                      </div>
                    )}
                  </AnimatePresence>
                </div>

                <Link href="/blog" className={styles.navLink}>
                  Blog
                </Link>
                <Link href="/contact-us" className={styles.navLink}>
                  Contact us
                </Link>
              </div>

              <div className={styles.ctaSlot}>
                <PrimaryButton
                  label="Join Now"
                  href="https://wa.me/966544477777"
                  showIcon={false}
                  className={styles.headerCta}
                />
              </div>
            </nav>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Header (<= 1199px, rendered in sticky slot only so no duplicate bars/drawers) */}
      {!isHero && (
        <div className={styles.mobileBarWrap}>
          <div className={styles.mobileTopBar}>
            <Link
              href="/"
              aria-label="Power Gym logo"
              className={styles.logoLink}
              onClick={() => setMobileOpen(false)}
            >
              <StrongXLogo compact />
            </Link>

            <button
              type="button"
              className={styles.hamburgerBtn}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <motion.span
                className={styles.barTop}
                animate={{
                  top: mobileOpen ? "50%" : "38.64%",
                  rotate: mobileOpen ? 45 : 0,
                  y: "-50%",
                }}
                transition={ICON_SPRING}
              />
              <motion.span
                className={styles.barBottom}
                animate={{
                  top: mobileOpen ? "50%" : "61.36%",
                  rotate: mobileOpen ? -45 : 0,
                  y: "-50%",
                }}
                transition={ICON_SPRING}
              />
            </button>
          </div>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                className={styles.mobileDrawer}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={DROPDOWN_SPRING}
              >
                <nav
                  className={styles.mobileNav}
                  aria-label="Mobile navigation"
                >
                  <Link
                    href="/"
                    className={styles.mobileNavLink}
                    onClick={() => setMobileOpen(false)}
                  >
                    Home
                  </Link>
                  <div className={styles.mobileDivider} />

                  <Link
                    href="/about-us"
                    className={styles.mobileNavLink}
                    onClick={() => setMobileOpen(false)}
                  >
                    About us
                  </Link>
                  <div className={styles.mobileDivider} />

                  <div className={styles.mobileServicesSection}>
                    <span className={styles.mobileServicesHeading}>
                      Services
                    </span>
                    <div className={styles.mobileServicesGrid}>
                      {SERVICE_ITEMS.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className={styles.mobileSubLink}
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className={styles.mobileDivider} />

                  <Link
                    href="/blog"
                    className={styles.mobileNavLink}
                    onClick={() => setMobileOpen(false)}
                  >
                    Blog
                  </Link>
                  <div className={styles.mobileDivider} />

                  <Link
                    href="/contact-us"
                    className={styles.mobileNavLink}
                    onClick={() => setMobileOpen(false)}
                  >
                    Contact us
                  </Link>
                </nav>

                <div className={styles.mobileCtaWrap}>
                  <PrimaryButton
                    label="Join Now"
                    href="https://wa.me/966544477777"
                    showIcon={false}
                    fullWidth
                    className={styles.mobileCtaBtn}
                    onClick={() => setMobileOpen(false)}
                  />
                </div>

                <div className={styles.mobileInfoCard}>
                  <div className={styles.mobileInfoRow}>
                    <span className={styles.utilityIcon}>
                      <Clock size={20} strokeWidth={2} />
                    </span>
                    <span className={styles.mobileInfoText}>
                      Open 24 Hours — flagship branches (Closed Fri 1:00 AM–2:00 PM)
                    </span>
                  </div>
                  <div className={styles.mobileInfoRow}>
                    <span className={styles.utilityIcon}>
                      <MessageCircle size={20} strokeWidth={2} />
                    </span>
                    <a
                      href="https://wa.me/966544477777"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.mobileInfoText}
                    >
                      WhatsApp Support
                    </a>
                  </div>
                  <div className={styles.mobileInfoRow}>
                    <span className={styles.utilityIcon}>
                      <Phone size={20} strokeWidth={2} />
                    </span>
                    <a
                      href="tel:+966544477777"
                      className={styles.mobileInfoText}
                    >
                      +966 54 447 7777
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </header>
  );
}
