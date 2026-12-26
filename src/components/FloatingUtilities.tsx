"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./FloatingUtilities.module.css";

export function FloatingUtilities() {
  const { t } = useLanguage();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t("العودة إلى الأعلى", "Back to top")}
      className={`${styles.backToTop} ${
        showBackToTop ? styles.backToTopVisible : ""
      }`}
    >
      <ArrowUp size={18} strokeWidth={2.5} aria-hidden="true" />
      <span className={styles.backToTopLabel}>{t("أعلى", "Top")}</span>
    </button>
  );
}
