"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { ScheduleSlot } from "@/data/services";
import styles from "./ServiceScheduleSection.module.css";

interface ServiceScheduleSectionProps {
  title: string;
  schedulesByBranch: Record<string, ScheduleSlot[]>;
}

const BRANCHES = [
  "New York",
  "Washington",
  "California",
  "Montana",
  "Arizona",
  "New Mexico",
  "Colorado",
  "Texas",
];

const DAYS: Array<keyof ScheduleSlot["classes"]> = [
  "Monday",
  "Tuesday",
  "wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

function StrongXWatermark({ className }: { className: string }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/images/powergym/logo-yellow.png"
      alt=""
      aria-hidden="true"
      className={className}
    />
  );
}

export function ServiceScheduleSection({
  title,
  schedulesByBranch,
}: ServiceScheduleSectionProps) {
  const prefersReduced = useReducedMotion();
  const [selectedBranch, setSelectedBranch] = useState("New York");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const slots =
    schedulesByBranch[selectedBranch] || schedulesByBranch["New York"] || [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className={styles.section} aria-label={title}>
      <div className={styles.container}>
        <motion.div
          className={styles.headerBlock}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className={styles.heading}>{title}</h2>
          <p className={styles.dateRange}>
            <span className={styles.dateMuted}>From </span>
            <span className={styles.dateBold}>Jun 24, 2024</span>
            <span className={styles.dateMuted}> to </span>
            <span className={styles.dateBold}>Jun 30, 2024</span>
          </p>

          <div className={styles.branchRow}>
            <span className={styles.branchLabel}>Choose branch:</span>
            <div className={styles.dropdownWrap} ref={dropdownRef}>
              <button
                type="button"
                className={styles.dropdownTrigger}
                onClick={() => setDropdownOpen((o) => !o)}
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
              >
                <span>{selectedBranch}</span>
                <ChevronDown
                  size={16}
                  className={`${styles.chevron} ${
                    dropdownOpen ? styles.chevronOpen : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {dropdownOpen && (
                <ul
                  className={styles.dropdownMenu}
                  role="listbox"
                  aria-label="Choose branch"
                >
                  {BRANCHES.map((branch) => (
                    <li
                      key={branch}
                      role="option"
                      aria-selected={branch === selectedBranch}
                    >
                      <button
                        type="button"
                        className={`${styles.dropdownItem} ${
                          branch === selectedBranch
                            ? styles.dropdownItemActive
                            : ""
                        }`}
                        onClick={() => {
                          setSelectedBranch(branch);
                          setDropdownOpen(false);
                        }}
                      >
                        {branch}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </motion.div>

        <div className={styles.tableScrollWrap}>
          <div className={styles.tableCard}>
            {/* Large centered Power Gym Watermark */}
            <StrongXWatermark className={styles.watermark} />

            <div className={styles.tableGrid}>
              {/* Header Row */}
              <div className={styles.headerRow}>
                <div className={styles.timeHeaderCell} />
                {DAYS.map((day) => (
                  <div key={day} className={styles.dayHeaderCell}>
                    {day}
                  </div>
                ))}
              </div>

              {/* Time Rows */}
              {slots.map((slot) => (
                <div
                  key={`${slot.timeStart}-${slot.timeEnd}`}
                  className={styles.slotRow}
                >
                  <div className={styles.timeCell}>
                    <span>{slot.timeStart}</span>
                    <span>{slot.timeEnd}</span>
                  </div>
                  {DAYS.map((day) => {
                    const cls = slot.classes[day];
                    return (
                      <div key={day} className={styles.classCell}>
                        {cls ? (
                          <div className={styles.classContent}>
                            <span
                              className={styles.colorBar}
                              style={{ backgroundColor: cls.color }}
                              aria-hidden="true"
                            />
                            <div className={styles.classText}>
                              <span className={styles.className}>
                                {cls.name}
                              </span>
                              <span className={styles.instructorName}>
                                {cls.instructor}
                              </span>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
