import VideoPurchaseClientEmail from "@/emails/VideoPurchaseClientEmail";
import VideoPurchaseEmail from "@/emails/VideoPurchaseEmail";
import { dollars, packageName } from "@/lib/video-offer";
import { nextBusinessDay } from "@/lib/video-sample";
import { getOptionalEnv, getRequiredEnv } from "./env";
import { getResend } from "./resend";
import type { VideoPurchase } from "./video-checkout";

/**
 * Tells Chuck about the order, then thanks the customer. It only fails when Chuck wasn't told, because that makes Stripe try again.
 * `paidAt` comes from Stripe, not the clock, so a retry sends the exact same email and Resend drops the repeat.
 */
export async function sendVideoPurchaseEmails(purchase: VideoPurchase, paidAt: Date) {
  const from = getRequiredEnv("FROM_EMAIL"), chuck = getRequiredEnv("ADMIN_EMAIL");
  const due = nextBusinessDay(paidAt);
  const send = async (message: Parameters<ReturnType<typeof getResend>["emails"]["send"]>[0], key: string) => {
    const { error } = await getResend().emails.send(message, { idempotencyKey: `video-purchase-${key}/${purchase.sessionId}` });
    if (error) throw new Error(`${key}: ${error.message}`);
  };
  await send({ from, to: chuck, ...(purchase.email ? { replyTo: purchase.email } : {}), subject: `Paid: ${packageName(purchase.pack)}, ${dollars(purchase.cents)}`, react: VideoPurchaseEmail({ purchase, due }) }, "chuck");
  if (!purchase.email) return;
  try {
    await send({ from, to: purchase.email, replyTo: getOptionalEnv("REPLY_TO_EMAIL") ?? chuck, subject: "I got your video order", react: VideoPurchaseClientEmail({ purchase, due }) }, "customer");
  } catch (error) {
    // Trying the whole order again for days would look like new sales. Chuck can write to them himself.
    console.error("The buyer's confirmation failed.", purchase.sessionId, error instanceof Error ? error.message : "Unknown error");
    await send({ from, to: chuck, replyTo: purchase.email, subject: "Your buyer didn’t get a confirmation email", text: `The payment went through, but the confirmation to ${purchase.email} failed. Reply to this email to tell them you got their order, and that the first video is due ${due}.` }, "customer-failed");
  }
}
