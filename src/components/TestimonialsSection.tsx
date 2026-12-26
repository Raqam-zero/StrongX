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
    id: "mohamed-ahmed",
    name: "Mohamed Ahmed",
    role: "Google Review — Al-Shati, Dammam",
    quote:
      "One of the best gyms in Dammam. Excellent, available equipment, pools, cleanliness and great treatment from the staff and coaches. I recommend this gym.",
    image: {
      src: "/images/powergym/members/01-shemagh.jpg",
      width: 896,
      height: 1152,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "basel-abu-saif",
    name: "Basel Abu Saif",
    role: "Google Review — Al-Shati, Dammam",
    quote:
      "A complete gym with lots of varied equipment, pool, jacuzzi and steam. I joined two years ago and still haven't found a better place, especially after the renovations.",
    image: {
      src: "/images/powergym/members/02-gym-tee.jpg",
      width: 896,
      height: 1152,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "ala-howar",
    name: "Ala Howar",
    role: "Google Review — Al-Shati, Dammam",
    quote:
      "A great gym in terms of equipment and how the trainers and reception staff treat you. I strongly recommend it.",
    image: {
      src: "/images/powergym/members/03-ghutra.jpg",
      width: 896,
      height: 1152,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "adel-abdullah",
    name: "Adel Abdullah",
    role: "Google Review — Al-Noor, Dammam",
    quote:
      "The best gym you can join. The place is spacious, everything is clean, and the equipment is constantly being renewed.",
    image: {
      src: "/images/powergym/members/04-casual.jpg",
      width: 896,
      height: 1152,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "algnerar",
    name: "Algnerar",
    role: "Google Review — Al-Noor, Dammam",
    quote:
      "A complete place with all the equipment, pool, jacuzzi, steam, and coaches beside you 24 hours. Best of all, the gym is open 24 hours.",
    image: {
      src: "/images/powergym/members/05-hoodie.jpg",
      width: 896,
      height: 1152,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "ahmad",
    name: "Ahmad",
    role: "Google Review — Al-Thuqba, Al Khobar",
    quote:
      "A very special experience. Modern, varied equipment, cooperative trainers who care about details, excellent cleanliness and a motivating atmosphere.",
    image: {
      src: "/images/powergym/members/06-glasses.jpg",
      width: 896,
      height: 1152,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "ggf",
    name: "GGF",
    role: "Google Review — Al-Thuqba, Al Khobar",
    quote:
      "An excellent gym. Lots of equipment, high cleanliness, large space and great prices, especially the annual membership offers.",
    image: {
      src: "/images/powergym/members/07-mature-shemagh.jpg",
      width: 896,
      height: 1152,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "iapple-store",
    name: "iapple store",
    role: "Google Review — Al-Hyper, Al-Ahsa",
    quote:
      "An excellent gym, I recommend it to everyone. Lots of equipment and great coaches. In two months I lost weight, got fitter and my belly disappeared. Thank you, Power Gym.",
    image: {
      src: "/images/powergym/members/08-gym-bag.jpg",
      width: 896,
      height: 1152,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "u-review",
    name: "U",
    role: "Google Review — Al-Hyper, Al-Ahsa",
    quote:
      "An exceptional experience. The gym is huge with a great variety of machines for the same muscle. Excellent, clean facilities with pool, hot and cold jacuzzi and steam room.",
    image: {
      src: "/images/powergym/members/09-dark-thobe.jpg",
      width: 896,
      height: 1152,
      objectPosition: "50% 20%",
    },
  },
  {
    id: "montsser-hssan",
    name: "Montsser Hssan",
    role: "Google Review — Al-Hyper, Al-Ahsa",
    quote:
      "A professional-level sports club, trainers at the highest level of commitment and guidance, and the cleanliness is outstanding.",
    image: {
      src: "/images/powergym/members/10-athletic-young.jpg",
      width: 896,
      height: 1152,
      objectPosition: "50% 20%",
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
          <div className={styles.starsRow} role="img" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} />
            ))}
          </div>
          <p className={styles.quoteText}>{item.quote}</p>
        </div>

        <div className={styles.authorBlock}>
          <p className={styles.authorName}>{item.name}</p>
          <p className={styles.authorRole}>{item.role}</p>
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
          src="/images/powergym/carousel/slide-3.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={60}
          className={styles.bgImg}
        />
      </div>
      <div className={styles.overlay} aria-hidden="true" />

      <motion.h3
        className={styles.heading}
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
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
