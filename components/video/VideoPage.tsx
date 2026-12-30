import { HomeInteractions } from "@/components/HomeInteractions";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import site from "@/components/site/site.module.css";
import { making } from "@/lib/video-films";
import { credits, dollars, ending, gallery, maker, offer, packageName, packages, prices, questions, refund, refundShort, savings } from "@/lib/video-offer";
import { BuyButton } from "./BuyButton";
import { CheckoutNote } from "./CheckoutNote";
import { Clip } from "./Clip";
import { FilmWall } from "./FilmWall";
import { Icon } from "./Icon";
import { Making } from "./Making";
import { SampleForm } from "./SampleForm";
import { Showreel } from "./Showreel";
import { Theater } from "./Theater";
import s from "./VideoPage.module.css";

const from = dollars(packages[0].cents);

export function VideoPage() {
  return <div className={`${site.page} ${s.video}`} id="top">
    <a className={site.skip} href="#main-content">Skip to content</a>
    <SiteHeader video />
    <main id="main-content">
      <section className={`hero ${s.hero}`}><div className={site.wrap}>
        <div className={s.words}><h1>{offer.headline.map(line => <span key={line}>{line} </span>)}</h1><p className={s.lead}>{offer.lead}</p></div>
        <div className={s.show}><Showreel /></div>
        <div className={s.try} data-own-button><SampleForm location="hero" /><a className={`${site.go} ${s.priceLink}`} href="#prices" data-track="cta_click" data-label="see prices" data-location="hero">Ready to buy? Videos start at {from}</a></div>
      </div></section>

      <section className={site.tint} id="clip"><div className={site.wrap}><Clip /></div></section>

      <section className={s.dark} id="work"><div className={site.wrap}>
        <div className={site.say}><h2>{gallery.title}</h2><p>{gallery.text}</p></div>
        <FilmWall location="gallery"><li className={s.yours}><div><strong>{gallery.yours.title}</strong><p>{gallery.yours.text}</p></div><a className={site.main} href="#start" data-track="cta_click" data-label="free sample" data-location="gallery">{gallery.yours.link}</a></li></FilmWall>
      </div></section>

      <section id="how"><div className={site.wrap}>
        <div className={site.say}><h2>{making.title}</h2><p>{making.text}</p></div>
        <Making />
      </div></section>

      <section className={site.tint} id="prices"><div className={site.wrap}>
        <div className={site.say}><h2>{prices.title}</h2><p>{prices.text}</p></div>
        <CheckoutNote className={s.checkoutNote} />
        <div className={s.packs}>
          <article className={s.free}>
            <p className={s.when}>{prices.free.label}</p><h3>{prices.free.name}</h3><p className={s.price}>{prices.free.price}</p><p className={s.saving}>{prices.free.note}</p><p>{prices.free.text}</p>
            <div className={s.act}><a className={site.line} href="#start" data-track="cta_click" data-label="free sample" data-location="pricing">{prices.free.button}</a><small>{prices.free.under}</small></div>
          </article>
          {packages.map(pack => <article key={pack.id} className={pack.featured ? s.featured : undefined}>
            <p className={s.when}>{pack.label}</p><h3>{packageName(pack)}</h3><p className={s.price}>{dollars(pack.cents)}</p><p className={s.saving}>{savings(pack) ?? "One payment, one video."}</p><p>{pack.text}</p>
            <div className={s.act}><BuyButton pack={pack.id} className={pack.featured ? site.main : site.line}>Buy {packageName(pack)}</BuyButton><small>{refundShort}</small></div>
          </article>)}
        </div>
        <div className={s.safe}><p><Icon name="refund" /><strong>{refund}.</strong></p><p><Icon name="lock" />{prices.secure}</p></div>
        <h3 className={s.getTitle}>{prices.includesTitle}</h3>
        <ul className={s.gets}>{prices.includes.map(item => <li key={item.title}><Icon name={item.icon} /><div><strong>{item.title}</strong><p>{item.text}</p></div></li>)}</ul>
      </div></section>

      <section id="maker"><div className={`${site.wrap} ${site.split}`}>
        <h2>{maker.title}</h2>
        <div className={s.maker}><div>{maker.text.map(line => <p key={line}>{line}</p>)}<p>Have a question first? Email me at <a href={`mailto:${maker.email}`} data-track="email_click" data-location="maker">{maker.email}</a>.</p></div>
          <p className={s.stat}><strong>{maker.stat.value}</strong><span>{maker.stat.label}</span><small>{maker.stat.source}</small></p></div>
      </div></section>

      <section className={site.tint} id="questions"><div className={`${site.wrap} ${site.split}`}><h2>Questions</h2><div className={s.questions}>{questions.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div></div></section>

      <section className={s.end} id="start"><div className={`${site.wrap} ${site.split}`}><div className={s.endWords}><h2 tabIndex={-1}>{ending.title}</h2><p>{ending.text}</p></div><SampleForm location="end" /></div></section>
    </main>
    <SiteFooter><p className={s.credits}>{credits}</p></SiteFooter>
    <div className={`${site.sticky} ${s.bar}`}><a className={site.line} href="#prices" data-track="cta_click" data-label="see prices" data-location="mobile_sticky" aria-label={`From ${from}. See prices`}>From {from}</a><a className={site.main} href="#start" data-track="cta_click" data-label="free sample" data-location="mobile_sticky">Get a free sample</a></div>
    <Theater here />
    <HomeInteractions />
  </div>;
}
