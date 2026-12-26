import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, it } from "node:test";
import ts from "typescript";
import { normalizeLeadContext } from "../lib/lead-context.ts";
import * as offerModule from "../lib/video-offer.ts";
import * as rules from "../lib/video-sample.ts";

function moduleFrom(file: string, imports: Record<string, unknown> = {}, globals: Record<string, unknown> = {}) {
  const code = ts.transpileModule(readFileSync(new URL(file, import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const exports: Record<string, unknown> = {};
  runInNewContext(code, { exports, require: (name: string) => { assert.ok(name in imports, `Unexpected import: ${name}`); return imports[name]; }, URL, URLSearchParams, Map, Set, Date, Response, Request, TextDecoder, AbortSignal, console: { error: () => undefined }, ...globals });
  return exports;
}
function routeWith({ verify = { success: true, hostname: "chuckbaryames.com", action: "video_sample" }, emailError = false }: { verify?: Record<string, unknown>; emailError?: boolean } = {}) {
  const sent: Array<{ message: Record<string, any>; options?: Record<string, unknown> }> = [];
  const route = moduleFrom("../app/api/video-sample/route.ts", {
    "next/server": { NextResponse: { json: Response.json } },
    "@/emails/VideoSampleEmail": { __esModule: true, default: (x: unknown) => x },
    "@/lib/lead-context": { normalizeLeadContext }, "@/lib/video-sample": rules,
    "@/lib/server/env": { getRequiredEnv: (name: string) => name === "ADMIN_EMAIL" ? "admin@example.com" : "from@example.com" },
    "@/lib/server/form-security": moduleFrom("../lib/server/form-security.ts"),
    "@/lib/server/turnstile": moduleFrom("../lib/server/turnstile.ts", {}, { process: { env: { TURNSTILE_SECRET_KEY: "unit-test-secret", NODE_ENV: "production", VERCEL_ENV: "production" } }, fetch: async () => Response.json(verify) }),
    "@/lib/server/resend": { getResend: () => ({ emails: { send: async (message: Record<string, any>, options?: Record<string, unknown>) => { sent.push({ message, options }); return { error: emailError ? { message: "no" } : null }; } } }) },
  });
  const post = route.POST as (request: Request) => Promise<Response>;
  const submit = (payload: unknown, headers: Record<string, string> = {}) => post(new Request("https://chuckbaryames.com/api/video-sample", { method: "POST", headers: { origin: "https://chuckbaryames.com", "content-type": "application/json", ...headers }, body: JSON.stringify(payload) }));
  return { sent, submit };
}
const valid = { kind: "idea", idea: "why cats purr", purpose: "channel", email: "Visitor@Example.com", turnstileToken: "token", submissionId: "12345678-1234-4234-8234-123456789abc" };

describe("Free video sample requests", () => {
  it("emails Chuck once with everything he needs, and replies go to the visitor", async () => {
    const r = routeWith(); const response = await r.submit({ ...valid, context: { source: "youtube", medium: "bio" } });
    assert.equal(response.status, 200); assert.equal(r.sent.length, 1);
    const { message, options } = r.sent[0];
    assert.equal(message.to, "admin@example.com"); assert.equal(message.replyTo, "visitor@example.com"); assert.equal(message.subject, "Free video sample: My channel");
    assert.equal(message.react.request.idea, "why cats purr"); assert.equal(message.react.context.source, "youtube"); assert.match(message.react.due, /^(Mon|Tues|Wednes|Thurs|Fri)day, /);
    assert.equal(options?.idempotencyKey, `video-sample/${valid.submissionId}`);
  });
  for (const [name, change, field] of [["an empty idea", { idea: " " }, "idea"], ["a clip that is not a link", { kind: "clip", idea: "my clip" }, "idea"], ["a script link", { kind: "clip", idea: "javascript:alert(1)" }, "idea"], ["no purpose", { purpose: "" }, "purpose"], ["a made-up purpose", { purpose: "toString" }, "purpose"], ["a bad email", { email: "nope" }, "email"]] as const)
    it(`turns away ${name} without sending`, async () => { const r = routeWith(); const response = await r.submit({ ...valid, ...change }); assert.equal(response.status, 400); assert.equal((await response.json() as { field: string }).field, field); assert.equal(r.sent.length, 0); });
  it("accepts a clip link without https", () => assert.deepEqual(rules.checkIdea("clip", "drive.google.com/file/d/1"), { ok: true, idea: "https://drive.google.com/file/d/1" }));
  it("ignores bots that fill the hidden field", async () => { const r = routeWith(); assert.equal((await r.submit({ ...valid, companyWebsite: "x" })).status, 200); assert.equal(r.sent.length, 0); });
  it("rejects a security check made for another form", async () => { const r = routeWith({ verify: { success: true, hostname: "chuckbaryames.com", action: "project_inquiry" } }); assert.equal((await r.submit(valid)).status, 400); assert.equal(r.sent.length, 0); });
  it("rejects other websites", async () => { const r = routeWith(); assert.equal((await r.submit(valid, { origin: "https://attacker.example" })).status, 403); });
  it("says so when the email fails", async () => assert.equal((await routeWith({ emailError: true }).submit(valid)).status, 503));
});

describe("Sample due date", () => {
  for (const [now, due] of [["2026-12-28T15:00:00Z", "Tuesday, December 29"], ["2026-12-26T01:00:00Z", "Monday, December 28"], ["2026-12-27T15:00:00Z", "Monday, December 28"], ["2026-12-29T03:30:00Z", "Tuesday, December 29"], ["2026-12-31T18:00:00Z", "Monday, January 4"], ["2026-12-24T18:00:00Z", "Monday, December 28"], ["2027-05-28T15:00:00Z", "Tuesday, June 1"], ["2027-09-03T15:00:00Z", "Tuesday, September 7"], ["2026-11-25T15:00:00Z", "Friday, November 27"]])
    it(`${now} is due ${due}`, () => assert.equal(rules.nextBusinessDay(new Date(now)), due));
});

describe("What the video page promises", () => {
  const words = JSON.stringify(offerModule), read = (file: string) => readFileSync(new URL(file, import.meta.url), "utf8");
  it("never says Chuck records the voice", () => assert.doesNotMatch(words, /record the voice/i));
  it("has no long dashes", () => assert.doesNotMatch(words, /\u2014/));
  it("says when things arrive and when payment is due", () => { assert.match(words, /within 1 business day/); assert.match(words, /pay once, in full, before I start/); });
  it("ships every picture and video it uses", () => { for (const [, file] of (read("../components/video/VideoPage.tsx") + read("../components/video/Showreel.tsx") + read("../app/video/page.tsx")).matchAll(/"(\/(?:video|portfolio)\/[^"]+\.[a-z0-9]+)"/g)) assert.ok(existsSync(new URL(`../public${file}`, import.meta.url)), file); });
  it("replaced the old video prices on the homepage", () => { const home = read("../lib/home.ts") + read("../lib/services.ts"); assert.doesNotMatch(home, /\$600|\$400/); assert.match(home, /href: "\/video"/); });
});
