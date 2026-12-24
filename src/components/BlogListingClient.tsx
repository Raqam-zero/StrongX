"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar } from "lucide-react";
import { BLOG_POSTS, type BlogPostData } from "@/data/blogs";
import styles from "./BlogListingClient.module.css";

const FEATURED_COUNT = 3;
const INITIAL_ALL_COUNT = 5;

function FeaturedCard({
  post,
  isLarge,
  delay,
}: {
  post: BlogPostData;
  isLarge?: boolean;
  delay: number;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      className={isLarge ? styles.featuredLargeWrap : styles.featuredSmallWrap}
      initial={prefersReduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/blog/${post.slug}`} className={styles.featuredCard}>
        <Image
          src={post.cover}
          alt={post.title}
          fill
          sizes={isLarge ? "(max-width: 960px) 100vw, 60vw" : "(max-width: 960px) 100vw, 40vw"}
          className={styles.cardImage}
        />
        <div className={styles.cardGradient} aria-hidden="true" />
        <div className={styles.featuredOverlay}>
          <span
            className={styles.badge}
            style={{ backgroundColor: post.chipColor }}
          >
            {post.category}
          </span>
          <h3
            className={
              isLarge ? styles.featuredTitleLarge : styles.featuredTitleSmall
            }
          >
            {post.title}
          </h3>
          <div className={styles.metaRow}>
            <span className={styles.metaItem}>
              <Calendar size={14} aria-hidden="true" />
              <span>{post.date}</span>
            </span>
            <span className={styles.metaDivider} aria-hidden="true" />
            <span className={styles.metaItem}>
              <Image
                src={post.avatar}
                alt={post.author}
                width={20}
                height={20}
                className={styles.avatar}
              />
              <span>{post.author}</span>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function BlogListingClient() {
  const prefersReduced = useReducedMotion();
  const [visibleAllCount, setVisibleAllCount] = useState(INITIAL_ALL_COUNT);

  const featuredPosts = BLOG_POSTS.slice(0, FEATURED_COUNT);
  const allListPosts = BLOG_POSTS.slice(FEATURED_COUNT);
  const visibleRows = allListPosts.slice(0, visibleAllCount);
  const hasMore = visibleAllCount < allListPosts.length;

  const handleLoadMore = () => {
    setVisibleAllCount(allListPosts.length);
  };

  return (
    <div className={styles.wrapper}>
      {/* OUR LATEST BLOGS */}
      <section className={styles.section} aria-label="Our latest blogs">
        <div className={styles.container}>
          <motion.h2
            className={styles.sectionHeading}
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            OUR LATEST BLOGS
          </motion.h2>

          <div className={styles.featuredGrid}>
            <FeaturedCard post={featuredPosts[0]} isLarge delay={0.05} />
            <div className={styles.featuredRightCol}>
              <FeaturedCard post={featuredPosts[1]} delay={0.12} />
              <FeaturedCard post={featuredPosts[2]} delay={0.18} />
            </div>
          </div>
        </div>
      </section>

      {/* ALL BLOGS */}
      <section className={styles.allSection} aria-label="All blogs">
        <div className={styles.container}>
          <motion.h2
            className={styles.sectionHeading}
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            ALL BLOGS
          </motion.h2>

          <div className={styles.list}>
            {visibleRows.map((post, idx) => (
              <motion.div
                key={post.slug}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link href={`/blog/${post.slug}`} className={styles.listRow}>
                  <div className={styles.rowThumb}>
                    <Image
                      src={post.cover}
                      alt={post.title}
                      fill
                      sizes="(max-width: 767px) 100vw, 340px"
                      className={styles.cardImage}
                    />
                  </div>
                  <div className={styles.rowBody}>
                    <span
                      className={styles.badge}
                      style={{ backgroundColor: post.chipColor }}
                    >
                      {post.category}
                    </span>
                    <h3 className={styles.rowTitle}>{post.title}</h3>
                    <div className={styles.metaRow}>
                      <span className={styles.metaItem}>
                        <Calendar size={14} aria-hidden="true" />
                        <span>{post.date}</span>
                      </span>
                      <span className={styles.metaDivider} aria-hidden="true" />
                      <span className={styles.metaItem}>
                        <Image
                          src={post.avatar}
                          alt={post.author}
                          width={20}
                          height={20}
                          className={styles.avatar}
                        />
                        <span>{post.author}</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {hasMore && (
            <div className={styles.loadMoreWrap}>
              <button
                type="button"
                className={styles.loadMoreBtn}
                onClick={handleLoadMore}
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
