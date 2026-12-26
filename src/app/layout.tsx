import type { Metadata } from "next";
import {
  Alexandria,
  IBM_Plex_Sans_Arabic,
  Unbounded,
  Roboto,
} from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import { ViewportFrame } from "@/components/ViewportFrame";
import { FloatingUtilities } from "@/components/FloatingUtilities";
import "./globals.css";

const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    default: "صالات القوة الرياضية | Power Gym",
    template: "%s | صالات القوة الرياضية",
  },
  description:
    "صالات القوة الرياضية (Power Gym) — 10 فروع في المنطقة الشرقية بالمملكة العربية السعودية. صالات حديد ولياقة عالمية، مسبح، جاكوزي حار وبارد، بخار، كروس فت، وحصص جماعية على مدار 24 ساعة.",
  icons: {
    icon: [
      {
        url: "/images/powergym/favicon.png",
        type: "image/png",
        sizes: "512x512",
      },
    ],
    shortcut: "/images/powergym/favicon.png",
    apple: "/images/powergym/apple-icon.png",
  },
  openGraph: {
    siteName: "صالات القوة الرياضية | Power Gym",
    title: "صالات القوة الرياضية | Power Gym",
    description:
      "صالات القوة الرياضية — 10 فروع في الدمام والخبر والقطيف والأحساء. أحدث الأجهزة الرياضية، مسبح، جاكوزي، بخار، كروس فت، ومدربون معتمدون.",
    images: ["/images/powergym/logo-yellow.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${alexandria.variable} ${ibmArabic.variable} ${unbounded.variable} ${roboto.variable}`}
    >
      <body>
        <LanguageProvider>
          <ViewportFrame />
          <FloatingUtilities />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
