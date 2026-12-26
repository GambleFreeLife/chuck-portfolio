"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import s from "./site.module.css";

const links = [
  { label: "Home", href: "/" },
  { label: "Websites", href: "/websites" },
  { label: "Google Ads", href: "/websites#google-ads" },
  { label: "Video", href: "/video" },
  { label: "My work", href: "/#work" },
];
const review = { label: "Free website review", href: "/?offer=free-review#audit", "data-track": "cta_click", "data-label": "free website review", "data-offer": "free-review" };
const sample = { label: "Get a free sample", href: "/video#start", "data-track": "cta_click", "data-label": "free sample" };

/** The menu for every page. `video` swaps in the One Prompt Video name and button. `reviewHref` points at the form, on the same page when there is one. */
export function SiteHeader({ onBlue = false, video = false, reviewHref = review.href }: { onBlue?: boolean; video?: boolean; reviewHref?: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null), root = useRef<HTMLElement>(null);
  const pathname = usePathname();
  // Websites and Google Ads share a page, so the menu marks the part that was asked for.
  const [hash, setHash] = useState("");
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync(); window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);
  const here = links.some(link => link.href === pathname + hash) ? pathname + hash : pathname;
  const { label, ...cta } = video ? sample : { ...review, href: reviewHref };
  const menu = links.map(link => <a key={link.label} href={link.href} aria-current={link.href === here ? "page" : undefined}>{link.label}</a>);
  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); button.current?.focus(); } };
    const outside = (event: PointerEvent) => { if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("keydown", key); document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); };
  }, [open]);
  return <header className={`${s.top} ${onBlue ? s.onBlue : ""}`} ref={root}><div className={s.wrap}>
    {video
      ? <div className={s.brand}><a className={s.logo} href="/video"><Image src="/video/logo.svg" alt="" width={50} height={32} unoptimized />One Prompt Video</a><a className={s.by} href="/">by Chuck Baryames</a></div>
      : <a className={s.logo} href="/">Chuck Baryames</a>}
    <nav aria-label="Main">{menu}<a className={s.pill} {...cta} data-location="navigation">{label}</a></nav>
    <button ref={button} type="button" className={s.burger} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(value => !value)}><i aria-hidden="true" />{open ? "Close" : "Menu"}</button>
  </div>
  <div id="site-menu" className={s.menu} hidden={!open} onClick={event => { if (event.target instanceof Element && event.target.closest("a")) setOpen(false); }}>{menu}<a className={s.main} {...cta} data-location="phone_menu">{label}</a></div>
  </header>;
}
