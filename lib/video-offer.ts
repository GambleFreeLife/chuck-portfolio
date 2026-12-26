// Every price, promise and word on /video lives here, so a change is made once.
// Stripe charges `cents` straight from this list, so the page and the checkout can't disagree.
export const packages = [
  { id: "one", videos: 1, cents: 4900, label: "For one idea", text: "Got something in mind? Buy it once and see how it does.", featured: false },
  { id: "three", videos: 3, cents: 11900, label: "For testing ideas", text: "Try three ideas and see which one people like.", featured: true },
  { id: "ten", videos: 10, cents: 34900, label: "For posting every week", text: "Enough for two or three posts a week for a month.", featured: false },
] as const;
export type VideoPackage = (typeof packages)[number];

const single = packages[0];
export const findPackage = (id: unknown): VideoPackage | undefined => packages.find(pack => pack.id === id);
export const packageName = (pack: VideoPackage) => pack.videos === 1 ? "1 video" : `${pack.videos} videos`;
export const dollars = (cents: number) => `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;
/** What a pack saves next to buying the same number one at a time. Null for a single video. */
export function savings(pack: VideoPackage): string | null {
  const saved = single.cents * pack.videos - pack.cents;
  return saved > 0 ? `About $${Math.round(pack.cents / pack.videos / 100)} each. You save ${dollars(saved)}.` : null;
}

export const maxSeconds = 45;
export const sampleArrives = "within 1 business day";
export const videoArrives = "within 1 business day";
export const sampleLength = "15-second";

export const offer = {
  headline: ["Send one sentence.", "Get a video back."],
  lead: "Tell me your idea, or paste a link to a rough clip. I’ll turn it into a short video you can post. You don’t have to film, edit or show your face.",
  promise: `Free ${sampleLength} sample, ${sampleArrives}. No card and no call.`,
};

export const difference = {
  title: "Same sentence. Two very different videos.",
  text: "The easy version is what a basic AI tool usually gives you. I keep going until it looks like the second one.",
  getsTitle: "When you send an idea, you get:",
  gets: ["A script, written from your sentence", "An AI voice that reads it", "Captions, for people watching on mute", "A finished file, ready to post"],
};

export const business = {
  title: "Made for a real business",
  text: "I made this ad for Baryames Cleaners, my family’s dry cleaning business in Lansing, Michigan. It turns a few short clips into one finished video, with the words, music and price already on screen.",
  note: "Any offer in the video is from the original ad.",
};

export const steps = [
  { when: "Today", title: "Send your idea", text: "One sentence is enough. A link to a rough clip works too." },
  { when: "Within 1 business day", title: "Watch your free sample", text: "I make the first 15 seconds and email it to you. If it isn’t for you, you owe nothing." },
  { when: "If you like it", title: "Buy the whole video", text: `Pick a pack and pay on this page. Your first full video arrives ${videoArrives}.` },
];

export const prices = {
  title: "Prices",
  text: "Pick how many videos you want. You pay once, and it isn’t a subscription.",
  includesTitle: "Every video comes with:",
  includes: [`Up to ${maxSeconds} seconds, tall for phones`, "A script, an AI voice and captions", "One round of changes", `Your first video ${videoArrives}, then one each business day`],
  sample: { text: "Not sure yet?", link: "Get a free sample first" },
  secure: "You’ll pay on Stripe’s secure page. I never see your card number.",
};

/** What the page says when someone comes back from Stripe without paying. */
export const checkoutNotes = {
  canceled: "You left checkout, and you weren’t charged. Your packs are still here if you want one.",
  busy: "That was a lot of tries in a row. You weren’t charged. Please wait ten minutes and try again.",
  error: "Checkout didn’t open, and you weren’t charged. Please try again, or email chuck@chuckbaryames.com.",
} as const;

export const questions = [
  { q: "Is it made with AI?", a: "Yes. AI does the drawing, the animating and the voice, and I check every video before you see it. If a site needs an AI label on it, I’ll tell you." },
  { q: "Do I have to be on camera?", a: "No. You can send an idea and never show your face or record your voice." },
  { q: "Do I have to get the free sample first?", a: "No. You can buy right away. The sample is there if you want to see my work on your own idea before you pay." },
  { q: "How do I pay?", a: "Pick a pack and pay by card on Stripe’s secure page. You pay in full before I start, and you only pay once." },
  { q: "Can I send my own clip?", a: "Yes. When you pay, paste a link to it in place of an idea. I’ll cut the mistakes, clean up the sound and add captions, for the same price." },
  { q: "How do the packs of 3 and 10 work?", a: "Send all your ideas at once, or one at a time. Your first video arrives within 1 business day, then I send one each business day until you’re caught up. You have 12 months to use them all." },
  { q: "Can I get a refund?", a: "Yes. I’ll refund any video I haven’t started yet. If I’ve already made it and something is off, tell me and I’ll use your round of changes to fix it." },
  { q: "Will my video get a lot of views?", a: "I can’t promise that, and I’d be careful with anyone who does. I can promise it will be clear, sound clean and match the words." },
  { q: "What if I only want the free sample?", a: "That’s fine. Keep it, and you owe nothing." },
];

export const credits = "Star map in the black hole video by Solar System Scope (CC BY 4.0). Spacesuit 3D model by NASA. Keyboard sounds by Mechvibes (CC BY 4.0).";
