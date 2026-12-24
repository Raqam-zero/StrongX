import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ServiceHeroSection } from "@/components/ServiceHeroSection";
import { BlogListingClient } from "@/components/BlogListingClient";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Blog | Power Gym",
  description:
    "Explore fitness, nutrition, exercise, and weight loss articles from Power Gym trainers and experts.",
};

export default function BlogPage() {
  return (
    <main>
      <Header variant="sticky" />
      <ServiceHeroSection
        title="BLOG"
        heroImage="/images/XYhhdydDWNLISWdBY9PbjRcsjU.png"
      />
      <BlogListingClient />
      <Footer />
    </main>
  );
}
