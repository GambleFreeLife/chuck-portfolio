import type { Metadata } from "next";
import { sans } from "@/app/fonts";
import { WebsitesPage } from "@/components/websites/WebsitesPage";
import { monthly, services } from "@/lib/services";
import { jsonLd, sharePicture, siteUrl } from "@/lib/site";

const title = `Small Business Website Design from ${services[0].price} | Chuck Baryames`;
const description = `Small business website design from ${services[0].price} and Google Ads from ${monthly[0].price}, anywhere in the US. See what’s included, real results, and get a free website review.`;

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/websites" },
  openGraph: { title, description, url: "/websites", type: "website", images: [sharePicture] },
  twitter: { card: "summary_large_image", title, description, images: [sharePicture.url] },
};

const amount = (price: string) => price.replace(/[^\d.]/g, "");
const structuredData = { "@type": "Service", "@id": `${siteUrl}/websites#service`, name: "Small business website design and Google Ads", serviceType: "Web design and Google Ads management", description, url: `${siteUrl}/websites`, provider: { "@id": `${siteUrl}/#business` }, areaServed: { "@type": "Country", name: "United States" },
  offers: services.map(service => ({ "@type": "Offer", name: service.title, price: amount(service.price), priceCurrency: "USD", url: `${siteUrl}/websites#pricing` })) };

export default function Page() { return <><script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} /><div className={sans.variable}><WebsitesPage /></div></>; }
