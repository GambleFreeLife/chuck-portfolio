import { NextResponse } from "next/server";
import VideoSampleEmail from "@/emails/VideoSampleEmail";
import { normalizeLeadContext } from "@/lib/lead-context";
import { getRequiredEnv } from "@/lib/server/env";
import { FormRequestError, isFormRateLimited, readFormPayload } from "@/lib/server/form-security";
import { getResend } from "@/lib/server/resend";
import { verifyTurnstile } from "@/lib/server/turnstile";
import { checkSampleRequest, purposes, nextBusinessDay } from "@/lib/video-sample";

export const runtime = "nodejs";

function respond(body: { ok?: boolean; error?: string; field?: string }, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (isFormRateLimited(request)) return respond({ error: "Too many requests. Please try again in ten minutes." }, 429);

  let payload: Record<string, unknown>;
  try { payload = await readFormPayload(request); }
  catch (error) { return error instanceof FormRequestError ? respond({ error: error.message }, error.status) : respond({ error: "Submit the form again." }, 400); }

  // Only bots fill the hidden field. Answer as if it worked, so they learn nothing.
  if (typeof payload.companyWebsite === "string" && payload.companyWebsite.trim()) return respond({ ok: true });

  const checked = checkSampleRequest(payload);
  if (!checked.ok) return respond({ error: checked.error, field: checked.field }, 400);

  const verification = await verifyTurnstile(payload.turnstileToken, "video_sample");
  if (!verification.ok) return respond({ error: verification.error }, verification.status);

  const submissionId = typeof payload.submissionId === "string" && /^[a-f0-9-]{36}$/i.test(payload.submissionId) ? payload.submissionId : undefined;
  try {
    // Never send automated mail to an unverified address. Only Chuck gets this one.
    const result = await getResend().emails.send({
      from: getRequiredEnv("FROM_EMAIL"), to: getRequiredEnv("ADMIN_EMAIL"), replyTo: checked.data.email,
      subject: `Free video sample: ${purposes[checked.data.purpose]}`,
      react: VideoSampleEmail({ request: checked.data, due: nextBusinessDay(new Date()), context: normalizeLeadContext(payload.context) }),
    }, submissionId ? { idempotencyKey: `video-sample/${submissionId}` } : undefined);
    if (result.error) throw new Error("Notification failed");
    return respond({ ok: true });
  } catch {
    console.error("Video sample delivery failed.");
    return respond({ error: "Your request could not be sent. Please try again, or email chuck@chuckbaryames.com." }, 503);
  }
}
