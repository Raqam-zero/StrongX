import React from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { DoubleTicker } from "@/components/DoubleTicker";
import { OurServices } from "@/components/OurServices";
import { FeatureOneSection } from "@/components/FeatureOneSection";

export default function HomePage() {
  return (
    <main>
      {/* Fixed compact sticky header (revealed when hero header scrolls past) */}
      <Header variant="sticky" />

      {/* 1 & 2: Header + Hero */}
      <HeroSection />

      {/* 3: Crossing marquee ribbons */}
      <DoubleTicker />

      {/* 4: Our Services — 5 image columns */}
      <OurServices />

      {/* 5 & 6: Stats + Image carousel */}
      <FeatureOneSection />
    </main>
  );
}
