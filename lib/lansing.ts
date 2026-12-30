import { monthly, services } from "./services.ts";

// Every word on /web-design-lansing-mi. This is the only page aimed at one place. The rest of the site is for anywhere in the US.
const [page, site, both] = services;

export const intro = {
  title: "Web design in Lansing, Michigan",
  text: "I’m Chuck Baryames. I run the marketing for Baryames Cleaners, my family’s business since 1922, and I build websites and Google Ads for other local businesses too.",
  shot: "The website I built for my family’s 11 stores",
};

export const work = {
  title: "A Lansing restaurant, before and after",
  text: "On a phone, Soup Spoon Cafe’s old website opened with one button. On the new one, people can order, reserve, call or get directions right away.",
  link: "See the full project",
};

export const ads = {
  title: "Google Ads for two Lansing businesses",
  text: `A good website still needs visitors. I can also run your Google Ads, for ${monthly[0].price}.`,
};

export const prices = {
  title: "What it costs",
  text: "You’ll get the price in writing before you pay.",
  rows: [
    { id: page.id, name: page.title, price: page.price, text: "One page for one offer or one ad, with a form or a button to call." },
    { id: site.id, name: site.title, price: site.price, text: "Up to 5 pages that make it easy to understand what you do and hire you." },
    { id: both.id, name: both.title, price: both.price, text: "The full website and one ad campaign, set up together." },
  ],
  note: "",
  link: "See everything that’s included",
};

export const questions = [
  { q: "Which areas do you work in?", a: "All of Greater Lansing, including East Lansing, Okemos, Holt and Delta Township. I also work with businesses anywhere else in the US." },
  { q: "Do we have to meet in person?", a: "No. We can do all of it by email, and you see the site before it goes live." },
  { q: "Can you fix the website I already have?", a: "Yes. Send me the link and what needs work. I’ll price a small fix, or tell you if starting over makes more sense." },
  { q: "Will I own the website?", a: "Yes. It lives in your accounts, and I show you how to run it." },
  { q: "Will it put me at the top of Google?", a: "Nobody can honestly promise that. I set up your pages for Google search, and you can add Google Ads if you want people to find you sooner." },
];
