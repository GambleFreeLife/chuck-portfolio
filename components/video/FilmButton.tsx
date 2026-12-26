"use client";
import type { ReactNode } from "react";

/** Opens a finished video, with sound, in the player that <Theater /> puts on the page. */
export function FilmButton({ film, location, className, label, children }: { film: string; location: string; className?: string; label?: string; children: ReactNode }) {
  return <button type="button" className={className} aria-label={label} data-film-button={film} onClick={() => window.dispatchEvent(new CustomEvent("play-film", { detail: { film, location } }))}>{children}</button>;
}
