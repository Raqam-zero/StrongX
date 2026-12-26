"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./ExpertTrainersSection.module.css";

interface TrainerData {
  id: string;
  roleKey: "IFBB Pro" | "Bodybuilding Champion" | "Personal Coach";
  verticalRole: string;
  verticalRoleAr: string;
  verticalName: string;
  verticalNameAr: string;
  hoverBio: string;
  hoverBioAr: string;
  image: {
    src: string;
    width: number;
    height: number;
    objectPosition?: string;
  };
  instagramUrl: string;
  column: "left" | "right";
  delay: number;
}

const TRAINERS: TrainerData[] = [
  {
    id: "hassan-al-qaisoom",
    roleKey: "IFBB Pro",
    verticalRole: "IFBB Pro",
    verticalRoleAr: "محترف IFBB Pro",
    verticalName: "HASSAN AL-QAISOOM",
    verticalNameAr: "حسن القيسوم",
    hoverBio:
      "Hassan is an IFBB Pro champion with Power Gym, celebrated by the gym for winning a medal.",
    hoverBioAr:
      "بطل محترف (IFBB Pro) في صالات القوة الرياضية، حاز على تكريم النادي لإنجازه وحصوله على ميدالية في البطولات.",
    image: {
      src: "/images/powergym/trainers/01-hassan-alqaisoom-cover.jpg",
      width: 1408,
      height: 1760,
    },
    instagramUrl: "https://www.instagram.com/ifbbpro_hassanq/",
    column: "left",
    delay: 0.35,
  },
  {
    id: "abdullah-buhaleem",
    roleKey: "IFBB Pro",
    verticalRole: "IFBB Pro",
    verticalRoleAr: "محترف IFBB Pro",
    verticalName: "ABDULLAH BUHALEEM",
    verticalNameAr: "عبدالله بوحليم",
    hoverBio:
      "Abdullah is a professional champion who placed 3rd at the Hong Kong Pro Show.",
    hoverBioAr:
      "بطل محترف حقق المركز الثالث في بطولة هونغ كونغ للمحترفين (Hong Kong Pro Show).",
    image: {
      src: "/images/powergym/trainers/02-abdullah-buhaleem-cover.jpg",
      width: 1152,
      height: 2096,
    },
    instagramUrl: "https://www.instagram.com/abdullah_ifbb_pro/",
    column: "right",
    delay: 0.4,
  },
  {
    id: "ali-abu-al-makarem",
    roleKey: "IFBB Pro",
    verticalRole: "IFBB Pro",
    verticalRoleAr: "محترف IFBB Pro",
    verticalName: "ALI ABU AL-MAKAREM",
    verticalNameAr: "علي أبو المكارم",
    hoverBio:
      "Ali is an IFBB Pro and Champion of Champions of the Kingdom.",
    hoverBioAr:
      "بطل محترف (IFBB Pro) وحاصل على لقب بطل أبطال المملكة.",
    image: {
      src: "/images/powergym/trainers/03-ali-abu-almakarem-cover.jpg",
      width: 1152,
      height: 2096,
    },
    instagramUrl: "https://www.instagram.com/abualmakarem.92/",
    column: "left",
    delay: 0.45,
  },
  {
    id: "meshaal-al-hassan",
    roleKey: "IFBB Pro",
    verticalRole: "IFBB Pro",
    verticalRoleAr: "محترف IFBB Pro",
    verticalName: "MESHAAL AL-HASSAN",
    verticalNameAr: "مشعل الحسن",
    hoverBio:
      "Meshaal is a professional champion of Power Gym who competed at Saudi Classic 2026.",
    hoverBioAr:
      "بطل محترف في صالات القوة الرياضية وشارك في بطولة سعودي كلاسيك 2026.",
    image: {
      src: "/images/powergym/trainers/04-meshaal-alhassan-cover.jpg",
      width: 1152,
      height: 2096,
    },
    instagramUrl: "https://www.instagram.com/mishal.fit/",
    column: "right",
    delay: 0.5,
  },
  {
    id: "mohamed-al-bagshi",
    roleKey: "IFBB Pro",
    verticalRole: "IFBB Pro",
    verticalRoleAr: "محترف IFBB Pro",
    verticalName: "MOHAMED AL-BAGSHI",
    verticalNameAr: "محمد البقشي",
    hoverBio:
      "Mohamed is an international professional champion preparing for the Evls Prague Pro.",
    hoverBioAr:
      "بطل دولي محترف يستعد للمشاركة في بطولة Evls Prague Pro.",
    image: {
      src: "/images/powergym/trainers/05-mohamed-albagshi-cover.jpg",
      width: 1152,
      height: 2096,
    },
    instagramUrl: "https://www.instagram.com/muhammda_/",
    column: "left",
    delay: 0.35,
  },
  {
    id: "abdullah-al-boali",
    roleKey: "Bodybuilding Champion",
    verticalRole: "Bodybuilding Champion",
    verticalRoleAr: "بطل كمال أجسام",
    verticalName: "ABDULLAH AL-BOALI",
    verticalNameAr: "عبدالله البوعلي",
    hoverBio:
      "Abdullah is a bodybuilding champion who reached the podium with Power Gym.",
    hoverBioAr:
      "بطل كمال أجسام صعد إلى منصات التتويج مع صالات القوة الرياضية.",
    image: {
      src: "/images/powergym/trainers/06-abdullah-alboali-cover.jpg",
      width: 1152,
      height: 2096,
    },
    instagramUrl: "https://www.instagram.com/powergym.sa/",
    column: "right",
    delay: 0.4,
  },
  {
    id: "baqer-al-hassan",
    roleKey: "Bodybuilding Champion",
    verticalRole: "Bodybuilding Champion",
    verticalRoleAr: "بطل كمال أجسام",
    verticalName: "BAQER AL-HASSAN",
    verticalNameAr: "باقر الحسن",
    hoverBio: "Baqer is a bodybuilding champion with Power Gym.",
    hoverBioAr: "بطل كمال أجسام في صالات القوة الرياضية.",
    image: {
      src: "/images/powergym/trainers/07-baqer-alhassan-cover.jpg",
      width: 1152,
      height: 2096,
    },
    instagramUrl: "https://www.instagram.com/baqer.16/",
    column: "left",
    delay: 0.45,
  },
  {
    id: "yousef-al-nuaimi",
    roleKey: "Bodybuilding Champion",
    verticalRole: "Bodybuilding Champion",
    verticalRoleAr: "بطل كمال أجسام",
    verticalName: "YOUSEF AL-NUAIMI",
    verticalNameAr: "يوسف النعيمي",
    hoverBio: "Yousef is a bodybuilding champion with Power Gym.",
    hoverBioAr: "بطل كمال أجسام في صالات القوة الرياضية.",
    image: {
      src: "/images/powergym/trainers/08-yousef-alnuaimi-cover.jpg",
      width: 1152,
      height: 2096,
    },
    instagramUrl: "https://www.instagram.com/al.ysfe/",
    column: "right",
    delay: 0.5,
  },
  {
    id: "akram-buarish",
    roleKey: "Personal Coach",
    verticalRole: "Personal Coach",
    verticalRoleAr: "مدرب شخصي معتمد",
    verticalName: "AKRAM BUARISH",
    verticalNameAr: "أكرم بوعريش",
    hoverBio:
      "Akram is a certified personal coach and bodybuilding champion with Power Gym.",
    hoverBioAr:
      "مدرب شخصي معتمد وبطل كمال أجسام في صالات القوة الرياضية.",
    image: {
      src: "/images/powergym/trainers/09-akram-buarish-cover.jpg",
      width: 1152,
      height: 2096,
    },
    instagramUrl: "https://www.instagram.com/coach_kr45/",
    column: "left",
    delay: 0.35,
  },
];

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

