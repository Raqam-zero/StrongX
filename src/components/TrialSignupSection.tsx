"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { StrongXLogo } from "./StrongXLogo";
import styles from "./TrialSignupSection.module.css";

const SERVICES = [
  "Gym",
  "Aerobics",
  "CrossFit",
  "Group X",
  "Swimming",
  "Cardio",
  "Jacuzzi",
  "Massage",
  "InBody",
] as const;
const BRANCHES = [
  "Dammam Corniche – Al-Shati",
  "Hay Al-Noor – Dammam",
  "Al-Khaleej – Dammam",
  "Ibn Khaldun – Dammam",
  "Al-Thuqba – Al Khobar",
  "Al-Shuwaykah – Qatif",
  "Al-Shahabiyah – Al-Ahsa",
  "Al-Bandariyah – Al-Ahsa",
  "Al-Rashidiyah (Hyper) – Al-Ahsa",
  "Eastern Towns & Villages – Al-Ahsa",
] as const;

interface TrialSignupSectionProps {
  bgImage?: string;
  defaultService?: string;
}

export function TrialSignupSection({
  bgImage = "/images/kmAvjr5zErm9krQKCtONNEZmxI4.png",
  defaultService = "Gym",
}: TrialSignupSectionProps = {}) {
  const prefersReducedMotion = useReducedMotion();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(defaultService);
  const [branch, setBranch] = useState<string>(BRANCHES[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <section
      id="sign-up"
      className={styles.section}
      aria-labelledby="trial-signup-heading"
    >
      {/* Full-width gym photo background */}
      <Image
        src={bgImage}
        alt="Power Gym gym training floor"
        fill
        sizes="100vw"
        className={styles.bgImage}
      />
      <div className={styles.bgOverlay} aria-hidden="true" />

      <div className={styles.container}>
        <motion.div
          className={styles.panel}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Left column */}
          <div className={styles.leftColumn}>
            <div className={styles.leftTop}>
              <h2 id="trial-signup-heading" className={styles.heading}>
                <span className={styles.headingLine}>FREE 7-DAY TRIAL</span>
                <span className={styles.headingLine}>SIGNUP</span>
              </h2>
              <p className={styles.description}>
                Sign up for free 7-day trial with us and experience all of our
                services for free at Power Gym.
              </p>
            </div>

            <div className={styles.leftBottom}>
              <div className={styles.divider} aria-hidden="true" />
              <div className={styles.logoWrap}>
                <StrongXLogo />
              </div>
            </div>
          </div>

          {/* Right column: form or success state */}
          <div className={styles.rightColumn}>
            {isSubmitted ? (
              <div className={styles.successState} role="status" aria-live="polite">
                <div className={styles.successCircle} aria-hidden="true">
                  <Check size={28} strokeWidth={2.5} />
                </div>
                <p className={styles.successTitle}>Thank you for submit!</p>
                <p className={styles.successSubtitle}>
                  We&apos;ll reach out soon.
                </p>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.rowTwo}>
                  <label className={styles.field}>
                    <span className={styles.label}>Name</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Fahad Al-Dosari"
                      className={styles.input}
                    />
                  </label>

                  <label className={styles.field}>
                    <span className={styles.label}>Phone number</span>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="055 123 4567"
                      className={styles.input}
                    />
                  </label>
                </div>

                <label className={styles.field}>
                  <span className={styles.label}>Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="fahad@gmail.com"
                    className={styles.input}
                  />
                </label>

                <label className={styles.field}>
                  <span className={styles.label}>Services</span>
                  <div className={styles.selectWrap}>
                    <select
                      name="services"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={styles.select}
                    >
                      {SERVICES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className={styles.selectChevron}
                      size={16}
                      aria-hidden="true"
                    />
                  </div>
                </label>

                <label className={styles.field}>
                  <span className={styles.label}>Branch</span>
                  <div className={styles.selectWrap}>
                    <select
                      name="branch"
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className={styles.select}
                    >
                      {BRANCHES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className={styles.selectChevron}
                      size={16}
                      aria-hidden="true"
                    />
                  </div>
                </label>

                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <span className={styles.spinner} aria-label="Submitting" />
                  ) : (
                    <span>Submit</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
