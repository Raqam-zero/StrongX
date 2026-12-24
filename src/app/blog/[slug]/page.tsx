import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BLOG_POSTS, getBlogBySlug, getRelatedBlogs } from "@/data/blogs";
import styles from "./ArticlePage.module.css";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | Power Gym" };
  }
  return {
    title: `${post.title} | Power Gym`,
    description: `${post.category} article by ${post.author} — ${post.date}`,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedBlogs(post, 3);

  return (
    <main className={styles.main}>
      <Header variant="sticky" />
      <Header variant="hero" />

      {/* Full-width cover image directly under header */}
      <div className={styles.coverWrap}>
        <Image
          src={post.cover}
          alt={post.title}
          fill
          priority
          sizes="100vw"
          className={styles.coverImage}
        />
      </div>

      {/* Narrow centered article content */}
      <article className={styles.articleSection}>
        <div className={styles.articleContainer}>
          <span
            className={styles.badge}
            style={{ backgroundColor: post.chipColor }}
          >
            {post.category}
          </span>

          <h1 className={styles.articleTitle}>{post.title}</h1>

          <div className={styles.metaRow}>
            <span className={styles.metaItem}>
              <Calendar size={15} aria-hidden="true" />
              <span>{post.date}</span>
            </span>
            <span className={styles.metaDivider} aria-hidden="true" />
            <span className={styles.metaItem}>
              <Image
                src={post.avatar}
                alt={post.author}
                width={22}
                height={22}
                className={styles.avatar}
              />
              <span>{post.author}</span>
            </span>
          </div>

          <div className={styles.bodyContent}>
            {post.blocks.map((block, i) => {
              if (block.type === "list" && block.items) {
                return (
                  <ul key={i} className={styles.bodyList}>
                    {block.items.map((item, idx) => (
                      <li key={idx} className={styles.bodyListItem}>
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              }
              if (block.isDisplay || block.type === "h2" || block.type === "h3" || block.type === "h4") {
                return (
                  <h2 key={i} className={styles.sectionSubheading}>
                    {block.text}
                  </h2>
                );
              }
              return (
                <p key={i} className={styles.bodyParagraph}>
                  {block.text}
                </p>
              );
            })}
          </div>
        </div>
      </article>

      {/* Related Blogs */}
      <section className={styles.relatedSection} aria-label="Related blogs">
        <div className={styles.relatedContainer}>
          <div className={styles.relatedHeader}>
            <h2 className={styles.relatedHeading}>RELATED BLOGS</h2>
            <Link href="/blog" className={styles.seeAllBtn}>
              <span>See all</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className={styles.relatedGrid}>
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className={styles.relatedCard}
              >
                <div className={styles.relatedThumb}>
                  <Image
                    src={rel.cover}
                    alt={rel.title}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className={styles.relatedImage}
                  />
                  <span
                    className={styles.relatedBadge}
                    style={{ backgroundColor: rel.chipColor }}
                  >
                    {rel.category}
                  </span>
                </div>

                <div className={styles.relatedMeta}>
                  <span className={styles.metaItem}>
                    <Calendar size={14} aria-hidden="true" />
                    <span>{rel.date}</span>
                  </span>
                  <span className={styles.metaDivider} aria-hidden="true" />
                  <span className={styles.metaItem}>
                    <Image
                      src={rel.avatar}
                      alt={rel.author}
                      width={20}
                      height={20}
                      className={styles.avatar}
                    />
                    <span>{rel.author}</span>
                  </span>
                </div>

                <h3 className={styles.relatedTitle}>{rel.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
