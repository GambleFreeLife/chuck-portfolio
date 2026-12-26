import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { describe, it } from "node:test";
import { choices, projects } from "../lib/home.ts";
import { movedSection } from "../lib/legacy-links.ts";
import { formChoice, monthly, serviceChoices, services } from "../lib/services.ts";
import { prices as videoPrices } from "../lib/video-offer.ts";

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
    assert.ok(videoPrices.options.some(option => video.price === `From ${option.price}`));
  });
  it("point at pictures that exist", () => { for (const { src } of [...choices.map(choice => choice.image), ...projects.flatMap(project => project.shots)]) assert.ok(existsSync(`public${src}`), src); });
});
