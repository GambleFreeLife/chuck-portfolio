"use client";
import { useEffect } from "react";
import { movedSection } from "@/lib/legacy-links";

/** Sends old homepage links, such as /#pricing, to the page that has that section now. */
export function LegacyLinks() {
  useEffect(() => {
    const go = () => { const to = movedSection(window.location.hash, window.location.search); if (to) window.location.replace(to); };
    go(); window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);
  return null;
}
