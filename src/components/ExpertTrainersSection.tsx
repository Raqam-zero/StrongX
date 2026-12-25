"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import styles from "./ExpertTrainersSection.module.css";

interface TrainerData {
  id: string;
  verticalRole: string;
  verticalName: string;
  hoverName: string;
  hoverRole: string;
  hoverBio: string;
  image: {
    src: string;
    width: number;
    height: number;
    objectPosition?: string;
  };
  xUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
  column: "left" | "right";
  delay: number;
}

// Verbatim live site data including intentional vertical vs hover-card name differences
const TRAINERS: TrainerData[] = [
  {
    id: "liam-daniel",
    verticalRole: "Gym Trainer",
    verticalName: "Liam Daniel",
    hoverName: "David Smith",
    hoverRole: "Gym Trainer",
    hoverBio:
      "David is a gym trainer with 15 years of experience, holds an ISSA-CPT certification, and has helped hundreds of students transform their bodies.",
    image: {
      src: "/images/0cLxYA4WrWZauEbVxzvhnZnEeMA.jpg",
      width: 2000,
      height: 3000,
    },
    xUrl: "https://twitter.com/",
    instagramUrl: "https://www.instagram.com/",
    linkedinUrl: "https://www.linkedin.com/",
    column: "left",
    delay: 0.4,
  },
  {
    id: "amelia-rose",
    verticalRole: "Aerobics Trainer",
    verticalName: "Amelia Rose",
    hoverName: "amelia rose",
    hoverRole: "Aerobics Trainer",
    hoverBio:
      "Maya Rose is an aerobics instructor with 8 years of experience, holds a certified group fitness credential, and has taught hundreds of aerobics & Swedish classes at Power Gym.",
    image: {
      src: "/images/BkUA7IDTw1F9XeejipAbrAOqMU.jpg",
      width: 928,
      height: 1111,
    },
    xUrl: "https://twitter.com/",
    instagramUrl: "https://www.instagram.com/",
    linkedinUrl: "https://www.linkedin.com/",
    column: "right",
    delay: 0.6,
  },
  {
    id: "william-garcia",
    verticalRole: "CrossFit Trainer",
    verticalName: "William Garcia",
    hoverName: "omma amir",
    hoverRole: "CrossFit Trainer",
    hoverBio:
      "Omma Amir is a CrossFit & functional training instructor with over 10 years of experience, ISSA-CPT certified, and has successfully trained thousands of students.",
    image: {
      src: "/images/CjTKhc1hqRGghfDwFauIOmxorlk.jpg",
      width: 2000,
      height: 3000,
    },
    xUrl: "https://twitter.com/",
    instagramUrl: "https://www.instagram.com/",
    linkedinUrl: "https://www.linkedin.com/",
    column: "left",
    delay: 0.5,
  },
  {
    id: "evelyn-clarke",
    verticalRole: "Group X Trainer",
    verticalName: "Evelyn Clarke",
    hoverName: "EVELYN CLARKE",
    hoverRole: "Group X Trainer",
    hoverBio:
      "Evelyn Clarke is a Group X instructor with over 8 years of experience, holds a Les Mills Master Trainer certification, and has taught thousands of Group X classes in various formats.",
    image: {
      src: "/images/jzrHysSekMuteP7XfXiBXwbPvBI.png",
      width: 1652,
      height: 1500,
      objectPosition: "58.4% 48.6%",
    },
    xUrl: "https://twitter.com/",
    instagramUrl: "https://www.instagram.com/",
    linkedinUrl: "https://www.linkedin.com/",
    column: "right",
    delay: 0.6,
  },
];

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-7.9c0-1.88-.03-4.3-2.62-4.3-2.62 0-3.02 2.05-3.02 4.16V23h-4V8z" />
    </svg>
  );
}

