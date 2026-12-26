"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AdResults } from "@/components/AdResults";
import { choices, work } from "@/lib/home";
import { findFilm } from "@/lib/video-films";
import { LivePreview } from "@/components/video/LivePreview";
import site from "@/components/site/site.module.css";
import s from "./PortfolioHome.module.css";

/** The big screen at the top. Tapping a service swaps the picture and opens its details. */
export function ServicePicker() {
  const [open, setOpen] = useState<string>(choices[0].id);
  const [loaded, setLoaded] = useState(false);
  // The other pictures wait until the page has finished loading, so they never slow down the first one.
  useEffect(() => {
    const ready = () => setLoaded(true);
    if (document.readyState === "complete") ready(); else window.addEventListener("load", ready, { once: true });
    return () => window.removeEventListener("load", ready);
  }, []);
  return <>
    <div className={s.screen}>{choices.map((choice, index) => <a key={choice.id} href={choice.href} hidden={open !== choice.id} data-screen={choice.id} data-track="cta_click" data-label={choice.link} data-location="hero_screen">
      {"image" in choice && (index === 0 || loaded) && <Image src={choice.image.src} width={choice.image.width} height={choice.image.height} alt={choice.image.alt} sizes="(max-width: 899px) 94vw, 800px" {...(index === 0 ? { preload: true, fetchPriority: "high" as const } : { loading: "eager" as const })} />}
      {choice.id === "google-ads" && <AdResults short />}
      {choice.id === "video" && loaded && <div className={s.trio}>{work.videos.show.slice(0, 3).map(id => <div key={id}><LivePreview film={findFilm(id)!} sizes="260px" /></div>)}</div>}
      <span>{choice.shows}</span>
    </a>)}</div>
    <ul className={s.tabs}>{choices.map(choice => {
      const active = open === choice.id;
      return <li key={choice.id} className={active ? s.on : undefined}>
        <button type="button" aria-expanded={active} aria-controls={`about-${choice.id}`} onClick={() => setOpen(choice.id)}><strong>{choice.name}</strong><span>{choice.price}</span><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.250" strokeLinecap="round" strokeLinejoin="round"><path d="m6.500 9.500 5.500 5.500 5.500-5.500" /></svg></button>
        <div id={`about-${choice.id}`} hidden={!active} className={s.more}>
          <p>{choice.text}</p><p>{choice.extra}</p>
          <a className={site.main} href={choice.href} data-track="cta_click" data-label={choice.link} data-location="hero">{choice.link}</a>
        </div>
      </li>;
    })}</ul>
  </>;
}
