import type { Metadata } from "next";
import { Unbounded, Roboto } from "next/font/google";
import { ViewportFrame } from "@/components/ViewportFrame";
import { FloatingUtilities } from "@/components/FloatingUtilities";
import "./globals.css";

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
      className={`${unbounded.variable} ${roboto.variable}`}
    >
      <body>
        <ViewportFrame />
        <FloatingUtilities />
        {children}
      </body>
    </html>
  );
}
