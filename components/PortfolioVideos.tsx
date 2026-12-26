"use client";
import { useRef } from "react";
import { trackEvent } from "@/lib/analytics";

type Props = { id: string; title: string; src: string; poster: string; captions: string };
/** A work sample that loads only when someone presses play. */
export function PortfolioVideo({ id, title, src, poster, captions }: Props) {
  const counted = useRef(false);
  return <video controls playsInline preload="none" poster={poster} aria-label={title} onPlay={() => { if (!counted.current) { counted.current = true; trackEvent("video_play", { video: id, location: "work" }); } }}>
    <source src={src} type="video/mp4" /><track kind="captions" src={captions} srcLang="en" label="English" default />
    <p>Your browser can’t play this video. <a href={src}>Open the video file.</a></p>
  </video>;
}
