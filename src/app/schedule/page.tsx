import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { SchedulePageClient } from "@/components/SchedulePageClient";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Hours & Schedule | Power Gym — صالات القوة الرياضية",
  description:
    "Weekly operating hours across all 10 Power Gym branches in Dammam, Al Khobar, Qatif, and Al-Ahsa — including 8 flagship 24-hour clubs.",
};

export default function SchedulePage() {
  return (
    <main>
      <Header variant="sticky" />
      <SchedulePageClient />
      <Footer />
    </main>
  );
}