function InfoCardWatermark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 280 242"
      className={styles.infoCardWatermark}
      aria-hidden="true"
    >
      <g transform="translate(3.784 2.031)">
        <path d="M 0 239.972 L 0 0 L 272.432 0 L 272.432 239.972 Z" fill="transparent" />
        <path
          d="M 64.159 184.917 C 58.163 178.283 53.072 170.82 49.082 162.724 L 34.491 178.094 L 32.435 180.265 C 36.934 187.975 42.28 195.15 48.326 201.644 C 48.869 202.228 49.42 202.802 49.971 203.378 L 51.616 201.644 L 65.788 186.676 C 65.228 186.092 64.694 185.508 64.159 184.917 Z M 44.592 152.047 L 27.237 170.319 C 27.59 171.091 27.96 171.856 28.339 172.62 L 30.527 170.319 L 45.513 154.545 C 45.192 153.715 44.888 152.885 44.592 152.047 Z M 244.092 67.352 L 241.904 69.653 L 226.918 85.426 C 227.239 86.257 227.543 87.087 227.839 87.926 L 245.194 69.653 C 244.84 68.881 244.47 68.116 244.092 67.352 Z M 224.113 38.328 C 223.57 37.745 223.019 37.169 222.46 36.594 L 220.823 38.328 L 206.651 53.296 C 207.202 53.872 207.745 54.455 208.28 55.047 C 214.267 61.68 219.359 69.144 223.348 77.257 L 237.948 61.877 L 240.004 59.716 C 235.497 51.998 230.167 44.838 224.113 38.328 Z"
          fill="rgb(227, 207, 27)"
        />
        <path
          d="M 256.281 119.979 C 256.281 186.138 202.414 239.969 136.218 239.969 C 105.358 239.969 77.179 228.272 55.892 209.079 L 57.422 207.46 L 71.693 192.394 C 88.858 207.691 111.47 216.995 136.218 216.995 C 182.156 216.995 220.74 184.947 230.758 142.041 C 231.285 139.78 231.737 137.495 232.099 135.185 C 232.888 130.229 233.291 125.149 233.291 119.979 C 233.291 108.751 231.375 97.959 227.838 87.923 L 245.193 69.65 C 252.308 84.964 256.281 102.019 256.281 119.979 Z"
          fill="rgb(227, 207, 27)"
        />
        <path
          d="M 216.544 30.881 L 215.014 32.5 L 200.736 47.575 C 183.57 32.27 160.967 22.974 136.218 22.974 C 90.272 22.974 51.688 55.022 41.67 97.929 C 41.144 100.181 40.691 102.465 40.329 104.783 C 39.54 109.731 39.137 114.811 39.137 119.982 C 39.137 131.218 41.053 142.01 44.59 152.047 L 27.235 170.318 C 20.12 155.005 16.148 137.949 16.148 119.982 C 16.148 53.83 70.014 0 136.218 0 C 167.078 0 195.258 11.697 216.544 30.881 Z"
          fill="rgb(227, 207, 27)"
        />
        <path
          d="M 180.221 65.825 L 67.446 184.919 L 65.784 186.678 L 51.613 201.645 L 49.968 203.38 L 39.505 214.427 L 0 214.427 L 32.432 180.266 L 34.488 178.096 L 49.079 162.726 L 51.267 160.416 L 111.837 96.607 L 57.527 96.574 L 86.084 66.227 Z"
          fill="rgb(227, 207, 27)"
        />
        <path
          d="M 272.432 25.546 L 240 59.715 L 237.944 61.876 L 223.345 77.255 L 221.156 79.556 L 160.587 143.357 L 214.897 143.398 L 186.339 173.745 L 92.212 174.148 L 204.986 55.046 L 206.648 53.295 L 220.819 38.327 L 222.456 36.593 L 232.918 25.546 Z"
          fill="rgb(227, 207, 27)"
        />
      </g>
    </svg>
  );
}

