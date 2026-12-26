"use client";
import { useEffect, useRef, useState } from "react";
import { films, reel, reelPart } from "@/lib/video-films";
import { FilmButton } from "./FilmButton";
import { LivePreview } from "./LivePreview";
import { start, useMoving } from "./motion";
import { PauseButton } from "./PauseButton";
import s from "./films.module.css";

const byId = (id: string) => films.find(film => film.id === id)!;
const parts = reel.parts.map(([id]) => byId(id));

/** The phone at the top of the page. It plays one moment from each video, with the idea that video came from. */
export function Showreel() {
  const video = useRef<HTMLVideoElement>(null), glow = useRef<HTMLCanvasElement>(null);
  const [part, setPart] = useState(0);
  const moving = useMoving();

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (!moving) { node.pause(); return; }
    // Phones get the lighter copy.
    node.dataset.clip = window.matchMedia("(max-width: 699px)").matches ? reel.phone : reel.src;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) start(node); else node.pause(); }, { threshold: .15 });
    const watch = () => observer.observe(node);
    if (document.readyState === "complete") watch(); else window.addEventListener("load", watch, { once: true });
    // The light around the phone is the video itself, shrunk to a few dots and blurred by the stylesheet.
    const canvas = glow.current, paint = canvas?.getContext("2d", { alpha: false });
    const timer = window.setInterval(() => { if (canvas && paint && !node.paused && node.readyState >= 2) { paint.drawImage(node, 0, 0, canvas.width, canvas.height); canvas.dataset.lit = "true"; } }, 160);
    return () => { window.removeEventListener("load", watch); observer.disconnect(); window.clearInterval(timer); };
  }, [moving]);

  const film = parts[part];
  return <div className={s.reel}>
    <p className={s.reelIdea}><b>{film.who}</b><span key={film.id}>{film.idea}</span></p>
    <div className={s.stand}>
      <div className={`${s.side} ${s.left}`} aria-hidden="true"><LivePreview film={{ ...byId("soup"), alt: "" }} sizes="200px" /></div>
      <div className={`${s.side} ${s.right}`} aria-hidden="true"><LivePreview film={{ ...byId("kraken"), alt: "" }} sizes="200px" /></div>
      <canvas ref={glow} className={s.glow} width={9} height={16} aria-hidden="true" />
      <FilmButton film={film.id} location="hero" className={s.phone} label={`Watch with sound: ${film.title}`}>
        <video ref={video} muted loop playsInline preload="none" poster={reel.poster} data-clip={reel.src} aria-hidden="true" onTimeUpdate={event => setPart(reelPart(event.currentTarget.currentTime))} />
      </FilmButton>
    </div>
    <div className={s.controls}>
      <FilmButton film={film.id} location="hero" className={s.sound}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" fill="currentColor" /><path d="M15.5 9a4.200 4.200 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11" /></svg>Watch with sound</FilmButton>
      <PauseButton className={s.pause} />
      <i className={s.pips} aria-hidden="true">{parts.map((item, index) => <i key={item.id} data-on={index === part || undefined} />)}</i>
    </div>
  </div>;
}
