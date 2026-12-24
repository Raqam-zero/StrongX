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
import styles from "./OurTeamSection.module.css";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  xUrl: string;
  instagramUrl: string;
  linkedinUrl: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "william-johnson",
    name: "WILLIAM JOHNSON",
    role: "CEO of Power Gym",
    bio: "William founded Power Gym with a vision to build welcoming, high-performance fitness communities across the United States.",
    image: "/images/NSDeulniGqV0nsLyk9I88UaCMA.jpg",
    xUrl: "https://twitter.com/",
    instagramUrl: "https://www.instagram.com/",
    linkedinUrl: "https://www.linkedin.com/",
  },
  {
    id: "james-smith",
    name: "JAMES SMITH",
    role: "Head Coach of Power Gym",
    bio: "James leads our coaching standards and personalized training programs with over 12 years of strength and conditioning experience.",
    image: "/images/Cgo78Yi2ZzQ3JfFQbErHQ8hH7Uc.jpg",
    xUrl: "https://twitter.com/",
    instagramUrl: "https://www.instagram.com/",
    linkedinUrl: "https://www.linkedin.com/",
  },
  {
    id: "emma-davis",
    name: "EMMA DAVIS",
    role: "Nutritionist of Power Gym",
    bio: "Emma designs sustainable nutrition plans tailored to each member's training goals, recovery, and everyday lifestyle.",
    image: "/images/dNbhdQBOx4OhHvAFb6UW99xBRQU.jpg",
    xUrl: "https://twitter.com/",
    instagramUrl: "https://www.instagram.com/",
    linkedinUrl: "https://www.linkedin.com/",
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
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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

function TeamMemberCard({
  member,
  idx,
  prefersReduced,
}: {
  member: TeamMember;
  idx: number;
  prefersReduced: boolean | null;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [hasPointer, setHasPointer] = useState(false);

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
          alt={`${member.name} — ${member.role}`}
          fill
          sizes="(max-width: 809px) 100vw, (max-width: 1199px) 50vw, 352px"
          className={styles.portrait}
        />
        <div className={styles.gradientOverlay} aria-hidden="true" />

        {/* Social buttons top-right (white background stays white on hover; icon rolls up) */}
        <div className={styles.socialRail}>
          <a
            href={member.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label={`${member.name} on X`}
            onClick={(e) => e.stopPropagation()}
          >
            <span className={styles.socialIconMask}>
              <span className={styles.socialIconTrack}>
                <span className={styles.socialIconGlyph}><XIcon /></span>
                <span className={styles.socialIconGlyph} aria-hidden="true"><XIcon /></span>
              </span>
            </span>
          </a>
          <a
            href={member.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label={`${member.name} on Instagram`}
            onClick={(e) => e.stopPropagation()}
          >
            <span className={styles.socialIconMask}>
              <span className={styles.socialIconTrack}>
                <span className={styles.socialIconGlyph}><InstagramIcon /></span>
                <span className={styles.socialIconGlyph} aria-hidden="true"><InstagramIcon /></span>
              </span>
            </span>
          </a>
          <a
            href={member.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label={`${member.name} on LinkedIn`}
            onClick={(e) => e.stopPropagation()}
          >
            <span className={styles.socialIconMask}>
              <span className={styles.socialIconTrack}>
                <span className={styles.socialIconGlyph}><LinkedInIcon /></span>
                <span className={styles.socialIconGlyph} aria-hidden="true"><LinkedInIcon /></span>
              </span>
            </span>
          </a>
        </div>

        {/* Bottom-left name & role with yellow vertical bar */}
        <div className={styles.cardFooter}>
          <div className={styles.yellowBar} aria-hidden="true" />
          <div className={styles.cardMeta}>
            <h3 className={styles.memberName}>{member.name}</h3>
            <p className={styles.memberRole}>{member.role}</p>
          </div>
        </div>
      </div>

      {/* Mouse-following yellow bio popup card with smooth scale */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className={styles.infoCard}
            role="region"
            aria-label={`${member.name} details`}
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
            <h4 className={styles.infoName}>{member.name}</h4>
            <p className={styles.infoRole}>{member.role}</p>
            <p className={styles.infoBio}>{member.bio}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export function OurTeamSection() {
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
            OUR TEAM
          </h2>
          <p className={styles.subtext}>
            Meet our passionate team, who have been with Power Gym since the very
            beginning.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {TEAM_MEMBERS.map((member, idx) => (
            <TeamMemberCard
              key={member.id}
              member={member}
              idx={idx}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
