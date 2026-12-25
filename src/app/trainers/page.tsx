import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ServiceHeroSection } from "@/components/ServiceHeroSection";
import { ExpertTrainersSection } from "@/components/ExpertTrainersSection";
import { TrialSignupSection } from "@/components/TrialSignupSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Expert Trainers | Power Gym — صالة القوة الرياضية",
  description:
    "Meet Power Gym's IFBB Pro champions, bodybuilding champions, and certified personal coaches across Dammam, Al Khobar, Al-Ahsa, and Qatif.",
};

export default function TrainersPage() {
  return (
    <main>
      <Header variant="sticky" />

      <ServiceHeroSection
        title="EXPERT TRAINERS"
        heroImage="/images/powergym/carousel/slide-1.jpg"
      />

      <ExpertTrainersSection mode="full" />

      <TrialSignupSection bgImage="/images/powergym/carousel/slide-3.jpg" />

      <Footer />
    </main>
  );
}
