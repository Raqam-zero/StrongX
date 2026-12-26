"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import type { ScheduleSlot } from "@/data/services";
import styles from "./ServiceScheduleSection.module.css";

interface ServiceScheduleSectionProps {
  title: string;
  schedulesByBranch?: Record<string, ScheduleSlot[]>;
}

interface PowerGymBranchSchedule {
  name: string;
  nameAr: string;
  city: string;
  category?: string;
  is24Hours: boolean;
}

const POWER_GYM_BRANCHES: PowerGymBranchSchedule[] = [
  { name: "Al-Shati Corniche — Dammam", nameAr: "كورنيش الشاطئ — الدمام", city: "Dammam", category: "Category A", is24Hours: true },
  { name: "Al-Noor — Dammam", nameAr: "حي النور — الدمام", city: "Dammam", category: "Category B+", is24Hours: true },
  { name: "Al-Khaleej — Dammam", nameAr: "حي الخليج — الدمام", city: "Dammam", category: "Category B", is24Hours: false },
  { name: "Ibn Khaldun — Dammam", nameAr: "ابن خلدون — الدمام", city: "Dammam", is24Hours: false },
  { name: "Al-Thuqba — Al Khobar", nameAr: "الثقبة — الخبر", city: "Al Khobar", category: "Category B+", is24Hours: true },
  { name: "Al-Shweikah — Qatif", nameAr: "الشويكة — القطيف", city: "Qatif", is24Hours: true },
  { name: "Al-Hyper, Al-Rashidiyah — Al-Ahsa", nameAr: "الهايبر، الراشدية — الأحساء", city: "Al-Ahsa", is24Hours: true },
  { name: "Al-Shahabiyah — Al-Ahsa", nameAr: "الشهابية — الأحساء", city: "Al-Ahsa", category: "Category B", is24Hours: true },
  { name: "Al-Bandariyah — Al-Ahsa", nameAr: "البندرية — الأحساء", city: "Al-Ahsa", category: "Category B", is24Hours: true },
  { name: "Eastern Cities & Villages — Al-Ahsa", nameAr: "المدن والقرى الشرقية — الأحساء", city: "Al-Ahsa", is24Hours: true },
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

const DAY_LABELS: Record<
  keyof ScheduleSlot["classes"],
  { en: string; ar: string }
> = {
  Saturday: { en: "Saturday", ar: "السبت" },
  Sunday: { en: "Sunday", ar: "الأحد" },
  Monday: { en: "Monday", ar: "الاثنين" },
  Tuesday: { en: "Tuesday", ar: "الثلاثاء" },
  wednesday: { en: "Wednesday", ar: "الأربعاء" },
  Thursday: { en: "Thursday", ar: "الخميس" },
  Friday: { en: "Friday", ar: "الجمعة" },
};

function buildBranchSchedule(
  branch: PowerGymBranchSchedule,
  isAr: boolean
): ScheduleSlot[] {
  if (branch.is24Hours) {
    const open24 = isAr ? "مفتوح 24 ساعة" : "Open 24 Hours";
    const fullAccess = isAr ? "دخول كامل للصالة" : "Full Gym Access";
    const recovery = isAr ? "صالة · مسبح · استشفاء" : "Gym · Pool · Recovery";
    const classes = isAr ? "صالة · حصص · استشفاء" : "Gym · Classes · Recovery";

    return [
      {
        timeStart: "00:00",
        timeEnd: "01:00",
        classes: {
          Saturday: { name: open24, instructor: fullAccess, color: "#efd915" },
          Sunday: { name: open24, instructor: fullAccess, color: "#efd915" },
          Monday: { name: open24, instructor: fullAccess, color: "#efd915" },
          Tuesday: { name: open24, instructor: fullAccess, color: "#efd915" },
          wednesday: { name: open24, instructor: fullAccess, color: "#efd915" },
          Thursday: { name: open24, instructor: fullAccess, color: "#efd915" },
          Friday: {
            name: isAr ? "مفتوح حتى 1 ص" : "Open Until 1 AM",
            instructor: fullAccess,
            color: "#efd915",
          },
        },
      },
      {
        timeStart: "01:00",
        timeEnd: "14:00",
        classes: {
          Saturday: { name: open24, instructor: recovery, color: "#efd915" },
          Sunday: { name: open24, instructor: recovery, color: "#efd915" },
          Monday: { name: open24, instructor: recovery, color: "#efd915" },
          Tuesday: { name: open24, instructor: recovery, color: "#efd915" },
          wednesday: { name: open24, instructor: recovery, color: "#efd915" },
          Thursday: { name: open24, instructor: recovery, color: "#efd915" },
          Friday: {
            name: isAr ? "صيانة" : "Maintenance",
            instructor: isAr ? "مغلق 1 ص – 2 م" : "Closed 1 AM – 2 PM",
            color: "#ff5c5c",
          },
        },
      },
      {
        timeStart: "14:00",
        timeEnd: "24:00",
        classes: {
          Saturday: { name: open24, instructor: classes, color: "#efd915" },
          Sunday: { name: open24, instructor: classes, color: "#efd915" },
          Monday: { name: open24, instructor: classes, color: "#efd915" },
          Tuesday: { name: open24, instructor: classes, color: "#efd915" },
          wednesday: { name: open24, instructor: classes, color: "#efd915" },
          Thursday: { name: open24, instructor: classes, color: "#efd915" },
          Friday: {
            name: isAr ? "يفتح 2:00 م" : "Open from 2 PM",
            instructor: fullAccess,
            color: "#efd915",
          },
        },
      },
    ];
  }

  const openLbl = isAr ? "مفتوح" : "Open";
  const hrsLbl = isAr ? "7:00 ص – 12:00 ص" : "7:00 AM – 12:00 AM";
  const fullAccess = isAr ? "دخول كامل للصالة" : "Full Gym Access";

  return [
    {
      timeStart: "07:00",
      timeEnd: "14:00",
      classes: {
        Saturday: { name: openLbl, instructor: hrsLbl, color: "#efd915" },
        Sunday: { name: openLbl, instructor: hrsLbl, color: "#efd915" },
        Monday: { name: openLbl, instructor: hrsLbl, color: "#efd915" },
        Tuesday: { name: openLbl, instructor: hrsLbl, color: "#efd915" },
        wednesday: { name: openLbl, instructor: hrsLbl, color: "#efd915" },
        Thursday: { name: openLbl, instructor: hrsLbl, color: "#efd915" },
        Friday: {
          name: isAr ? "مغلق" : "Closed",
          instructor: isAr ? "يفتح 2:00 م" : "Opens 2:00 PM",
          color: "#ff5c5c",
        },
      },
    },
    {
      timeStart: "14:00",
      timeEnd: "24:00",
      classes: {
        Saturday: { name: openLbl, instructor: fullAccess, color: "#efd915" },
        Sunday: { name: openLbl, instructor: fullAccess, color: "#efd915" },
        Monday: { name: openLbl, instructor: fullAccess, color: "#efd915" },
        Tuesday: { name: openLbl, instructor: fullAccess, color: "#efd915" },
        wednesday: { name: openLbl, instructor: fullAccess, color: "#efd915" },
        Thursday: { name: openLbl, instructor: fullAccess, color: "#efd915" },
        Friday: {
          name: openLbl,
          instructor: isAr ? "2:00 م – 12:00 ص" : "2:00 PM – 12:00 AM",
          color: "#efd915",
        },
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
  const { isAr, t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [selectedBranchName, setSelectedBranchName] = useState(
    POWER_GYM_BRANCHES[0].name
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedBranch =
    POWER_GYM_BRANCHES.find((b) => b.name === selectedBranchName) ??
    POWER_GYM_BRANCHES[0];

  const slots = buildBranchSchedule(selectedBranch, isAr);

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

  const displayTitle = isAr ? "مواعيد عمل صالات القوة الرياضية" : title;

  return (
    <section className={styles.section} aria-label={displayTitle}>
      <div className={styles.container}>
        <motion.div
          className={styles.headerBlock}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className={styles.heading}>{displayTitle}</h2>
          <p className={styles.dateRange}>
            <span className={styles.dateBold}>
              {selectedBranch.is24Hours
                ? t("مفتوح 24 ساعة", "Open 24 Hours")
                : t(
                    "السبت–الخميس 7:00 ص – 12:00 ص · الجمعة 2:00 م – 12:00 ص",
                    "Sat–Thu 7:00 AM – 12:00 AM · Fri 2:00 PM – 12:00 AM"
                  )}
            </span>
            {selectedBranch.is24Hours && (
              <span className={styles.dateMuted}>
                {" "}
                {t(
                  "· مغلق يوم الجمعة من 1:00 ص إلى 2:00 م للصيانة",
                  "· Closed Friday 1:00 AM to 2:00 PM for maintenance"
                )}
              </span>
            )}
          </p>

          <div className={styles.branchRow}>
            <span className={styles.branchLabel}>
              {t("اختر الفرع:", "Choose branch:")}
            </span>
            <div className={styles.dropdownWrap} ref={dropdownRef}>
              <button
                type="button"
                className={styles.dropdownTrigger}
                onClick={() => setDropdownOpen((o) => !o)}
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
              >
                <span>
                  {isAr ? selectedBranch.nameAr : selectedBranch.name}
                </span>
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
                  aria-label={t("اختر الفرع", "Choose branch")}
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
                        {isAr ? branch.nameAr : branch.name}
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
            <PowerGymWatermark className={styles.watermark} />

            <div className={styles.tableGrid}>
              <div className={styles.headerRow}>
                <div className={styles.timeHeaderCell} />
                {DAYS.map((day) => (
                  <div key={day} className={styles.dayHeaderCell}>
                    {isAr ? DAY_LABELS[day].ar : DAY_LABELS[day].en}
                  </div>
                ))}
              </div>

              {slots.map((slot) => (
                <div
                  key={`${slot.timeStart}-${slot.timeEnd}`}
                  className={styles.slotRow}
                >
                  <div className={`${styles.timeCell} ltr-isolate`}>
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
