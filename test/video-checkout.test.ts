import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, it } from "node:test";
import ts from "typescript";
import { normalizeLeadContext } from "../lib/lead-context.ts";
import { pages } from "../lib/site.ts";
import * as offer from "../lib/video-offer.ts";
import * as sample from "../lib/video-sample.ts";

type Any = Record<string, any>;
const root = new URL("../", import.meta.url), read = (file: string) => readFileSync(new URL(file, root), "utf8");
function moduleFrom(file: string, imports: Any = {}): Any {
  const code = ts.transpileModule(read(file), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const exports: Any = {};
  runInNewContext(code, { exports, require: (name: string) => { assert.ok(name in imports, `Unexpected import: ${name}`); return imports[name]; }, URL, URLSearchParams, Map, Set, Date, Response, Request, TextDecoder, console: { error: () => undefined } });
  return exports;
}
const checkout = moduleFrom("lib/server/video-checkout.ts", { "@/lib/video-offer": offer });
const context = normalizeLeadContext({ source: "youtube", medium: "bio" });
const paid = (change: Any = {}): Any => ({ id: "cs_live_1", payment_status: "paid", payment_intent: "pi_1", amount_total: 11900, metadata: { product: "one-prompt-video", package: "three", source: "youtube", medium: "", campaign: "" }, customer_details: { email: "buyer@example.com", name: "Dana Buyer" }, custom_fields: [{ key: "idea", text: { value: "why cats purr" } }], ...change });

function buy({ stripeFails = false } = {}) {
  const opened: Any[] = [];
  const route = moduleFrom("app/api/video-checkout/route.ts", {
    "next/server": { NextResponse: Response }, "@/lib/lead-context": { normalizeLeadContext }, "@/lib/video-offer": offer, "@/lib/server/video-checkout": checkout,
    "@/lib/server/form-security": moduleFrom("lib/server/form-security.ts"),
    "@/lib/server/stripe": { getStripe: () => ({ checkout: { sessions: { create: async (params: Any) => { if (stripeFails) throw new Error("down"); opened.push(params); return { url: "https://checkout.stripe.com/c/pay/1" }; } } } }) },
  });
  const press = (fields: Record<string, string>, origin = "https://chuckbaryames.com") => route.POST(new Request("https://chuckbaryames.com/api/video-checkout", { method: "POST", headers: { origin, "content-type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(fields).toString() })) as Promise<Response>;
  return { opened, press };
}

describe("Video prices", () => {
  it("get cheaper per video as the pack grows, and the savings add up", () => {
    const [one, three, ten] = offer.packages;
    assert.ok(three.cents / 3 < one.cents && ten.cents / 10 < three.cents / 3);
    assert.equal(offer.savings(one), null);
    for (const pack of [three, ten]) assert.ok(offer.savings(pack)?.includes(offer.dollars(one.cents * pack.videos - pack.cents)));
  });
  it("read as whole dollars, or with cents when needed", () => { assert.equal(offer.dollars(4900), "$49"); assert.equal(offer.dollars(4950), "$49.50"); assert.equal(offer.dollars(120000), "$1,200"); });
  it("are typed nowhere else in the site", () => {
    const files = readdirSync(root, { recursive: true, encoding: "utf8" }).filter(file => /^(app|components|emails|lib)\/.+\.tsx?$/.test(file) && file !== "lib/video-offer.ts");
    for (const file of files) for (const pack of offer.packages) assert.ok(!new RegExp(`\\${offer.dollars(pack.cents)}(?![\\d,.]\\d|\\d)`).test(read(file)), `${file} has its own copy of ${offer.dollars(pack.cents)}`);
  });
});

describe("Buying a video", () => {
  for (const pack of offer.packages) it(`charges exactly the page's price for ${offer.packageName(pack)}`, async () => {
    const { opened, press } = buy(), response = await press({ package: pack.id, source: "youtube" });
    assert.equal(response.status, 303); assert.equal(response.headers.get("location"), "https://checkout.stripe.com/c/pay/1");
    assert.equal(opened[0].line_items.length, 1); assert.equal(opened[0].line_items[0].quantity, 1);
    assert.equal(opened[0].line_items[0].price_data.unit_amount, pack.cents); assert.equal(opened[0].mode, "payment");
    assert.equal(opened[0].metadata.package, pack.id); assert.equal(opened[0].metadata.source, "youtube");
  });
  it("ignores a price sent by the visitor", async () => { const { opened, press } = buy(); await press({ package: "ten", cents: "100", unit_amount: "100" }); assert.equal(opened[0].line_items[0].price_data.unit_amount, offer.packages[2].cents); });
  for (const id of ["", "free", "toString", "__proto__"]) it(`turns away the made-up pack "${id}"`, async () => { const { opened, press } = buy(), response = await press({ package: id }); assert.match(response.headers.get("location") ?? "", /\/video\?checkout=error#prices$/); assert.equal(opened.length, 0); });
  it("brings people back with a note when Stripe is down", async () => assert.match((await buy({ stripeFails: true }).press({ package: "one" })).headers.get("location") ?? "", /checkout=error#prices$/));
  it("opens no checkout for other websites, and still shows a readable page", async () => { const { opened, press } = buy(), response = await press({ package: "one" }, "https://attacker.example"); assert.equal(response.headers.get("location"), "/video?checkout=error#prices"); assert.equal(opened.length, 0); });
  it("slows down someone opening checkout over and over", async () => { const { opened, press } = buy(); let last = ""; for (let i = 0; i < 22; i++) last = (await press({ package: "one" })).headers.get("location") ?? ""; assert.match(last, /checkout=busy#prices$/); assert.equal(opened.length, 20); });
  it("fits Stripe's limits", () => { const params = checkout.checkoutFor(offer.packages[1], "https://chuckbaryames.com", context); assert.ok(params.custom_fields[0].label.custom.length <= 50); assert.ok(params.custom_fields[0].text.maximum_length <= 255); assert.ok(params.custom_text.submit.message.length <= 1200); });
});

/** Stripe tells the site about a payment. Resend is a stand-in that drops repeats and refuses a repeat that changed, like the real one. */
function hook({ mailFails = 0, buyerFails = false } = {}) {
  const sent: Any[] = [], keys = new Map<string, string>(), other: string[] = []; let failures = mailFails;
  const mail = { getResend: () => ({ emails: { send: async (message: Any, options: Any) => {
    if (failures-- > 0 || (buyerFails && message.to === "buyer@example.com")) return { error: { message: "down" } };
    const body = JSON.stringify(message), before = keys.get(options.idempotencyKey);
    if (before !== undefined) return { error: before === body ? null : { message: "same key, different email" } };
    keys.set(options.idempotencyKey, body); sent.push(message); return { error: null };
  } } }) };
  const purchaseEmail = moduleFrom("lib/server/video-purchase-email.ts", { "@/emails/VideoPurchaseClientEmail": { __esModule: true, default: (x: Any) => x }, "@/emails/VideoPurchaseEmail": { __esModule: true, default: (x: Any) => x }, "@/lib/video-offer": offer, "@/lib/video-sample": sample, "./env": { getRequiredEnv: (name: string) => `${name}@example.com`, getOptionalEnv: () => null }, "./resend": mail });
  const route = moduleFrom("app/api/stripe/webhook/route.ts", {
    "next/server": { NextResponse: { json: Response.json } }, stripe: {}, "@/lib/server/video-checkout": checkout, "@/lib/server/video-purchase-email": purchaseEmail,
    "@/lib/server/env": { getRequiredEnv: () => "whsec" }, "@/lib/server/email": { sendLandingPagePaymentEmails: async () => { other.push("landing"); }, sendVideoOrderPaymentEmails: async () => { other.push("old video"); } },
    "@/lib/server/stripe": { getStripe: () => ({ webhooks: { constructEvent: (body: string, signature: string) => { if (signature !== "good") throw new Error("bad"); return JSON.parse(body); } } }) },
    "@/lib/server/supabase": { getSupabaseAdmin: () => ({ from: () => ({ update: () => ({ eq: () => ({ select: () => ({ single: async () => ({ data: { id: "row" }, error: null }) }) }) }) }) }) },
  });
  const tell = (session: Any, { signature = "good", created = Date.parse("2026-03-02T15:00:00Z") / 1000 } = {}) => route.POST(new Request("https://chuckbaryames.com/api/stripe/webhook", { method: "POST", headers: { "stripe-signature": signature }, body: JSON.stringify({ id: "evt_1", type: "checkout.session.completed", created, data: { object: session } }) })) as Promise<Response>;
  return { sent, other, tell };
}

describe("When someone pays", () => {
  it("tells Chuck what they want and when it's due, then thanks the customer", async () => {
    const { sent, tell } = hook(); assert.equal((await tell(paid())).status, 200); assert.equal(sent.length, 2);
    const [chuck, customer] = sent;
    assert.equal(chuck.to, "ADMIN_EMAIL@example.com"); assert.equal(chuck.replyTo, "buyer@example.com"); assert.equal(chuck.subject, "Paid: 3 videos, $119");
    assert.equal(chuck.react.purchase.idea, "why cats purr"); assert.equal(chuck.react.purchase.source, "youtube"); assert.equal(chuck.react.due, "Tuesday, March 3"); // from when they paid, not from today
    assert.equal(customer.to, "buyer@example.com");
  });
  it("sends each email once, even when Stripe tells us again the next day", async () => { const { sent, tell } = hook(); await tell(paid()); assert.equal((await tell(paid())).status, 200); assert.equal(sent.length, 2); });
  it("asks Stripe to try again when email is down, and then both arrive once", async () => { const { sent, tell } = hook({ mailFails: 1 }); assert.equal((await tell(paid())).status, 500); assert.equal((await tell(paid())).status, 200); assert.equal(sent.length, 2); });
  it("tells Chuck once when only the buyer's email fails, and doesn't start over", async () => { const { sent, tell } = hook({ buyerFails: true }); assert.equal((await tell(paid())).status, 200); assert.deepEqual(sent.map(m => m.to), ["ADMIN_EMAIL@example.com", "ADMIN_EMAIL@example.com"]); assert.match(sent[1].subject, /didn’t get a confirmation/); assert.match(sent[1].text, /buyer@example\.com/); });
  it("does nothing for an unpaid order", async () => { const { sent, tell } = hook(); assert.equal((await tell(paid({ payment_status: "unpaid" }))).status, 200); assert.equal(sent.length, 0); });
  it("ignores messages that aren't signed by Stripe", async () => { const { sent, tell } = hook(); assert.equal((await tell(paid(), { signature: "fake" })).status, 400); assert.equal(sent.length, 0); });
  it("still tells Chuck when the idea or email is missing", async () => { const { sent, tell } = hook(); await tell(paid({ custom_fields: [], customer_details: null })); assert.equal(sent.length, 1); assert.equal(sent[0].react.purchase.idea, ""); });
  it("leaves older orders to the code that already handled them", async () => { const { sent, other, tell } = hook(); await tell({ id: "cs_1", metadata: { video_order_id: "a" } }); await tell({ id: "cs_2", metadata: { intake_id: "b" } }); assert.deepEqual(other, ["old video", "landing"]); assert.equal(sent.length, 0); });
});

describe("What Google sees", () => {
  it("lists every public page in the sitemap, and no private ones", () => {
    const found = readdirSync(new URL("app", root), { recursive: true, encoding: "utf8" }).filter(file => /(^|\/)page\.tsx$/.test(file)).filter(file => { const page = read(`app/${file}`); return !/index: false/.test(page) && !/edirect\("/.test(page); }).map(file => `/${file.replace(/\/?page\.tsx$/, "")}`);
    assert.deepEqual([...pages].sort(), found.sort());
  });
});
