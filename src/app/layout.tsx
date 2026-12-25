import type { Metadata } from "next";
import { Anton, Manrope } from "next/font/google";
import { ViewportFrame } from "@/components/ViewportFrame";
import { FloatingUtilities } from "@/components/FloatingUtilities";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
      className={`${anton.variable} ${manrope.variable}`}
    >
      <body>
        <ViewportFrame />
        <FloatingUtilities />
        {children}
      </body>
    </html>
  );
}
