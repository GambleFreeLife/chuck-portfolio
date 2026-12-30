import { monthly, services } from "./services.ts";
import { dollars, packages } from "./video-offer.ts";

// Every word on the homepage.
export const home = {
  headline: "Websites, Google Ads and videos built to bring in customers.",
  about: "I run marketing for my family’s 11 dry cleaning stores in Michigan. I can do the same for your business, wherever you are.",
  promise: "Three fixes by email, within 2 business days. No call.",
};

const cheapest = (list: readonly { price: string }[]) => list.map(item => item.price).sort((a, b) => Number(a.replace(/\D/g, "")) - Number(b.replace(/\D/g, "")))[0];

export const choices = [
  { id: "websites", name: "Websites", price: `From ${cheapest(services)}`, text: "A site that makes it easy to call, book or buy.", extra: `One page is ${services[0].price}. A full website is ${services[1].price}.`, link: "See websites", href: "/websites", shows: "The website I built for my family’s business",
    image: { src: "/home/baryames.webp", width: 1400, height: 766, alt: "The Baryames Cleaners website, with a store, a delivery van and a button to start free pickup" } },
  { id: "google-ads", name: "Google Ads", price: `From ${monthly[0].price}`, text: "Reach people nearby who are searching for what you sell.", extra: "You also pay Google for the ads.", link: "See Google Ads", href: "/websites#google-ads", shows: "Real results from ads I set up" },
  { id: "video", name: "Video", price: `From ${dollars(packages[0].cents)}`, text: "Send one sentence. Get a video that looks like a studio made it.", extra: "The first 15 seconds are free.", link: "See videos", href: "/video", shows: "Three videos I made" },
] as const;

export const work = {
  title: "See the difference",
  site: { name: "Soup Spoon Cafe", text: "On a phone, the old website opened with one button. On the new one people can order, reserve, call or get directions right away.", link: "See the full project", href: "/work/soup-spoon" },
  videos: { title: "Videos that look like a studio made them", text: "Ads for a restaurant and a dry cleaner, and Shorts for channels that never show a face.", link: "See every video", href: "/video", show: ["suit", "saturn", "sun", "soup"] },
};

export const me = {
  title: "You’ll work with me, start to finish",
  text: ["I’m Chuck Baryames. I run the marketing for Baryames Cleaners, my family’s business since 1922. That’s the website, the ads, the emails and the videos for 11 stores.", "I use what works there on your project, and I do the work myself."],
};

export const steps = [
  { title: "Tell me what you need", text: "Send your website, or a few words about your project." },
  { title: "Get the price in writing", text: "You’ll know what’s included, and when it’s due, before you pay." },
  { title: "Approve the work", text: "You see it first. Nothing goes live until you say yes." },
];
