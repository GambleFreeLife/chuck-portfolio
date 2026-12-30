import site from "@/components/site/site.module.css";
import s from "./FocusPage.module.css";

type Row = { id: string; name: string; price: string; text: string };

/** The three prices in short. The full lists stay on /websites, so nothing is written twice. */
export function PriceRows({ title, text, rows, note, link, tint = true }: { title: string; text: string; rows: Row[]; note: string; link: string; tint?: boolean }) {
  return <section className={tint ? site.tint : undefined} id="pricing"><div className={`${site.wrap} ${site.split}`}>
    <div className={site.say}><h2>{title}</h2><p>{text}</p><a className={site.go} href="/websites#pricing" data-track="cta_click" data-label="everything included" data-location="pricing">{link}</a></div>
    <div className={s.prices}>
      {rows.map(row => <article key={row.id}><h3>{row.name}</h3><p className={s.price}>{row.price}</p><p>{row.text}</p><a className={site.go} href={`?offer=${row.id}#audit`} data-track="select_tier" data-offer={row.id} data-location="pricing" aria-label={`Ask about this: ${row.name}`}>Ask about this</a></article>)}
      {note && <p className={s.note}>{note}</p>}
    </div>
  </div></section>;
}
