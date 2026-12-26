"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./OurTeamSection.module.css";

interface TeamMember {
  id: string;
  name: string;
  nameAr: string;
  role: string;
  roleAr: string;
  bio: string;
  bioAr: string;
  image: string;
  instagramUrl: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "hassan-al-qaisoom",
    name: "HASSAN AL-QAISOOM",
    nameAr: "حسن القيسوم",
    role: "IFBB Pro",
    roleAr: "بطل محترف IFBB Pro",
    bio: "Hassan is an IFBB Pro champion with Power Gym, celebrated by the gym for winning a medal.",
    bioAr: "حسن بطل محترف IFBB Pro مع صالات القوة الرياضية، احتفى به النادي بعد تحقيقه ميدالية مميزة.",
    image: "/images/powergym/trainers/01-hassan-alqaisoom-cover.jpg",
    instagramUrl: "https://www.instagram.com/ifbbpro_hassanq/",
  },
  {
    id: "abdullah-buhaleem",
    name: "ABDULLAH BUHALEEM",
    nameAr: "عبدالله بوحليم",
    role: "IFBB Pro",
    roleAr: "بطل محترف IFBB Pro",
    bio: "Abdullah is a professional champion who placed 3rd at the Hong Kong Pro Show.",
    bioAr: "عبدالله بطل محترف حقّق المركز الثالث في بطولة هونغ كونغ للمحترفين (Hong Kong Pro Show).",
    image: "/images/powergym/trainers/02-abdullah-buhaleem-cover.jpg",
    instagramUrl: "https://www.instagram.com/abdullah_ifbb_pro/",
  },
  {
    id: "ali-abu-al-makarem",
    name: "ALI ABU AL-MAKAREM",
    nameAr: "علي أبو المكارم",
    role: "IFBB Pro",
    roleAr: "بطل محترف IFBB Pro",
    bio: "Ali is an IFBB Pro and Champion of Champions of the Kingdom.",
    bioAr: "علي بطل محترف IFBB Pro وحائز على لقب بطل أبطال المملكة.",
    image: "/images/powergym/trainers/03-ali-abu-almakarem-cover.jpg",
    instagramUrl: "https://www.instagram.com/abualmakarem.92/",
  },
];

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TeamMemberCard({
  member,
  idx,
  prefersReduced,
  isAr,
}: {
  member: TeamMember;
  idx: number;
  prefersReduced: boolean | null;
  isAr: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hasPointer, setHasPointer] = useState(false);

  const displayName = isAr ? member.nameAr : member.name;
  const displayRole = isAr ? member.roleAr : member.role;
  const displayBio = isAr ? member.bioAr : member.bio;

  const rawX = useMotionValue(20);
  const rawY = useMotionValue(200);
  const springX = useSpring(rawX, { stiffness: 110, damping: 24, mass: 1 });
  const springY = useSpring(rawY, { stiffness: 110, damping: 24, mass: 1 });

  const updatePointer = (clientX: number, clientY: number) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(-12, Math.min(rect.width - 160, clientX - rect.left + 14));
    const y = Math.max(16, Math.min(rect.height - 140, clientY - rect.top + 14));
    rawX.set(x);
    rawY.set(y);
  };

  return (
    <motion.article
      ref={cardRef}
      className={styles.card}
      initial={prefersReduced ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: idx * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={(e) => {
        setHasPointer(true);
        updatePointer(e.clientX, e.clientY);
        setIsOpen(true);
      }}
      onMouseMove={(e) => {
        if (!hasPointer) setHasPointer(true);
        updatePointer(e.clientX, e.clientY);
      }}
      onMouseLeave={() => {
        setIsOpen(false);
        setHasPointer(false);
      }}
      onClick={() => setIsOpen((prev) => !prev)}
      data-team-card={member.id}
    >
      <div className={styles.cardMedia}>
        <Image
          src={member.image}
          alt={`${displayName} — ${displayRole}`}
          fill
          sizes="(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 352px"
          className={styles.portrait}
        />
        <div className={styles.gradientOverlay} aria-hidden="true" />

        {/* Social buttons top-right (white background stays white on hover; icon rolls up) */}
        <div className={styles.socialRail}>
          <a
            href={member.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label={isAr ? `حساب ${displayName} على إنستغرام` : `${member.name} on Instagram`}
            onClick={(e) => e.stopPropagation()}
          >
            <span className={styles.socialIconMask}>
              <span className={styles.socialIconTrack}>
                <span className={styles.socialIconGlyph}><InstagramIcon /></span>
                <span className={styles.socialIconGlyph} aria-hidden="true"><InstagramIcon /></span>
              </span>
            </span>
          </a>
        </div>

        {/* Bottom-left name & role with yellow vertical bar */}
        <div className={styles.cardFooter}>
          <div className={styles.yellowBar} aria-hidden="true" />
          <div className={styles.cardMeta}>
            <h3 className={styles.memberName}>{displayName}</h3>
            <p className={styles.memberRole}>{displayRole}</p>
          </div>
        </div>
      </div>

      {/* Mouse-following yellow bio popup card with smooth scale */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.infoCard}
            role="region"
            aria-label={isAr ? `نبذة عن ${displayName}` : `${member.name} details`}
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
            <h4 className={styles.infoName}>{displayName}</h4>
            <p className={styles.infoRole}>{displayRole}</p>
            <p className={styles.infoBio}>{displayBio}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export function OurTeamSection() {
  const { isAr, t } = useLanguage();
  const prefersReduced = useReducedMotion();

  return (
    <section className={styles.section} aria-labelledby="our-team-heading">
      <div className={styles.container}>
        <motion.div
          className={styles.headerBlock}
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 id="our-team-heading" className={styles.heading}>
            {t("فريقنا", "OUR TEAM")}
          </h2>
          <p className={styles.subtext}>
            {t(
              "تعرّف على فريقنا الشغوف من الأبطال والمدربين الذين يقفون خلف نجاح صالات القوة الرياضية.",
              "Meet our passionate team, who have been with Power Gym since the very beginning."
            )}
          </p>
        </motion.div>

        <div className={styles.grid}>
          {TEAM_MEMBERS.map((member, idx) => (
            <TeamMemberCard
              key={member.id}
              member={member}
              idx={idx}
              prefersReduced={prefersReduced}
              isAr={isAr}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
