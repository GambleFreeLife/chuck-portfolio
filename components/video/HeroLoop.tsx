"use client";
import { useEffect, useRef } from "react";

/** The silent clip in the phone. It opens on the black hole and stays still for people who ask for less motion. */
export function HeroLoop() {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const node = video.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.muted = true;
    node.play().catch(() => { /* The still picture stays up. */ });
  }, []);
  return <video ref={video} muted loop playsInline preload="none" poster="/video/hero.webp" src="/video/hero.mp4" aria-hidden="true" tabIndex={-1} />;
}
