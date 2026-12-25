import React from "react";
import type { Metadata } from "next";
import { PricingPageClient } from "@/components/PricingPageClient";

export const metadata: Metadata = {
  title: "Pricing & Memberships | Power Gym — صالة القوة الرياضية",
  description:
    "Compare Power Gym Category A, Category B+, and Category B memberships (1, 3, 6, and 12 months), One-Day Pass (130 SAR), and member recovery massage packs across Dammam, Al Khobar, Al-Ahsa, and Qatif.",
};

export default function PricingPage() {
  return (
    <main>
      <PricingPageClient />
    </main>
  );
}
