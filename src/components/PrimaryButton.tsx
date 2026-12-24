"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import styles from "./PrimaryButton.module.css";

interface PrimaryButtonProps {
  label: string;
  href?: string;
  showIcon?: boolean;
  rollOnHover?: boolean;
  fullWidth?: boolean;
  className?: string;
  onClick?: () => void;
}

const SPRING = {
  type: "spring" as const,
  stiffness: 500,
  damping: 60,
  mass: 1,
};

const ROLL_TRANSITION = {
  duration: 0.28,
  ease: [0.44, 0, 0.56, 1] as const,
};

export function PrimaryButton({
  label,
  href = "#our-services",
  showIcon = true,
  rollOnHover = false,
  fullWidth = false,
  className = "",
  onClick,
}: PrimaryButtonProps) {
  const [hovered, setHovered] = useState(false);
  const prefersReduced = useReducedMotion();

  const isRolling = rollOnHover && !prefersReduced;

  const labelContent = isRolling ? (
    <span className={styles.rollViewport}>
      <motion.span
        className={styles.rollText}
        animate={{ y: hovered ? "-100%" : "0%" }}
        transition={ROLL_TRANSITION}
      >
        {label}
      </motion.span>
      <motion.span
        aria-hidden="true"
        className={styles.rollTextDuplicate}
        animate={{ y: hovered ? "0%" : "100%" }}
        transition={ROLL_TRANSITION}
      >
        {label}
      </motion.span>
    </span>
  ) : (
    <span className={styles.label}>{label}</span>
  );

  const inner = (
    <motion.span
      className={`${styles.button} ${className}`}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={{
        backgroundColor: hovered
          ? "var(--color-yellow-bright)"
          : "var(--color-yellow)",
      }}
      transition={SPRING}
    >
      {labelContent}
      {showIcon && (
        <span aria-hidden="true" className={styles.iconWrap}>
          {prefersReduced ? (
            <ArrowRight size={20} strokeWidth={2} />
          ) : (
            <>
              <motion.span
                className={styles.arrowSlide}
                animate={{ x: hovered ? "125%" : "0%" }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ArrowRight size={20} strokeWidth={2} />
              </motion.span>
              <motion.span
                className={styles.arrowSlide}
                animate={{ x: hovered ? "0%" : "-125%" }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ArrowRight size={20} strokeWidth={2} />
              </motion.span>
            </>
          )}
        </span>
      )}
    </motion.span>
  );

  const wrapperCls = `${styles.wrapper} ${fullWidth ? styles.fullWidth : ""}`;

  if (onClick && !href) {
    return (
      <button type="button" onClick={onClick} className={wrapperCls}>
        {inner}
      </button>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={wrapperCls}>
      {inner}
    </Link>
  );
}
