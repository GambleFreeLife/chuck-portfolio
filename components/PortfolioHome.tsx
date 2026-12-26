import Image from "next/image";
import { HomeInteractions } from "@/components/HomeInteractions";
import { SoupSpoonSlider } from "@/components/SoupSpoonSlider";
import { LegacyLinks } from "@/components/site/LegacyLinks";
import { ReviewSection, StickyReview } from "@/components/site/ReviewSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { FilmWall } from "@/components/video/FilmWall";
import { PauseButton } from "@/components/video/PauseButton";
import { Theater } from "@/components/video/Theater";
import { leadNote, proof } from "@/lib/ad-results";
import { home, me, steps, work } from "@/lib/home";
import { primaryCta } from "@/lib/services";
import { findFilm } from "@/lib/video-films";
import site from "@/components/site/site.module.css";
import { ServicePicker } from "./ServicePicker";
import s from "./PortfolioHome.module.css";

export function PortfolioHome() {
  return <div className={site.page} id="top">
    <a className={site.skip} href="#main-content">Skip to content</a>
    <SiteHeader onBlue reviewHref="?offer=free-review#audit" />
    <main id="main-content">
      <section className={`hero ${s.stage}`} id="services"><div className={`${site.wrap} ${s.body}`}>
        <h1>{home.headline}</h1>
        <p className={s.who}>{home.about}</p>
        <h2 className={site.srOnly}>What do you need?</h2>
        <ServicePicker />
        <div className={s.review}><a className={site.line} href="?offer=free-review#audit" data-track="cta_click" data-label="free website review" data-location="hero" data-offer="free-review">{primaryCta}</a><p>{home.promise}</p></div>
      </div></section>

      <section id="proof"><div className={site.wrap}>
        <h2>Real numbers from real accounts</h2>
        <ul className={s.proof}>{proof.map(item => <li key={item.label}><strong>{item.value}</strong><h3>{item.label}</h3><p>{item.source}</p><a className={site.go} href={item.href} data-track="cta_click" data-label={item.link} data-location="proof">{item.link}</a></li>)}</ul>
        <p className={s.small}>{leadNote}</p>
      </div></section>

      <section className={site.tint} id="work"><div className={site.wrap}>
        <h2>{work.title}</h2>
        <SoupSpoonSlider className={s.slider} />
        <div className={s.caption}><h3>{work.site.name}</h3><p>{work.site.text}</p><a className={site.go} href={work.site.href} data-track="case_study_click" data-project="soup-spoon" data-location="work">{work.site.link}</a></div>
      </div></section>

      <section className={s.dark} id="videos-made"><div className={site.wrap}>
        <div className={s.head}><div className={site.say}><h2>{work.videos.title}</h2><p>{work.videos.text}</p></div><div className={s.headButtons}><a className={site.line} href={work.videos.href} data-track="cta_click" data-label="see every video" data-location="work">{work.videos.link}</a><PauseButton className={s.pause} /></div></div>
        <FilmWall location="home" show={work.videos.show.map(id => findFilm(id)!)} />
      </div></section>

      <section id="about"><div className={`${site.wrap} ${s.about}`}>
        <Image src="/home/chuck-blue.webp" alt="Chuck Baryames" width={1000} height={1250} sizes="(max-width: 899px) 94vw, 460px" className={s.portrait} />
        <div className={s.aboutWords}><h2>{me.title}</h2>{me.text.map(line => <p key={line}>{line}</p>)}
          <ol className={s.steps}>{steps.map((step, index) => <li key={step.title}><b aria-hidden="true">{index + 1}</b><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
        </div>
      </div></section>

      <ReviewSection />
    </main>
    <SiteFooter />
    <StickyReview />
    <LegacyLinks />
    <Theater />
    <HomeInteractions />
  </div>;
}
