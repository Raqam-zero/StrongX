"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import styles from "./PrimaryButton.module.css";

interface PrimaryButtonProps {
  label: string;
  href?: string;
  showIcon?: boolean;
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

export function PrimaryButton({
  label,
  href = "#sign-up",
  showIcon = true,
  fullWidth = false,
  className = "",
  onClick,
}: PrimaryButtonProps) {
  const [hovered, setHovered] = useState(false);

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
      <motion.span layout transition={SPRING} className={styles.label}>
        {label}
      </motion.span>
      {showIcon && (
        <motion.span
          aria-hidden="true"
          className={styles.iconWrap}
          initial={false}
          animate={{
            opacity: hovered ? 0 : 1,
            x: hovered ? 8 : 0,
            width: hovered ? 0 : 20,
          }}
          transition={SPRING}
        >
          <ArrowRight size={20} strokeWidth={2} />
        </motion.span>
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
