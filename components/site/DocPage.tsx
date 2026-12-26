import type { ReactNode } from "react";
import { sans } from "@/app/fonts";
import s from "./DocPage.module.css";
import site from "./site.module.css";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** A page that is mostly words, such as the privacy policy, with the same menu and footer as the rest of the site. */
export function DocPage({ children }: { children: ReactNode }) {
  return <div className={sans.variable}><div className={site.page} id="top">
    <a className={site.skip} href="#main-content">Skip to content</a>
    <SiteHeader />
    <main id="main-content"><section><div className={`${site.wrap} ${s.doc}`}><div>{children}</div></div></section></main>
    <SiteFooter />
  </div></div>;
}
