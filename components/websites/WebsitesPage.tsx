import { HomeInteractions } from "@/components/HomeInteractions";
import { AdResults } from "@/components/AdResults";
import { ArtPicture } from "@/components/ArtPicture";
import { SoupSpoonSlider } from "@/components/SoupSpoonSlider";
import { SoupSpoonChecks, SoupSpoonScores } from "@/components/SoupSpoonProof";
import { ReviewSection, StickyReview } from "@/components/site/ReviewSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { monthly, primaryCta, services } from "@/lib/services";
import { ads, intro, more, pricing, questions, results } from "@/lib/websites";
import site from "@/components/site/site.module.css";
import s from "./WebsitesPage.module.css";

export function WebsitesPage() {
  return <div className={site.page} id="top">
    <a className={site.skip} href="#main-content">Skip to content</a>
    <SiteHeader onBlue reviewHref="?offer=free-review#audit" />
    <main id="main-content">
      <section className={`hero ${s.stage}`}><div className={`${site.wrap} ${s.body}`}>
        <div className={s.words}><h1>{intro.title}</h1><p>{intro.text}</p>
          <div className={s.actions}><a className={site.main} href="#pricing" data-track="cta_click" data-label="see prices" data-location="hero">See prices</a><a className={site.line} href="?offer=free-review#audit" data-track="cta_click" data-label="free website review" data-location="hero" data-offer="free-review">{primaryCta}</a></div>
        </div>
        <SoupSpoonSlider className={s.compare} first wideSizes="(max-width: 1312px) 52vw, 680px" />
      </div></section>

      <section className={s.dark} id="results"><div className={site.wrap}>
        <div className={site.say}><h2>{results.title}</h2><p>{results.text}</p></div>
        <SoupSpoonScores />
        <details className={s.checks}><summary>See the eight things I checked</summary><SoupSpoonChecks /></details>
        <a className={site.go} href="/work/soup-spoon" data-track="case_study_click" data-project="soup-spoon" data-location="results">{results.link}</a>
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

      <section className={site.tint} id="google-ads"><div className={site.wrap}>
        <div className={site.say}><h2>{ads.title}</h2><p>{ads.text}</p></div>
        <div className={s.numbers}><AdResults /></div>
        <div className={s.monthly}>{monthly.map(item => <article key={item.id}><div><h3>{item.title}</h3><p className={s.monthPrice}>{item.price}</p></div><p>{item.text}</p><a className={item.id === "ads-management" ? site.main : site.line} href={`?offer=${item.id}#audit`} data-track="cta_click" data-offer={item.id} data-label={item.title} data-location="monthly">{item.cta}</a></article>)}<p>{ads.note}</p></div>
      </div></section>

      <section id="more-work"><div className={site.wrap}>
        <h2>{more.title}</h2>
        <div className={s.more}>{more.items.map(item => <article key={item.id}><a className={s.shot} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${item.name}`} data-track="case_study_click" data-project={item.id} data-location="work_picture"><ArtPicture wide={item.wide} narrow={item.narrow} alt={item.alt} wideSizes="(max-width: 1312px) 44vw, 570px" narrowSizes="92vw" /></a><h3>{item.name}</h3><p>{item.text}</p><a className={site.go} href={item.href} target="_blank" rel="noopener noreferrer" data-track="case_study_click" data-project={item.id} data-location="work">Visit the site</a></article>)}</div>
        <p className={s.small}>{more.video.text} <a href={more.video.href} data-track="cta_click" data-label="see videos" data-location="work">{more.video.link}</a></p>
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
