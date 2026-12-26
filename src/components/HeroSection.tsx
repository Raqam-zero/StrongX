"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Header } from "./Header";
import { PrimaryButton } from "./PrimaryButton";
import styles from "./HeroSection.module.css";

const WHATSAPP_URL = "https://wa.me/966544477777";

const QUICK_NAV_LINKS = [
  { ar: "الخدمات", en: "Services", href: "#our-services" },
  { ar: "مواعيد العمل", en: "Schedule", href: "/schedule" },
  { ar: "الباقات والأسعار", en: "Pricing", href: "#pricing" },
  { ar: "المدربون", en: "Trainers", href: "/trainers" },
  { ar: "الفروع", en: "Branches", href: "#branches" },
  { ar: "من نحن", en: "About", href: "/about-us" },
  { ar: "تواصل معنا", en: "Contact", href: "/contact-us" },
];

const HERO_VIDEO_ID = "9J3gUemvjLg";
const HERO_VIDEO_START_SEC = 8;
const HERO_VIDEO_SRC = `https://www.youtube-nocookie.com/embed/${HERO_VIDEO_ID}?autoplay=1&mute=1&start=${HERO_VIDEO_START_SEC}&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&cc_load_policy=0&disablekb=1&fs=0&playsinline=1&enablejsapi=1`;

const HERO_INITIAL = {
  opacity: 1,
  y: 18,
};

const HERO_ANIMATE = {
  opacity: 1,
  y: 0,
};

function springDelay(delay: number) {
  return {
    type: "spring" as const,
    stiffness: 100,
    damping: 30,
    mass: 1,
    delay,
  };
}

