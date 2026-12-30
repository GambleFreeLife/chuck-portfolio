"use client";
import { useEffect, useRef, useState } from "react";
import site from "@/components/site/site.module.css";
import { trackEvent } from "@/lib/analytics";
import { clip, findFilm } from "@/lib/video-films";
import { dollars, maxSeconds, packages } from "@/lib/video-offer";
import { FilmButton } from "./FilmButton";
import { LivePreview } from "./LivePreview";
import s from "./films.module.css";

const film = findFilm(clip.film)!;

/** A real recording next to the cartoon made from it. Both can be played. */
export function Clip() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false), [heard, setHeard] = useState(0);

  // The recording stops when any video opens, so two voices never play at once.
  useEffect(() => {
    const stop = () => audio.current?.pause();
    window.addEventListener("play-film", stop);
    return () => window.removeEventListener("play-film", stop);
  }, []);

  function listen() {
    const node = audio.current;
    if (!node) return;
    if (!node.paused) { node.pause(); return; }
    node.play().then(() => { if (node.currentTime < .5) trackEvent("video_play", { video: "goose-recording", location: "clip" }); }).catch(() => setPlaying(false));
  }

  return <>
    <div className={site.say}><h2>{clip.title}</h2><p>{clip.text}</p></div>
    <div className={s.swapped}>
      <div className={s.sent}>
        <div><p className={s.tag}>{clip.sent.label}</p><strong>{clip.sent.title}</strong></div>
        <p className={s.said}>{clip.sent.words}</p>
        <div className={s.listen}>
          <button type="button" onClick={listen} aria-label={playing ? clip.sent.stop : clip.sent.play}><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">{playing ? <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" /> : <path d="M8 5v14l11-7z" />}</svg></button>
          <span className={s.bars} aria-hidden="true">{clip.sound.map((height, index) => <i key={index} style={{ height: `${height}%` }} data-heard={index / clip.sound.length < heard || undefined} />)}</span>
        </div>
        <audio ref={audio} src={clip.sent.src} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onTimeUpdate={event => setHeard(event.currentTarget.currentTime / (event.currentTarget.duration || 1))} onEnded={() => { setPlaying(false); setHeard(0); }} />
      </div>
      <svg className={s.turns} aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
      <FilmButton film={film.id} location="clip" className={s.made} label={`${clip.made.label}: ${clip.made.title}. ${clip.made.play}`}>
        <LivePreview film={film} sizes="(max-width: 899px) 92vw, 720px" />
        <span className={s.madeBar}><span><span className={s.tag}>{clip.made.label}</span><strong>{clip.made.title}</strong></span><span className={s.watch}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>{clip.made.play}</span></span>
      </FilmButton>
    </div>
    <ol className={s.clipSteps}>{clip.steps.map((step, index) => <li key={step.title}><b aria-hidden="true">{index + 1}</b><div><h3>{step.title}</h3><p>{step.text}</p></div></li>)}</ol>
    <p className={s.clipGo}><a className={site.main} href="#start" data-track="cta_click" data-label="send a clip" data-location="clip" onClick={() => window.dispatchEvent(new CustomEvent("like-film", { detail: film.id }))}>{clip.link}</a><span>The first 15 seconds are free. A whole video, up to {maxSeconds} seconds, is {dollars(packages[0].cents)}.</span></p>
  </>;
}
