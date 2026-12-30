"use client";
import { useEffect, useRef } from "react";
import type { Film } from "@/lib/video-films";
import { start, useMoving } from "./motion";

/** A still picture that starts moving, without sound, while it is on screen. Nothing downloads until then. */
export function LivePreview({ film, sizes }: { film: Pick<Film, "poster" | "preview" | "alt" | "wide">; sizes: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const moving = useMoving();
  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (!moving) { node.pause(); return; }
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) start(node); else node.pause(); }, { threshold: .4 });
    // The page's own pictures come first.
    const watch = () => observer.observe(node);
    if (document.readyState === "complete") watch(); else window.addEventListener("load", watch, { once: true });
    return () => { window.removeEventListener("load", watch); observer.disconnect(); };
  }, [moving]);
  return <>
    {/* eslint-disable-next-line @next/next/no-img-element -- already the right size, and the video needs the same file */}
    <img src={film.poster} width={film.wide ? 1120 : 720} height={film.wide ? 630 : 1280} alt={film.alt} sizes={sizes} loading="lazy" decoding="async" />
    <video ref={video} muted loop playsInline preload="none" data-clip={film.preview} aria-hidden="true" />
  </>;
}
