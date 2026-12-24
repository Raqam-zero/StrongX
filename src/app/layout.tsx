import type { Metadata } from "next";
import { Orbitron, Space_Grotesk, Inter } from "next/font/google";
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
  title: "Power Gym - Fitness website template",
  description:
    "Power Gym is a template for the fitness industry, with a luxurious dark mode interface. The template will help you design a website conveniently, quickly, and attract customers for you.",
  icons: {
    icon: "/images/Xn9VaEkukYNoKAQuRodrlpNMwK4.png",
  },
  openGraph: {
    title: "Power Gym - Fitness website template",
    description:
      "Power Gym is a template for the fitness industry, with a luxurious dark mode interface. The template will help you design a website conveniently, quickly, and attract customers for you.",
    images: ["/images/ghfyMwj84RI86feLdodTbUvJ6tw.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
