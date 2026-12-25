"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, Mail, MapPin, Check } from "lucide-react";
import styles from "./ContactUsClient.module.css";

export function ContactUsClient() {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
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
    <>
      {/* Form & Contact Cards Section */}
      <section
        className={styles.section}
        aria-label="Contact form and details"
      >
        <div className={styles.container}>
          <motion.h2
            className={styles.heading}
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.headingLine}>HAPPY TO HELP! LET US KNOW</span>
            <span className={styles.headingLine}>YOUR QUESTIONS OR FEEDBACK</span>
          </motion.h2>

          <motion.div
            className={styles.grid}
            initial={prefersReduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Left: Form */}
            <div className={styles.formCol}>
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
                  <div className={styles.inputRow}>
                    <div className={styles.field}>
                      <label htmlFor="contact-name" className={styles.srOnly}>
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="Name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Johnathan Michael"
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="contact-email" className={styles.srOnly}>
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="Email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Johnathan@gmail.com"
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-message" className={styles.srOnly}>
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="Message"
                      required
                      rows={6}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Enter your messages"
                      className={styles.textarea}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={styles.submitBtn}
                  >
                    {isSubmitting ? (
                      <span className={styles.spinner} aria-label="Sending" />
                    ) : (
                      "Send message"
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right: 3 Stacked Contact Cards */}
            <div className={styles.cardsCol}>
              <a href="tel:+966544477777" className={styles.infoCard}>
                <div className={styles.iconWrap} aria-hidden="true">
                  <Phone size={28} strokeWidth={1.6} />
                </div>
                <div className={styles.cardText}>
                  <span className={styles.cardLabel}>Phone / WhatsApp</span>
                  <span className={styles.cardValue}>+966 54 447 7777</span>
                </div>
              </a>

              <a
                href="https://www.instagram.com/powergym.sa/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.infoCard}
              >
                <div className={styles.iconWrap} aria-hidden="true">
                  <Mail size={28} strokeWidth={1.6} />
                </div>
                <div className={styles.cardText}>
                  <span className={styles.cardLabel}>Instagram</span>
                  <span className={styles.cardValue}>@powergym.sa</span>
                </div>
              </a>

              <div className={styles.infoCard}>
                <div className={styles.iconWrap} aria-hidden="true">
                  <MapPin size={28} strokeWidth={1.6} />
                </div>
                <div className={styles.cardText}>
                  <span className={styles.cardLabel}>Location</span>
                  <span className={styles.cardValue}>
                    Eastern Province, Saudi Arabia
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FIND US ON MAP */}
      <section className={styles.mapSection} aria-label="Find us on map">
        <div className={styles.container}>
          <motion.h2
            className={styles.heading}
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            FIND US ON MAP
          </motion.h2>

          <div className={styles.mapWrap}>
            <iframe
              title="Power Gym Main Location Map"
              src="https://maps.google.com/maps?q=40.652886%2C%20-73.831144&z=15&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={styles.mapIframe}
            />
          </div>
        </div>
      </section>
    </>
  );
}
