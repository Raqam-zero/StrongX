import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { AboutHeroSection } from "@/components/AboutHeroSection";
import { AboutStatsVideoSection } from "@/components/AboutStatsVideoSection";
import { DoubleTicker } from "@/components/DoubleTicker";
import { AboutBranchesMapSection } from "@/components/AboutBranchesMapSection";
import { OurMissionSection } from "@/components/OurMissionSection";
import { OurTeamSection } from "@/components/OurTeamSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us | Power Gym",
  description:
    "We are a leading fitness system in the United States, with 10 years of experience in the fitness industry and trusted by over 100.000 customers.",
};

export default function AboutUsPage() {
  return (
    <main>
      {/* Fixed compact sticky header */}
      <Header variant="sticky" />

      {/* 1 & 2: Header + About Us Hero Banner */}
      <AboutHeroSection />

      {/* 3: Stats + Tour Video */}
      <AboutStatsVideoSection />

      {/* 4: Reused Crossing Marquee Ribbons */}
      <DoubleTicker />

      {/* 5: All Branchs US Dot-Matrix Map */}
      <AboutBranchesMapSection />

      {/* 6: Our Mission */}
      <OurMissionSection />

      {/* 7: Our Team */}
      <OurTeamSection />

      {/* 8: Reused Testimonials Marquee */}
      <TestimonialsSection />

      {/* 9: Reused Footer */}
      <Footer />
    </main>
  );
}
