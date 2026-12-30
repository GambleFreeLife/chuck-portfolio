import type { Metadata } from "next";
import { sans } from "@/app/fonts";
import { LansingPage } from "@/components/websites/LansingPage";
import { services } from "@/lib/services";
import { jsonLd, sharePicture, siteUrl } from "@/lib/site";

const path = "/web-design-lansing-mi";
const title = "Web Design in Lansing, Michigan | Chuck Baryames";
const description = `Web design and Google Ads for Lansing businesses, from the marketer behind Baryames Cleaners. Websites from ${services[0].price}, and a free website review.`;

export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", images: [sharePicture] },
  twitter: { card: "summary_large_image", title, description, images: [sharePicture.url] },
};

const structuredData = { "@type": "Service", "@id": `${siteUrl}${path}#service`, name: "Web design in Lansing, Michigan", serviceType: "Web design", description, url: `${siteUrl}${path}`, provider: { "@id": `${siteUrl}/#business` }, areaServed: { "@type": "City", name: "Lansing", containedInPlace: { "@type": "State", name: "Michigan" } } };

export default function Page() { return <><script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} /><div className={sans.variable}><LansingPage /></div></>; }
