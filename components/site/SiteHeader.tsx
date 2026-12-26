"use client";
import { useEffect, useRef, useState } from "react";
import s from "./site.module.css";

const links = [
  { label: "Websites", href: "/websites" },
  { label: "Google Ads", href: "/websites#google-ads" },
  { label: "Video", href: "/video" },
  { label: "My work", href: "/#work" },
];
const review = { "data-track": "cta_click", "data-label": "free website review", "data-offer": "free-review" };

/** The menu for every page. `reviewHref` points at the form: on the same page when there is one. */
export function SiteHeader({ onBlue = false, reviewHref = "/?offer=free-review#audit" }: { onBlue?: boolean; reviewHref?: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null), root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); button.current?.focus(); } };
    const outside = (event: PointerEvent) => { if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("keydown", key); document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); };
  }, [open]);
  return <header className={`${s.top} ${onBlue ? s.onBlue : ""}`} ref={root}><div className={s.wrap}>
    <a className={s.logo} href="/">Chuck Baryames</a>
    <nav aria-label="Main">{links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}<a className={s.pill} href={reviewHref} {...review} data-location="navigation">Free website review</a></nav>
    <button ref={button} type="button" className={s.burger} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(value => !value)}><i aria-hidden="true" />{open ? "Close" : "Menu"}</button>
  </div>
  <div id="site-menu" className={s.menu} hidden={!open} onClick={event => { if (event.target instanceof Element && event.target.closest("a")) setOpen(false); }}>{links.map(link => <a key={link.label} href={link.href}>{link.label}</a>)}<a className={s.main} href={reviewHref} {...review} data-location="phone_menu">Free website review</a></div>
  </header>;
}
