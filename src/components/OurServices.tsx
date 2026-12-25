"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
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
    delay: 0.3,
  },
  {
    id: "service-yoga",
    label: "AEROBICS",
    href: "/yoga",
    src: "/images/LqURARtPkDasnz8xNZRw6V7LVc.png",
    width: 989,
    height: 1033,
    objectPosition: "50% 50%",
    delay: 0.4,
  },
  {
    id: "service-kickfit",
    label: "CROSSFIT",
    href: "/kickfit",
    src: "/images/ZiSz1ONCwWlZSSTVgpW4sZm1hI.png",
    width: 714,
    height: 1200,
    objectPosition: "50% 50%",
    delay: 0.5,
  },
  {
    id: "service-group-x",
    label: "GROUP X",
    href: "/group-x",
    src: "/images/H2mFADPlDeJZEZVhsqozg6Yc0.jpg",
    width: 836,
    height: 865,
    objectPosition: "50% 50%",
    delay: 0.6,
  },
  {
    id: "service-swimming",
    label: "SWIMMING",
    href: "/swimming",
    src: "/images/JrDw3jtgKjcQOYfgKW5tggM5U.jpg",
    width: 1902,
    height: 3000,
    objectPosition: "50% 50%",
    delay: 0.7,
  },
];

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
            style={{ objectPosition: service.objectPosition }}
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
        style={{ objectPosition: service.objectPosition }}
      />
    );
  };

  return (
    <motion.div
      id={service.id}
      className={styles.columnOuter}
      initial={prefersReduced ? false : { opacity: 0, y: 104 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={springDelay(service.delay)}
    >
      <Link
        href={service.href}
        className={styles.columnLink}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <motion.div
          className={styles.imageWrap}
          animate={{ scale: !prefersReduced && hovered ? 1.07 : 1 }}
          transition={{
            type: "spring",
            stiffness: 700,
            damping: 60,
            mass: 1,
          }}
        >
          {renderImage()}
        </motion.div>

        <motion.div
          className={styles.overlay}
          aria-hidden="true"
          animate={{ opacity: hovered ? 0.28 : 0.4 }}
          transition={{
            type: "spring",
            stiffness: 700,
            damping: 60,
            mass: 1,
          }}
        />

        <span className={styles.label}>{service.label}</span>
      </Link>
    </motion.div>
  );
}

interface ExtraServiceCard {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  width: number;
  height: number;
}

// TODO: Replace extra service card images with real Power Gym photos in /public/images/powergym/
const EXTRA_SERVICES: ExtraServiceCard[] = [
  {
    id: "chest-zone",
    title: "CHEST ZONE",
    description:
      "Dedicated plate-loaded and cable chest machines engineered for upper, mid, and lower pectoral growth.",
    href: "/gym",
    image: "/images/ZRkgdTk7bfC1Hb0kDHPt7vPLqOk.png",
    width: 1280,
    height: 853,
  },
  {
    id: "shoulders-zone",
    title: "SHOULDERS ZONE",
    description:
      "Isolated lateral raise, overhead press, and rear-delt stations for complete shoulder development.",
    href: "/gym",
    image: "/images/QCoTSMtHpimr9lp2CmaQOtriXU.png",
    width: 2000,
    height: 1334,
  },
  {
    id: "legs-zone",
    title: "LEGS ZONE",
    description:
      "Heavy squat racks, hack squats, leg presses, and hamstring machines built for lower-body strength.",
    href: "/gym",
    image: "/images/8pjYdTm9Om62CflNUsF8dHqkrlQ.png",
    width: 1620,
    height: 1334,
  },
  {
    id: "free-weights",
    title: "FREE WEIGHTS",
    description:
      "Full dumbbell racks, Olympic barbells, and competition benches for classic bodybuilding and strength.",
    href: "/gym",
    image: "/images/W1L5fI4RpqurtydbmGY5crv0ItM.jpg",
    width: 2500,
    height: 1666,
  },
  {
    id: "cardio",
    title: "CARDIO",
    description:
      "Commercial treadmills, ellipticals, bikes, and stair climbers for stamina and fat-loss conditioning.",
    href: "/gym",
    image: "/images/LsEJrnNgbBAk08pLHwNcDRF4oLo.jpeg",
    width: 2000,
    height: 1334,
  },
  {
    id: "functional-training",
    title: "FUNCTIONAL TRAINING",
    description:
      "Dedicated turf, sleds, kettlebells, and battle ropes for athletic power and total-body conditioning.",
    href: "/kickfit",
    image: "/images/Nwpxc7wyCpWIf8SpIOerBWlWAuE.png",
    width: 1600,
    height: 1067,
  },
  {
    id: "hot-jacuzzi",
    title: "HOT JACUZZI",
    description:
      "Warm hydrotherapy jacuzzi to relax sore muscles, boost circulation, and unwind after heavy lifts.",
    href: "/swimming",
    image: "/images/JrDw3jtgKjcQOYfgKW5tggM5U.jpg",
    width: 1902,
    height: 3000,
  },
  {
    id: "cold-jacuzzi",
    title: "COLD JACUZZI",
    description:
      "Cold plunge recovery pool to reduce inflammation, speed up muscle recovery, and restore energy.",
    href: "/swimming",
    image: "/images/3NQ2hTKw8x848o2BXtnEqeKOFt8.jpg",
    width: 1600,
    height: 1067,
  },
  {
    id: "steam-room",
    title: "STEAM ROOM",
    description:
      "Aromatic steam rooms that open pores, ease muscle tension, and elevate post-workout recovery.",
    href: "/swimming",
    image: "/images/hhJrVbRqcHPwU6qm1bxtCr1NuXY.png",
    width: 3000,
    height: 2250,
  },
  {
    id: "massage",
    title: "MASSAGE",
    description:
      "Sports recovery massage (paid extra: 115 SAR/session, 500 SAR/5 sessions, 900 SAR/10 sessions).",
    href: "/contact-us",
    image: "/images/LBvpiw960P7eEQsfPGn4gM6p5s.png",
    width: 1440,
    height: 1080,
  },
  {
    id: "posing-room",
    title: "POSING ROOM",
    description:
      "Dedicated bodybuilding posing room with full-length mirrors and stage lighting for physique checks.",
    href: "/gym",
    image: "/images/LMf0H8b1MNKO0RwpkoYqfCtUaOg.jpeg",
    width: 2750,
    height: 1833,
  },
  {
    id: "inbody",
    title: "INBODY",
    description:
      "Free monthly InBody composition scan tracking muscle mass, body fat percentage, and metabolic progress.",
    href: "/gym",
    image: "/images/64IsefqJykeOf5kk2ETV1gkGQ.jpg",
    width: 1000,
    height: 667,
  },
  {
    id: "nutrition",
    title: "NUTRITION",
    description:
      "Free monthly personalized diet and macro nutrition plan tailored to your bulking or cutting goals.",
    href: "/gym",
    image: "/images/LCCMMGLq0ltGKumFa9u0MHb5o.jpg",
    width: 2121,
    height: 1414,
  },
  {
    id: "training-plan",
    title: "TRAINING PLAN",
    description:
      "Free monthly structured workout split designed for steady strength and hypertrophy progression.",
    href: "/gym",
    image: "/images/PGAbUTA6vfEEZzEnxTdQDESoOU.png",
    width: 1500,
    height: 1000,
  },
  {
    id: "coaching",
    title: "COACHING",
    description:
      "Free monthly coach guidance on form, machine setup, and training execution across the gym floor.",
    href: "/about-us",
    image: "/images/DOzktr1SJvtZ2JWlN1robGanA.jpg",
    width: 2121,
    height: 1414,
  },
  {
    id: "prayer-room",
    title: "PRAYER ROOM",
    description:
      "Clean, quiet, dedicated prayer room inside our branches for comfortable daily prayers.",
    href: "/about-us",
    image: "/images/HJRDzDi84uefoHHZYsokhFiak.png",
    width: 1920,
    height: 1170,
  },
  {
    id: "lockers",
    title: "LOCKERS",
    description:
      "Personal smart lockers keeping your gym bag, gear, and valuables safe while you train.",
    href: "/gym",
    image: "/images/LBvpiw960P7eEQsfPGn4gM6p5s.png",
    width: 1440,
    height: 1080,
  },
  {
    id: "showers",
    title: "SHOWERS",
    description:
      "Clean, private hot and cold shower facilities to refresh immediately after your session.",
    href: "/gym",
    image: "/images/hhJrVbRqcHPwU6qm1bxtCr1NuXY.png",
    width: 3000,
    height: 2250,
  },
  {
    id: "sport-fashion-store",
    title: "SPORT FASHION STORE",
    description:
      "On-site sportswear store stocked with training apparel, belts, straps, and gym essentials.",
    href: "/about-us",
    image: "/images/H2mFADPlDeJZEZVhsqozg6Yc0.jpg",
    width: 836,
    height: 865,
  },
  {
    id: "open-24-hours",
    title: "OPEN 24 HOURS",
    description:
      "Flagship branches open 24 hours so you can train any time day or night (minimum age 16).",
    href: "/contact-us",
    image: "/images/mQQvrq8NMRY7rWMxsKhWbEmR8dM.jpg",
    width: 3028,
    height: 2010,
  },
  {
    id: "championships",
    title: "CHAMPIONSHIPS",
    description:
      "Bodybuilding championship culture supporting competitive athletes from training hall to the podium.",
    href: "/about-us",
    image: "/images/CjTKhc1hqRGghfDwFauIOmxorlk.jpg",
    width: 2000,
    height: 3000,
  },
];

export function OurServices() {
  const prefersReduced = useReducedMotion();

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
          Explore Power Gym&apos;s 5 core services plus 21 dedicated zones,
          recovery facilities, and member perks (minimum age 16).
        </motion.p>
      </div>

      <div className={styles.columns}>
        {SERVICES.map((service) => (
          <ServiceColumn
            key={service.id}
            service={service}
            prefersReduced={prefersReduced}
          />
        ))}
      </div>

      <div className={styles.extraServicesWrap}>
        <div className={styles.extraGrid}>
          {EXTRA_SERVICES.map((item) => (
            <Link key={item.id} href={item.href} className={styles.extraCard}>
              <div className={styles.extraImageBox}>
                <Image
                  src={item.image}
                  alt={item.title}
                  width={item.width}
                  height={item.height}
                  sizes="(min-width: 1200px) 400px, (min-width: 810px) 45vw, 100vw"
                  className={styles.extraImage}
                />
              </div>
              <div className={styles.extraBody}>
                <h3 className={styles.extraTitle}>{item.title}</h3>
                <p className={styles.extraDesc}>{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
