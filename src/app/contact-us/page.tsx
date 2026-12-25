import React from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ServiceHeroSection } from "@/components/ServiceHeroSection";
import { ContactUsClient } from "@/components/ContactUsClient";
import { AllBranchesSection } from "@/components/AllBranchesSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact Us | Power Gym",
  description:
    "Get in touch with Power Gym. Send us your questions or feedback, find us on the map, or browse all 10 Power Gym branches across Saudi Arabia.",
};

export default function ContactUsPage() {
  return (
    <main>
      <Header variant="sticky" />
      <ServiceHeroSection
        title="CONTACT US"
        heroImage="/images/XYhhdydDWNLISWdBY9PbjRcsjU.png"
      />
      <ContactUsClient />
      <AllBranchesSection />
      <Footer />
    </main>
  );
}
