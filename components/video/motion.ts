"use client";
import { useSyncExternalStore } from "react";

// One switch for every silent clip on the page. It starts off for people who ask their device for less motion.
let chosen: boolean | null = null, held = false;
const listeners = new Set<() => void>();
const query = () => window.matchMedia("(prefers-reduced-motion: reduce)");
const wanted = () => chosen ?? !query().matches;
const moving = () => !held && wanted();
const tell = () => listeners.forEach(listener => listener());
function subscribe(listener: () => void) {
  const media = query();
  listeners.add(listener); media.addEventListener("change", listener);
  return () => { listeners.delete(listener); media.removeEventListener("change", listener); };
}
/** Clips wait while the full player is open. */
export const hold = (value: boolean) => { held = value; tell(); };
export const useMoving = () => useSyncExternalStore(subscribe, moving, () => false);
export const useWanted = () => useSyncExternalStore(subscribe, wanted, () => false);

/** Starts a clip. It downloads now and not before. An iPhone in Low Power Mode says no, and then the button has to say "play". */
export function start(video: HTMLVideoElement) {
  if (!video.paused) return;
  video.muted = true;
  if (!video.src && video.dataset.clip) video.src = video.dataset.clip;
  video.play().catch((error: unknown) => { if (error instanceof DOMException && error.name === "NotAllowedError" && wanted()) { chosen = false; tell(); } });
}
/** The pause button. Clips on screen start inside the tap itself, because phones only allow that. */
export function toggleMoving() {
  chosen = !wanted();
  if (chosen) for (const video of document.querySelectorAll<HTMLVideoElement>("video[data-clip]")) {
    const box = video.getBoundingClientRect();
    if (box.width && box.bottom > 0 && box.top < window.innerHeight) start(video);
  }
  tell();
}
