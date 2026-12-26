"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { findFilm, making } from "@/lib/video-films";
import { FilmButton } from "./FilmButton";
import { LivePreview } from "./LivePreview";
import { useMoving } from "./motion";
import s from "./films.module.css";

const film = findFilm(making.film)!;
const wait = 3200;

/** One real video, taken apart. It walks through the steps once when it comes on screen, and any step can be tapped. */
export function Making() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true), [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const moving = useMoving();
  const last = making.steps.length - 1;
  const running = auto && seen && moving && step < last;

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: .35 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(value => value + 1), wait);
    return () => window.clearTimeout(timer);
  }, [running, step]);

  const on = (index: number) => index === step || undefined;
  return <div className={s.making} ref={root}>
    <ol className={s.stepList}>{making.steps.map((item, index) => <li key={item.id} data-on={on(index)} data-past={index < step || undefined}>
      <button type="button" aria-expanded={index === step} aria-controls={`making-${item.id}`} onClick={() => { setAuto(false); setStep(index); }}><b aria-hidden="true">{index + 1}</b><span>{item.title}</span></button>
      <p hidden={index !== step}><strong aria-hidden="true">{item.title}</strong>{item.text}</p>
      <i className={s.bar} data-run={running && index === step || undefined} aria-hidden="true" />
    </li>)}</ol>
    <div className={s.stage}>
      <div id="making-idea" className={s.panel} data-on={on(0)}><p className={s.bubble}>{film.idea}</p></div>
      <div id="making-script" className={s.panel} data-on={on(1)}><div className={s.paper}><p>Script</p>{making.script.map(line => <p key={line}>{line}</p>)}</div></div>
      <div id="making-scenes" className={s.panel} data-on={on(2)}><Image src={making.scenes.src} alt={making.scenes.alt} width={making.scenes.width} height={making.scenes.height} sizes="(max-width: 899px) 160vw, 1100px" className={s.scenes} /></div>
      <div id="making-sound" className={s.panel} data-on={on(3)}><div className={s.sounds}><div className={s.wave} role="img" aria-label="The sound of the finished video, drawn as bars">{making.sound.map((height, index) => <i key={index} style={{ height: `${height}%`, animationDelay: `${index * 18}ms` }} />)}</div><p>Voice, music and sound effects</p></div></div>
      <div id="making-done" className={s.panel} data-on={on(4)}><FilmButton film={film.id} location="making" className={s.finished} label={`Watch with sound: ${film.title}`}><LivePreview film={film} sizes="280px" /><i className={s.play} aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></i></FilmButton></div>
    </div>
  </div>;
}
