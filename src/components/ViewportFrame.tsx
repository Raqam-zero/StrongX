"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { StrongXLogo } from "./StrongXLogo";
import styles from "./ViewportFrame.module.css";

const WHATSAPP_URL = "https://wa.me/966544477777";

const NAV_LINKS = [
  { ar: "الرئيسية", en: "Home", href: "/" },
  { ar: "من نحن", en: "About Us", href: "/about-us" },
  { ar: "مواعيد العمل", en: "Schedule", href: "/schedule" },
  { ar: "الباقات والأسعار", en: "Pricing", href: "/#pricing" },
  { ar: "المدربون", en: "Trainers", href: "/trainers" },
  { ar: "تواصل معنا", en: "Contact Us", href: "/contact-us" },
];

const SERVICE_LINKS = [
  { ar: "الجيم", en: "Gym", href: "/gym" },
  { ar: "السويدي والأيروبكس", en: "Aerobics", href: "/yoga" },
  { ar: "الكروس فت", en: "CrossFit", href: "/kickfit" },
  { ar: "الحصص الجماعية", en: "Group X", href: "/group-x" },
  { ar: "المسبح", en: "Swimming", href: "/swimming" },
];

interface FrameContour {
  w: number;
  h: number;
  d: string;
}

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
  const [contour, setContour] = useState<FrameContour | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const logoLinkRef = useRef<HTMLAnchorElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const ctaBoxRef = useRef<HTMLDivElement>(null);

  // Measure exact responsive bezel + notch dimensions so the stroke & meteor path hugs every curve 1:1
  useEffect(() => {
    const computeContour = () => {
      const root = rootRef.current;
      const logoEl = logoLinkRef.current;
      const menuEl = menuBtnRef.current;
      const ctaEl = ctaBoxRef.current;
      if (!root || !logoEl || !menuEl || !ctaEl) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const cs = getComputedStyle(root);
      const b = parseFloat(cs.getPropertyValue("--frame-border")) || 14;
      const notchH = parseFloat(cs.getPropertyValue("--frame-notch-h")) || 74;
      const ctaH = parseFloat(cs.getPropertyValue("--frame-cta-h")) || 80;
      const r = parseFloat(cs.getPropertyValue("--frame-corner")) || 20;

      const wingLogo = w <= 767 ? 42 : w <= 1023 ? 48 : 56;
      const wingMenu = w <= 767 ? 40 : w <= 1023 ? 46 : 52;
      const wingCta = w <= 767 ? 44 : w <= 1023 ? 52 : 60;

      const logoW = logoEl.getBoundingClientRect().width;
      const menuW = menuEl.getBoundingClientRect().width;
      const ctaW = ctaEl.getBoundingClientRect().width;

      const ox = logoW - 1;
      const lsx = wingLogo / 56;
      const lsy = notchH / 74;

      const mx = w - menuW - wingMenu + 1;
      const msx = wingMenu / 52;
      const msy = notchH / 74;

      const cx = w - ctaW - wingCta + 1;
      const csx = wingCta / 60;
      const csy = ctaH / 80;
      const cy0 = h - ctaH;

      // Clockwise perimeter starting right at the top-left logo wing (Start -> Top -> Right -> Bottom -> Left -> Stop)
      const d = [
        `M ${ox + 44 * lsx} ${b}`,
        // Top bezel to Menu wing + curved wing down to Menu notch
        `L ${mx + 10 * msx} ${b}`,
        `C ${mx + 19 * msx} ${b} ${mx + 25 * msx} ${19 * msy} ${mx + 28 * msx} ${27 * msy}`,
        `L ${mx + 38 * msx} ${60 * msy}`,
        `C ${mx + 41 * msx} ${69 * msy} ${mx + 46 * msx} ${notchH} ${mx + wingMenu} ${notchH}`,
        // Menu notch bottom -> curve into right edge
        `L ${w - b - r} ${notchH}`,
        `Q ${w - b} ${notchH} ${w - b} ${notchH + r}`,
        // Right bezel down to CTA notch top -> curve left
        `L ${w - b} ${cy0 - r}`,
        `Q ${w - b} ${cy0} ${w - b - r} ${cy0}`,
        // CTA notch top + curved wing down to bottom bezel
        `L ${cx + 42 * csx} ${cy0}`,
        `C ${cx + 33 * csx} ${cy0} ${cx + 27 * csx} ${cy0 + 5 * csy} ${cx + 24 * csx} ${cy0 + 14 * csy}`,
        `L ${cx + 14 * csx} ${cy0 + 52 * csy}`,
        `C ${cx + 11 * csx} ${cy0 + 61 * csy} ${cx + 6 * csx} ${h - b} ${cx} ${h - b}`,
        // Bottom bezel left -> curve around bottom-left corner
        `L ${b + r} ${h - b}`,
        `Q ${b} ${h - b} ${b} ${h - b - r}`,
        // Left bezel up to Logo notch bottom -> curved wing back to start
        `L ${b} ${notchH + r}`,
        `Q ${b} ${notchH} ${b + r} ${notchH}`,
        `L ${ox} ${notchH}`,
        `C ${ox + 7 * lsx} ${notchH} ${ox + 13 * lsx} ${69 * lsy} ${ox + 16 * lsx} ${60 * lsy}`,
        `L ${ox + 26 * lsx} ${27 * lsy}`,
        `C ${ox + 29 * lsx} ${19 * lsy} ${ox + 35 * lsx} ${b} ${ox + 44 * lsx} ${b}`,
      ].join(" ");

      setContour({ w, h, d });
    };

    computeContour();
    const raf = requestAnimationFrame(computeContour);
    const ro = new ResizeObserver(computeContour);
    if (rootRef.current) ro.observe(rootRef.current);
    window.addEventListener("resize", computeContour);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", computeContour);
    };
  }, []);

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

  const { scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    restDelta: 0.0005,
  });
  const activeProgress = prefersReduced ? scrollYProgress : smoothScrollProgress;

  const { isAr, isRtl, toggleLang, t } = useLanguage();
  const sweepEase = [0.76, 0, 0.24, 1] as const;
  const sweepOffset = isRtl ? "100%" : "-100%";

  return (
    <div ref={rootRef} className={styles.frameRoot} data-component="viewport-frame">
      {/* Mobile-only Clean Sticky Top Navbar + Frosted Dropdown (<= 767px) */}
      <header className={styles.mobileNavbar} aria-label={t("القائمة الرئيسية", "Mobile navigation")}>
        <Link
          href="/"
          className={styles.mobileLogoLink}
          aria-label={t("صالات القوة الرياضية — الرئيسية", "Power Gym Home")}
          onClick={() => setMenuOpen(false)}
        >
          <span className={styles.mobileLogoInner}>
            <StrongXLogo compact />
          </span>
        </Link>

        <div className={styles.mobileHeaderActions}>
          <button
            type="button"
            className={styles.mobileLangBtn}
            onClick={toggleLang}
            aria-label={isAr ? "Switch to English" : "التحويل إلى العربية"}
          >
            <span className={isAr ? styles.langSegActive : styles.langSeg}>عربي</span>
            <span className={styles.langSep} aria-hidden="true" />
            <span className={!isAr ? styles.langSegActive : styles.langSeg}>EN</span>
          </button>

          <button
            type="button"
            className={`${styles.mobileMenuBtn} ${
              menuOpen ? styles.mobileMenuBtnOpen : ""
            }`}
            aria-label={
              menuOpen
                ? t("إغلاق القائمة", "Close navigation menu")
                : t("فتح القائمة", "Open navigation menu")
            }
            aria-expanded={menuOpen}
            aria-controls="powergym-mobile-dropdown"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={styles.mobileBarTop} aria-hidden="true" />
            <span className={styles.mobileBarBottom} aria-hidden="true" />
          </button>
        </div>

        <motion.span
          className={styles.mobileProgressBar}
          style={{ scaleX: activeProgress }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {menuOpen && (
          <div className={styles.mobileDropdownRoot}>
            <motion.div
              className={styles.mobileDropdownBackdrop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              id="powergym-mobile-dropdown"
              className={styles.mobileDropdownSheet}
              aria-label={t("قائمة الجوال", "Mobile menu")}
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.mobileNavList}>
                {[
                  { label: t("الرئيسية", "Home"), href: "/" },
                  { label: t("الخدمات", "Services"), href: "/#our-services" },
                  { label: t("مواعيد العمل", "Schedule"), href: "/schedule" },
                  { label: t("المدربون", "Trainers"), href: "/trainers" },
                  { label: t("الفروع", "Branches"), href: "/#branches" },
                  { label: t("الباقات والأسعار", "Pricing"), href: "/#pricing" },
                  { label: t("من نحن", "About"), href: "/about-us" },
                  { label: t("تواصل معنا", "Contact"), href: "/contact-us" },
                ].map((item, idx) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.24,
                      delay: 0.03 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={item.href}
                      className={styles.mobileNavLink}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileDropdownCta}
                onClick={() => setMenuOpen(false)}
              >
                <span>{t("اشترك الآن", "Join Now")}</span>
                <ArrowUpRight
                  size={17}
                  strokeWidth={2.5}
                  className="rtl-flip"
                  aria-hidden="true"
                />
              </a>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>

      {/* Desktop/Tablet Glass Segmented Language Pill matching Hero Navbar */}
      <button
        type="button"
        className={styles.desktopLangBtn}
        onClick={toggleLang}
        aria-label={isAr ? "Switch to English" : "التحويل إلى العربية"}
      >
        <Globe size={15} strokeWidth={2} className={styles.langGlobe} aria-hidden="true" />
        <span className={isAr ? styles.langSegActive : styles.langSeg}>عربي</span>
        <span className={styles.langSep} aria-hidden="true" />
        <span className={!isAr ? styles.langSegActive : styles.langSeg}>EN</span>
      </button>

      {/* 4 Fixed Viewport Bezel Edges (Desktop/Tablet) */}
      <div className={styles.edgeTop} aria-hidden="true" />
      <div className={styles.edgeBottom} aria-hidden="true" />
      <div className={styles.edgeLeft} aria-hidden="true" />
      <div className={styles.edgeRight} aria-hidden="true" />

      {/* Bottom-left inner rounded corner */}
      <CornerFillet className={styles.viewportCornerBL} />

      {/* Top-Left Logo Notch with continuous curved wing */}
      <div className={styles.logoNotchWrap} dir="ltr">
        <Link
          ref={logoLinkRef}
          href="/"
          className={styles.logoNotch}
          aria-label={t("صالات القوة الرياضية — الرئيسية", "Power Gym Home")}
          onClick={() => setMenuOpen(false)}
        >
          <span className={styles.logoInner}>
            <StrongXLogo compact />
          </span>
        </Link>
        <LogoWing />
        <CornerFillet className={styles.logoCornerBottom} />
      </div>

      {/* Top-Right Menu Toggle Notch with continuous curved wing */}
      <div className={styles.menuNotchWrap} dir="ltr">
        <MenuWing />
        <button
          ref={menuBtnRef}
          type="button"
          className={`${styles.menuToggleBtn} ${
            menuOpen ? styles.menuToggleBtnOpen : ""
          }`}
          aria-label={
            menuOpen
              ? t("إغلاق القائمة", "Close navigation menu")
              : t("فتح القائمة", "Open navigation menu")
          }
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
      <div className={styles.ctaNotchWrap} dir="ltr">
        <CornerFillet className={styles.ctaCornerTop} />
        <CtaWing />
        <div ref={ctaBoxRef} className={styles.ctaNotch}>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaBtn}
          >
            <span className={styles.ctaBtnLabel} dir={isRtl ? "rtl" : "ltr"}>
              <span>{t("اشترك الآن", "Join Now")}</span>
              <ArrowUpRight
                size={16}
                strokeWidth={2.5}
                className="rtl-flip"
                aria-hidden="true"
              />
            </span>
          </a>
        </div>
      </div>

      {/* Subtle base separator + razor-sharp refined scroll-driven light line (0% -> 100%) */}
      {contour && (
        <svg
          className={styles.frameStrokeSvg}
          viewBox={`0 0 ${contour.w} ${contour.h}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pgFrameSoftGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
              <stop offset="50%" stopColor="#efd915" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.14" />
            </linearGradient>
            <linearGradient id="pgScrollSharpGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff4a3" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#efd915" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#d4be0e" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path d={contour.d} className={styles.frameBaseStroke} />
          <motion.path
            d={contour.d}
            className={styles.frameScrollSharp}
            style={{ pathLength: activeProgress }}
          />
        </svg>
      )}

      {/* Full-Screen Layered Slide-Out Navigation Menu */}
      <AnimatePresence>
        {menuOpen && (
          <div
            id="powergym-fullscreen-menu"
            className={styles.menuOverlayRoot}
            role="dialog"
            aria-modal="true"
            aria-label={t("قائمة التنقل الرئيسية", "Power Gym navigation menu")}
          >
            <motion.div
              className={styles.menuSweepLayer3}
              initial={prefersReduced ? { opacity: 0 } : { x: sweepOffset }}
              animate={prefersReduced ? { opacity: 1 } : { x: "0%" }}
              exit={prefersReduced ? { opacity: 0 } : { x: sweepOffset }}
              transition={{ duration: 0.45, ease: sweepEase }}
              aria-hidden="true"
            />
            <motion.div
              className={styles.menuSweepLayer2}
              initial={prefersReduced ? { opacity: 0 } : { x: sweepOffset }}
              animate={prefersReduced ? { opacity: 1 } : { x: "0%" }}
              exit={prefersReduced ? { opacity: 0 } : { x: sweepOffset }}
              transition={{ duration: 0.48, delay: 0.06, ease: sweepEase }}
              aria-hidden="true"
            />
            <motion.nav
              className={styles.menuSweepLayer1}
              initial={prefersReduced ? { opacity: 0 } : { x: sweepOffset }}
              animate={prefersReduced ? { opacity: 1 } : { x: "0%" }}
              exit={prefersReduced ? { opacity: 0 } : { x: sweepOffset }}
              transition={{ duration: 0.52, delay: 0.12, ease: sweepEase }}
              aria-label={t("القائمة الرئيسية", "Main navigation")}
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
                        {isAr ? item.ar : item.en}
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
                      {t("الخدمات", "Services")}
                    </Link>
                    <div className={styles.menuServicesRow}>
                      {SERVICE_LINKS.map((svc) => (
                        <Link
                          key={svc.href}
                          href={svc.href}
                          className={styles.menuServiceChip}
                          onClick={() => setMenuOpen(false)}
                        >
                          {isAr ? svc.ar : svc.en}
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
                        {isAr ? item.ar : item.en}
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className={styles.menuMetaCol}>
                  <div className={styles.menuMetaBlock}>
                    <span className={styles.menuMetaLabel}>
                      {t("اللغة", "Language")}
                    </span>
                    <button
                      type="button"
                      onClick={toggleLang}
                      className={styles.menuLangToggle}
                    >
                      <Globe size={15} aria-hidden="true" />
                      <span>
                        {isAr ? "Switch to English" : "التحويل إلى العربية"}
                      </span>
                    </button>
                  </div>

                  <div className={styles.menuMetaBlock}>
                    <span className={styles.menuMetaLabel}>
                      {t("ساعات العمل", "Opening Hours")}
                    </span>
                    <span className={styles.menuMetaValue}>
                      {t(
                        "مفتوح 24 ساعة · الفروع الرئيسية",
                        "Open 24 Hours · Flagship Branches"
                      )}
                      <br />
                      {t(
                        "مغلق الجمعة 1:00 ص – 2:00 م للصيانة",
                        "Closed Fri 1:00 AM–2:00 PM for maintenance"
                      )}
                    </span>
                  </div>

                  <div className={styles.menuMetaBlock}>
                    <span className={styles.menuMetaLabel}>
                      {t("التواصل", "Contact")}
                    </span>
                    <a
                      href="tel:+966544477777"
                      className={`${styles.menuMetaValue} ${styles.menuMetaLink} ltr-isolate`}
                    >
                      +966 54 447 7777
                    </a>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${styles.menuMetaValue} ${styles.menuMetaLink}`}
                    >
                      {t("دعم واتساب المباشر", "WhatsApp Support")}
                    </a>
                  </div>

                  <div className={styles.menuMetaBlock}>
                    <span className={styles.menuMetaLabel}>
                      {t("تابعنا", "Follow Us")}
                    </span>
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
