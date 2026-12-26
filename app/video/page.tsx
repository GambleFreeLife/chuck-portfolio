import type { Metadata } from "next";
import { sans } from "@/app/fonts";
import { VideoPage } from "@/components/video/VideoPage";
import { jsonLd, siteUrl } from "@/lib/site";
import { dollars, packageName, packages } from "@/lib/video-offer";

const title = "One Prompt Video | Send one sentence, get a video back";
const description = `Send one sentence or a rough clip and get a finished short video back. Videos start at ${dollars(packages[0].cents)}, and a 15-second sample is free.`;

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/video" },
  icons: { icon: "/video/icon.svg" },
  openGraph: { title, description, url: "/video", type: "website", images: [{ url: "/video/og.jpg", width: 1200, height: 630, alt: "Send one sentence. Get a video back. One Prompt Video." }] },
  twitter: { card: "summary_large_image", title, description, images: ["/video/og.jpg"] },
};

const structuredData = { "@graph": [
  { "@type": "Service", "@id": `${siteUrl}/video#service`, name: "One Prompt Video", serviceType: "Short video production", description, url: `${siteUrl}/video`, provider: { "@id": `${siteUrl}/#business` },
    offers: packages.map(pack => ({ "@type": "Offer", name: packageName(pack), price: (pack.cents / 100).toFixed(2), priceCurrency: "USD", url: `${siteUrl}/video#prices` })) },
  { "@type": "VideoObject", name: "Falling into a black hole", description: "A short video made with AI from one typed sentence: make a video about falling into a black hole.", thumbnailUrl: `${siteUrl}/video/film.webp`, contentUrl: `${siteUrl}/video/film.mp4`, uploadDate: "2026-12-25T00:00:00-05:00", duration: "PT18S" },
] };

export default function Page() { return <><script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} /><div className={sans.variable}><VideoPage /></div></>; }
