// Rules for a free sample request. Shared by the form and the server, so both agree.
export const purposes = { business: "My business", channel: "My channel", fun: "Just for fun" } as const;
export type Purpose = keyof typeof purposes;
export type SampleKind = "idea" | "clip";
export type SampleRequest = { kind: SampleKind; idea: string; purpose: Purpose; email: string };
type Result = { ok: true; data: SampleRequest } | { ok: false; field: "idea" | "purpose" | "email"; error: string };

const text = (value: unknown) => typeof value === "string" ? value.trim() : "";

export function checkIdea(kind: SampleKind, value: unknown): { ok: true; idea: string } | { ok: false; error: string } {
  const idea = text(value);
  if (kind === "idea") {
    if (idea.length < 3) return { ok: false, error: "Type your idea first. A few words is enough." };
    if (idea.length > 500) return { ok: false, error: "Keep your idea to 500 characters or fewer." };
    return { ok: true, idea };
  }
  try {
    if (!idea || idea.length > 500) throw new Error("Length");
    const url = new URL(/^https?:\/\//i.test(idea) ? idea : `https://${idea}`);
    if (!/^https?:$/.test(url.protocol) || url.username || url.password || !url.hostname.includes(".")) throw new Error("Not a link");
    return { ok: true, idea: url.toString() };
  } catch { return { ok: false, error: "Paste a link to your clip, like one from Google Drive or Dropbox." }; }
}

export function checkSampleRequest(value: Record<string, unknown>): Result {
  const kind: SampleKind = value.kind === "clip" ? "clip" : "idea";
  const idea = checkIdea(kind, value.idea);
  if (!idea.ok) return { ok: false, field: "idea", error: idea.error };
  const purpose = text(value.purpose);
  if (!Object.hasOwn(purposes, purpose)) return { ok: false, field: "purpose", error: "Pick what this video is for." };
  const email = text(value.email).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) return { ok: false, field: "email", error: "Check the email address." };
  return { ok: true, data: { kind, idea: idea.idea, purpose: purpose as Purpose, email } };
}

/** The next weekday in Michigan. Holidays are not skipped. */
export function sampleDueDate(now: Date): string {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Detroit", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  const day = new Date(`${today}T12:00:00Z`);
  do day.setUTCDate(day.getUTCDate() + 1); while (day.getUTCDay() === 0 || day.getUTCDay() === 6);
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }).format(day);
}
