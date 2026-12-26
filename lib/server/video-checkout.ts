import type Stripe from "stripe";
import type { LeadContext } from "@/lib/lead-context";
import { findPackage, maxSeconds, packageName, packages, videoArrives, type VideoPackage } from "@/lib/video-offer";

const product = "one-prompt-video";
const ideaField = "idea";

export type VideoPurchase = {
  sessionId: string;
  paymentId: string;
  pack: VideoPackage;
  cents: number;
  email: string;
  name: string;
  idea: string;
  source: string;
};

/** Everything Stripe needs to open its payment page for one pack. */
export function checkoutFor(pack: VideoPackage, origin: string, context: LeadContext): Stripe.Checkout.SessionCreateParams {
  const metadata = { product, package: pack.id, source: context.source, medium: context.medium, campaign: context.campaign };
  return {
    mode: "payment",
    // Cards, Apple Pay and Google Pay settle right away, so a finished checkout always means paid.
    payment_method_types: ["card"],
    customer_creation: "always",
    line_items: [{
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: pack.cents,
        product_data: { name: `One Prompt Video: ${packageName(pack)}`, description: `Up to ${maxSeconds} seconds${pack.videos > 1 ? " each" : ""}, with a script, AI voice, music, captions and one round of changes.` },
      },
    }],
    custom_fields: [{ key: ideaField, type: "text", label: { type: "custom", custom: "Your idea, or a link to your clip" }, text: { maximum_length: 255 } }],
    custom_text: { submit: { message: `Your first video arrives by email ${videoArrives}.` } },
    branding_settings: { display_name: "One Prompt Video", button_color: "#ffc233", background_color: "#ffffff" },
    success_url: `${origin}/video/thanks?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/video?checkout=canceled#prices`,
    metadata,
    payment_intent_data: { metadata, description: `One Prompt Video: ${packageName(pack)}` },
  };
}

export const isVideoPurchase = (session: Stripe.Checkout.Session) => session.metadata?.product === product;

/** Reads a paid order back from Stripe. Null when it is unpaid or not a video order. */
export function readPurchase(session: Stripe.Checkout.Session): VideoPurchase | null {
  if (!isVideoPurchase(session) || session.payment_status !== "paid") return null;
  const pack = findPackage(session.metadata?.package) ?? packages[0];
  const { source, medium, campaign } = session.metadata ?? {};
  return {
    sessionId: session.id,
    paymentId: typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? "",
    pack,
    cents: session.amount_total ?? pack.cents,
    email: session.customer_details?.email ?? "",
    name: session.customer_details?.name ?? "",
    idea: session.custom_fields?.find(field => field.key === ideaField)?.text?.value ?? "",
    source: [source, medium, campaign].filter(Boolean).join(" / "),
  };
}
