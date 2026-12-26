import { monthly, services } from "./services.ts";
import { prices as videoPrices } from "./video-offer.ts";

// Every word on the homepage. Chuck approved these on Dec 25, 2026.
export const home = {
  headline: "Websites, Google Ads and videos built to bring in customers.",
  about: "I’m Chuck. I run marketing for my family’s 11 dry cleaning stores around Lansing, Michigan, and I’ll do your work myself.",
  promise: "Three fixes by email, within 2 business days. No call.",
};

const cheapest = (list: readonly { price: string }[]) => list.map(item => item.price).sort((a, b) => Number(a.replace(/\D/g, "")) - Number(b.replace(/\D/g, "")))[0];

export const choices = [
  { id: "websites", name: "Websites", price: `From ${cheapest(services)}`, text: "A site that makes it easy to call, book or buy.", link: "See websites", href: "/websites", shows: "The website I built for my family’s business",
    image: { src: "/home/baryames.webp", width: 1400, height: 766, alt: "The Baryames Cleaners website, with a store, a delivery van and a button to start free pickup" } },
  { id: "google-ads", name: "Google Ads", price: `From ${monthly[0].price}`, text: "Reach people nearby who are searching for what you sell.", extra: "You also pay Google for the ads.", link: "See Google Ads", href: "/websites#google-ads", shows: "Two real ads I run",
    image: { src: "/home/ads.webp", width: 1400, height: 766, alt: "Two Google ads I run: tailoring for Baryames Cleaners and boxed lunches for Soup Spoon Cafe" } },
  { id: "video", name: "Video", price: `From ${cheapest(videoPrices.options)}`, text: "Send one sentence or a rough clip. Get a finished video back.", link: "See One Prompt Video", href: "/video", shows: "From my black hole video",
    image: { src: "/home/black-hole.webp", width: 1600, height: 1000, alt: "An astronaut floating in front of a glowing black hole, from my first One Prompt Video" } },
] as const;

type Shot = { src: string; width: number; height: number; alt: string; label: string };
type Project = { id: string; name: string; text: string; link: string; href: string; track: string; shots: [Shot, Shot] };
export const projects: Project[] = [
  { id: "soup-spoon", name: "Soup Spoon Cafe", text: "The old site gave people one button. On the new one they can order, reserve, call or get directions right away.", link: "See the full project", href: "/work/soup-spoon", track: "soup-spoon", shots: [
    { src: "/home/soup-spoon-before.webp", width: 720, height: 1366, alt: "The old Soup Spoon Cafe homepage on a phone, with one button", label: "Before" },
    { src: "/home/soup-spoon-now.webp", width: 720, height: 1403, alt: "The new Soup Spoon Cafe homepage on a phone, with buttons to order, reserve, call and get directions", label: "After" } ] },
  { id: "baryames", name: "Baryames Cleaners", text: "My family’s business since 1922. I built the website, and I run its tailoring ads, emails and videos.", link: "Visit the site", href: "https://baryamescleaners.com/", track: "baryames", shots: [
    { src: "/home/baryames-phone.webp", width: 600, height: 1154, alt: "The Baryames Cleaners website on a phone", label: "The website" },
    { src: "/video/wash-fold.webp", width: 720, height: 1280, alt: "A frame from a Baryames Cleaners video ad that says folded, wrapped, ready", label: "A video ad" } ] },
  { id: "black-hole", name: "Falling into a black hole", text: "Same sentence, two very different videos. The easy version is an example I drew. The other is from my finished video.", link: "See how I do it", href: "/video", track: "one-prompt-video", shots: [
    { src: "/video/easy.webp", width: 720, height: 1280, alt: "A flat cartoon astronaut in front of a simple black circle", label: "The easy version" },
    { src: "/video/finished.webp", width: 720, height: 1280, alt: "A lifelike astronaut floating in front of a glowing black hole", label: "What I send back" } ] },
];

export const steps = [
  { title: "Tell me what you need", text: "Send your website, or a few words about your project." },
  { title: "Get the price in writing", text: "You’ll know what’s included, and when it’s due, before you pay." },
  { title: "Approve the work", text: "You see it first. Nothing goes live until you say yes." },
];
