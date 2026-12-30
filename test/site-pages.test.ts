import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { proof } from "../lib/ad-results.ts";
import { choices, work } from "../lib/home.ts";
import { movedSection } from "../lib/legacy-links.ts";
import { formChoice, monthly, serviceChoices, services } from "../lib/services.ts";
import { clip, films, making, reel, reelPart, tall } from "../lib/video-films.ts";
import { dollars, packages } from "../lib/video-offer.ts";
import { more } from "../lib/websites.ts";

describe("Old homepage links", () => {
  it("send each section that moved to the page that has it now", () => {
    assert.equal(movedSection("#pricing"), "/websites#pricing");
    assert.equal(movedSection("#pricing", "?offer=landing-page"), "/websites?offer=landing-page#pricing");
    assert.equal(movedSection("#founding"), "/websites#pricing");
    assert.equal(movedSection("#results"), "/websites#results");
    assert.equal(movedSection("#faq"), "/websites#faq");
    assert.equal(movedSection("#videos"), "/websites#more-work");
  });
  it("stay on the homepage when the section is still there", () => {
    assert.equal(movedSection("#soup-spoon"), "#work");
    for (const hash of ["#work", "#audit", "#about", "", "#constructor"]) assert.equal(movedSection(hash), null);
  });
});

describe("What the form offers", () => {
  it("keeps every old service link working", () => {
    for (const id of ["free-review", "landing-page", "business-website", "website-ads", "ads-management", "email-campaigns", "focused-help", "short-video"]) assert.equal(formChoice(id), id);
    assert.equal(formChoice("brand-video"), "short-video");
    assert.equal(formChoice("quick-win"), "free-review");
  });
  it("shows each name once", () => { const names = serviceChoices.map(([, name]) => name); assert.equal(new Set(names).size, names.length); });
});

describe("Homepage prices and pictures", () => {
  it("match the pages they link to", () => {
    const [websites, ads, video] = choices;
    assert.equal(websites.price, `From ${services[0].price}`);
    assert.equal(ads.price, `From ${monthly[0].price}`);
    assert.equal(video.price, `From ${dollars(packages[0].cents)}`);
  });
  it("point at pictures and videos that exist", () => {
    const files = ["/home/chuck-blue.webp", ...choices.flatMap(choice => "image" in choice ? [choice.image.src] : []), ...more.items.flatMap(item => [item.wide.src, item.narrow.src]), ...films.flatMap(film => [film.src, film.poster, film.preview, film.captions]), reel.src, reel.phone, reel.poster, making.scenes.src];
    for (const src of files) assert.ok(existsSync(`public${src}`), src);
  });
});

describe("The videos on the site", () => {
  it("all have a title, a plain idea and a description for people who can't see them", () => { for (const film of films) for (const text of [film.title, film.kind, film.idea, film.about, film.alt]) assert.ok(text.length > 5, film.id); });
  it("have readable captions with every line in order", () => {
    for (const film of films) {
      const text = readFileSync(`public${film.captions}`, "utf8"); assert.ok(text.startsWith("WEBVTT"), film.id);
      const times = [...text.matchAll(/(\d+):([\d.]+) --> (\d+):([\d.]+)/g)].map(([, a, b, c, d]) => [Number(a) * 60 + Number(b), Number(c) * 60 + Number(d)]);
      assert.ok(times.length > 0, film.id); let last = 0;
      for (const [start, end] of times) { assert.ok(start >= last && end > start, `${film.id} at ${start}`); last = start; }
    }
  });
  it("shows the recording next to the cartoon made from it, and keeps wide videos out of the wall of tall ones", () => {
    assert.ok(films.find(film => film.id === clip.film)?.wide); assert.ok(tall.length && tall.every(film => !film.wide)); assert.ok(existsSync(`public${clip.sent.src}`));
  });
  it("that the homepage and the reel ask for are really there", () => { for (const id of [...work.videos.show, ...reel.parts.map(([id]) => id), making.film]) assert.ok(films.some(film => film.id === id), id); });
  it("match the idea shown at each moment of the reel", () => { reel.parts.forEach(([, start], index) => { assert.equal(reelPart(start), index); assert.equal(reelPart(start + .5), index); }); assert.equal(reelPart(reel.seconds), reel.parts.length - 1); });
});

describe("The numbers on the homepage", () => {
  it("say where they came from and when", () => { for (const item of proof) { assert.match(item.source, /2026/); assert.ok(item.href.startsWith("/")); } });
  it("never show what a client spent", () => { const page = JSON.stringify(proof); assert.ok(!/Soup Spoon[^}]*\$/.test(page)); });
});
