"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./SchedulePageClient.module.css";

const WHATSAPP_URL = "https://wa.me/966544477777";

type CityFilter = "all" | "Dammam" | "Al Khobar" | "Qatif" | "Al-Ahsa";

interface BranchScheduleItem {
  id: string;
  name: string;
  nameAr: string;
  shortName: string;
  shortNameAr: string;
  city: Exclude<CityFilter, "all">;
  category?: string;
  categoryAr?: string;
  is24Hours: boolean;
  phone: string;
  phoneHref: string;
  coordinates: string;
}

const BRANCHES: BranchScheduleItem[] = [
  {
    id: "al-shati",
    name: "Al-Shati Corniche — Dammam",
    nameAr: "كورنيش الشاطئ — الدمام",
    shortName: "Al-Shati Corniche",
    shortNameAr: "كورنيش الشاطئ",
    city: "Dammam",
    category: "Category A",
    categoryAr: "الفئة A",
    is24Hours: true,
    phone: "055 982 4903",
    phoneHref: "tel:+966559824903",
    coordinates: "26.4628,50.1112",
  },
  {
    id: "al-noor",
    name: "Al-Noor — Dammam",
    nameAr: "حي النور — الدمام",
    shortName: "Al-Noor",
    shortNameAr: "حي النور",
    city: "Dammam",
    category: "Category B+",
    categoryAr: "الفئة B+",
    is24Hours: true,
    phone: "055 918 7516",
    phoneHref: "tel:+966559187516",
    coordinates: "26.4258,50.0445",
  },
  {
    id: "al-khaleej",
    name: "Al-Khaleej — Dammam",
    nameAr: "حي الخليج — الدمام",
    shortName: "Al-Khaleej",
    shortNameAr: "حي الخليج",
    city: "Dammam",
    category: "Category B",
    categoryAr: "الفئة B",
    is24Hours: false,
    phone: "055 948 2513",
    phoneHref: "tel:+966559482513",
    coordinates: "26.4536,50.1235",
  },
  {
    id: "ibn-khaldun",
    name: "Ibn Khaldun — Dammam",
    nameAr: "ابن خلدون — الدمام",
    shortName: "Ibn Khaldun",
    shortNameAr: "ابن خلدون",
    city: "Dammam",
    is24Hours: false,
    phone: "050 840 9349",
    phoneHref: "tel:+966508409349",
    coordinates: "26.4048,50.0682",
  },
  {
    id: "al-thuqba",
    name: "Al-Thuqba — Al Khobar",
    nameAr: "الثقبة — الخبر",
    shortName: "Al-Thuqba",
    shortNameAr: "الثقبة",
    city: "Al Khobar",
    category: "Category B+",
    categoryAr: "الفئة B+",
    is24Hours: true,
    phone: "055 947 3846",
    phoneHref: "tel:+966559473846",
    coordinates: "26.2797,50.1948",
  },
  {
    id: "al-shweikah",
    name: "Al-Shweikah — Qatif",
    nameAr: "الشويكة — القطيف",
    shortName: "Al-Shweikah",
    shortNameAr: "الشويكة",
    city: "Qatif",
    is24Hours: true,
    phone: "055 947 2039",
    phoneHref: "tel:+966559472039",
    coordinates: "26.5572,50.0091",
  },
  {
    id: "al-hyper",
    name: "Al-Hyper, Al-Rashidiyah — Al-Ahsa",
    nameAr: "الهايبر، الراشدية — الأحساء",
    shortName: "Al-Hyper",
    shortNameAr: "الهايبر",
    city: "Al-Ahsa",
    category: "Category B+",
    categoryAr: "الفئة B+",
    is24Hours: true,
    phone: "+966 54 447 7777",
    phoneHref: "tel:+966544477777",
    coordinates: "25.4295,49.5702",
  },
  {
    id: "al-shahabiyah",
    name: "Al-Shahabiyah — Al-Ahsa",
    nameAr: "الشهابية — الأحساء",
    shortName: "Al-Shahabiyah",
    shortNameAr: "الشهابية",
    city: "Al-Ahsa",
    category: "Category B",
    categoryAr: "الفئة B",
    is24Hours: true,
    phone: "050 836 4367",
    phoneHref: "tel:+966508364367",
    coordinates: "25.3792,49.5931",
  },
  {
    id: "al-bandariyah",
    name: "Al-Bandariyah — Al-Ahsa",
    nameAr: "البندرية — الأحساء",
    shortName: "Al-Bandariyah",
    shortNameAr: "البندرية",
    city: "Al-Ahsa",
    category: "Category B",
    categoryAr: "الفئة B",
    is24Hours: true,
    phone: "050 976 0943",
    phoneHref: "tel:+966509760943",
    coordinates: "25.3941,49.5664",
  },
  {
    id: "eastern-villages",
    name: "Eastern Cities & Villages — Al-Ahsa",
    nameAr: "المدن والقرى الشرقية — الأحساء",
    shortName: "Eastern Villages",
    shortNameAr: "المدن والقرى الشرقية",
    city: "Al-Ahsa",
    category: "Category B+",
    categoryAr: "الفئة B+",
    is24Hours: true,
    phone: "+966 54 447 7777",
    phoneHref: "tel:+966544477777",
    coordinates: "25.4152,49.6878",
  },
];

