"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Header } from "./Header";
import { PrimaryButton } from "./PrimaryButton";
import styles from "./HeroSection.module.css";

const QUICK_NAV_LINKS = [
  { label: "Services", href: "#our-services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Trainers", href: "/trainers" },
  { label: "Branches", href: "#branches" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

const HERO_VIDEO_ID = "9J3gUemvjLg";
const HERO_VIDEO_SRC = `https://www.youtube.com/embed/${HERO_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${HERO_VIDEO_ID}&start=8&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&cc_load_policy=0&disablekb=1&fs=0&playsinline=1&enablejsapi=1`;

const HERO_INITIAL = {
  opacity: 0.001,
  y: 104,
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

const BADGE_SHIMMER_FRAMES = [
  "conic-gradient(from 310deg at 5% 5%, transparent 297deg, rgba(255,255,255,0.9) 315deg, transparent 331deg)",
  "conic-gradient(from 40deg at 95% 5%, transparent 297deg, rgba(255,255,255,0.9) 315deg, transparent 331deg)",
  "conic-gradient(from 125deg at 95% 95%, transparent 297deg, rgba(255,255,255,0.9) 315deg, transparent 331deg)",
  "conic-gradient(from 215deg at 5% 95%, transparent 297deg, rgba(255,255,255,0.9) 315deg, transparent 331deg)",
  "conic-gradient(from 310deg at 5% 5%, transparent 297deg, rgba(255,255,255,0.9) 315deg, transparent 331deg)",
];

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/powergym.sa/",
    svg: (
      <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
        <g transform="translate(6.5 6.5)">
          <path
            d="M 6.666 10.006 C 6.663 8.165 8.153 6.67 9.993 6.667 C 11.834 6.663 13.33 8.152 13.333 9.994 C 13.337 11.834 11.847 13.329 10.006 13.333 C 8.166 13.337 6.67 11.847 6.666 10.006 Z M 4.865 10.01 C 4.871 12.846 7.174 15.14 10.01 15.134 C 12.845 15.129 15.14 12.826 15.135 9.99 C 15.129 7.155 12.826 4.86 9.99 4.865 C 7.154 4.871 4.86 7.174 4.865 10.01 Z M 14.127 4.655 C 14.129 5.317 14.667 5.853 15.329 5.852 C 15.992 5.85 16.528 5.312 16.527 4.65 C 16.526 3.988 15.987 3.451 15.325 3.453 C 14.662 3.454 14.126 3.992 14.127 4.655 Z M 5.975 18.147 C 5 18.104 4.471 17.942 4.118 17.807 C 3.651 17.626 3.317 17.409 2.966 17.061 C 2.616 16.711 2.399 16.379 2.216 15.912 C 2.079 15.56 1.914 15.031 1.869 14.056 C 1.819 13.002 1.808 12.686 1.803 10.016 C 1.798 7.346 1.807 7.03 1.854 5.975 C 1.895 5.001 2.058 4.47 2.194 4.118 C 2.374 3.65 2.591 3.317 2.94 2.966 C 3.289 2.616 3.622 2.399 4.088 2.216 C 4.441 2.079 4.969 1.915 5.944 1.869 C 6.999 1.819 7.314 1.808 9.984 1.803 C 12.654 1.798 12.97 1.807 14.025 1.854 C 14.999 1.896 15.53 2.057 15.882 2.194 C 16.349 2.375 16.683 2.59 17.033 2.94 C 17.384 3.289 17.601 3.621 17.784 4.089 C 17.921 4.44 18.085 4.97 18.131 5.944 C 18.181 6.998 18.192 7.315 18.197 9.984 C 18.202 12.654 18.193 12.97 18.146 14.025 C 18.104 15 17.942 15.53 17.806 15.883 C 17.626 16.35 17.409 16.683 17.06 17.034 C 16.711 17.383 16.378 17.601 15.912 17.784 C 15.56 17.921 15.03 18.085 14.056 18.132 C 13.002 18.181 12.686 18.192 10.015 18.197 C 7.346 18.202 7.03 18.192 5.975 18.147 Z M 5.858 0.069 C 4.794 0.119 4.068 0.29 3.433 0.539 C 2.775 0.795 2.218 1.138 1.664 1.695 C 1.109 2.252 0.768 2.81 0.513 3.468 C 0.267 4.105 0.1 4.832 0.053 5.897 C 0.007 6.963 -0.004 7.304 0.001 10.019 C 0.006 12.734 0.018 13.075 0.069 14.142 C 0.12 15.206 0.29 15.932 0.539 16.568 C 0.795 17.225 1.138 17.782 1.695 18.337 C 2.252 18.891 2.811 19.232 3.469 19.487 C 4.105 19.732 4.832 19.9 5.897 19.947 C 6.963 19.994 7.304 20.004 10.019 19.999 C 12.735 19.994 13.075 19.982 14.142 19.931 C 15.206 19.88 15.932 19.71 16.568 19.462 C 17.225 19.204 17.782 18.862 18.337 18.305 C 18.891 17.748 19.232 17.19 19.486 16.531 C 19.732 15.895 19.9 15.168 19.946 14.104 C 19.993 13.037 20.004 12.696 19.999 9.981 C 19.994 7.265 19.981 6.925 19.931 5.859 C 19.88 4.794 19.71 4.068 19.461 3.432 C 19.204 2.775 18.862 2.218 18.305 1.663 C 17.748 1.109 17.19 0.767 16.531 0.514 C 15.895 0.268 15.168 0.1 14.104 0.054 C 13.037 0.006 12.696 -0.004 9.981 0.001 C 7.266 0.006 6.925 0.018 5.858 0.069 Z"
            fill="currentColor"
          />
        </g>
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/PowerGym.sa/",
    svg: (
      <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
        <path
          d="M 18.14 26 L 18.14 16.88 L 21.2 16.88 L 21.66 13.32 L 18.14 13.32 L 18.14 11.05 C 18.14 10.02 18.43 9.32 19.9 9.32 L 21.78 9.32 L 21.78 6.14 C 21.45 6.1 20.33 6 19.04 6 C 16.32 6 14.46 7.66 14.46 10.7 L 14.46 13.32 L 11.38 13.32 L 11.38 16.88 L 14.46 16.88 L 14.46 26 Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@PowerGym_sa",
    svg: (
      <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
        <path
          d="M 14.5 18.867 L 14.5 13.637 C 14.5 13.533 14.612 13.467 14.703 13.517 L 19.369 16.114 C 19.462 16.166 19.463 16.3 19.37 16.352 L 14.704 18.986 C 14.613 19.038 14.5 18.972 14.5 18.867 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeMiterlimit="10"
        />
        <path
          d="M 6 12.5 C 6 10.567 7.567 9 9.5 9 L 23.5 9 C 25.433 9 27 10.567 27 12.5 L 27 20.2 C 27 22.133 25.433 23.7 23.5 23.7 L 9.5 23.7 C 7.567 23.7 6 22.133 6 20.2 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    ),
  },
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const initialVariant = prefersReduced ? false : HERO_INITIAL;
  const sectionRef = useRef<HTMLElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  useEffect(() => {
    if (prefersReduced) return;

    const timer = window.setTimeout(() => {
      setVideoReady((ready) => {
        if (!ready) setVideoFailed(true);
        return ready;
      });
    }, 6000);

    function handleMessage(event: MessageEvent) {
      if (!event.origin.includes("youtube.com")) return;
      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (data?.event === "onError") {
          setVideoFailed(true);
          return;
        }
        const state = data?.info?.playerState ?? data?.data;
        if (state === 0 && iframeRef.current?.contentWindow) {
          iframeRef.current.contentWindow.postMessage(
            JSON.stringify({ event: "command", func: "seekTo", args: [8, true] }),
            "*"
          );
          iframeRef.current.contentWindow.postMessage(
            JSON.stringify({ event: "command", func: "playVideo", args: [] }),
            "*"
          );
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
  }, [prefersReduced]);

  const common = {
    alt: "Power Gym training hall with yellow-and-black equipment",
    sizes: "100vw",
    quality: 85,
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
    src: "/images/powergym/carousel/slide-3.jpg",
    width: 2000,
    height: 1125,
  });

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      className={styles.heroSection}
      aria-label="Hero section"
    >
      {/* In-hero 110px Desktop Header (sits above the 60px sticky compact header at y=0) */}
      <Header variant="hero" />

      {/* Spacer for fixed 56px mobile/tablet header */}
      <div className={styles.mobileHeaderSpacer} aria-hidden="true" />

      <div className={styles.heroStage}>
        {/* Non-sticky top quick-access navigation (scrolls away with hero) */}
        <nav className={styles.quickNav} aria-label="Quick section links">
          {QUICK_NAV_LINKS.map((item) =>
            item.href.startsWith("#") ? (
              <a
                key={item.label}
                href={item.href}
                className={styles.quickNavLink}
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={styles.quickNavLink}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Parallax Background Layer (Real Power Gym Fallback Photo + YouTube Video) */}
        <motion.div
          className={styles.bgParallaxLayer}
          style={prefersReduced ? undefined : { y: bgParallaxY }}
          aria-hidden="true"
        >
          <picture className={styles.bgPicture}>
            <source media="(min-width: 1200px)" srcSet={desktopSrcSet} />
            <source media="(min-width: 810px)" srcSet={tabletSrcSet} />
            <img
              {...mobileRest}
              srcSet={mobileSrcSet}
              alt="Power Gym training hall with yellow-and-black equipment"
              fetchPriority="high"
              className={styles.bgImage}
            />
          </picture>

          {/* Muted Looping YouTube Background Video (no controls) */}
          {!prefersReduced && !videoFailed && (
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
                  setVideoReady(true);
                  iframeRef.current?.contentWindow?.postMessage(
                    JSON.stringify({ event: "listening", id: 1 }),
                    "*"
                  );
                }}
                onError={() => setVideoFailed(true)}
              />
            </div>
          )}
        </motion.div>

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
                  <motion.div
                    aria-hidden="true"
                    className={styles.badgeShimmer}
                    animate={{ background: BADGE_SHIMMER_FRAMES }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      repeatType: "loop",
                      ease: "linear",
                      times: [0, 0.25, 0.5, 0.75, 1],
                    }}
                  />
                )}
                <div className={styles.badgeInner}>
                  <span className={styles.badgeText}>
                    Trusted by 100k+ clients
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
                  Transform
                </motion.span>
                <motion.span
                  className={`${styles.headlineLine} ${styles.headlineYellow}`}
                  initial={initialVariant}
                  animate={HERO_ANIMATE}
                  transition={springDelay(0.3)}
                >
                  body and mind
                </motion.span>
                <motion.span
                  className={`${styles.headlineLine} ${styles.headlineWhite}`}
                  initial={initialVariant}
                  animate={HERO_ANIMATE}
                  transition={springDelay(0.4)}
                >
                  at Power Gym
                </motion.span>
              </h1>
            </div>

            <motion.p
              className={styles.subtitle}
              initial={initialVariant}
              animate={HERO_ANIMATE}
              transition={springDelay(0.5)}
            >
              With thirty years of experience in the health and wellness
              industry, our fitness solution continues to be a top option
              throughout Saudi Arabia.
            </motion.p>
          </div>

          <motion.div
            className={styles.ctaWrap}
            initial={initialVariant}
            animate={HERO_ANIMATE}
            transition={springDelay(0.6)}
          >
            <PrimaryButton
              label="See more"
              href="#our-services"
              showIcon={true}
              rollOnHover={false}
              className={styles.heroCtaBtn}
            />
          </motion.div>
        </div>

        {/* Vertical Bottom-Left Social Rail */}
        <div className={styles.socialRail} aria-label="Social media links">
          <div className={styles.railLineTop} aria-hidden="true" />
          <span className={styles.followLabel}>Follow us:</span>
          <div className={styles.socialIcons}>
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                className={styles.socialIconLink}
              >
                <span className={styles.socialIconMask}>
                  <span className={styles.socialIconTrack}>
                    <span className={styles.socialIconGlyph}>{item.svg}</span>
                    <span className={styles.socialIconGlyph} aria-hidden="true">
                      {item.svg}
                    </span>
                  </span>
                </span>
              </a>
            ))}
          </div>
          <div className={styles.railLineBottom} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
