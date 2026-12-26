import { soupSpoonLeads } from "./soup-spoon.ts";

// Read from the two Google Ads accounts and shown on Chuck's public Upwork profile, Dec 2026.
// Soup Spoon's ad spend and cost per lead stay off the site until the client says yes.
export const soupSpoonAds = {
  client: "Soup Spoon Cafe", work: "Catering ads", period: `${soupSpoonLeads.from} to ${soupSpoonLeads.through}`,
  leads: soupSpoonLeads.count, made: "38 quote forms and 3 taps to call", perClick: "About 1 in 10",
  clickRate: 9.5, typicalRate: 6.8, typicalSource: "WordStream’s 2026 average for restaurants and food",
} as const;
export const baryamesAds = { client: "Baryames Cleaners", work: "Tailoring ads", period: "Dec 7 to 20, 2026", leads: 19, perLead: "$15", budget: "$20 a day" } as const;
export const leadNote = "For the cafe, a lead is a quote form or a tap to call. For the cleaners, it’s a long enough phone call or a fitting booked online. None of these are finished sales.";

/** The three numbers on the homepage. */
export const proof = [
  { value: String(soupSpoonAds.leads), label: "catering leads for Soup Spoon Cafe", source: `Google Ads, ${soupSpoonAds.period}`, href: "/websites#google-ads", link: "See the ad results" },
  { value: baryamesAds.perLead, label: "average cost of a tailoring lead for Baryames Cleaners", source: `${baryamesAds.leads} leads, Google Ads, ${baryamesAds.period}`, href: "/websites#cleaners-ads", link: "See the ad results" },
  { value: "77 to 100", label: "Google’s SEO score for the Soup Spoon website", source: "PageSpeed Insights on a phone, Oct 2026. It isn’t a ranking.", href: "/work/soup-spoon#scores", link: "See every score" },
] as const;