function InfoCardWatermark() {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/images/powergym/logo-black.png"
      alt=""
      aria-hidden="true"
      className={styles.infoCardWatermark}
      style={{ opacity: 0.08, objectFit: "contain" }}
    />
  );
}

function TrainerCard({
  trainer,
  isAr,
  inView,
  prefersReduced,
  activeCardId,
  setActiveCardId,
}: {
  trainer: TrainerData;
  isAr: boolean;
  inView: boolean;
  prefersReduced: boolean | null;
  activeCardId: string | null;
  setActiveCardId: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const isOpen = activeCardId === trainer.id;
  const photoBoxRef = useRef<HTMLDivElement>(null);
  const [hasPointer, setHasPointer] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 24, mass: 0.85 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const updatePointer = (clientX: number, clientY: number) => {
    const el = photoBoxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cardW = 300;
    const cardH = 170;
    const rawX = clientX - rect.left + 16;
    const rawY = clientY - rect.top - cardH * 0.5;
    const clampedX = Math.max(-20, Math.min(rect.width - cardW + 40, rawX));
    const clampedY = Math.max(12, Math.min(rect.height - cardH - 12, rawY));
    mouseX.set(clampedX);
    mouseY.set(clampedY);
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

  const displayName = isAr ? trainer.verticalNameAr : trainer.verticalName;
  const displayRole = isAr ? trainer.verticalRoleAr : trainer.verticalRole;
  const displayBio = isAr ? trainer.hoverBioAr : trainer.hoverBio;

  return (
    <motion.article
      className={styles.card}
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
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
          <div className={styles.socialRail}>
            <a
              href={trainer.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtn}
              aria-label={`${displayName} on Instagram`}
              onClick={(e) => e.stopPropagation()}
            >
              <InstagramIcon />
            </a>
          </div>

          <Image
            src={trainer.image.src}
            width={trainer.image.width}
            height={trainer.image.height}
            alt={`${displayName} - ${displayRole}`}
            sizes="(max-width: 809px) 300px, (max-width: 1199px) 360px, 417px"
            className={styles.portraitImg}
            style={
              trainer.image.objectPosition
                ? { objectPosition: trainer.image.objectPosition }
                : undefined
            }
          />
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              className={styles.infoCard}
              role="region"
              aria-label={`${displayName} details`}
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
                <h6 className={styles.infoName}>{displayName}</h6>
                <p className={styles.infoRole}>{displayRole}</p>
              </div>
              <p className={styles.infoBio}>{displayBio}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className={styles.labelTrack} aria-hidden="true">
        <div className={styles.labelRotated}>
          <div className={styles.accentLine} />
          <div className={styles.labelTextGroup}>
            <h6 className={styles.trainerRole}>{displayRole}</h6>
            <h3 className={styles.trainerName}>{displayName}</h3>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

const ROLE_FILTERS = [
  { key: "All", ar: "الكل", en: "All" },
  { key: "IFBB Pro", ar: "محترف IFBB Pro", en: "IFBB Pro" },
  {
    key: "Bodybuilding Champion",
    ar: "أبطال كمال الأجسام",
    en: "Bodybuilding Champion",
  },
  { key: "Personal Coach", ar: "مدرب شخصي", en: "Personal Coach" },
] as const;

type RoleFilter = (typeof ROLE_FILTERS)[number]["key"];

interface ExpertTrainersSectionProps {
  mode?: "preview" | "full";
}

export function ExpertTrainersSection({
  mode = "preview",
}: ExpertTrainersSectionProps) {
  const { isAr, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.05 });
  const prefersReduced = useReducedMotion();
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<RoleFilter>("All");

  const visibleTrainers =
    mode === "preview"
      ? TRAINERS.slice(0, 4)
      : selectedRole === "All"
      ? TRAINERS
      : TRAINERS.filter((tr) => tr.roleKey === selectedRole);

  const leftTrainers = visibleTrainers.filter((_, idx) => idx % 2 === 0);
  const rightTrainers = visibleTrainers.filter((_, idx) => idx % 2 === 1);

  return (
    <section
      ref={sectionRef}
      id="trainers"
      className={styles.section}
      data-section="expert-trainers"
      aria-label={t("مدربون خبراء", "Expert trainers")}
    >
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
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.1 }}
        >
          {t("مدربون وأبطال خبراء", "EXPERT TRAINERS")}
        </motion.h3>
        <motion.p
          className={styles.subtext}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.2 }}
        >
          {t(
            "حقّق أهدافك الرياضية بإشراف نخبة من الأبطال المحترفين والمدربين المعتمدين في صالات القوة الرياضية.",
            "Achieve your fitness goals with our experienced and passionate trainers at Power Gym."
          )}
        </motion.p>

        {mode === "full" && (
          <div
            className={styles.filterBar}
            role="tablist"
            aria-label={t("تصفية المدربين", "Filter trainers by role")}
          >
            {ROLE_FILTERS.map((role) => {
              const count =
                role.key === "All"
                  ? TRAINERS.length
                  : TRAINERS.filter((tr) => tr.roleKey === role.key).length;
              const isActive = selectedRole === role.key;
              return (
                <button
                  key={role.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.filterPill} ${
                    isActive ? styles.filterPillActive : ""
                  }`}
                  onClick={() => {
                    setSelectedRole(role.key);
                    setActiveCardId(null);
                  }}
                >
                  <span>{isAr ? role.ar : role.en}</span>
                  <span className={styles.filterCount}>{count}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className={styles.grid}>
        <div className={styles.colLeft}>
          {leftTrainers.map((trainer) => (
            <TrainerCard
              key={trainer.id}
              trainer={trainer}
              isAr={isAr}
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
              isAr={isAr}
              inView={inView}
              prefersReduced={prefersReduced}
              activeCardId={activeCardId}
              setActiveCardId={setActiveCardId}
            />
          ))}
        </div>
      </div>

      {mode === "preview" && (
        <div className={styles.viewAllWrap}>
          <Link href="/trainers" className={styles.viewAllBtn}>
            <span>
              {t(
                `عرض جميع المدربين (${TRAINERS.length})`,
                `View All ${TRAINERS.length} Trainers`
              )}
            </span>
            <ArrowRight
              size={18}
              strokeWidth={2.2}
              className="rtl-flip"
              aria-hidden="true"
            />
          </Link>
        </div>
      )}
    </section>
  );
}
