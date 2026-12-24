"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar } from "lucide-react";
import styles from "./LatestBlogsSection.module.css";

interface BlogPost {
  id: string;
  chip: string;
  chipColor: string;
  title: string;
  date: string;
  author: string;
  avatar: string;
  cover: string;
  href: string;
  featured?: boolean;
}

const BLOG_POSTS: BlogPost[] = [
  {
    id: "conquering-consistency",
    chip: "Excersice",
    chipColor: "rgb(224, 45, 45)",
    title: "CONQUERING CONSISTENCY: HOW TO MAKE EXERCISE A HABIT YOU LOVE",
    date: "Jun 28, 2024",
    author: "Benjamin",
    avatar: "/images/HH8KrojyxZx6X20z1r13CSwiiWE.jpg",
    cover: "/images/M5XUWRiN6b0DnOOtZSIYrDN5TQ.jpg",
    href: "/blog/conquering-consistency-how-to-make-exercise-a-habit-you-love",
    featured: true,
  },
  {
    id: "weight-loss",
    chip: "Weight loss",
    chipColor: "rgb(227, 103, 14)",
    title: "WEIGHT LOSS: A SUSTAINABLE APPROACH FOR A HEALTHIER YOU",
    date: "Jun 26, 2024",
    author: "Jessica",
    avatar: "/images/G1bC6MQnKLl8c7ZyjwpJlVGuw.jpg",
    cover: "/images/1truMc5QP39C9H84qQJEuMaH3M.jpg",
    href: "/blog/weight-loss-a-sustainable-approach-for-a-healthier-you",
  },
  {
    id: "fuel-your-fitness",
    chip: "Nutrition",
    chipColor: "rgb(42, 153, 11)",
    title: "FUEL YOUR FITNESS: A GUIDE TO NUTRITION FOR PEAK PERFORMANCE",
    date: "Jun 23, 2024",
    author: "David",
    avatar: "/images/5P0eN6qtSxQg8Lrk6rw2GR9e7eI.jpg",
    cover: "/images/AwxeZHpMMezuJ65PAsOHYslnNg.jpg",
    href: "/blog/fuel-your-fitness-a-guide-to-nutrition-for-peak-performance",
  },
];

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={post.href}
      prefetch={false}
      className={`${styles.card} ${post.featured ? styles.featuredCard : styles.secondaryCard}`}
    >
      <div className={styles.imageWrapper}>
        <Image
          src={post.cover}
          alt={post.title}
          fill
          sizes={
            post.featured
              ? "(max-width: 809px) 100vw, 65vw"
              : "(max-width: 809px) 100vw, 35vw"
          }
          className={styles.coverImage}
        />
      </div>
      <div className={styles.gradientOverlay} aria-hidden="true" />

      <div className={styles.cardContent}>
        <span
          className={styles.chip}
          style={{ backgroundColor: post.chipColor }}
        >
          {post.chip}
        </span>

        <h3 className={styles.cardTitle}>{post.title}</h3>

        <div className={styles.metaRow}>
          <span className={styles.metaItem}>
            <Calendar className={styles.calendarIcon} strokeWidth={1.75} aria-hidden="true" />
            <span>{post.date}</span>
          </span>
          <span className={styles.metaDivider} aria-hidden="true" />
          <span className={styles.metaItem}>
            <span className={styles.avatarWrap}>
              <Image
                src={post.avatar}
                alt={post.author}
                width={20}
                height={20}
                className={styles.avatar}
              />
            </span>
            <span>{post.author}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

export function LatestBlogsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [featuredPost, ...secondaryPosts] = BLOG_POSTS;

  return (
    <section className={styles.section} aria-labelledby="latest-blogs-heading">
      <div className={styles.container}>
        <motion.h2
          id="latest-blogs-heading"
          className={styles.heading}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          OUR LATEST BLOGS
        </motion.h2>

        <motion.div
          className={styles.grid}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <BlogCard post={featuredPost} />
          <div className={styles.rightColumn}>
            {secondaryPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
