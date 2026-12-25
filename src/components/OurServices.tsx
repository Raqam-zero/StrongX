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

const SERVICES: ServiceItem[] = [
  {
    id: "service-gym",
    label: "GYM",
    href: "/gym",
    src: "/images/powergym/services/service-gym.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.25,
  },
  {
    id: "service-yoga",
    label: "AEROBICS",
    href: "/yoga",
    src: "/images/powergym/services/service-aerobics.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.3,
  },
  {
    id: "service-kickfit",
    label: "CROSSFIT",
    href: "/kickfit",
    src: "/images/powergym/services/service-crossfit.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.35,
  },
  {
    id: "service-group-x",
    label: "GROUP X",
    href: "/group-x",
    src: "/images/powergym/services/service-groupx.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.4,
  },
  {
    id: "service-swimming",
    label: "SWIMMING",
    href: "/swimming",
    src: "/images/powergym/services/service-swimming.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.45,
  },
  {
    id: "service-cardio",
    label: "CARDIO",
    href: "/gym",
    src: "/images/powergym/services/service-cardio.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.5,
  },
  {
    id: "service-jacuzzi",
    label: "JACUZZI",
    href: "/swimming",
    src: "/images/powergym/services/service-jacuzzi.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.55,
  },
  {
    id: "service-massage",
    label: "MASSAGE",
    href: "/contact-us",
    src: "/images/powergym/services/service-massage.jpg",
    width: 1152,
    height: 2048,
    objectPosition: "50% 50%",
    delay: 0.6,
  },
  {
    id: "service-inbody",
    label: "INBODY",
    href: "/gym",
    src: "/images/powergym/services/service-inbody.jpg",
    width: 1099,
    height: 2000,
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
  isHovered,
  isDimmed,
  onHoverChange,
  didDragRef,
}: {
  service: ServiceItem;
  prefersReduced: boolean | null;
  isHovered: boolean;
  isDimmed: boolean;
  onHoverChange: (id: string | null) => void;
  didDragRef: React.MutableRefObject<boolean>;
}) {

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
            draggable={false}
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
        draggable={false}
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
      className={`${styles.columnOuter} ${
        isDimmed ? styles.columnDimmed : ""
      } ${isHovered ? styles.columnActive : ""}`}
      initial={prefersReduced ? false : { opacity: 0, y: 104 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={springDelay(service.delay)}
      onMouseEnter={() => onHoverChange(service.id)}
      onMouseLeave={() => onHoverChange(null)}
    >
      <Link
        href={service.href}
        className={styles.columnLink}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        onClick={(e) => {
          if (didDragRef.current) {
            e.preventDefault();
          }
        }}
      >
        <motion.div
          className={styles.imageWrap}
          animate={{ scale: !prefersReduced && isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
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
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const didDragRef = useRef(false);

  const handlePrev = () => {
    setOffset((prev) => (prev <= 0 ? MAX_OFFSET : prev - 1));
  };

  const handleNext = () => {
    setOffset((prev) => (prev >= MAX_OFFSET ? 0 : prev + 1));
  };

  const handlePointerStart = (clientX: number) => {
    dragStartX.current = clientX;
    didDragRef.current = false;
    setIsDragging(true);
  };

  const handlePointerEnd = (clientX: number) => {
    if (dragStartX.current === null) return;
    const diff = dragStartX.current - clientX;
    if (Math.abs(diff) > 36) {
      didDragRef.current = true;
      if (diff > 0) handleNext();
      else handlePrev();
      window.setTimeout(() => {
        didDragRef.current = false;
      }, 150);
    }
    dragStartX.current = null;
    setIsDragging(false);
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
        className={`${styles.carouselViewport} ${
          isDragging ? styles.carouselDragging : ""
        }`}
        onDragStart={(e) => e.preventDefault()}
        onMouseDown={(e) => {
          if (e.button !== 0) return;
          handlePointerStart(e.clientX);
        }}
        onMouseUp={(e) => handlePointerEnd(e.clientX)}
        onMouseLeave={() => {
          dragStartX.current = null;
          setIsDragging(false);
          setHoveredId(null);
        }}
        onTouchStart={(e) => {
          const x = e.touches[0]?.clientX;
          if (x !== undefined) handlePointerStart(x);
        }}
        onTouchEnd={(e) => {
          const x = e.changedTouches[0]?.clientX;
          if (x !== undefined) handlePointerEnd(x);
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
              isHovered={hoveredId === service.id}
              isDimmed={hoveredId !== null && hoveredId !== service.id}
              onHoverChange={setHoveredId}
              didDragRef={didDragRef}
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
