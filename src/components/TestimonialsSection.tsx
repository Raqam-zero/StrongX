"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import styles from "./TestimonialsSection.module.css";

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: {
    src: string;
    width: number;
    height: number;
    objectPosition?: string;
  };
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "angelia-jolie",
    name: "Angelia Jolie",
    role: "Model",
    quote:
      "Amazing gym! Knowledgeable trainers, top-notch facilities, fun classes. I've seen great results and love the Power Gym community.",
    image: {
      src: "/images/KSrnaluwROLXwx2D1UTBl9R0.jpg",
      width: 1608,
      height: 1030,
    },
  },
  {
    id: "michael-field",
    name: "Michael Field",
    role: "Software engineer",
    quote:
      "Overcame gym intimidation with Power Gym's friendly atmosphere. Personalized training plan helped me reach my fitness goals. Feeling stronger and more confident!",
    image: {
      src: "/images/JeJN77ttZoOUDbe5pEfbUU9Vsi0.png",
      width: 1590,
      height: 1706,
    },
  },
  {
    id: "david-leo",
    name: "David Leo",
    role: "Designer",
    quote:
      "Tried many diets and workouts, but nothing worked like Power Gym. Finally in the shape I've always wanted to be!",
    image: {
      src: "/images/YLe9Kg9K38qGqirQAuXQXBV6Xs.png",
      width: 980,
      height: 1233,
      objectPosition: "52.5% 38.3%",
    },
  },
];

function StarIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="var(--color-yellow)"
      aria-hidden="true"
    >
      <path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.34L12 17.04l-5.7 2.99 1.09-6.34L2.78 9.2l6.37-.93L12 2.5z" />
    </svg>
  );
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className={styles.card}>
      <div className={styles.photoCol}>
        <Image
          src={item.image.src}
          width={item.image.width}
          height={item.image.height}
          alt={item.name}
          sizes="(max-width: 809px) 340px, 256px"
          className={styles.portraitImg}
          style={
            item.image.objectPosition
              ? { objectPosition: item.image.objectPosition }
              : undefined
          }
        />
      </div>

      <div className={styles.bodyCol}>
        <span className={styles.quoteWatermark} aria-hidden="true">
          &ldquo;
        </span>
        <div className={styles.topContent}>
          <div className={styles.starsRow} aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} />
            ))}
          </div>
          <p className={styles.quoteText}>{item.quote}</p>
        </div>

        <div className={styles.authorBlock}>
          <p className={styles.authorName}>{item.name}</p>
          <p className={styles.authorRole}>— {item.role}</p>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();

  const items = prefersReduced
    ? TESTIMONIALS
    : [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      data-section="testimonials"
      aria-label="What people say"
    >
      <div className={styles.bgMedia} aria-hidden="true">
        <Image
          src="/images/yttWCBVmkuYjgs1AdJTHGUhN1Ho.png"
          alt=""
          fill
          sizes="100vw"
          className={styles.bgImg}
        />
      </div>
      <div className={styles.overlay} aria-hidden="true" />

      <motion.h3
        className={styles.heading}
        initial={prefersReduced ? false : { opacity: 0, y: 104 }}
        animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
        transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.1 }}
      >
        WHAT PEOPLE SAY
      </motion.h3>

      <div className={styles.marqueeWrap}>
        <div
          className={`${styles.marqueeTrack} ${
            prefersReduced ? styles.marqueeTrackReduced : ""
          }`}
        >
          {items.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              aria-hidden={!prefersReduced && idx >= TESTIMONIALS.length}
            >
              <TestimonialCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
