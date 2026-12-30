// Every price, promise and word on /video lives here, so a change is made once.
// Stripe charges `cents` straight from this list, so the page and the checkout can't disagree.
export const packages = [
  { id: "one", videos: 1, cents: 4900, label: "One idea", text: "Up to 45 seconds, ready to post.", featured: false },
  { id: "three", videos: 3, cents: 11900, label: "Try a few ideas", text: "Post three and see which one people like.", featured: true },
  { id: "ten", videos: 10, cents: 34900, label: "Post every week", text: "Enough for two or three posts a week for a month.", featured: false },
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
  headline: ["Send one sentence.", "Get a video that looks like a studio made it."],
  lead: "I do the script, scenes, voice, music and captions. You just post it.",
  promise: `Free ${sampleLength} sample, ${sampleArrives}. No card and no call.`,
};

export const gallery = {
  title: "Press play on any of these",
  text: "I made every one. Some sell something, like dinner or a holiday sale. The others are for channels that never show a face.",
  yours: { title: "Yours could be next", text: "Send the idea, and I’ll make the first 15 seconds for free.", link: "Get my free sample" },
};

export const refund = "Full refund on any video I haven’t started";
export const refundShort = "Full refund until I start";

export const prices = {
  title: "Try it free. Buy it when you like it.",
  text: "Every video comes with a script, voice, music, captions and one round of changes. When you buy, you pay once, in full, before I start.",
  free: { label: "Start here", name: "Free sample", price: "$0", note: "No card needed.", text: `The first 15 seconds of your video, by email, ${sampleArrives}.`, button: "Get my free sample", under: "Yours to keep either way" },
  secure: "You’ll type your idea and pay by card on Stripe’s secure page. I never see your card number.",
  includesTitle: "What you get with every video",
  includes: [
    { icon: "script", title: "A script", text: "Written for you, from your sentence." },
    { icon: "scenes", title: "Scenes made for your idea", text: "Lifelike, 3D or cartoon. You can pick, or leave it to me." },
    { icon: "voice", title: "A voice", text: "A natural AI voice, so you never have to record yours." },
    { icon: "music", title: "Music and sound effects", text: "Included, and cleared for posts and ads online." },
    { icon: "captions", title: "Captions", text: "For everyone who watches on mute." },
    { icon: "logo", title: "Your logo and photos", text: "Send them, and I’ll work them in at no extra cost." },
    { icon: "changes", title: "One round of changes", text: "Tell me what to fix, and I’ll fix it." },
    { icon: "ready", title: "Ready to post", text: `Up to ${maxSeconds} seconds, tall, for TikTok, Reels, Shorts and Facebook.` },
    { icon: "fast", title: "Fast", text: `Your first video arrives by email ${videoArrives} of getting your idea and files. After that, one each business day.` },
  ],
} as const;

export const maker = {
  title: "Who makes your video?",
  text: ["I’m Chuck Baryames, from Lansing, Michigan. I make the videos for Baryames Cleaners, my family’s business since 1922, and I run my own science channel.", "You’ll deal with me the whole way, and I check every video before you see it."],
  stat: { value: "24,525", label: "views in 28 days on my science Shorts", source: "YouTube Studio, Nov to Dec 2026" },
  email: "chuck@chuckbaryames.com",
};

export const ending = { title: "What’s your sentence?", text: `I’ll email you the first 15 seconds ${sampleArrives}. If you like it, buy the whole video. If you don’t, you owe nothing.` };

/** What the page says when someone comes back from Stripe without paying. */
export const checkoutNotes = {
  canceled: "You left checkout, and you weren’t charged. Your packs are still here if you want one.",
  busy: "That was a lot of tries in a row. You weren’t charged. Please wait ten minutes and try again.",
  error: "Checkout didn’t open, and you weren’t charged. Please try again, or email chuck@chuckbaryames.com.",
} as const;

export const questions = [
  { q: "Is it made with AI?", a: "Yes. I use AI tools for the pictures, the motion and the voice. I plan each video, put it together and check it before you see it. If a site needs an AI label on it, I’ll tell you." },
  { q: "Do I have to be on camera?", a: "No. You never have to show your face or record your voice." },
  { q: "Can you use my logo, photos or clips?", a: "Yes, for the same price. When you pay, paste a link to them with your idea, or email them to me after. If you already have a rough clip, I can cut it, clean up the sound and add captions." },
  { q: "Can you turn a recording into a cartoon?", a: `Yes. Send any audio or video with clear enough words to follow, and I’ll build the pictures around it. Up to ${maxSeconds} seconds costs the same as any other video. If you want something longer, like the goose cartoon, email me and I’ll give you a price first. Please only send recordings you’re allowed to use.` },
  { q: "Is music included, and can I use the video in ads?", a: "Yes. The music and the voice are cleared for posts and paid ads online. They aren’t cleared for TV, radio or film, so tell me first if you need that." },
  { q: "Can I keep the video, and can they all match?", a: "Yes. It’s yours to post, share and run as an ad for as long as you like. If you buy a pack, I can keep the same voice and style in every one." },
  { q: "Do I have to get the free sample first?", a: "No. You can buy right away. The sample is there if you want to see my work on your own idea before you pay." },
  { q: "How do the packs of 3 and 10 work?", a: "Send all your ideas at once, or one at a time. Your first video arrives within 1 business day of getting your idea and any files, then I send one each business day until you’re caught up. You have 12 months to use them all." },
  { q: "Can I get a refund?", a: "Yes. I’ll refund any video I haven’t started yet. In a pack, each video is worth the pack price divided by the number of videos. If I’ve already made it and something is off, tell me and I’ll use your round of changes to fix it." },
  { q: "Will my video get a lot of views?", a: "I can’t promise that, and I’d be careful with anyone who does. I can promise it will be clear, sound clean and match the words." },
];

export const credits = "Star map in the black hole video by Solar System Scope (CC BY 4.0). Spacesuit 3D model by NASA. Keyboard sounds by Mechvibes (CC BY 4.0).";
