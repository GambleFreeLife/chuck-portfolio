import Image from "next/image";
import { HomeInteractions } from "@/components/HomeInteractions";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import site from "@/components/site/site.module.css";
import { business, credits, difference, dollars, offer, packageName, packages, prices, questions, savings, steps } from "@/lib/video-offer";
import { BuyButton } from "./BuyButton";
import { CheckoutNote } from "./CheckoutNote";
import { FilmButton, type Film } from "./FilmButton";
import { HeroLoop } from "./HeroLoop";
import { SampleForm } from "./SampleForm";
import s from "./VideoPage.module.css";

const blackHole: Film = { id: "black-hole", title: "Falling into a black hole", src: "/video/film.mp4", poster: "/video/film.webp", captions: "/video/film.vtt" };
const washFold: Film = { id: "wash-fold", title: "Baryames Cleaners wash and fold ad", src: "/video/wash-fold.mp4", poster: "/video/wash-fold.webp", captions: "/portfolio/20261004/wash-fold.vtt" };
const from = dollars(packages[0].cents);

function SoundIcon() {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500H4Z" fill="currentColor" /><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11" /></svg>;
}

export function VideoPage() {
  return <div className={`${site.page} ${s.video}`} id="top">
    <a className={site.skip} href="#main-content">Skip to content</a>
    <SiteHeader video />
    <main id="main-content">
      <section className={`hero ${s.hero}`}><div className={site.wrap}>
        <div className={s.words}><h1>{offer.headline.map(line => <span key={line}>{line} </span>)}</h1><p className={s.lead}>{offer.lead}</p><SampleForm location="hero" /><a className={`${site.go} ${s.priceLink}`} href="#prices" data-track="cta_click" data-label="see prices" data-location="hero">Ready to buy? Videos start at {from}</a></div>
        <div className={s.show}><FilmButton film={blackHole} location="hero" className={s.phone} label="Watch with sound: falling into a black hole"><HeroLoop /><span className={s.sound}><SoundIcon />Watch with sound</span></FilmButton></div>
      </div></section>

      <section className={site.tint} id="difference"><div className={`${site.wrap} ${site.split}`}>
        <div className={s.text}><h2>{difference.title}</h2><p>{difference.text}</p><h3>{difference.getsTitle}</h3><ul className={s.checks}>{difference.gets.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div className={s.pair}>
          <figure><Image src="/video/easy.webp" alt="A flat cartoon astronaut in front of a simple black circle with an orange ring" width={720} height={1280} sizes="(max-width: 900px) 40vw, 300px" /><figcaption>The easy version<small>An example I drew, not a real AI result</small></figcaption></figure>
          <figure><Image src="/video/finished.webp" alt="A lifelike astronaut floating in front of a glowing black hole" width={720} height={1280} sizes="(max-width: 900px) 52vw, 400px" /><figcaption>What I send back<small>A frame from the finished video</small></figcaption></figure>
        </div>
      </div></section>

      <section id="work"><div className={`${site.wrap} ${site.split} ${s.work}`}>
        <FilmButton film={washFold} location="business" className={s.clip} label="Watch with sound: Baryames Cleaners ad"><Image src="/video/wash-fold.webp" alt="A tall video ad for Baryames Cleaners that says folded, wrapped, ready" width={720} height={1280} sizes="(max-width: 900px) 72vw, 340px" /><span className={s.sound}><SoundIcon />Watch with sound</span></FilmButton>
        <div className={s.text}><h2>{business.title}</h2><p>{business.text}</p><p>{business.note}</p></div>
      </div></section>

      <section className={site.tint}><div className={`${site.wrap} ${site.split}`}><h2>How it works</h2><ol className={s.steps}>{steps.map(step => <li key={step.title}><p className={s.when}>{step.when}</p><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol></div></section>

      <section id="prices"><div className={site.wrap}>
        <div className={site.say}><h2>{prices.title}</h2><p>{prices.text}</p></div>
        <CheckoutNote className={s.checkoutNote} />
        <div className={s.packs}>{packages.map(pack => <article key={pack.id} className={pack.featured ? s.featured : undefined}>
          <p className={s.when}>{pack.label}</p>
          <h3>{packageName(pack)}</h3>
          <p className={s.price}>{dollars(pack.cents)}</p>
          <p className={s.saving}>{savings(pack) ?? "One payment, one video."}</p>
          <p>{pack.text}</p>
          <BuyButton pack={pack.id} className={pack.featured ? site.main : site.line}>Buy {packageName(pack)}</BuyButton>
        </article>)}</div>
        <div className={s.included}>
          <div><h3>{prices.includesTitle}</h3><ul className={s.checks}>{prices.includes.map(item => <li key={item}>{item}</li>)}</ul></div>
          <div><p>{prices.secure}</p><p>{prices.sample.text} <a href="#start" data-track="cta_click" data-label="free sample" data-location="pricing">{prices.sample.link}</a>.</p></div>
        </div>
      </div></section>

      <section className={site.tint} id="questions"><div className={`${site.wrap} ${site.split}`}><h2>Questions</h2><div className={s.questions}>{questions.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div></div></section>

      <section className={s.end} id="start"><div className={`${site.wrap} ${site.split}`}><h2>What’s your sentence?</h2><SampleForm location="end" /></div></section>
    </main>
    <SiteFooter><p className={s.credits}>{credits}</p></SiteFooter>
    <div className={`sticky-mobile-cta ${site.sticky} ${s.bar}`}><a className={site.line} href="#prices" data-track="cta_click" data-label="see prices" data-location="mobile_sticky">Prices</a><a className={site.main} href="#start" data-track="cta_click" data-label="free sample" data-location="mobile_sticky">Get a free sample</a></div>
    <HomeInteractions />
  </div>;
}