const CITY_FILTERS: Array<{ key: CityFilter; label: string; labelAr: string }> = [
  { key: "all", label: "All Cities (10)", labelAr: "جميع المدن (10)" },
  { key: "Dammam", label: "Dammam (4)", labelAr: "الدمام (4)" },
  { key: "Al Khobar", label: "Al Khobar (1)", labelAr: "الخبر (1)" },
  { key: "Qatif", label: "Qatif (1)", labelAr: "القطيف (1)" },
  { key: "Al-Ahsa", label: "Al-Ahsa (4)", labelAr: "الأحساء (4)" },
];

interface DayRow {
  day: string;
  dayAr: string;
  hours: string;
  hoursAr: string;
  note: string;
  noteAr: string;
  isMaintenance?: boolean;
}

function getWeeklyRows(is24Hours: boolean): DayRow[] {
  const weekdays = [
    { day: "Saturday", dayAr: "السبت" },
    { day: "Sunday", dayAr: "الأحد" },
    { day: "Monday", dayAr: "الاثنين" },
    { day: "Tuesday", dayAr: "الثلاثاء" },
    { day: "Wednesday", dayAr: "الأربعاء" },
    { day: "Thursday", dayAr: "الخميس" },
  ];

  const rows: DayRow[] = weekdays.map((d) => ({
    ...d,
    hours: is24Hours ? "Open 24 Hours" : "7:00 AM – 12:00 AM",
    hoursAr: is24Hours ? "مفتوح 24 ساعة" : "7:00 صباحاً – 12:00 منتصف الليل",
    note: "Full gym, pool, jacuzzi, steam & classes",
    noteAr: "دخول كامل للصالة والمسبح والجاكوزي والبخار والحصص",
  }));

  rows.push(
    is24Hours
      ? {
          day: "Friday",
          dayAr: "الجمعة",
          hours: "Reopens 2:00 PM (24H)",
          hoursAr: "يُفتح من 2:00 ظهراً (24 ساعة)",
          note: "Closed 1:00 AM – 2:00 PM for weekly maintenance",
          noteAr: "مغلق من 1:00 ص إلى 2:00 م لأعمال الصيانة الأسبوعية",
          isMaintenance: true,
        }
      : {
          day: "Friday",
          dayAr: "الجمعة",
          hours: "2:00 PM – 12:00 AM",
          hoursAr: "2:00 ظهراً – 12:00 منتصف الليل",
          note: "Morning closed · Opens 2:00 PM",
          noteAr: "مغلق صباحاً · يُفتح الساعة 2:00 ظهراً",
          isMaintenance: true,
        }
  );

  return rows;
}

