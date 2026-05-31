import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Empire NYC Plumbers | Drain & Sewer Cleaning — 24/7 in Harlem & NYC · (646) 349-6213",
  description:
    "Empire NYC Plumbers, Drain & Sewer Cleaning — 5-star rated, open 24 hours. Expert drain cleaning, sewer service and emergency plumbing across Harlem and New York City. Call (646) 349-6213.",
  keywords: [
    "Empire NYC Plumbers",
    "drain cleaning NYC",
    "sewer cleaning Harlem",
    "24 hour plumber NYC",
    "emergency plumber Harlem",
    "West Harlem plumber",
  ],
  openGraph: {
    title: "Empire NYC Plumbers | Drain & Sewer Cleaning",
    description:
      "5-star, 24/7 drain & sewer cleaning and emergency plumbing in Harlem and across NYC.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable}`}>
      <body>{children}</body>
    </html>
  );
}
