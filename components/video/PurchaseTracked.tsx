"use client";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/** Counts a sale once, even if the thank-you page is refreshed. */
export function PurchaseTracked({ id, cents, pack }: { id: string; cents: number; pack: string }) {
  useEffect(() => {
    const key = `counted-${id}`;
    try { if (sessionStorage.getItem(key)) return; } catch { /* Google also drops repeats of the same id. */ }
    // The analytics script turns itself on just after the page opens.
    const timer = window.setTimeout(() => {
      trackEvent("purchase", { order: { id, cents, pack } });
      try { sessionStorage.setItem(key, "1"); } catch { /* Optional. */ }
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [id, cents, pack]);
  return null;
}
