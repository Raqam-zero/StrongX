"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./AllBranchesSection.module.css";

interface BranchItem {
  id: string;
  name: string;
  nameAr: string;
  phone: string;
  whatsappHref: string;
  details: string;
  detailsAr: string;
  coordinates: string;
  image: {
    src: string;
    width: number;
    height: number;
  };
}

const WHATSAPP_URL = "https://wa.me/966544477777";

const BRANCHES: BranchItem[] = [
  {
    id: "al-shati-corniche-dammam",
    name: "Al-Shati Corniche — Dammam",
    nameAr: "كورنيش الشاطئ — الدمام",
    phone: "055 982 4903",
    whatsappHref: WHATSAPP_URL,
    details: "Category A — Open 24 hours",
    detailsAr: "الفئة A — مفتوح 24 ساعة",
    coordinates: "26.4530, 50.1190",
    image: {
      src: "/images/powergym/branches/01-alshati-cover.jpg",
      width: 2016,
      height: 1152,
    },
  },
  {
    id: "al-noor-dammam",
    name: "Al-Noor — Dammam",
    nameAr: "حي النور — الدمام",
    phone: "055 918 7516",
    whatsappHref: WHATSAPP_URL,
    details: "Category B+ — Open 24 hours",
    detailsAr: "الفئة B+ — مفتوح 24 ساعة",
    coordinates: "26.4040, 50.0360",
    image: {
      src: "/images/powergym/branches/02-alnoor-cover.jpg",
      width: 1680,
      height: 1280,
    },
  },
  {
    id: "al-khaleej-dammam",
    name: "Al-Khaleej — Dammam",
    nameAr: "حي الخليج — الدمام",
    phone: "055 948 2513",
    whatsappHref: WHATSAPP_URL,
    details: "Category B — Sat-Thu 7:00 AM-12:00 AM, Fri 2:00 PM-12:00 AM",
    detailsAr: "الفئة B — السبت–الخميس 7:00\u00A0ص–12:00\u00A0ص · الجمعة 2:00\u00A0م–12:00\u00A0ص",
    coordinates: "26.4344, 50.1235",
    image: {
      src: "/images/powergym/branches/03-alkhaleej-cover.jpg",
      width: 2048,
      height: 1152,
    },
  },
  {
    id: "ibn-khaldun-dammam",
    name: "Ibn Khaldun — Dammam",
    nameAr: "ابن خلدون — الدمام",
    phone: "050 840 9349",
    whatsappHref: WHATSAPP_URL,
    details: "Sat-Thu 7:00 AM-12:00 AM, Fri 2:00 PM-12:00 AM",
    detailsAr: "السبت–الخميس 7:00\u00A0ص–12:00\u00A0ص · الجمعة 2:00\u00A0م–12:00\u00A0ص",
    coordinates: "26.4207, 50.0888",
    image: {
      src: "/images/powergym/branches/04-ibnkhaldun-cover.jpg",
      width: 2048,
      height: 1152,
    },
  },
  {
    id: "al-thuqba-khobar",
    name: "Al-Thuqba — Al Khobar",
    nameAr: "الثقبة — الخبر",
    phone: "055 947 3846",
    whatsappHref: WHATSAPP_URL,
    details: "Category B+ — Open 24 hours",
    detailsAr: "الفئة B+ — مفتوح 24 ساعة",
    coordinates: "26.2794, 50.1883",
    image: {
      src: "/images/powergym/branches/05-althuqba-cover.jpg",
      width: 2048,
      height: 1152,
    },
  },
  {
    id: "al-shweikah-qatif",
    name: "Al-Shweikah — Qatif",
    nameAr: "الشويكة — القطيف",
    phone: "055 947 2039",
    whatsappHref: WHATSAPP_URL,
    details: "Open 24 hours",
    detailsAr: "مفتوح 24 ساعة",
    coordinates: "26.5567, 50.0020",
    image: {
      src: "/images/powergym/branches/06-alshweikah-cover.jpg",
      width: 2048,
      height: 1152,
    },
  },
  {
    id: "al-hyper-rashidiyah-ahsa",
    name: "Al-Hyper, Al-Rashidiyah — Al-Ahsa",
    nameAr: "الهايبر، الراشدية — الأحساء",
    phone: "+966 54 447 7777",
    whatsappHref: WHATSAPP_URL,
    details: "Open 24 hours",
    detailsAr: "مفتوح 24 ساعة",
    coordinates: "25.4080, 49.5660",
    image: {
      src: "/images/powergym/branches/07-hyper-cover.jpg",
      width: 2016,
      height: 1056,
    },
  },
  {
    id: "al-shahabiyah-ahsa",
    name: "Al-Shahabiyah — Al-Ahsa",
    nameAr: "الشهابية — الأحساء",
    phone: "050 836 4367",
    whatsappHref: WHATSAPP_URL,
    details: "Category B — Open 24 hours",
    detailsAr: "الفئة B — مفتوح 24 ساعة",
    coordinates: "25.3547, 49.5853",
    image: {
      src: "/images/powergym/branches/08-alshahabiyah-cover.jpg",
      width: 2016,
      height: 1152,
    },
  },
  {
    id: "al-bandariyah-ahsa",
    name: "Al-Bandariyah — Al-Ahsa",
    nameAr: "البندرية — الأحساء",
    phone: "050 976 0943",
    whatsappHref: WHATSAPP_URL,
    details: "Category B — Open 24 hours",
    detailsAr: "الفئة B — مفتوح 24 ساعة",
    coordinates: "25.3833, 49.5867",
    image: {
      src: "/images/powergym/branches/09-albandariyah-cover.jpg",
      width: 2016,
      height: 1056,
    },
  },
  {
    id: "eastern-cities-villages-ahsa",
    name: "Eastern Cities & Villages — Al-Ahsa",
    nameAr: "المدن والقرى الشرقية — الأحساء",
    phone: "+966 54 447 7777",
    whatsappHref: WHATSAPP_URL,
    details: "Open 24 hours",
    detailsAr: "مفتوح 24 ساعة",
    coordinates: "25.3800, 49.6500",
    image: {
      src: "/images/powergym/branches/10-eastern-villages-cover.jpg",
      width: 1792,
      height: 1344,
    },
  },
];

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 17 17" fill="none" aria-hidden="true">
      <path
        d="M9.8961 1.96312C9.91732 1.8838 9.95395 1.80944 10.0039 1.74429C10.0539 1.67913 10.1162 1.62446 10.1873 1.5834C10.2584 1.54233 10.3369 1.51568 10.4183 1.50496C10.4997 1.49425 10.5824 1.49967 10.6617 1.52094C11.8204 1.82324 12.8775 2.42894 13.7242 3.27565C14.5709 4.12236 15.1766 5.17948 15.4789 6.33812C15.5002 6.41743 15.5056 6.50015 15.4949 6.58155C15.4842 6.66296 15.4575 6.74145 15.4165 6.81255C15.3754 6.88366 15.3207 6.94597 15.2556 6.99593C15.1904 7.0459 15.116 7.08253 15.0367 7.10375C14.9839 7.11762 14.9296 7.1247 14.875 7.12484C14.7373 7.12484 14.6034 7.07934 14.4942 6.99542C14.385 6.9115 14.3066 6.79386 14.2711 6.66078C14.0245 5.71494 13.5302 4.85196 12.8391 4.1608C12.1479 3.46964 11.2849 2.9753 10.3391 2.72875C10.2597 2.70762 10.1852 2.67104 10.12 2.62111C10.0548 2.57118 10 2.50888 9.95885 2.43777C9.91771 2.36666 9.89099 2.28814 9.88023 2.2067C9.86946 2.12525 9.87485 2.04248 9.8961 1.96312ZM9.71407 5.22875C10.7914 5.51625 11.4836 6.20844 11.7711 7.28578C11.8066 7.41886 11.885 7.5365 11.9942 7.62042C12.1034 7.70434 12.2373 7.74984 12.375 7.74984C12.4296 7.7497 12.4839 7.74262 12.5367 7.72875C12.616 7.70753 12.6904 7.6709 12.7556 7.62093C12.8207 7.57097 12.8754 7.50866 12.9165 7.43755C12.9575 7.36645 12.9842 7.28796 12.9949 7.20655C13.0056 7.12515 13.0002 7.04243 12.9789 6.96312C12.5789 5.46625 11.5336 4.42094 10.0367 4.02094C9.95742 3.99975 9.87472 3.99439 9.79334 4.00517C9.71196 4.01594 9.63351 4.04264 9.56245 4.08374C9.49139 4.12484 9.42912 4.17953 9.3792 4.24469C9.32928 4.30985 9.29268 4.38421 9.27149 4.46351C9.25031 4.54282 9.24495 4.62552 9.25572 4.7069C9.2665 4.78828 9.2932 4.86673 9.3343 4.93779C9.37539 5.00885 9.43008 5.07112 9.49525 5.12104C9.56041 5.17096 9.63476 5.20756 9.71407 5.22875ZM16.1156 12.678C15.9763 13.7366 15.4564 14.7083 14.6531 15.4116C13.8497 16.1149 12.8177 16.5018 11.75 16.4998C5.54688 16.4998 0.500007 11.453 0.500007 5.24984C0.498093 4.1821 0.884919 3.15017 1.58824 2.34679C2.29155 1.54341 3.26326 1.02352 4.32188 0.884217C4.58958 0.85153 4.86067 0.906297 5.09468 1.04034C5.3287 1.17438 5.51309 1.38052 5.62032 1.62797L7.27032 5.31156V5.32094C7.35242 5.51035 7.38633 5.71715 7.36901 5.92287C7.3517 6.12859 7.2837 6.32681 7.1711 6.49984C7.15704 6.52094 7.14219 6.54047 7.12657 6.56L5.50001 8.48812C6.08516 9.67719 7.32891 10.91 8.5336 11.4967L10.4352 9.87875C10.4538 9.86305 10.4734 9.84844 10.4938 9.835C10.6666 9.71969 10.8655 9.6493 11.0725 9.6302C11.2794 9.61111 11.4878 9.6439 11.6789 9.72562L11.6891 9.73031L15.3695 11.3795C15.6174 11.4864 15.8241 11.6706 15.9585 11.9047C16.093 12.1387 16.1481 12.41 16.1156 12.678ZM14.875 12.5217C14.875 12.5217 14.8695 12.5217 14.8664 12.5217L11.1945 10.8772L9.29219 12.4952C9.27374 12.5108 9.25444 12.5254 9.23438 12.5389C9.0545 12.6589 8.84657 12.7302 8.6309 12.7458C8.41523 12.7614 8.1992 12.7208 8.00391 12.628C6.54063 11.9209 5.08204 10.4733 4.37423 9.02562C4.2805 8.83176 4.23844 8.61697 4.25213 8.40208C4.26582 8.18718 4.33478 7.97947 4.45235 7.79906C4.4656 7.77788 4.48049 7.75776 4.49688 7.7389L6.12501 5.80844L4.48438 2.13656C4.48407 2.13344 4.48407 2.1303 4.48438 2.12719C3.72677 2.22601 3.03116 2.59763 2.52783 3.17243C2.0245 3.74724 1.74796 4.48581 1.75001 5.24984C1.7529 7.90112 2.8074 10.443 4.68214 12.3177C6.55687 14.1924 9.09873 15.2469 11.75 15.2498C12.5136 15.2525 13.2519 14.9769 13.8271 14.4747C14.4022 13.9724 14.7747 13.2779 14.875 12.5209V12.5217Z"
        fill="#E7D642"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="14" height="18" viewBox="0 0 14 18" fill="none" aria-hidden="true">
      <path
        d="M7 4C6.38193 4 5.77775 4.18328 5.26384 4.52666C4.74994 4.87004 4.3494 5.3581 4.11288 5.92911C3.87635 6.50013 3.81447 7.12847 3.93505 7.73466C4.05562 8.34085 4.35325 8.89767 4.79029 9.33471C5.22733 9.77175 5.78415 10.0694 6.39034 10.19C6.99653 10.3105 7.62487 10.2486 8.19589 10.0121C8.7669 9.7756 9.25496 9.37506 9.59834 8.86116C9.94172 8.34725 10.125 7.74307 10.125 7.125C10.125 6.2962 9.79576 5.50134 9.20971 4.91529C8.62366 4.32924 7.8288 4 7 4ZM7 9C6.62916 9 6.26665 8.89003 5.95831 8.68401C5.64996 8.47798 5.40964 8.18514 5.26773 7.84253C5.12581 7.49992 5.08868 7.12292 5.16103 6.75921C5.23337 6.39549 5.41195 6.0614 5.67417 5.79917C5.9364 5.53695 6.27049 5.35837 6.63421 5.28603C6.99792 5.21368 7.37492 5.25081 7.71753 5.39273C8.06014 5.53464 8.35298 5.77496 8.55901 6.08331C8.76503 6.39165 8.875 6.75416 8.875 7.125C8.875 7.62228 8.67746 8.09919 8.32583 8.45083C7.97419 8.80246 7.49728 9 7 9ZM7 0.25C5.17727 0.252068 3.42979 0.97706 2.14092 2.26592C0.85206 3.55479 0.127068 5.30227 0.125 7.125C0.125 9.57812 1.25859 12.1781 3.40625 14.6445C4.37127 15.759 5.45739 16.7626 6.64453 17.6367C6.74962 17.7103 6.87482 17.7498 7.00312 17.7498C7.13143 17.7498 7.25663 17.7103 7.36172 17.6367C8.54668 16.7623 9.63069 15.7587 10.5938 14.6445C12.7383 12.1781 13.875 9.57812 13.875 7.125C13.8729 5.30227 13.1479 3.55479 11.8591 2.26592C10.5702 0.97706 8.82273 0.252068 7 0.25ZM7 16.3438C5.70859 15.3281 1.375 11.5977 1.375 7.125C1.375 5.63316 1.96763 4.20242 3.02252 3.14752C4.07742 2.09263 5.50816 1.5 7 1.5C8.49184 1.5 9.92258 2.09263 10.9775 3.14752C12.0324 4.20242 12.625 5.63316 12.625 7.125C12.625 11.5961 8.29141 15.3281 7 16.3438Z"
        fill="#E7D642"
      />
    </svg>
  );
}

