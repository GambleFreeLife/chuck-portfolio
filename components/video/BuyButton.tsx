"use client";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { getLeadContext, type LeadContext } from "@/lib/lead-context";

/** Opens Stripe's payment page for one pack. It is a plain form, so it still works if this script never loads. */
export function BuyButton({ pack, className, children }: { pack: string; className?: string; children: React.ReactNode }) {
  const [opening, setOpening] = useState(false);
  const [from, setFrom] = useState<LeadContext | null>(null);
  useEffect(() => {
    setFrom(getLeadContext());
    // The back button can bring this page back exactly as it was left, with the button still busy.
    const ready = () => setOpening(false);
    window.addEventListener("pageshow", ready);
    return () => window.removeEventListener("pageshow", ready);
  }, []);
  useEffect(() => {
    if (!opening) return;
    // On a weak signal the next page may never come, and the button has to work again.
    const timer = window.setTimeout(() => setOpening(false), 8000);
    return () => window.clearTimeout(timer);
  }, [opening]);
  return <form action="/api/video-checkout" method="post" onSubmit={() => { setOpening(true); trackEvent("begin_checkout", { tier: pack, location: "pricing" }); }}>
    <input type="hidden" name="package" value={pack} />
    {from && (["source", "medium", "campaign"] as const).map(name => from[name] && <input key={name} type="hidden" name={name} value={from[name]} />)}
    <button type="submit" className={className} aria-busy={opening} aria-disabled={opening} onClick={event => { if (opening) event.preventDefault(); }}>{opening ? "Opening checkout..." : children}</button>
  </form>;
}
