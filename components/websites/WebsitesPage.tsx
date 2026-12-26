import Image from "next/image";
import { HomeInteractions } from "@/components/HomeInteractions";
import { PortfolioVideo } from "@/components/PortfolioVideos";
import { SoupSpoonChecks, SoupSpoonScores } from "@/components/SoupSpoonProof";
import { ReviewSection, StickyReview } from "@/components/site/ReviewSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { choices } from "@/lib/home";
import { monthly, primaryCta, services } from "@/lib/services";
import { ads, intro, pricing, questions, results } from "@/lib/websites";
import site from "@/components/site/site.module.css";
import s from "./WebsitesPage.module.css";

const [website, google] = choices;
const media = "/portfolio/20261004";

export function WebsitesPage() {
  return <div className={site.page} id="top">
    <a className={site.skip} href="#main-content">Skip to content</a>
    <SiteHeader onBlue reviewHref="?offer=free-review#audit" />
    <main id="main-content">
      <section className={`hero ${s.stage}`}><div className={`${site.wrap} ${s.body}`}>
        <div className={s.words}><h1>{intro.title}</h1><p>{intro.text}</p>
          <div className={s.actions}><a className={site.main} href="#pricing" data-track="cta_click" data-label="see prices" data-location="hero">See prices</a><a className={site.line} href="?offer=free-review#audit" data-track="cta_click" data-label="free website review" data-location="hero" data-offer="free-review">{primaryCta}</a></div>
        </div>
        <figure className={s.screen}><Image src={website.image.src} width={website.image.width} height={website.image.height} alt={website.image.alt} sizes="(max-width: 899px) 94vw, 640px" preload fetchPriority="high" /><figcaption>{website.shows}</figcaption></figure>
      </div></section>

      <section id="pricing"><div className={site.wrap}>
        <div className={site.say}><h2>{pricing.title}</h2><p>{pricing.text}</p></div>
        <div className={s.packages}>{services.map(service => <article key={service.id} className={service.featured ? s.featured : undefined}>
          <p className={s.label}>{service.label}</p>
          <h3>{service.title}</h3>
          <p className={s.price}>{service.price}</p>
          <p>{service.description}</p>
          <ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul>
          <p className={s.timing}>{service.timing}</p>
          <a className={service.featured ? site.main : site.line} href={`?offer=${service.id}#audit`} data-track="select_tier" data-offer={service.id} data-location="pricing">{service.cta}</a>
        </article>)}</div>
        <dl className={s.terms}>{pricing.terms.map(term => <div key={term.title}><dt>{term.title}</dt><dd>{term.text}</dd></div>)}</dl>
        <p className={s.small}><strong>{pricing.small.title}</strong> {pricing.small.text} <a href="?offer=focused-help#audit" data-track="cta_click" data-offer="focused-help" data-label="small fix" data-location="pricing">{pricing.small.link}</a></p>
      </div></section>

      <section className={site.tint} id="google-ads"><div className={`${site.wrap} ${site.split}`}>
        <div className={site.say}><h2>{ads.title}</h2><p>{ads.text}</p><figure className={s.ads}><Image src={google.image.src} width={google.image.width} height={google.image.height} alt={google.image.alt} sizes="(max-width: 899px) 94vw, 500px" /><figcaption>{google.shows}</figcaption></figure></div>
        <div className={s.monthly}>{monthly.map(item => <article key={item.id}><div><h3>{item.title}</h3><p className={s.monthPrice}>{item.price}</p></div><p>{item.text}</p><a className={item.id === "ads-management" ? site.main : site.line} href={`?offer=${item.id}#audit`} data-track="cta_click" data-offer={item.id} data-label={item.title} data-location="monthly">{item.cta}</a></article>)}<p>{ads.note}</p></div>
      </div></section>

      <section className={s.dark} id="results"><div className={site.wrap}>
        <div className={site.say}><h2>{results.title}</h2><p>{results.text}</p></div>
        <SoupSpoonScores />
        <details className={s.checks}><summary>See the eight things I checked</summary><SoupSpoonChecks /></details>
        <a className={site.go} href="/work/soup-spoon" data-track="case_study_click" data-project="soup-spoon" data-location="results">{results.link}</a>
      </div></section>

      <section id="more-work"><div className={site.wrap}>
        <h2>More of my work</h2>
        <div className={s.more}>
          <article><Image src={`${media}/recovery-desktop.webp`} width={1200} height={833} alt="The Bet on Recovery website on a computer" sizes="(max-width: 899px) 94vw, 560px" /><h3>Bet on Recovery</h3><p>My own project. I designed, wrote and built the whole site.</p><a className={site.go} href="https://betonrecovery.org/" target="_blank" rel="noopener noreferrer" data-track="case_study_click" data-project="recovery" data-location="work">Visit the site</a></article>
          <article><PortfolioVideo id="wash-fold" title="Baryames wash and fold video" src="/portfolio/video/wash-fold-horizontal.mp4" poster="/portfolio/video/wash-fold-horizontal-poster.jpg" captions={`${media}/wash-fold.vtt`} /><h3>Baryames wash and fold</h3><p>A short video that explains the service. Any offer in it is from the original ad.</p></article>
          <article className={s.tall}><PortfolioVideo id="tailoring" title="Baryames tailoring video" src={`${media}/tailoring.mp4`} poster="/home/tailoring.webp" captions={`${media}/tailoring.vtt`} /><h3>Baryames tailoring</h3><p>A tall video for Facebook and Instagram. Any offer in it is from the original ad.</p></article>
        </div>
      </div></section>

      <section className={site.tint} id="faq"><div className={`${site.wrap} ${site.split}`}>
        <h2>Questions</h2>
        <div className={s.questions}>{questions.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
      </div></section>

      <ReviewSection />
    </main>
    <SiteFooter />
    <StickyReview />
    <HomeInteractions />
  </div>;
}
