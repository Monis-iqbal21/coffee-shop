import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import BackgroundEffects from "@/components/BackgroundEffects";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Coffee Bar — Premium Coffee, Since 1999",
  description:
    "An award-winning coffee house crafting rare single-origin beans, roasted in small batches and served as ritual. Discover Coffee Bar.",
  keywords: ["premium coffee", "specialty coffee", "coffee roastery", "luxury cafe"],
  openGraph: {
    title: "Coffee Bar — Premium Coffee, Since 1999",
    description:
      "An award-winning coffee house crafting rare single-origin beans, roasted in small batches and served as ritual.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${playfair.variable} ${manrope.variable} min-h-screen bg-cream font-sans text-espresso-950 antialiased`}
      >
        <SmoothScroll />
        <BackgroundEffects />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
