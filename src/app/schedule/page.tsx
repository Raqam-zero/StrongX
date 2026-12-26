import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ServiceHeroSection } from "@/components/ServiceHeroSection";
import { ServiceScheduleSection } from "@/components/ServiceScheduleSection";
import { TrialSignupSection } from "@/components/TrialSignupSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "جدول ومواعيد العمل | صالات القوة الرياضية",
  description:
    "جدول ومواعيد العمل الأسبوعية لجميع فروع صالات القوة الرياضية (Power Gym) العشرة في الدمام والخبر والقطيف والأحساء.",
};

export default function SchedulePage() {
  return (
    <main>
      <Header variant="sticky" />
      <ServiceHeroSection
        title="SCHEDULE"
        titleAr="جدول ومواعيد العمل"
        heroImage="/images/powergym/carousel/slide-1.jpg"
      />
      <ServiceScheduleSection title="POWER GYM OPERATING HOURS" />
      <TrialSignupSection bgImage="/images/powergym/carousel/slide-3.jpg" />
      <Footer />
    </main>
  );
}
