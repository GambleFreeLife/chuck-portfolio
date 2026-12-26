"use client";
import { toggleMoving, useWanted } from "./motion";

/** Stops or starts every moving clip on the page. */
export function PauseButton({ className }: { className?: string }) {
  const moving = useWanted();
  return <button type="button" className={className} aria-label={moving ? "Pause the moving clips" : "Play the moving clips"} onClick={toggleMoving}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">{moving ? <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" /> : <path d="M8 5v14l11-7z" />}</svg></button>;
}
