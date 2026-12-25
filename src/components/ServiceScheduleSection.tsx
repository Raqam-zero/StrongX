"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { ScheduleSlot } from "@/data/services";
import styles from "./ServiceScheduleSection.module.css";

interface ServiceScheduleSectionProps {
  title: string;
  schedulesByBranch?: Record<string, ScheduleSlot[]>;
}

interface PowerGymBranchSchedule {
  name: string;
  city: string;
  category?: string;
  is24Hours: boolean;
}

const POWER_GYM_BRANCHES: PowerGymBranchSchedule[] = [
  { name: "Al-Shati Corniche — Dammam", city: "Dammam", category: "Category A", is24Hours: true },
  { name: "Al-Noor — Dammam", city: "Dammam", category: "Category B+", is24Hours: true },
  { name: "Al-Khaleej — Dammam", city: "Dammam", category: "Category B", is24Hours: false },
  { name: "Ibn Khaldun — Dammam", city: "Dammam", is24Hours: false },
  { name: "Al-Thuqba — Al Khobar", city: "Al Khobar", category: "Category B+", is24Hours: true },
  { name: "Al-Shweikah — Qatif", city: "Qatif", is24Hours: true },
  { name: "Al-Hyper, Al-Rashidiyah — Al-Ahsa", city: "Al-Ahsa", is24Hours: true },
  { name: "Al-Shahabiyah — Al-Ahsa", city: "Al-Ahsa", category: "Category B", is24Hours: true },
  { name: "Al-Bandariyah — Al-Ahsa", city: "Al-Ahsa", category: "Category B", is24Hours: true },
  { name: "Eastern Cities & Villages — Al-Ahsa", city: "Al-Ahsa", is24Hours: true },
];

const DAYS: Array<keyof ScheduleSlot["classes"]> = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "wednesday",
  "Thursday",
  "Friday",
];

const DAY_LABELS: Record<keyof ScheduleSlot["classes"], string> = {
  Saturday: "Saturday",
  Sunday: "Sunday",
  Monday: "Monday",
  Tuesday: "Tuesday",
  wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
};

