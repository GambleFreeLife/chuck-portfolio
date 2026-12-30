import site from "@/components/site/site.module.css";
import s from "./WebsitesPage.module.css";

export function Questions({ items, tint = false }: { items: readonly { q: string; a: string }[]; tint?: boolean }) {
  return <section className={tint ? site.tint : undefined} id="faq"><div className={`${site.wrap} ${site.split}`}>
    <h2>Questions</h2>
    <div className={s.questions}>{items.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
  </div></section>;
}