const INCLUDED_ACTIVITIES = [
  {
    title: "Gym, Cardio & Free Weights",
    titleAr: "صالات الحديد والكارديو والأوزان الحرة",
    detail: "Available throughout all operating hours with on-floor coach guidance.",
    detailAr: "متاحة طوال ساعات العمل مع تواجد وإشراف المدربين داخل الصالة.",
  },
  {
    title: "Pool, Hot & Cold Jacuzzi, Steam Room",
    titleAr: "المسبح والجاكوزي الحار والبارد وغرفة البخار",
    detail: "Full recovery access included with every membership category.",
    detailAr: "مرافق استشفاء متكاملة مشمولة في جميع فئات الاشتراك.",
  },
  {
    title: "CrossFit & Swedish Group Classes",
    titleAr: "حصص الكروس فت والسويدي الجماعية",
    detail: "Included in membership — contact your branch on WhatsApp for today's class slots.",
    detailAr: "مشمولة ضمن الاشتراك — تواصل مع فرعك عبر واتساب لمعرفة أوقات حصص اليوم.",
  },
  {
    title: "Monthly InBody, Nutrition & Training Plan",
    titleAr: "فحص InBody ونظام غذائي وجدول تدريبي شهري",
    detail: "Free monthly body analysis and personalized plan updates with our coaches.",
    detailAr: "تحليل مكونات الجسم وتحديث الجدول الغذائي والتدريبي شهرياً مجاناً مع المدربين.",
  },
];

