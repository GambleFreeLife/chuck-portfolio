import type { Metadata } from "next";
import { sans } from "@/app/fonts";
import { WebsitesPage } from "@/components/websites/WebsitesPage";
import { monthly, services } from "@/lib/services";

const title = "Websites and Google Ads for Michigan Businesses | Chuck Baryames";
const description = `Websites from ${services[0].price} and Google Ads from ${monthly[0].price}. See what’s included, real before and after scores, and get a free website review.`;

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/websites" },
  openGraph: { title, description, url: "/websites", type: "website", images: [{ url: "/home/og.jpg", width: 1200, height: 630, alt: "Websites, Google Ads and videos built to bring in customers. Chuck Baryames, Lansing, Michigan." }] },
  twitter: { card: "summary_large_image", title, description, images: ["/home/og.jpg"] },
};

export default function Page() { return <div className={sans.variable}><WebsitesPage /></div>; }
