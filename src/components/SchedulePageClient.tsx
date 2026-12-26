"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import styles from "./SchedulePageClient.module.css";

const WHATSAPP_URL = "https://wa.me/966544477777";

type CityFilter = "all" | "Dammam" | "Al Khobar" | "Qatif" | "Al-Ahsa";

interface BranchScheduleItem {
  id: string;
  name: string;
  shortName: string;
  city: Exclude<CityFilter, "all">;
  category?: string;
  is24Hours: boolean;
  phone: string;
  phoneHref: string;
  coordinates: string;
}

const BRANCHES: BranchScheduleItem[] = [
  {
    id: "al-shati",
    name: "Al-Shati Corniche — Dammam",
    shortName: "Al-Shati Corniche",
    city: "Dammam",
    category: "Category A",
    is24Hours: true,
    phone: "055 982 4903",
    phoneHref: "tel:+966559824903",
    coordinates: "26.4628,50.1112",
  },
  {
    id: "al-noor",
    name: "Al-Noor — Dammam",
    shortName: "Al-Noor",
    city: "Dammam",
    category: "Category B+",
    is24Hours: true,
    phone: "055 918 7516",
    phoneHref: "tel:+966559187516",
    coordinates: "26.4258,50.0445",
  },
  {
    id: "al-khaleej",
    name: "Al-Khaleej — Dammam",
    shortName: "Al-Khaleej",
    city: "Dammam",
    category: "Category B",
    is24Hours: false,
    phone: "055 948 2513",
    phoneHref: "tel:+966559482513",
    coordinates: "26.4536,50.1235",
  },
  {
    id: "ibn-khaldun",
    name: "Ibn Khaldun — Dammam",
    shortName: "Ibn Khaldun",
    city: "Dammam",
    is24Hours: false,
    phone: "050 840 9349",
    phoneHref: "tel:+966508409349",
    coordinates: "26.4048,50.0682",
  },
  {
    id: "al-thuqba",
    name: "Al-Thuqba — Al Khobar",
    shortName: "Al-Thuqba",
    city: "Al Khobar",
    category: "Category B+",
    is24Hours: true,
    phone: "055 947 3846",
    phoneHref: "tel:+966559473846",
    coordinates: "26.2797,50.1948",
  },
  {
    id: "al-shweikah",
    name: "Al-Shweikah — Qatif",
    shortName: "Al-Shweikah",
    city: "Qatif",
    is24Hours: true,
    phone: "055 947 2039",
    phoneHref: "tel:+966559472039",
    coordinates: "26.5572,50.0091",
  },
  {
    id: "al-hyper",
    name: "Al-Hyper, Al-Rashidiyah — Al-Ahsa",
    shortName: "Al-Hyper",
    city: "Al-Ahsa",
    category: "Category B+",
    is24Hours: true,
    phone: "+966 54 447 7777",
    phoneHref: "tel:+966544477777",
    coordinates: "25.4295,49.5702",
  },
  {
    id: "al-shahabiyah",
    name: "Al-Shahabiyah — Al-Ahsa",
    shortName: "Al-Shahabiyah",
    city: "Al-Ahsa",
    category: "Category B",
    is24Hours: true,
    phone: "050 836 4367",
    phoneHref: "tel:+966508364367",
    coordinates: "25.3792,49.5931",
  },
  {
    id: "al-bandariyah",
    name: "Al-Bandariyah — Al-Ahsa",
    shortName: "Al-Bandariyah",
    city: "Al-Ahsa",
    category: "Category B",
    is24Hours: true,
    phone: "050 976 0943",
    phoneHref: "tel:+966509760943",
    coordinates: "25.3941,49.5664",
  },
  {
    id: "eastern-villages",
    name: "Eastern Cities & Villages — Al-Ahsa",
    shortName: "Eastern Villages",
    city: "Al-Ahsa",
    category: "Category B+",
    is24Hours: true,
    phone: "+966 54 447 7777",
    phoneHref: "tel:+966544477777",
    coordinates: "25.4152,49.6878",
  },
];

const CITY_FILTERS: Array<{ key: CityFilter; label: string }> = [
  { key: "all", label: "All Cities (10)" },
  { key: "Dammam", label: "Dammam (4)" },
  { key: "Al Khobar", label: "Al Khobar (1)" },
  { key: "Qatif", label: "Qatif (1)" },
  { key: "Al-Ahsa", label: "Al-Ahsa (4)" },
];

interface DayRow {
  day: string;
  shortDay: string;
  hours: string;
  note: string;
  isMaintenance?: boolean;
}