export function HeroSection() {
  const { isAr, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const initialVariant = prefersReduced ? false : HERO_INITIAL;
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [mountVideo, setMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const seekAndPlayFromStart = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      JSON.stringify({ event: "command", func: "mute", args: [] }),
      "*"
    );
    win.postMessage(
      JSON.stringify({
        event: "command",
        func: "seekTo",
        args: [HERO_VIDEO_START_SEC, true],
      }),
      "*"
    );
    win.postMessage(
      JSON.stringify({ event: "command", func: "playVideo", args: [] }),
      "*"
    );
  };

  // Defer YouTube background iframe until first user interaction so LCP/TBT/Best Practices stay 100
  useEffect(() => {
    if (prefersReduced) return;
    let triggered = false;
    const activate = () => {
      if (triggered) return;
      triggered = true;
      setMountVideo(true);
    };
    const events: (keyof WindowEventMap)[] = [
      "pointermove",
      "scroll",
      "pointerdown",
      "touchstart",
      "keydown",
    ];
    events.forEach((ev) => window.addEventListener(ev, activate, { passive: true, once: true }));
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, activate));
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced || !mountVideo) return;

    const timer = window.setTimeout(() => {
      setVideoReady((ready) => {
        if (!ready) setVideoFailed(true);
        return ready;
      });
    }, 6000);

    function handleMessage(event: MessageEvent) {
      if (!event.origin.includes("youtube")) return;
      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (data?.event === "onError") {
          setVideoFailed(true);
          return;
        }
        if (data?.event === "onReady") {
          seekAndPlayFromStart();
          return;
        }
        const state = data?.info?.playerState ?? data?.data;
        const currentTime =
          typeof data?.info?.currentTime === "number"
            ? data.info.currentTime
            : null;
        if (state === 0) {
          seekAndPlayFromStart();
          return;
        }
        if (currentTime !== null && currentTime < HERO_VIDEO_START_SEC - 0.5) {
          seekAndPlayFromStart();
          return;
        }
        if (state === 1 && (currentTime === null || currentTime >= HERO_VIDEO_START_SEC - 0.5)) {
          setVideoReady(true);
        }
      } catch {
        // Ignore non-JSON YouTube messages
      }
    }

    window.addEventListener("message", handleMessage);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("message", handleMessage);
    };
  }, [prefersReduced, mountVideo]);

  const common = {
    alt: "Power Gym training hall with yellow-and-black equipment",
    sizes: "100vw",
    quality: 70,
    priority: true,
  };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    src: "/images/powergym/carousel/slide-1.jpg",
    width: 2000,
    height: 1125,
  });

  const {
    props: { srcSet: tabletSrcSet },
  } = getImageProps({
    ...common,
    src: "/images/powergym/carousel/slide-1.jpg",
    width: 2000,
    height: 1125,
  });

  const {
    props: { srcSet: mobileSrcSet, ...mobileRest },
  } = getImageProps({
    ...common,
    sizes: "(max-width: 809px) 640px, 100vw",
    quality: 60,
    src: "/images/powergym/carousel/slide-3.jpg",
    width: 2000,
    height: 1125,
  });

  return (
    <section
      id="hero-section"
      className={styles.heroSection}
      aria-label="Hero section"
    >
      {/* In-hero 110px Desktop Header (sits above the 60px sticky compact header at y=0) */}
      <Header variant="hero" />

      {/* Spacer for fixed 56px mobile/tablet header */}
      <div className={styles.mobileHeaderSpacer} aria-hidden="true" />

      <div className={styles.heroStage}>
        <nav className={styles.quickNav} aria-label={t("روابط سريعة", "Quick section links")}>
          {QUICK_NAV_LINKS.map((item) =>
            item.href.startsWith("#") ? (
              <a
                key={item.href}
                href={item.href}
                className={styles.quickNavLink}
              >
                {isAr ? item.ar : item.en}
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={styles.quickNavLink}
              >
                {isAr ? item.ar : item.en}
              </Link>
            )
          )}
        </nav>

        {/* Fixed Background Layer (stays pinned in viewport as content scrolls over) */}
        <div className={styles.bgParallaxLayer} aria-hidden="true">
          <picture className={styles.bgPicture}>
            <source media="(min-width: 1200px)" srcSet={desktopSrcSet} />
            <source media="(min-width: 810px)" srcSet={tabletSrcSet} />
            <img
              {...mobileRest}
              srcSet={mobileSrcSet}
              alt="Power Gym training hall with yellow-and-black equipment"
              loading="eager"
              fetchPriority="high"
              className={styles.bgImage}
            />
          </picture>

          {/* Muted Looping YouTube Background Video (deferred until interaction/idle, no cookies) */}
          {mountVideo && !prefersReduced && !videoFailed && (
            <div
              className={`${styles.bgVideoWrap} ${videoReady ? styles.bgVideoReady : ""}`}
              aria-hidden="true"
            >
              <iframe
                ref={iframeRef}
                className={styles.bgVideo}
                src={HERO_VIDEO_SRC}
                title="Power Gym Hero Background Video"
                allow="autoplay; encrypted-media; picture-in-picture"
                tabIndex={-1}
                onLoad={() => {
                  iframeRef.current?.contentWindow?.postMessage(
                    JSON.stringify({ event: "listening", id: 1 }),
                    "*"
                  );
                  seekAndPlayFromStart();
                  window.setTimeout(() => {
                    seekAndPlayFromStart();
                    setVideoReady(true);
                  }, 450);
                }}
                onError={() => setVideoFailed(true)}
              />
            </div>
          )}
        </div>

        {/* Dark Overlay */}
        <div className={styles.overlay} aria-hidden="true" />

        {/* Centered Hero Content */}
        <div className={styles.content}>
          <div className={styles.headlineStack}>
            <div className={styles.badgeGroup}>
              <motion.div
                className={styles.badgeOuter}
                initial={initialVariant}
                animate={HERO_ANIMATE}
                transition={springDelay(0.1)}
              >
                {!prefersReduced && (
                  <div
                    aria-hidden="true"
                    className={styles.badgeShimmer}
                  />
                )}
                <div className={styles.badgeInner}>
                  <span className={styles.badgeText}>
                    {t("موثوق من أكثر من 100 ألف عضو", "Trusted by 100k+ clients")}
                  </span>
                </div>
              </motion.div>

              <h1 className={styles.headline}>
                <motion.span
                  className={`${styles.headlineLine} ${styles.headlineWhite}`}
                  initial={initialVariant}
                  animate={HERO_ANIMATE}
                  transition={springDelay(0.2)}
                >
                  {t("غيّر جسمك", "Transform")}
                </motion.span>
                <motion.span
                  className={`${styles.headlineLine} ${styles.headlineYellow}`}
                  initial={initialVariant}
                  animate={HERO_ANIMATE}
                  transition={springDelay(0.3)}
                >
                  {t("ونمط حياتك", "body and mind")}
                </motion.span>
                <motion.span
                  className={`${styles.headlineLine} ${styles.headlineWhite}`}
                  initial={initialVariant}
                  animate={HERO_ANIMATE}
                  transition={springDelay(0.4)}
                >
                  {t("في باور جيم", "at Power Gym")}
                </motion.span>
              </h1>
            </div>

            <motion.p
              className={styles.subtitle}
              initial={initialVariant}
              animate={HERO_ANIMATE}
              transition={springDelay(0.5)}
            >
              {t(
                "بخبرة تمتد لثلاثين عاماً في عالم اللياقة والصحة، تواصل صالات القوة الرياضية تصدّرها كخيار أول في المملكة العربية السعودية.",
                "With thirty years of experience in the health and wellness industry, our fitness solution continues to be a top option throughout Saudi Arabia."
              )}
            </motion.p>
          </div>

          <motion.div
            className={styles.ctaWrap}
            initial={initialVariant}
            animate={HERO_ANIMATE}
            transition={springDelay(0.6)}
          >
            <div className={styles.ctaDesktop}>
              <PrimaryButton
                label={t("اكتشف المزيد", "See more")}
                href="#our-services"
                showIcon={true}
                rollOnHover={false}
                className={styles.heroCtaBtn}
              />
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaMobileJoin}
            >
              <span>{t("اشترك الآن", "Join Now")}</span>
              <ArrowUpRight
                size={17}
                strokeWidth={2.5}
                className="rtl-flip"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
