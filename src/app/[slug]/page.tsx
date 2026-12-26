import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { ServiceHeroSection } from "@/components/ServiceHeroSection";
import { ServiceIntroCarousel } from "@/components/ServiceIntroCarousel";
import { DoubleTicker } from "@/components/DoubleTicker";
import { ServicePillarsSection } from "@/components/ServicePillarsSection";
import { ServiceAreasGrid } from "@/components/ServiceAreasGrid";
import { ServiceBenefitsSection } from "@/components/ServiceBenefitsSection";
import { BodyTransformSection } from "@/components/BodyTransformSection";
import { ServiceScheduleSection } from "@/components/ServiceScheduleSection";
import { ServiceAmenitiesSection } from "@/components/ServiceAmenitiesSection";
import { FaqSection } from "@/components/FaqSection";
import { TrialSignupSection } from "@/components/TrialSignupSection";
import { Footer } from "@/components/Footer";
import {
  SERVICE_PAGES,
  SERVICE_SLUGS,
  type ServiceSlug,
} from "@/data/services";

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_PAGES[slug as ServiceSlug];
  if (!service) {
    return { title: "Service Not Found | Power Gym" };
  }
  return {
    title: `${service.title} | Power Gym`,
    description: service.introDescription,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_PAGES[slug as ServiceSlug];

  if (!service) {
    notFound();
  }

  return (
    <main>
      <Header variant="sticky" />

      <ServiceHeroSection
        title={service.title}
        titleAr={service.titleAr}
        heroImage={service.heroImage}
      />

      <ServiceIntroCarousel
        heading={service.introHeading}
        headingAr={service.introHeadingAr}
        description={service.introDescription}
        descriptionAr={service.introDescriptionAr}
        images={service.carouselImages}
        title={service.title}
      />

      {service.tickerPosition === "beforePillars" && <DoubleTicker />}

      <ServicePillarsSection
        heading={service.pillarsHeading}
        headingAr={service.pillarsHeadingAr}
        pillars={service.pillars}
        pillarsAr={service.pillarsAr}
        hasBrandMarquee={service.hasBrandMarquee}
      />

      {service.tickerPosition === "afterPillars" && <DoubleTicker />}

      <ServiceAreasGrid
        heading={service.areasHeading}
        headingAr={service.areasHeadingAr}
        subtext={service.areasSubtext}
        subtextAr={service.areasSubtextAr}
        bgImage={service.areasBgImage}
        areas={service.areas}
      />

      <ServiceBenefitsSection
        headingLines={service.benefitsHeadingLines}
        headingLinesAr={service.benefitsHeadingLinesAr}
        bgImage={service.benefitsBgImage}
        benefits={service.benefits}
        benefitsAr={service.benefitsAr}
        slides={service.benefitsSlides}
        title={service.title}
      />

      {service.middleSection === "transformations" && <BodyTransformSection />}

      {(slug === "gym" || service.middleSection === "schedule") && (
        <ServiceScheduleSection
          title={
            slug === "gym"
              ? "POWER GYM OPERATING HOURS"
              : service.scheduleTitle || `${service.title} OPERATING HOURS`
          }
          schedulesByBranch={service.schedulesByBranch}
        />
      )}

      <ServiceAmenitiesSection />

      <FaqSection />

      <TrialSignupSection bgImage={service.trialBgImage} />

      <Footer />
    </main>
  );
}