function TrainerCard({
  trainer,
  inView,
  prefersReduced,
  activeCardId,
  setActiveCardId,
}: {
  trainer: TrainerData;
  inView: boolean;
  prefersReduced: boolean | null;
  activeCardId: string | null;
  setActiveCardId: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const isOpen = activeCardId === trainer.id;
  const photoBoxRef = useRef<HTMLDivElement>(null);
  const [hasPointer, setHasPointer] = useState(false);

  const rawX = useMotionValue(24);
  const rawY = useMotionValue(260);
  const springX = useSpring(rawX, { stiffness: 110, damping: 24, mass: 1 });
  const springY = useSpring(rawY, { stiffness: 110, damping: 24, mass: 1 });

  const updatePointer = (clientX: number, clientY: number) => {
    const rect = photoBoxRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(-16, Math.min(rect.width - 180, clientX - rect.left + 16));
    const y = Math.max(16, Math.min(rect.height - 140, clientY - rect.top + 16));
    rawX.set(x);
    rawY.set(y);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setHasPointer(true);
    updatePointer(e.clientX, e.clientY);
    setActiveCardId(trainer.id);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hasPointer) setHasPointer(true);
    updatePointer(e.clientX, e.clientY);
  };

  return (
    <motion.article
      className={styles.card}
      initial={prefersReduced ? false : { opacity: 0, y: 104 }}
      animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 30,
        delay: trainer.delay,
      }}
      onMouseLeave={() => {
        setActiveCardId((prev) => (prev === trainer.id ? null : prev));
        setHasPointer(false);
      }}
      onClick={() =>
        setActiveCardId((prev) => (prev === trainer.id ? null : trainer.id))
      }
      data-trainer-card={trainer.id}
    >
      <div
        ref={photoBoxRef}
        className={styles.photoBox}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
      >
        <div className={styles.photoInner}>
          {/* Social links top-left */}
          <div className={styles.socialRail}>
            <a
              href={trainer.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label={`${trainer.verticalName} on X`}
              onClick={(e) => e.stopPropagation()}
            >
              <XIcon />
            </a>
            <a
              href={trainer.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label={`${trainer.verticalName} on Instagram`}
              onClick={(e) => e.stopPropagation()}
            >
              <InstagramIcon />
            </a>
            <a
              href={trainer.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label={`${trainer.verticalName} on LinkedIn`}
              onClick={(e) => e.stopPropagation()}
            >
              <LinkedInIcon />
            </a>
          </div>

          <Image
            src={trainer.image.src}
            width={trainer.image.width}
            height={trainer.image.height}
            alt={`${trainer.verticalName} - ${trainer.verticalRole}`}
            sizes="(max-width: 809px) 300px, (max-width: 1199px) 360px, 417px"
            className={styles.portraitImg}
            style={
              trainer.image.objectPosition
                ? { objectPosition: trainer.image.objectPosition }
                : undefined
            }
          />
        </div>

        {/* Hover / Tap Yellow Bio Card (buttery-smooth spring cursor follow + scale) */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className={styles.infoCard}
              role="region"
              aria-label={`${trainer.hoverName} details`}
              style={
                hasPointer && !prefersReduced
                  ? { left: 0, top: 0, bottom: "auto", x: springX, y: springY }
                  : undefined
              }
              initial={prefersReduced ? false : { opacity: 0, scale: 0.78 }}
              animate={{
                opacity: 1,
                scale: 1,
                transition: { duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
              }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.78,
                      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                    }
              }
            >
              <InfoCardWatermark />
              <div className={styles.infoHeader}>
                <h6 className={styles.infoName}>{trainer.hoverName}</h6>
                <p className={styles.infoRole}>{trainer.hoverRole}</p>
              </div>
              <p className={styles.infoBio}>{trainer.hoverBio}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Right-hand rotated vertical role & name */}
      <div className={styles.labelTrack} aria-hidden="true">
        <div className={styles.labelRotated}>
          <div className={styles.accentLine} />
          <div className={styles.labelTextGroup}>
            <h6 className={styles.trainerRole}>{trainer.verticalRole}</h6>
            <h3 className={styles.trainerName}>{trainer.verticalName}</h3>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ExpertTrainersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  const leftTrainers = TRAINERS.filter((t) => t.column === "left");
  const rightTrainers = TRAINERS.filter((t) => t.column === "right");

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      data-section="expert-trainers"
      aria-label="Expert trainers"
    >
      {/* Background portrait & 80% black overlay */}
      <div className={styles.bgMedia} aria-hidden="true">
        <Image
          src="/images/A1Yi2CbcmDfGLrAKZpFKVI8A4.jpg"
          alt=""
          fill
          sizes="100vw"
          className={styles.bgImg}
        />
      </div>
      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.headerBlock}>
        <motion.h3
          className={styles.heading}
          initial={prefersReduced ? false : { opacity: 0, y: 104 }}
          animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
          transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.1 }}
        >
          EXPERT TRAINERS
        </motion.h3>
        <motion.p
          className={styles.subtext}
          initial={prefersReduced ? false : { opacity: 0, y: 104 }}
          animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 104 }}
          transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.2 }}
        >
          Achieve your fitness goals with our experienced and passionate trainers at Power Gym.
        </motion.p>
      </div>

      <div className={styles.grid}>
        <div className={styles.colLeft}>
          {leftTrainers.map((trainer) => (
            <TrainerCard
              key={trainer.id}
              trainer={trainer}
              inView={inView}
              prefersReduced={prefersReduced}
              activeCardId={activeCardId}
              setActiveCardId={setActiveCardId}
            />
          ))}
        </div>

        <div className={styles.colRight}>
          {rightTrainers.map((trainer) => (
            <TrainerCard
              key={trainer.id}
              trainer={trainer}
              inView={inView}
              prefersReduced={prefersReduced}
              activeCardId={activeCardId}
              setActiveCardId={setActiveCardId}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