function buildBranchSchedule(branch: PowerGymBranchSchedule): ScheduleSlot[] {
  if (branch.is24Hours) {
    return [
      {
        timeStart: "00:00",
        timeEnd: "01:00",
        classes: {
          Saturday: { name: "Open 24 Hours", instructor: "Full Gym Access", color: "#efd915" },
          Sunday: { name: "Open 24 Hours", instructor: "Full Gym Access", color: "#efd915" },
          Monday: { name: "Open 24 Hours", instructor: "Full Gym Access", color: "#efd915" },
          Tuesday: { name: "Open 24 Hours", instructor: "Full Gym Access", color: "#efd915" },
          wednesday: { name: "Open 24 Hours", instructor: "Full Gym Access", color: "#efd915" },
          Thursday: { name: "Open 24 Hours", instructor: "Full Gym Access", color: "#efd915" },
          Friday: { name: "Open Until 1 AM", instructor: "Full Gym Access", color: "#efd915" },
        },
      },
      {
        timeStart: "01:00",
        timeEnd: "14:00",
        classes: {
          Saturday: { name: "Open 24 Hours", instructor: "Gym · Pool · Recovery", color: "#efd915" },
          Sunday: { name: "Open 24 Hours", instructor: "Gym · Pool · Recovery", color: "#efd915" },
          Monday: { name: "Open 24 Hours", instructor: "Gym · Pool · Recovery", color: "#efd915" },
          Tuesday: { name: "Open 24 Hours", instructor: "Gym · Pool · Recovery", color: "#efd915" },
          wednesday: { name: "Open 24 Hours", instructor: "Gym · Pool · Recovery", color: "#efd915" },
          Thursday: { name: "Open 24 Hours", instructor: "Gym · Pool · Recovery", color: "#efd915" },
          Friday: { name: "Maintenance", instructor: "Closed 1 AM – 2 PM", color: "#ff5c5c" },
        },
      },
      {
        timeStart: "14:00",
        timeEnd: "24:00",
        classes: {
          Saturday: { name: "Open 24 Hours", instructor: "Gym · Classes · Recovery", color: "#efd915" },
          Sunday: { name: "Open 24 Hours", instructor: "Gym · Classes · Recovery", color: "#efd915" },
          Monday: { name: "Open 24 Hours", instructor: "Gym · Classes · Recovery", color: "#efd915" },
          Tuesday: { name: "Open 24 Hours", instructor: "Gym · Classes · Recovery", color: "#efd915" },
          wednesday: { name: "Open 24 Hours", instructor: "Gym · Classes · Recovery", color: "#efd915" },
          Thursday: { name: "Open 24 Hours", instructor: "Gym · Classes · Recovery", color: "#efd915" },
          Friday: { name: "Open from 2 PM", instructor: "Full Gym Access", color: "#efd915" },
        },
      },
    ];
  }

  return [
    {
      timeStart: "07:00",
      timeEnd: "14:00",
      classes: {
        Saturday: { name: "Open", instructor: "7:00 AM – 12:00 AM", color: "#efd915" },
        Sunday: { name: "Open", instructor: "7:00 AM – 12:00 AM", color: "#efd915" },
        Monday: { name: "Open", instructor: "7:00 AM – 12:00 AM", color: "#efd915" },
        Tuesday: { name: "Open", instructor: "7:00 AM – 12:00 AM", color: "#efd915" },
        wednesday: { name: "Open", instructor: "7:00 AM – 12:00 AM", color: "#efd915" },
        Thursday: { name: "Open", instructor: "7:00 AM – 12:00 AM", color: "#efd915" },
        Friday: { name: "Closed", instructor: "Opens 2:00 PM", color: "#ff5c5c" },
      },
    },
    {
      timeStart: "14:00",
      timeEnd: "24:00",
      classes: {
        Saturday: { name: "Open", instructor: "Full Gym Access", color: "#efd915" },
        Sunday: { name: "Open", instructor: "Full Gym Access", color: "#efd915" },
        Monday: { name: "Open", instructor: "Full Gym Access", color: "#efd915" },
        Tuesday: { name: "Open", instructor: "Full Gym Access", color: "#efd915" },
        wednesday: { name: "Open", instructor: "Full Gym Access", color: "#efd915" },
        Thursday: { name: "Open", instructor: "Full Gym Access", color: "#efd915" },
        Friday: { name: "Open", instructor: "2:00 PM – 12:00 AM", color: "#efd915" },
      },
    },
  ];
}

function PowerGymWatermark({ className }: { className: string }) {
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
}: ServiceScheduleSectionProps) {
  const prefersReduced = useReducedMotion();
  const [selectedBranchName, setSelectedBranchName] = useState(
    POWER_GYM_BRANCHES[0].name
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedBranch =
    POWER_GYM_BRANCHES.find((b) => b.name === selectedBranchName) ??
    POWER_GYM_BRANCHES[0];

  const slots = buildBranchSchedule(selectedBranch);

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
            <span className={styles.dateBold}>
              {selectedBranch.is24Hours
                ? "Open 24 Hours"
                : "Sat–Thu 7:00 AM – 12:00 AM · Fri 2:00 PM – 12:00 AM"}
            </span>
            {selectedBranch.is24Hours && (
              <span className={styles.dateMuted}>
                {" "}
                · Closed Friday 1:00 AM to 2:00 PM for maintenance
              </span>
            )}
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
                <span>{selectedBranch.name}</span>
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
                  {POWER_GYM_BRANCHES.map((branch) => (
                    <li
                      key={branch.name}
                      role="option"
                      aria-selected={branch.name === selectedBranch.name}
                    >
                      <button
                        type="button"
                        className={`${styles.dropdownItem} ${
                          branch.name === selectedBranch.name
                            ? styles.dropdownItemActive
                            : ""
                        }`}
                        onClick={() => {
                          setSelectedBranchName(branch.name);
                          setDropdownOpen(false);
                        }}
                      >
                        {branch.name}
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
            <PowerGymWatermark className={styles.watermark} />

            <div className={styles.tableGrid}>
              {/* Header Row */}
              <div className={styles.headerRow}>
                <div className={styles.timeHeaderCell} />
                {DAYS.map((day) => (
                  <div key={day} className={styles.dayHeaderCell}>
                    {DAY_LABELS[day]}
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
