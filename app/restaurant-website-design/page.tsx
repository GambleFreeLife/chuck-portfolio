import type { Metadata } from "next";
import { sans } from "@/app/fonts";
import { RestaurantPage } from "@/components/websites/RestaurantPage";
import { services } from "@/lib/services";
import { jsonLd, sharePicture, siteUrl } from "@/lib/site";

const path = "/restaurant-website-design";
const title = "Restaurant Website Design | Chuck Baryames";
const description = `Restaurant website design for anywhere in the US. Your menu, ordering, reservations and directions, one tap away. One page is ${services[0].price}, a full site is ${services[1].price}.`;

export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website", images: [sharePicture] },
  twitter: { card: "summary_large_image", title, description, images: [sharePicture.url] },
};

const structuredData = { "@type": "Service", "@id": `${siteUrl}${path}#service`, name: "Restaurant website design", serviceType: "Restaurant website design", description, url: `${siteUrl}${path}`, provider: { "@id": `${siteUrl}/#business` }, areaServed: { "@type": "Country", name: "United States" }, audience: { "@type": "BusinessAudience", audienceType: "Restaurants" } };

export default function Page() { return <><script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} /><div className={sans.variable}><RestaurantPage /></div></>; }
