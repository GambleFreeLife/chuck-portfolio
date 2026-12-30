import { monthly, services } from "./services.ts";
import { soupSpoonAds as ads } from "./ad-results.ts";

// Every word on /restaurant-website-design. Every "before" is something checked on Soup Spoon's old site (see lib/soup-spoon.ts).
const [page, site, both] = services;

export const intro = {
  title: "Restaurant website design built for orders and reservations",
  text: "People check your website hungry, on a phone. I put the menu, ordering, booking and directions one tap away, for restaurants anywhere in the US.",
};

export const needs = {
  title: "What I put first on a restaurant website",
  text: "I built Soup Spoon Cafe’s new website around these four things.",
  items: [
    { title: "The menu", text: "It’s on your own site, with Order and Reserve buttons right there. Soup Spoon’s used to sit on a separate website with no way to order." },
    { title: "Order and reserve", text: "Both buttons are on the first phone screen, and they open the ordering and booking tools you already use." },
    { title: "Call and directions", text: "Each one takes a single tap, on every page. On Soup Spoon’s old site, the phone link didn’t dial." },
    { title: "Hours people can trust", text: "There’s one set of hours everywhere. Soup Spoon’s old site showed three different opening times." },
  ],
  shots: { menu: "Soup Spoon’s menu page. The staff change the dishes and prices themselves.", events: "The Private Events page, with a button to ask about a date." },
};

export const catering = {
  title: "Then go after the catering orders",
  text: "I rebuilt Soup Spoon’s catering page with prices up front and a short quote form. Then I set up Google Ads to bring people to it.",
  number: String(ads.leads), label: "catering leads", detail: `${ads.made}, recorded by Google Ads from ${ads.period}. A lead isn’t a booking.`,
  link: "See the full Soup Spoon project",
};

export const prices = {
  title: "What it costs",
  text: "You’ll get the price in writing before you pay.",
  rows: [
    { id: page.id, name: "One page", price: page.price, text: "For catering, private events or one offer, with a form or a button to call." },
    { id: site.id, name: "A full restaurant website", price: site.price, text: "Up to 5 pages, such as home, menu, catering, events and visit." },
    { id: both.id, name: "The website and Google Ads", price: both.price, text: `The full website and one ad campaign, set up together. After 30 days, I can run the ads for ${monthly[0].price}.` },
  ],
  note: "Soup Spoon’s site has 12 pages, so it was a bigger job. If you need more than 5, I’ll give you a price first.",
  link: "See everything that’s included",
};

export const questions = [
  { q: "Do you only work with restaurants near you?", a: "No. I’m in Lansing, Michigan, and I work with restaurants anywhere in the US. You send me what you have by email, and you see the site before it goes live." },
  { q: "Do I have to change how I take orders or bookings?", a: "No. The buttons open the tools you already use. Soup Spoon’s orders go through Toast, for example." },
  { q: "Can my staff change the menu themselves?", a: "Soup Spoon’s staff change their dishes, prices and hours without me. If you want that too, tell me, and I’ll include it in the price I send you." },
  { q: "Do you take the photos?", a: "No. I use the photos you send me, and I write the words." },
  { q: "Will it put me at the top of Google?", a: "Nobody can honestly promise that. I set up every page for Google search, and you can add Google Ads if you want people to find you sooner." },
];
