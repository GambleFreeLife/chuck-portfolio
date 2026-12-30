// Every word on /websites that isn't a price. Prices live in lib/services.ts.
export const intro = {
  title: "Small business website design and Google Ads",
  text: "I work with businesses anywhere in the US. Get found on Google, then turn those visits into calls, bookings and orders. I write it, build it and set up the tracking myself.",
};

export const pricing = {
  title: "Website prices",
  text: "Pick the closest fit. I’ll confirm what’s included and the price in writing before you pay.",
  terms: [
    { title: "Half to start, half at the end", text: "The second half is due after you approve the work, before it goes live." },
    { title: "You own it", text: "The site lives in your accounts. You pay for your own domain, hosting and any tools." },
    { title: "When the clock starts", text: "Preview times start once I have the deposit, your details and access to your accounts." },
  ],
  small: { title: "Only need a small fix?", text: "Send me the page and what’s wrong. I’ll look at it and give you a price.", link: "Ask about a small fix" },
};

export const ads = {
  title: "Google Ads and email",
  text: "Already have a website? I can bring people to it. Pay by the month, and cancel with 30 days’ notice.",
  note: "You pay Google for the ads from your own account. I set up Google’s own tracking, so you can see which ads brought in calls and forms. That part is free.",
};

export const results = {
  title: "Google’s own scores, before and after",
  text: "I redesigned the Soup Spoon Cafe website. These are Google’s checks, so anyone can run them again.",
  link: "See the full Soup Spoon project",
};

export const more = {
  title: "More websites I’ve built",
  items: [
    { id: "baryames", name: "Baryames Cleaners", text: "My family’s dry cleaning business. The site helps people book a fitting, start free pickup or find one of 11 stores.", href: "https://baryamescleaners.com/",
      wide: { src: "/home/baryames.webp", width: 1400, height: 766 }, narrow: { src: "/home/baryames-phone.webp", width: 600, height: 1154 }, alt: "The Baryames Cleaners website" },
    { id: "recovery", name: "Bet on Recovery", text: "My own project, for people who want to stop gambling. I designed, wrote and built all of it.", href: "https://betonrecovery.org/",
      wide: { src: "/portfolio/20261004/recovery-desktop.webp", width: 1200, height: 833 }, narrow: { src: "/portfolio/20261004/recovery-mobile.webp", width: 390, height: 844 }, alt: "The Bet on Recovery website" },
  ],
  restaurants: { text: "Run a restaurant?", link: "See what I build for restaurants", href: "/restaurant-website-design" },
  video: { text: "I make videos too.", link: "See my videos", href: "/video" },
};

export const questions = [
  { q: "Do I have to be near you?", a: "No. I’m in Lansing, Michigan, and I work with businesses anywhere in the US. We can do all of it by email, and you see the site before it goes live." },
  { q: "What do I get with the free website review?", a: "Three things I’d fix on your website, sent by email within 2 business days. There’s no call, and you don’t have to hire me. Making the fixes is separate." },
  { q: "Will a new website guarantee more customers?", a: "No, and nobody can honestly promise that. Your offer, your reviews and how fast you follow up all matter too. I can make it easier to contact you, and set up tracking so we can see what happens." },
  { q: "What do you need from me?", a: "A few details about your business, access to the accounts we’ll use, and any photos or logos you want on the site. I write the words." },
  { q: "Can you work on the website I already have?", a: "Yes. Send me the link and what needs work. I’ll price a small fix, or tell you if starting over makes more sense." },
  { q: "How do changes work?", a: "A landing page comes with one round of changes. A business website comes with two, and so does the website part of Website and Google Ads. Send your changes for each round together. If you want extra pages or features, I’ll give you a price before I start." },
  { q: "Is there a long contract?", a: "No. Website projects have a written price and payment dates. Monthly work goes month to month, and you can cancel with 30 days’ notice." },
  { q: "Do I own my website?", a: "Yes. It lives in your accounts, and I show you how to run it. Fonts, stock photos and outside tools keep their own licenses, and we agree on any cost first." },
  { q: "Is the money for ads included?", a: "No. You pay Google directly from your own account. The Website and Google Ads package covers the setup and a review after 30 days. Running the ads after that is the monthly service." },
  { q: "Do you film the video in the package?", a: "No filming. I make it from photos and clips you already have permission to use, and I add the words and captions." },
  { q: "Do you use AI?", a: "Yes. AI tools help me build faster. I check everything before you see it, and nothing goes live until you say yes." },
];
