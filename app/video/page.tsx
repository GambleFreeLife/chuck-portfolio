import type { Metadata } from "next";
import { sans } from "@/app/fonts";
import { VideoPage } from "@/components/video/VideoPage";

const title = "One Prompt Video | Send one sentence, get a video back";
const description = "Send one sentence or a rough clip and get a finished short video back. Your first 15 seconds are free and arrive within 1 business day.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/video" },
  icons: { icon: "/video/icon.svg" },
  openGraph: { title, description, url: "/video", type: "website", images: [{ url: "/video/og.jpg", width: 1200, height: 630, alt: "Send one sentence. Get a video back. One Prompt Video." }] },
  twitter: { card: "summary_large_image", title, description, images: ["/video/og.jpg"] },
};

export default function Page() { return <div className={sans.variable}><VideoPage /></div>; }