function getWeeklyRows(is24Hours: boolean): DayRow[] {
  const weekdays: Array<{ day: string; shortDay: string }> = [
    { day: "Saturday", shortDay: "SAT" },
    { day: "Sunday", shortDay: "SUN" },
    { day: "Monday", shortDay: "MON" },
    { day: "Tuesday", shortDay: "TUE" },
    { day: "Wednesday", shortDay: "WED" },
    { day: "Thursday", shortDay: "THU" },
  ];

  const rows: DayRow[] = weekdays.map((d) => ({
    ...d,
    hours: is24Hours ? "Open 24 Hours" : "7:00 AM – 12:00 AM",
    note: "Full gym, pool, jacuzzi, steam & classes",
  }));

  rows.push(
    is24Hours
      ? {
          day: "Friday",
          shortDay: "FRI",
          hours: "2:00 PM – 12:00 AM (Reopens 2:00 PM)",
          note: "Closed 1:00 AM – 2:00 PM for weekly maintenance",
          isMaintenance: true,
        }
      : {
          day: "Friday",
          shortDay: "FRI",
          hours: "2:00 PM – 12:00 AM",
          note: "Morning closed · Opens 2:00 PM",
          isMaintenance: true,
        }
  );

  return rows;
}

const INCLUDED_ACTIVITIES = [
  {
    title: "Gym, Cardio & Free Weights",
    detail: "Available throughout all operating hours with on-floor coach guidance.",
  },
  {
    title: "Pool, Hot & Cold Jacuzzi, Steam Room",
    detail: "Full recovery access included with every membership category.",
  },
  {
    title: "CrossFit & Swedish Group Classes",
    detail: "Included in membership — contact your branch on WhatsApp for today's class slots.",
  },
  {
    title: "Monthly InBody, Nutrition & Training Plan",
    detail: "Free monthly body analysis and personalized plan updates with our coaches.",
  },
];

