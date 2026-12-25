"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./OurServices.module.css";

interface ServiceItem {
  id: string;
  label: string;
  href: string;
  src: string;
  mobileSrc?: string;
  width: number;
  height: number;
  mobileWidth?: number;
  mobileHeight?: number;
  objectPosition?: string;
  delay: number;
}

// TODO: Replace service images with real Power Gym photos in /public/images/powergym/
const SERVICES: ServiceItem[] = [
  {
    id: "service-gym",
    label: "GYM",
    href: "/gym",
    src: "/images/QCoTSMtHpimr9lp2CmaQOtriXU.png",
    width: 2000,
    height: 1334,
    mobileSrc: "/images/8pjYdTm9Om62CflNUsF8dHqkrlQ.png",
    mobileWidth: 1620,
    mobileHeight: 1334,
    objectPosition: "60% 47.4%",
    delay: 0.25,
  },
  {
    id: "service-yoga",
    label: "AEROBICS",
    href: "/yoga",
    src: "/images/LqURARtPkDasnz8xNZRw6V7LVc.png",
    width: 989,
    height: 1033,
    objectPosition: "50% 50%",
    delay: 0.3,
  },
  {
    id: "service-kickfit",
    label: "CROSSFIT",
    href: "/kickfit",
    src: "/images/ZiSz1ONCwWlZSSTVgpW4sZm1hI.png",
    width: 714,
    height: 1200,
    objectPosition: "50% 50%",
    delay: 0.35,
  },
  {
    id: "service-group-x",
    label: "GROUP X",
    href: "/group-x",
    src: "/images/H2mFADPlDeJZEZVhsqozg6Yc0.jpg",
    width: 836,
    height: 865,
    objectPosition: "50% 50%",
    delay: 0.4,
  },
  {
    id: "service-swimming",
    label: "SWIMMING",
    href: "/swimming",
    src: "/images/JrDw3jtgKjcQOYfgKW5tggM5U.jpg",
    width: 1902,
    height: 3000,
    objectPosition: "50% 50%",
    delay: 0.45,
  },
  {
    id: "service-cardio",
    label: "CARDIO",
    href: "/gym",
    src: "/images/LsEJrnNgbBAk08pLHwNcDRF4oLo.jpeg",
    width: 2000,
    height: 1334,
    objectPosition: "50% 50%",
    delay: 0.5,
  },
  {
    id: "service-jacuzzi",
    label: "JACUZZI",
    href: "/swimming",
    src: "/images/hhJrVbRqcHPwU6qm1bxtCr1NuXY.png",
    width: 3000,
    height: 2250,
    objectPosition: "50% 50%",
    delay: 0.55,
  },
  {
    id: "service-massage",
    label: "MASSAGE",
    href: "/contact-us",
    src: "/images/LBvpiw960P7eEQsfPGn4gM6p5s.png",
    width: 1440,
    height: 1080,
    objectPosition: "50% 50%",
    delay: 0.6,
  },
  {
    id: "service-inbody",
    label: "INBODY",
    href: "/gym",
    src: "/images/64IsefqJykeOf5kk2ETV1gkGQ.jpg",
    width: 1000,
    height: 667,
    objectPosition: "50% 50%",
    delay: 0.65,
  },
];

const VISIBLE_COUNT = 5;
const MAX_OFFSET = SERVICES.length - VISIBLE_COUNT;

function springDelay(delay: number) {
  return {
    type: "spring" as const,
    stiffness: 100,
    damping: 30,
    mass: 1,
    delay,
  };
}

function ServiceColumn({
  service,
  prefersReduced,
}: {
  service: ServiceItem;
  prefersReduced: boolean | null;
}) {
  const [hovered, setHovered] = useState(false);

  const renderImage = () => {
    if (service.mobileSrc && service.mobileWidth && service.mobileHeight) {
      const {
        props: { srcSet: desktopSrcSet },
      } = getImageProps({
        alt: service.label,
        src: service.src,
        width: service.width,
        height: service.height,
        sizes: "(min-width: 810px) 20vw, 100vw",
      });

      const {
        props: { srcSet: mobileSrcSet, ...mobileRest },
      } = getImageProps({
        alt: service.label,
        src: service.mobileSrc,
        width: service.mobileWidth,
        height: service.mobileHeight,
        sizes: "(min-width: 810px) 20vw, 100vw",
      });

      return (
        <picture className={styles.picture}>
          <source media="(min-width: 810px)" srcSet={desktopSrcSet} />
          <img
            {...mobileRest}
            srcSet={mobileSrcSet}
            alt={service.label}
            className={styles.image}
            style={{
              objectPosition: service.objectPosition ?? "50% 50%",
            }}
          />
        </picture>
      );
    }

    return (
      <Image
        src={service.src}
        alt={service.label}
        width={service.width}
        height={service.height}
        sizes="(min-width: 810px) 20vw, 100vw"
        className={styles.image}
        style={{
          objectPosition: service.objectPosition ?? "50% 50%",
        }}
      />
    );
  };

  return (
    <motion.div
      id={service.id}
      className={styles.columnOuter}
      initial={prefersReduced ? false : { opacity: 0, y: 104 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={springDelay(service.delay)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href={service.href} className={styles.columnLink}>
        <motion.div
          className={styles.imageWrap}
          animate={{ scale: !prefersReduced && hovered ? 1.15 : 1 }}
          transition={{ duration: 0.5, ease: [0.42, 0, 0.58, 1] }}
        >
          {renderImage()}
        </motion.div>
        <div className={styles.overlay} aria-hidden="true" />
        <span className={styles.label}>{service.label}</span>
      </Link>
    </motion.div>
  );
}

export function OurServices() {
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const handlePrev = () => {
    setOffset((prev) => (prev <= 0 ? MAX_OFFSET : prev - 1));
  };

  const handleNext = () => {
    setOffset((prev) => (prev >= MAX_OFFSET ? 0 : prev + 1));
  };

  return (
    <section
      id="our-services"
      className={styles.section}
      aria-label="Our services"
    >
      <div className={styles.headerBlock}>
        <motion.h2
          className={styles.heading}
          initial={prefersReduced ? false : { opacity: 0, y: 104 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={springDelay(0.1)}
        >
          Our services
        </motion.h2>

        <motion.p
          className={styles.subtext}
          initial={prefersReduced ? false : { opacity: 0, y: 104 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={springDelay(0.2)}
        >
          Power Gym offers core training, recovery, and body-analysis services
          to help you reach your fitness goals.
        </motion.p>
      </div>

      <div
        className={styles.carouselViewport}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const diff = touchStartX.current - (e.changedTouches[0]?.clientX ?? 0);
          if (diff > 40) handleNext();
          else if (diff < -40) handlePrev();
          touchStartX.current = null;
        }}
      >
        <motion.div
          className={styles.columns}
          animate={{ x: `-${offset * 20}%` }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { type: "spring", stiffness: 220, damping: 32 }
          }
        >
          {SERVICES.map((service) => (
            <ServiceColumn
              key={service.id}
              service={service}
              prefersReduced={prefersReduced}
            />
          ))}
        </motion.div>

        <div className={styles.arrowsLayer}>
          <button
            type="button"
            onClick={handlePrev}
            className={styles.arrowBtn}
            aria-label="Previous services"
          >
            <ChevronLeft size={24} strokeWidth={2} />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className={styles.arrowBtn}
            aria-label="Next services"
          >
            <ChevronRight size={24} strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}
