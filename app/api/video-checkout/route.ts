import { NextResponse } from "next/server";
import { normalizeLeadContext } from "@/lib/lead-context";
import { getSameOrigin, isFormRateLimited, readFormPayload } from "@/lib/server/form-security";
import { getStripe } from "@/lib/server/stripe";
import { checkoutFor } from "@/lib/server/video-checkout";
import { findPackage, type checkoutNotes } from "@/lib/video-offer";

export const runtime = "nodejs";

/** A plain form posts here, so buying works even when the page's scripts don't load. */
export async function POST(request: Request) {
  const origin = getSameOrigin(request);
  if (!origin) return new Response(null, { status: 303, headers: { location: "/video?checkout=error#prices" } });
  const backToPrices = (note: keyof typeof checkoutNotes) => NextResponse.redirect(`${origin}/video?checkout=${note}#prices`, 303);

  // Higher than the forms, because many phones can share one address and turning away a buyer costs more.
  if (isFormRateLimited(request, 20)) return backToPrices("busy");
  try {
    const payload = await readFormPayload(request);
    const pack = findPackage(payload.package);
    if (!pack) return backToPrices("error");
    const session = await getStripe().checkout.sessions.create(checkoutFor(pack, origin, normalizeLeadContext(payload)));
    if (!session.url) throw new Error("Stripe returned no checkout link");
    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    console.error("Video checkout failed.", error instanceof Error ? error.message : "Unknown error");
    return backToPrices("error");
  }
}