function getBranchPhoneLinks(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const intl = digits.startsWith("0")
    ? `966${digits.slice(1)}`
    : digits.startsWith("966")
    ? digits
    : `966${digits}`;
  return {
    telHref: `tel:+${intl}`,
    waHref: `https://wa.me/${intl}`,
  };
}

export function AllBranchesSection() {
  const { isAr, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(BRANCHES[0].id);
  const [mapLoaded, setMapLoaded] = useState<boolean>(false);

  const selectedBranch =
    BRANCHES.find((b) => b.id === selectedId) ?? BRANCHES[0];
  const selectedPhoneLinks = getBranchPhoneLinks(selectedBranch.phone);

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    selectedBranch.coordinates
  )}&z=15&output=embed`;

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    selectedBranch.coordinates
  )}`;

  const handleSelectBranch = (id: string) => {
    if (id !== selectedId) {
      setMapLoaded(false);
      setSelectedId(id);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="branches"
      className={styles.section}
      data-section="all-branches"
      aria-label={t("جميع الفروع", "All branches")}
    >
      <div className={styles.headerBlock}>
        <motion.h3
          className={styles.heading}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.1 }}
        >
          {t("جميع الفروع", "ALL BRANCHES")}
        </motion.h3>
        <motion.p
          className={styles.subtext}
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.2 }}
        >
          {t(
            "نخدمكم عبر 10 فروع في المنطقة الشرقية بالمملكة العربية السعودية لتختار الفرع الأقرب إليك بكل سهولة.",
            "We have 10 branches across Saudi Arabia for your convenience to choose the one closest to you."
          )}
        </motion.p>
      </div>

      <motion.div
        className={styles.panelWrap}
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        animate={inView || prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.3 }}
      >
        <div className={styles.panel}>
          <div className={styles.branchListOuter}>
            <div
              className={styles.branchList}
              role="listbox"
              aria-label={t("مواقع فروع باور جيم", "Power Gym locations")}
            >
              {BRANCHES.map((branch) => {
                const isSelected = branch.id === selectedBranch.id;
                const branchName = isAr ? branch.nameAr : branch.name;
                const branchDetails = isAr ? branch.detailsAr : branch.details;
                const { telHref } = getBranchPhoneLinks(branch.phone);
                return (
                  <div
                    key={branch.id}
                    role="option"
                    aria-selected={isSelected}
                    tabIndex={0}
                    className={`${styles.branchCard} ${
                      isSelected ? styles.branchCardSelected : ""
                    }`}
                    onClick={() => handleSelectBranch(branch.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleSelectBranch(branch.id);
                      }
                    }}
                  >
                    <div className={styles.thumbWrap}>
                      <Image
                        src={branch.image.src}
                        width={branch.image.width}
                        height={branch.image.height}
                        alt={branchName}
                        sizes="(max-width: 809px) 264px, 160px"
                        className={styles.thumbImg}
                      />
                    </div>
                    <div className={styles.cardBody}>
                      <h4 className={styles.branchName}>{branchName}</h4>
                      <div className={styles.metaGroup}>
                        <div className={styles.metaRow}>
                          <span className={styles.metaIcon}>
                            <PhoneIcon />
                          </span>
                          <a
                            href={telHref}
                            className={`${styles.metaLink} ltr-isolate`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {branch.phone}
                          </a>
                        </div>
                        <div className={styles.metaRow}>
                          <span className={styles.metaIcon}>
                            <PinIcon />
                          </span>
                          <p className={styles.metaText}>{branchDetails}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.mapWrap}>
            {!mapLoaded && (
              <div className={styles.mapLoading} aria-hidden="true">
                <span className={styles.mapLoadingDot} />
                <span>{t("جاري تحميل الخريطة…", "Loading map…")}</span>
              </div>
            )}
            {inView && (
              <iframe
                key={selectedBranch.id}
                title={
                  isAr
                    ? `خريطة فرع ${selectedBranch.nameAr}`
                    : `Map of ${selectedBranch.name}`
                }
                src={mapSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setMapLoaded(true)}
                className={`${styles.mapIframe} ${
                  mapLoaded ? styles.mapIframeLoaded : ""
                }`}
              />
            )}
            <div className={styles.mapActionBar}>
              <div className={styles.mapBranchInfo}>
                <span className={styles.mapBranchName}>
                  {isAr ? selectedBranch.nameAr : selectedBranch.name}
                </span>
                <span className={styles.mapBranchHours}>
                  {isAr ? selectedBranch.detailsAr : selectedBranch.details}
                </span>
              </div>
              <div className={styles.mapActions}>
                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.directionsBtn}
                >
                  <span>{t("الاتجاهات", "Get Directions")}</span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2.4}
                    className="rtl-flip"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={selectedPhoneLinks.waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsappBtn}
                >
                  {t("واتساب", "WhatsApp")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
