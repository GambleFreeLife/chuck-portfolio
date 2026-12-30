import type { Metadata } from "next";
import { Instrument_Serif, Outfit } from "next/font/google";
import "./globals.css";
import { PortfolioAnalytics } from "@/components/PortfolioAnalytics";
import { sharePicture } from "@/lib/site";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
  preload: false, // only the older pages use it, so the main pages skip the download
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chuckbaryames.com"),
  title: "Chuck Baryames | Websites and Marketing for Small Businesses",
  description:
    "Websites, Google Ads, email and short video for small businesses anywhere in the US. Get 3 free fixes for your website. Websites from $550.",
  openGraph: {
    images: [sharePicture],
  },
  twitter: {
    card: "summary_large_image",
    images: [sharePicture.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${instrumentSerif.variable}`}>{children}<PortfolioAnalytics /></body>
    </html>
  );
}
