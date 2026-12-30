"use client";
import { useEffect, useRef, useState } from "react";
import site from "@/components/site/site.module.css";
import { trackEvent } from "@/lib/analytics";
import { findFilm, films } from "@/lib/video-films";
import { hold } from "./motion";
import s from "./films.module.css";

/** The player over the page. Any FilmButton opens it, and the arrows move through every video. */
export function Theater({ here = false }: { here?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null), video = useRef<HTMLVideoElement>(null), place = useRef(""), opener = useRef<HTMLElement | null>(null);
  const [id, setId] = useState<string | null>(null);
  const film = id ? findFilm(id) : undefined;

  useEffect(() => {
    const open = (event: Event) => {
      const { film: next, location } = (event as CustomEvent<{ film: string; location: string }>).detail;
      if (!findFilm(next)) return;
      place.current = location; opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null; setId(next); dialog.current?.showModal(); hold(true);
      // The Back button closes the player and stays on the page.
      window.history.pushState({ ...window.history.state, player: true }, "");
      document.documentElement.classList.add("theater-open");
    };
    const back = () => { if (dialog.current?.open) dialog.current.close(); };
    window.addEventListener("play-film", open); window.addEventListener("popstate", back);
    return () => { window.removeEventListener("play-film", open); window.removeEventListener("popstate", back); hold(false); document.documentElement.classList.remove("theater-open"); };
  }, []);
  useEffect(() => {
    if (!id) return;
    video.current?.play().catch(() => { /* The player's own controls still work. */ });
    trackEvent("video_play", { video: id, location: place.current });
  }, [id]);

  function move(by: number) {
    const now = films.findIndex(item => item.id === id);
    place.current = "player"; dialog.current?.scrollTo(0, 0); setId(films[(now + by + films.length) % films.length].id);
  }
  function closed() {
    video.current?.pause(); setId(null); hold(false); opener.current?.focus({ preventScroll: true });
    if (window.history.state?.player) window.history.back();
    document.documentElement.classList.remove("theater-open");
  }
  /** Leaves for the form with this video filled in, and takes the keyboard along. */
  function choose(event: React.MouseEvent) {
    window.history.replaceState({ ...window.history.state, player: false }, "", here ? "#start" : undefined);
    if (!here || !id) return;
    event.preventDefault(); opener.current = null;
    window.dispatchEvent(new CustomEvent("like-film", { detail: id }));
    dialog.current?.close();
    const heading = document.querySelector<HTMLElement>("#start h2");
    window.setTimeout(() => { heading?.focus({ preventScroll: true }); document.getElementById("start")?.scrollIntoView(); }, 30);
  }

  return <dialog ref={dialog} className={s.theater} aria-label={film ? `Video: ${film.title}` : "Video"} onClose={closed} onClick={event => { if (event.target === dialog.current) dialog.current?.close(); }}>
    {film && <><div className={s.top}><button type="button" className={s.close} onClick={() => dialog.current?.close()}>Close</button></div><div className={s.player} data-wide={film.wide}>
      <video key={film.id} ref={video} controls playsInline preload="metadata" poster={film.poster} aria-label={film.title}><source src={film.src} type="video/mp4" /><track kind="captions" src={film.captions} srcLang="en" label="English" /></video>
      <div className={s.move}><button type="button" onClick={() => move(-1)}>Previous</button><button type="button" onClick={() => move(1)}>Next video</button></div>
      <a className={`${site.main} ${s.choose}`} href={here ? "#start" : `/video?like=${film.id}#start`} data-track="cta_click" data-label="free sample" data-location="player" onClick={choose}>Get one like this</a>
      <div className={s.info}>
        <p className={s.kind}>{film.kind}</p>
        <h2>{film.title}</h2>
        <p>{film.about}</p>
        <p className={s.idea}><b>What it’s about</b>{film.idea}</p>
      </div>
    </div></>}
  </dialog>;
}