export function SchedulePageClient() {
  const { isAr, t } = useLanguage();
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

  const activeShortName = isAr ? activeBranch.shortNameAr : activeBranch.shortName;

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>
            {t("10 فروع في المنطقة الشرقية", "10 Eastern Province Branches")}
          </span>
          <h1 className={styles.title}>
            {t("مواعيد العمل والجدول", "HOURS & SCHEDULE")}
          </h1>
          <p className={styles.subtitle}>
            {t(
              "تعرّف على مواعيد العمل الأسبوعية لجميع فروع صالات القوة الرياضية العشرة في الدمام والخبر والقطيف والأحساء.",
              "Check weekly operating hours across all 10 Power Gym branches in Dammam, Al Khobar, Qatif, and Al-Ahsa."
            )}
          </p>

          <div className={styles.summaryGrid}>
            <div className={`${styles.summaryCard} ${styles.summaryCardHighlight}`}>
              <div className={styles.summaryTop}>
                <span className={styles.dotYellow} aria-hidden="true" />
                <span className={styles.summaryLabel}>
                  {t("8 فروع رئيسية", "8 Flagship Branches")}
                </span>
              </div>
              <p className={styles.summaryTitle}>
                {t("مفتوح 24 ساعة يومياً", "Open 24 Hours Daily")}
              </p>
              <p className={styles.summaryMeta}>
                {t(
                  "مغلق يوم الجمعة من 1:00 ص حتى 2:00 م لأعمال الصيانة الأسبوعية.",
                  "Closed Friday 1:00 AM – 2:00 PM for weekly maintenance."
                )}
              </p>
            </div>

            <div className={styles.summaryCard}>
              <div className={styles.summaryTop}>
                <span className={styles.dotMuted} aria-hidden="true" />
                <span className={styles.summaryLabel}>
                  {t("فرعا الخليج وابن خلدون", "Al-Khaleej & Ibn Khaldun")}
                </span>
              </div>
              <p className={styles.summaryTitle}>
                {t("السبت–الخميس 7:00 ص – 12:00 ص", "Sat–Thu 7:00 AM – 12:00 AM")}
              </p>
              <p className={styles.summaryMeta}>
                {t(
                  "الجمعة من 2:00 م حتى 12:00 منتصف الليل · فروع الدمام.",
                  "Friday 2:00 PM – 12:00 AM · Dammam branches."
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.explorerSection}
        aria-label={t("الجدول الأسبوعي للفرع", "Branch weekly schedule")}
      >
        <div className={styles.container}>
          <div className={styles.filterBlock}>
            <div
              className={styles.cityTabs}
              role="tablist"
              aria-label={t("تصفية حسب المدينة", "Filter by city")}
            >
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
                    {isAr ? city.labelAr : city.label}
                  </button>
                );
              })}
            </div>

            <div
              className={styles.branchRail}
              role="listbox"
              aria-label={t("اختر الفرع", "Select branch")}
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
                    <span className={styles.branchPillName}>
                      {isAr ? branch.shortNameAr : branch.shortName}
                    </span>
                    <span className={styles.branchPillTag}>
                      {branch.is24Hours
                        ? t("24 ساعة", "24H")
                        : t("7 ص–12 ص", "7AM–12AM")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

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
                    {activeBranch.is24Hours
                      ? t("مفتوح 24 ساعة", "Open 24 Hours")
                      : t("مواعيد محددة", "Limited Hours")}
                  </span>
                  {activeBranch.category && (
                    <span className={styles.categoryPill}>
                      {isAr ? activeBranch.categoryAr : activeBranch.category}
                    </span>
                  )}
                </div>
                <h2 className={styles.branchHeading}>
                  {isAr ? activeBranch.nameAr : activeBranch.name}
                </h2>
                <a
                  href={activeBranch.phoneHref}
                  className={`${styles.phoneLink} ltr-isolate`}
                >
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
                  <span>{t("الاتجاهات", "Directions")}</span>
                  <ArrowUpRight size={15} className="rtl-flip" aria-hidden="true" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsappBtn}
                >
                  {t("واتساب", "WhatsApp")}
                </a>
              </div>
            </div>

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
                    <span className={styles.dayLabel}>
                      {isAr ? row.dayAr : row.day}
                    </span>
                  </div>
                  <div className={styles.dayHoursCol}>
                    <span
                      className={`${styles.dayHours} ${
                        row.isMaintenance ? styles.dayHoursFriday : ""
                      }`}
                    >
                      {isAr ? row.hoursAr : row.hours}
                    </span>
                    <span className={styles.dayNote}>
                      {isAr ? row.noteAr : row.note}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.activitiesWrap}>
            <div className={styles.activitiesHeader}>
              <h3 className={styles.activitiesTitle}>
                {t("مشمول مع كل زيارة", "INCLUDED WITH EVERY VISIT")}
              </h3>
              <p className={styles.activitiesSub}>
                {isAr ? (
                  <>
                    تختلف أوقات الحصص الجماعية (الكروس فت والسويدي) حسب كل فرع.
                    تواصل معنا عبر واتساب لمعرفة أوقات حصص اليوم في فرع{" "}
                    <strong>{activeShortName}</strong>.
                  </>
                ) : (
                  <>
                    Group class timetables (CrossFit &amp; Swedish aerobics) vary by
                    branch. Message us on WhatsApp for today&apos;s class slots at{" "}
                    <strong>{activeShortName}</strong>.
                  </>
                )}
              </p>
            </div>

            <div className={styles.activitiesGrid}>
              {INCLUDED_ACTIVITIES.map((item) => (
                <div key={item.title} className={styles.activityCard}>
                  <span className={styles.activityIcon} aria-hidden="true">
                    <Sparkles size={15} />
                  </span>
                  <h4 className={styles.activityCardTitle}>
                    {isAr ? item.titleAr : item.title}
                  </h4>
                  <p className={styles.activityCardDesc}>
                    {isAr ? item.detailAr : item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className={styles.ctaBanner}>
              <div>
                <p className={styles.ctaTitle}>
                  {t(
                    "هل ترغب بمعرفة أوقات حصص السويدي والكروس فت اليوم؟",
                    "Need today's Swedish or CrossFit class times?"
                  )}
                </p>
                <p className={styles.ctaSub}>
                  {isAr ? (
                    <>
                      تواصل مباشرة مع صالات القوة الرياضية عبر واتساب (
                      <span className="ltr-isolate">+966 54 447 7777</span>).
                    </>
                  ) : (
                    "Chat directly with Power Gym on WhatsApp (+966 54 447 7777)."
                  )}
                </p>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaBtn}
              >
                <span>{t("اسأل عبر واتساب", "Ask on WhatsApp")}</span>
                <ArrowUpRight size={16} className="rtl-flip" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
