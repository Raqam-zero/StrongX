import type { Metadata } from "next";
import { Orbitron, Space_Grotesk, Inter } from "next/font/google";
import { ViewportFrame } from "@/components/ViewportFrame";
import { GymBarScrollbar } from "@/components/GymBarScrollbar";
import { FloatingUtilities } from "@/components/FloatingUtilities";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "Power Gym | صالات القوة الرياضية",
    template: "%s | Power Gym",
  },
  description:
    "Power Gym — صالات القوة الرياضية. World-class fitness halls, bodybuilding equipment, swimming pool, recovery facilities, and group classes.",
  icons: {
    icon: [
      { url: "/images/powergym/favicon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/images/powergym/favicon.png",
    apple: "/images/powergym/apple-icon.png",
  },
  openGraph: {
    siteName: "Power Gym",
    title: "Power Gym | صالات القوة الرياضية",
    description:
      "Power Gym — صالات القوة الرياضية. World-class fitness halls, bodybuilding equipment, swimming pool, recovery facilities, and group classes.",
    images: ["/images/powergym/logo-yellow.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body>
        <ViewportFrame />
        <GymBarScrollbar />
        <FloatingUtilities />
        {children}
      </body>
    </html>
  );
}
