// Every price, promise and word on /video lives here, so a change is made once.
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
  { when: "If you want the whole video", title: "Pay, then get it within 1 business day", text: "You pay in full before I start. One round of changes is included." },
];

export const prices = {
  text: `See your free sample first. If you want the whole video, you pay in full before I start, and it arrives ${videoArrives}.`,
  options: [
    { title: "You have an idea", price: "$149", text: "I write it, add an AI voice and animate it. You get one finished video, up to 45 seconds." },
    { title: "You have a clip", price: "$79", text: "I cut the mistakes, clean up the sound and add captions. You get one finished video, up to 60 seconds." },
  ],
};

export const questions = [
  { q: "Is it made with AI?", a: "Yes. AI does the drawing, the animating and the voice, and I check every video before you see it. If a site needs an AI label on it, I’ll tell you." },
  { q: "Do I have to be on camera?", a: "No. You can send an idea and never show your face or record your voice." },
  { q: "When do I pay?", a: `Only after you’ve seen your free sample and want the whole video. You pay in full before I start it, and it arrives ${videoArrives}.` },
  { q: "Will my video get a lot of views?", a: "I can’t promise that, and I’d be careful with anyone who does. I can promise it will be clear, sound clean and match the words." },
  { q: "What if I only want the free sample?", a: "That’s fine. Keep it, and you owe nothing." },
];

export const credits = "Star map in the black hole video by Solar System Scope (CC BY 4.0). Spacesuit 3D model by NASA. Keyboard sounds by Mechvibes (CC BY 4.0).";