export function SchedulePageClient() {
  const [cityFilter, setCityFilter] = useState<CityFilter>("all");
  const [selectedBranchId, setSelectedBranchId] = useState<string>(BRANCHES[0].id);

  const filteredBranches = useMemo(() => {
    if (cityFilter === "all") return BRANCHES;
    return BRANCHES.filter((b) => b.city === cityFilter);
  }, [cityFilter]);

  const activeBranch = useMemo(() => {
    const found = filteredBranches.find((b) => b.id === selectedBranchId);
    return found ?? filteredBranches[0] ?? BRANCHES[0];
  }, [filteredBranches, selectedBranchId]);

  const weeklyRows = useMemo(
    () => getWeeklyRows(activeBranch.is24Hours),
    [activeBranch.is24Hours]
  );

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    activeBranch.coordinates
  )}`;

  const handleCityChange = (nextCity: CityFilter) => {
    setCityFilter(nextCity);
    const firstMatch =
      nextCity === "all"
        ? BRANCHES[0]
        : BRANCHES.find((b) => b.city === nextCity) ?? BRANCHES[0];
    setSelectedBranchId(firstMatch.id);
  };

  return (
    <div className={styles.page}>
      {/* Hero Header */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>10 Eastern Province Branches</span>
          <h1 className={styles.title}>HOURS &amp; SCHEDULE</h1>
          <p className={styles.subtitle}>
            Check weekly operating hours across all 10 Power Gym branches in Dammam,
            Al Khobar, Qatif, and Al-Ahsa.
          </p>

          {/* 2-Card Overview Strip */}
          <div className={styles.summaryGrid}>
            <div className={`${styles.summaryCard} ${styles.summaryCardHighlight}`}>
              <div className={styles.summaryTop}>
                <span className={styles.dotYellow} aria-hidden="true" />
                <span className={styles.summaryLabel}>8 Flagship Branches</span>
              </div>
              <p className={styles.summaryTitle}>Open 24 Hours Daily</p>
              <p className={styles.summaryMeta}>
                Closed Friday 1:00 AM – 2:00 PM for weekly maintenance.
              </p>
            </div>

            <div className={styles.summaryCard}>
              <div className={styles.summaryTop}>
                <span className={styles.dotMuted} aria-hidden="true" />
                <span className={styles.summaryLabel}>Al-Khaleej &amp; Ibn Khaldun</span>
              </div>
              <p className={styles.summaryTitle}>Sat–Thu 7:00 AM – 12:00 AM</p>
              <p className={styles.summaryMeta}>
                Friday 2:00 PM – 12:00 AM · Dammam branches.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Branch Schedule Explorer */}
      <section className={styles.explorerSection} aria-label="Branch weekly schedule">
        <div className={styles.container}>
          {/* City Filter Bar */}
          <div className={styles.filterBlock}>
            <div className={styles.cityTabs} role="tablist" aria-label="Filter by city">
              {CITY_FILTERS.map((city) => {
                const isActive = cityFilter === city.key;
                return (
                  <button
                    key={city.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.cityTab} ${
                      isActive ? styles.cityTabActive : ""
                    }`}
                    onClick={() => handleCityChange(city.key)}
                  >
                    {city.label}
                  </button>
                );
              })}
            </div>

            {/* Branch Selector Pills */}
            <div
              className={styles.branchRail}
              role="listbox"
              aria-label="Select branch"
            >
              {filteredBranches.map((branch) => {
                const isSelected = branch.id === activeBranch.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`${styles.branchPill} ${
                      isSelected ? styles.branchPillActive : ""
                    }`}
                    onClick={() => setSelectedBranchId(branch.id)}
                  >
                    <span className={styles.branchPillName}>{branch.shortName}</span>
                    <span className={styles.branchPillTag}>
                      {branch.is24Hours ? "24H" : "7AM–12AM"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Branch Schedule Card */}
          <div className={styles.scheduleCard}>
            <div className={styles.cardHeader}>
              <div className={styles.cardHeaderInfo}>
                <div className={styles.badgeRow}>
                  <span
                    className={`${styles.statusPill} ${
                      activeBranch.is24Hours ? styles.statusPill24 : styles.statusPillLtd
                    }`}
                  >
                    <Clock size={12} aria-hidden="true" />
                    {activeBranch.is24Hours ? "Open 24 Hours" : "Limited Hours"}
                  </span>
                  {activeBranch.category && (
                    <span className={styles.categoryPill}>{activeBranch.category}</span>
                  )}
                </div>
                <h2 className={styles.branchHeading}>{activeBranch.name}</h2>
                <a href={activeBranch.phoneHref} className={styles.phoneLink}>
                  <Phone size={14} aria-hidden="true" />
                  <span>{activeBranch.phone}</span>
                </a>
              </div>

              <div className={styles.cardHeaderActions}>
                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.directionsBtn}
                >
                  <MapPin size={15} aria-hidden="true" />
                  <span>Directions</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsappBtn}
                >
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Clean 7-Day Weekly Rows (zero horizontal table scroll on mobile!) */}
            <div className={styles.weekList}>
              {weeklyRows.map((row) => (
                <div
                  key={row.day}
                  className={`${styles.dayRow} ${
                    row.isMaintenance ? styles.dayRowFriday : ""
                  }`}
                >
                  <div className={styles.dayNameCol}>
                    <span
                      className={`${styles.dayDot} ${
                        row.isMaintenance ? styles.dayDotFriday : ""
                      }`}
                      aria-hidden="true"
                    />
                    <span className={styles.dayLabel}>{row.day}</span>
                  </div>
                  <div className={styles.dayHoursCol}>
                    <span
                      className={`${styles.dayHours} ${
                        row.isMaintenance ? styles.dayHoursFriday : ""
                      }`}
                    >
                      {row.hours}
                    </span>
                    <span className={styles.dayNote}>{row.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Included Activities & Group Class Inquiry Card */}
          <div className={styles.activitiesWrap}>
            <div className={styles.activitiesHeader}>
              <h3 className={styles.activitiesTitle}>INCLUDED WITH EVERY VISIT</h3>
              <p className={styles.activitiesSub}>
                Group class timetables (CrossFit &amp; Swedish aerobics) vary by branch.
                Message us on WhatsApp for today&apos;s class slots at{" "}
                <strong>{activeBranch.shortName}</strong>.
              </p>
            </div>

            <div className={styles.activitiesGrid}>
              {INCLUDED_ACTIVITIES.map((item) => (
                <div key={item.title} className={styles.activityCard}>
                  <span className={styles.activityIcon} aria-hidden="true">
                    <Sparkles size={15} />
                  </span>
                  <h4 className={styles.activityCardTitle}>{item.title}</h4>
                  <p className={styles.activityCardDesc}>{item.detail}</p>
                </div>
              ))}
            </div>

            <div className={styles.ctaBanner}>
              <div>
                <p className={styles.ctaTitle}>Need today&apos;s Swedish or CrossFit class times?</p>
                <p className={styles.ctaSub}>
                  Chat directly with Power Gym on WhatsApp (+966 54 447 7777).
                </p>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaBtn}
              >
                <span>Ask on WhatsApp</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
