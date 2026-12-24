import React from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";

export default function HomePage() {
  return (
    <main>
      {/* Fixed compact sticky header (revealed when hero header scrolls past) */}
      <Header variant="sticky" />

      {/* Phase 2: Header & Hero section */}
      <HeroSection />
    </main>
  );
}
