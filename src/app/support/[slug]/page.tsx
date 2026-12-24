import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SupportPageTemplate } from "@/components/SupportPageTemplate";
import { SUPPORT_PAGES, type SupportSlug } from "@/data/support";

const SUPPORT_SLUGS: SupportSlug[] = [
  "terms-of-service",
  "privacy-policy",
  "refund-policy",
];

export function generateStaticParams() {
  return SUPPORT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = SUPPORT_PAGES[slug as SupportSlug];
  if (!page) {
    return { title: "Not Found | Power Gym" };
  }
  return {
    title: `${page.title} | Power Gym`,
    description: `Power Gym ${page.title.toLowerCase()}`,
  };
}

export default async function SupportPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = SUPPORT_PAGES[slug as SupportSlug];

  if (!page) {
    notFound();
  }

  return <SupportPageTemplate page={page} />;
}
