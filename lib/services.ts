// Prices and packages. Change a price here and it changes on the homepage and on /websites.
export const primaryCta = "Get my free website review";

const adsMonthly = "$300 a month";

export const services = [
  {
    id: "landing-page", title: "Landing page", price: "$550",
    label: "For one offer or one ad",
    description: "One page that turns visitors from an ad, an email or social media into calls.",
    items: ["One page, up to 6 sections", "I write the words from your details", "Looks right on phones and computers", "A contact form with spam protection, or tap to call", "Tracking for form requests and taps to call", "One round of changes"],
    timing: "First preview in 3 business days", cta: "Start a landing page", featured: false,
  },
  {
    id: "business-website", title: "Business website", price: "$1,250",
    label: "For your whole business",
    description: "A complete website that makes it easy to understand what you do and hire you.",
    items: ["Up to 5 pages", "I write the words from your details", "Looks right on phones and computers", "A contact form with spam protection, and buttons to your booking or ordering page", "Set up for Google search, with your business details", "Tracking for forms, calls and emails", "Two rounds of changes, and I show you how to run it"],
    timing: "First preview in 7 business days", cta: "Start a website", featured: true,
  },
  {
    id: "website-ads", title: "Website and Google Ads", price: "$1,950",
    label: "For getting found right away",
    description: `A website and a Google Ads campaign, built to work together. After the first 30 days, I can run the ads for ${adsMonthly}.`,
    items: ["Everything in the business website", "One Google Search campaign, up to 3 ad groups", "Keywords, ad writing and blocked searches", "Tracking that ties your ads to phone calls and forms", "One 15 to 30 second video from your photos or clips, with one round of changes and no filming", "A written review after 30 days"],
    timing: "First website preview in 10 business days", cta: "Start a website and ads", featured: false,
  },
] as const;

export const monthly = [
  { id: "ads-management", title: "Google Ads", price: adsMonthly, text: "I pick the searches, set the bids and budget, and send you a report on calls and leads each month. This covers up to $3,000 a month in ads. Above that, I’ll quote it.", cta: "Ask about Google Ads" },
  { id: "email-campaigns", title: "Email campaigns", price: "$240 a month", text: "Two emails a month in the tool you already use. I write them, design them, send them and tell you how they did.", cta: "Ask about email" },
] as const;

// Every id here stays valid, because old links and emails still use them.
export const serviceLabels: Record<string, string> = {
  "free-review": "Free website review",
  ...Object.fromEntries(services.map(service => [service.id, service.title])),
  "ads-management": "Google Ads", "email-campaigns": "Email campaigns",
  "short-video": "Video", "brand-video": "Video", "focused-help": "A small fix",
};
/** What the form offers. The two old video services are now one choice. */
export const serviceChoices = Object.entries(serviceLabels).filter(([id]) => id !== "brand-video");
export const formChoice = (offer: string) => offer === "brand-video" ? "short-video" : Object.hasOwn(serviceLabels, offer) ? offer : "free-review";
