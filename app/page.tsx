import { sans } from "@/app/fonts";
import { PortfolioHome } from "@/components/PortfolioHome";
import { jsonLd } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };
const structuredData = {
  "@graph": [
    { "@type": "ProfessionalService", "@id": "https://chuckbaryames.com/#business", name: "Chuck Baryames", url: "https://chuckbaryames.com/", description: "Websites, Google Ads, email campaigns and short video for local service businesses in Michigan.", image: "https://chuckbaryames.com/og-image.jpg?v=20261004", email: "chuck@chuckbaryames.com", areaServed: [{ "@type": "City", name: "Lansing, Michigan" }, { "@type": "State", name: "Michigan" }], founder: { "@id": "https://chuckbaryames.com/#person" }, sameAs: ["https://www.linkedin.com/in/chuckbaryames"] },
    { "@type": "Person", "@id": "https://chuckbaryames.com/#person", name: "Chuck Baryames", url: "https://chuckbaryames.com/", jobTitle: "Web designer and marketer", sameAs: ["https://www.linkedin.com/in/chuckbaryames"] },
  ],
};

export default function Page() {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} /><div className={sans.variable}><PortfolioHome /></div></>;
}
