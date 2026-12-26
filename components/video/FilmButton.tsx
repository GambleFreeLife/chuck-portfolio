"use client";
import { useRef, type ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";
import s from "./VideoPage.module.css";

export type Film = { id: string; title: string; src: string; poster: string; captions: string };

/** A button that opens one video, with sound, in a window over the page. */
export function FilmButton({ film, location, className, label, children }: { film: Film; location: string; className?: string; label?: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null), video = useRef<HTMLVideoElement>(null);
  function open() {
    dialog.current?.showModal();
    video.current?.play().catch(() => { /* The player's own controls still work. */ });
    trackEvent("video_play", { video: film.id, location });
  }
  return <>
    <button type="button" className={className} aria-label={label} onClick={open}>{children}</button>
    <dialog ref={dialog} className={s.dialog} aria-label={film.title} onClose={() => video.current?.pause()} onClick={event => { if (event.target === dialog.current) dialog.current?.close(); }}>
      <video ref={video} controls playsInline preload="none" poster={film.poster} aria-label={film.title}><source src={film.src} type="video/mp4" /><track kind="captions" src={film.captions} srcLang="en" label="English" /></video>
      <button type="button" className={s.close} onClick={() => dialog.current?.close()}>Close</button>
    </dialog>
  </>;
}
