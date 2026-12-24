import React from "react";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { DoubleTicker } from "@/components/DoubleTicker";
import { OurServices } from "@/components/OurServices";
import { FeatureOneSection } from "@/components/FeatureOneSection";
import { FeatureTwoSection } from "@/components/FeatureTwoSection";
import { BodyTransformSection } from "@/components/BodyTransformSection";
import { ExpertTrainersSection } from "@/components/ExpertTrainersSection";
import { AllBranchesSection } from "@/components/AllBranchesSection";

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

      {/* 7: 5-Star Premium Fitness Center */}
      <FeatureTwoSection />

      {/* 8: Body Transformation Slider */}
      <BodyTransformSection />

      {/* 9: Expert Trainers */}
      <ExpertTrainersSection />

      {/* 10: All Branchs + Live Map */}
      <AllBranchesSection />
    </main>
  );
}
