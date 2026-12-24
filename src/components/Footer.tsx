"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { StrongXLogo } from "./StrongXLogo";
import styles from "./Footer.module.css";

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.columns}>
          {/* Column 1: Brand */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logoLink} aria-label="Power Gym Home">
              <StrongXLogo />
            </Link>
            <p className={styles.brandDesc}>
              We are a leading fitness system in the United State, with 10
              years of experience in the fitness industry and trusted by over
              100.000 customers.
            </p>
          </div>

          {/* Column 2: Support */}
          <div className={styles.col}>
            <h3 className={styles.colHeading}>Support</h3>
            <ul className={styles.linkList}>
              <li>
                <Link href="/support/terms-of-service" prefetch={false} className={styles.link}>
                  Terms of service
                </Link>
              </li>
              <li>
                <Link href="/support/privacy-policy" prefetch={false} className={styles.link}>
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link href="/support/refund-policy" prefetch={false} className={styles.link}>
                  Refund policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className={styles.col}>
            <h3 className={styles.colHeading}>Contact</h3>
            <ul className={styles.contactList}>
              <li className={styles.contactRow}>
                <Phone className={styles.contactIcon} size={16} aria-hidden="true" />
                <a href="tel:+2590256215" className={styles.link}>
                  +259 (0) 256 215
                </a>
              </li>
              <li className={styles.contactRow}>
                <Mail className={styles.contactIcon} size={16} aria-hidden="true" />
                <a href="mailto:contact@powergym.com" className={styles.link}>
                  contact@powergym.com
                </a>
              </li>
              <li className={styles.contactRow}>
                <MapPin className={styles.contactIcon} size={16} aria-hidden="true" />
                <span className={styles.address}>
                  123 Main Street, Cityville,
                  <br />
                  Stateville, ZIP Code
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Social media */}
          <div className={styles.col}>
            <h3 className={styles.colHeading}>Social media</h3>
            <div className={styles.socialRow}>
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Power Gym on X"
              >
                <span className={styles.socialIconMask}>
                  <span className={styles.socialIconTrack}>
                    <span className={styles.socialIconGlyph}><XIcon /></span>
                    <span className={styles.socialIconGlyph} aria-hidden="true"><XIcon /></span>
                  </span>
                </span>
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Power Gym on Instagram"
              >
                <span className={styles.socialIconMask}>
                  <span className={styles.socialIconTrack}>
                    <span className={styles.socialIconGlyph}><InstagramIcon /></span>
                    <span className={styles.socialIconGlyph} aria-hidden="true"><InstagramIcon /></span>
                  </span>
                </span>
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Power Gym on LinkedIn"
              >
                <span className={styles.socialIconMask}>
                  <span className={styles.socialIconTrack}>
                    <span className={styles.socialIconGlyph}><LinkedInIcon /></span>
                    <span className={styles.socialIconGlyph} aria-hidden="true"><LinkedInIcon /></span>
                  </span>
                </span>
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label="Power Gym on YouTube"
              >
                <span className={styles.socialIconMask}>
                  <span className={styles.socialIconTrack}>
                    <span className={styles.socialIconGlyph}><YouTubeIcon /></span>
                    <span className={styles.socialIconGlyph} aria-hidden="true"><YouTubeIcon /></span>
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>© Copyright 2024. All rights Reserved</p>
          <p className={styles.credit}>
            Created by{" "}
            <a
              href="https://twitter.com/HelloTruonghuy"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.creditLink}
            >
              Truong Huy
            </a>{" "}
            in{" "}
            <a
              href="https://framer.link/huy87"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.creditLink}
            >
              Framer
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
