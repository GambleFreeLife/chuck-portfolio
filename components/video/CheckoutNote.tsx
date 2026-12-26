"use client";
import { useEffect, useState } from "react";
import { checkoutNotes } from "@/lib/video-offer";

/** Tells someone who came back from checkout what happened. The address is cleaned up, so a refresh doesn't repeat it. */
export function CheckoutNote({ className }: { className?: string }) {
  const [note, setNote] = useState("");
  useEffect(() => {
    const url = new URL(window.location.href), reason = url.searchParams.get("checkout") ?? "";
    if (!Object.hasOwn(checkoutNotes, reason)) return;
    setNote(checkoutNotes[reason as keyof typeof checkoutNotes]);
    url.searchParams.delete("checkout");
    window.history.replaceState(window.history.state, "", url);
  }, []);
  return <p className={note ? className : undefined} role="status">{note}</p>;
}
