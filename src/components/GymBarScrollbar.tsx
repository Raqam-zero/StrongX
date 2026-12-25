"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import styles from "./GymBarScrollbar.module.css";

interface GymBarScrollbarProps {
  containerRef?: React.RefObject<HTMLElement | null>;
  variant?: "page" | "contained";
}

function OlympicBarbellIcon() {
  return (
    <svg
      width="22"
      height="64"
      viewBox="0 0 22 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.barbellSvg}
      aria-hidden="true"
    >
      {/* Top sleeve end */}
      <rect x="9.5" y="1" width="3" height="5" rx="1.5" fill="#9E9E9E" />
      {/* Top outer weight plate */}
      <rect x="3" y="6" width="16" height="3.5" rx="1.5" fill="#EFD915" />
      {/* Top inner heavy weight plate */}
      <rect x="1.5" y="10.5" width="19" height="4.5" rx="1.8" fill="#EFD915" stroke="#070708" strokeWidth="0.6" />
      {/* Top collar */}
      <rect x="7.5" y="15.5" width="7" height="2.5" rx="1" fill="#D4D4D8" />
      {/* Long vertical Olympic bar shaft */}
      <rect x="9.75" y="18" width="2.5" height="28" rx="1" fill="#E4E4E7" />
      {/* Center knurling grip accent */}
      <rect x="9.25" y="26" width="3.5" height="12" rx="1" fill="#EFD915" />
      <line x1="9.5" y1="28.5" x2="12.5" y2="28.5" stroke="#070708" strokeWidth="0.7" />
      <line x1="9.5" y1="31" x2="12.5" y2="31" stroke="#070708" strokeWidth="0.7" />
      <line x1="9.5" y1="33.5" x2="12.5" y2="33.5" stroke="#070708" strokeWidth="0.7" />
      <line x1="9.5" y1="36" x2="12.5" y2="36" stroke="#070708" strokeWidth="0.7" />
      {/* Bottom collar */}
      <rect x="7.5" y="46" width="7" height="2.5" rx="1" fill="#D4D4D8" />
      {/* Bottom inner heavy weight plate */}
      <rect x="1.5" y="49" width="19" height="4.5" rx="1.8" fill="#EFD915" stroke="#070708" strokeWidth="0.6" />
      {/* Bottom outer weight plate */}
      <rect x="3" y="54.5" width="16" height="3.5" rx="1.5" fill="#EFD915" />
      {/* Bottom sleeve end */}
      <rect x="9.5" y="58" width="3" height="5" rx="1.5" fill="#9E9E9E" />
    </svg>
  );
}

export function GymBarScrollbar({
  containerRef,
  variant = "page",
}: GymBarScrollbarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isScrollable, setIsScrollable] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const updateProgress = useCallback(() => {
    if (variant === "contained" && containerRef?.current) {
      const el = containerRef.current;
      const maxScroll = el.scrollHeight - el.clientHeight;
      setIsScrollable(maxScroll > 4);
      setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollTop / maxScroll)) : 0);
      return;
    }

    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    setIsScrollable(maxScroll > 4);
    setProgress(maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0);
  }, [containerRef, variant]);

  useEffect(() => {
    updateProgress();

    if (variant === "contained" && containerRef?.current) {
      const el = containerRef.current;
      const onScroll = () => updateProgress();
      el.addEventListener("scroll", onScroll, { passive: true });
      const ro = new ResizeObserver(updateProgress);
      ro.observe(el);
      return () => {
        el.removeEventListener("scroll", onScroll);
        ro.disconnect();
      };
    }

    const onScroll = () => updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [containerRef, variant, updateProgress]);

  const scrollToRatio = useCallback(
    (ratio: number, smooth = false) => {
      const clamped = Math.min(1, Math.max(0, ratio));
      if (variant === "contained" && containerRef?.current) {
        const el = containerRef.current;
        const maxScroll = el.scrollHeight - el.clientHeight;
        if (smooth) {
          el.scrollTo({ top: clamped * maxScroll, behavior: "smooth" });
        } else {
          el.scrollTop = clamped * maxScroll;
        }
      } else {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo({
          top: clamped * maxScroll,
          behavior: smooth ? "smooth" : "auto",
        });
      }
    },
    [containerRef, variant]
  );

  const THUMB_H = 64;

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    e.preventDefault();
    const rect = track.getBoundingClientRect();
    const usableH = Math.max(1, rect.height - THUMB_H);
    const thumbTopPx = progress * usableH;
    const clickY = e.clientY - rect.top;

    // Native scrollbar behavior:
    // - Grabbing the thumb drags smoothly relative to the exact grab point (no jump)
    // - Clicking the rail outside the thumb smoothly jumps to that position
    const hitThumb = clickY >= thumbTopPx - 6 && clickY <= thumbTopPx + THUMB_H + 6;
    const grabOffset = hitThumb ? clickY - thumbTopPx : THUMB_H / 2;

    if (!hitThumb) {
      scrollToRatio((clickY - THUMB_H / 2) / usableH, true);
    }

    setIsDragging(true);
    try {
      track.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture unsupported
    }

    const onMove = (ev: PointerEvent) => {
      const currentRect = track.getBoundingClientRect();
      const currentUsableH = Math.max(1, currentRect.height - THUMB_H);
      const nextTop = ev.clientY - currentRect.top - grabOffset;
      scrollToRatio(nextTop / currentUsableH, false);
    };

    const onUp = (ev: PointerEvent) => {
      setIsDragging(false);
      try {
        track.releasePointerCapture(ev.pointerId);
      } catch {
        // Ignore
      }
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  if (!isScrollable) return null;

  return (
    <div
      ref={trackRef}
      className={`${styles.trackWrap} ${
        variant === "contained" ? styles.contained : styles.page
      } ${isDragging ? styles.dragging : ""}`}
      onPointerDown={handleTrackPointerDown}
      role="scrollbar"
      aria-controls={variant === "contained" ? "branches" : "hero-section"}
      aria-orientation="vertical"
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={variant === "contained" ? "Branch list scrollbar" : "Page scrollbar"}
    >
      <div className={styles.rail}>
        <div
          className={styles.railFill}
          style={{ height: `${progress * 100}%` }}
        />
      </div>
      <div
        className={styles.thumb}
        style={{ top: `calc(${progress} * (100% - 64px))` }}
      >
        <OlympicBarbellIcon />
      </div>
    </div>
  );
}
