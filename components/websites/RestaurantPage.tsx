import Image from "next/image";
import { HomeInteractions } from "@/components/HomeInteractions";
import { SoupSpoonSlider } from "@/components/SoupSpoonSlider";
import { ReviewSection, StickyReview } from "@/components/site/ReviewSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { catering, intro, needs, prices, questions } from "@/lib/restaurants";
import { primaryCta } from "@/lib/services";
import { soupSpoonShots as shot } from "@/lib/soup-spoon";
import site from "@/components/site/site.module.css";
import { PriceRows } from "./PriceRows";
import { Questions } from "./Questions";
import s from "./WebsitesPage.module.css";
import f from "./FocusPage.module.css";

export function RestaurantPage() {
  return <div className={site.page} id="top">
    <a className={site.skip} href="#main-content">Skip to content</a>
    <SiteHeader onBlue reviewHref="?offer=free-review#audit" />
    <main id="main-content">
      <section className={`hero ${s.stage}`}><div className={`${site.wrap} ${s.body}`}>
        <div className={s.words}><h1>{intro.title}</h1><p>{intro.text}</p>
          <div className={s.actions}><a className={site.main} href="?offer=free-review#audit" data-track="cta_click" data-label="free website review" data-location="hero" data-offer="free-review">{primaryCta}</a><a className={site.line} href="#pricing" data-track="cta_click" data-label="see prices" data-location="hero">See prices</a></div>
        </div>
        <SoupSpoonSlider className={s.compare} first wideSizes="(max-width: 1312px) 52vw, 680px" />
      </div></section>

      <section id="needs"><div className={site.wrap}>
        <div className={site.say}><h2>{needs.title}</h2><p>{needs.text}</p></div>
        <ul className={f.needs}>{needs.items.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
        <div className={f.shots}>{([["menu", shot.menuAfter], ["events", shot.events]] as const).map(([id, picture]) => <figure key={id}><Image {...picture} sizes="(max-width: 700px) 92vw, 570px" /><figcaption>{needs.shots[id]}</figcaption></figure>)}</div>
      </div></section>

      <section className={s.dark} id="catering"><div className={`${site.wrap} ${f.catering}`}>
        <div className={site.say}><h2>{catering.title}</h2><p>{catering.text}</p>
          <p className={f.lead}><strong>{catering.number}</strong><b>{catering.label}</b><small>{catering.detail}</small></p>
          <a className={site.go} href="/work/soup-spoon" data-track="case_study_click" data-project="soup-spoon" data-location="catering">{catering.link}</a>
        </div>
        <div className={f.phones}>{[shot.cateringAfter, shot.quoteForm].map(picture => <Image key={picture.src} {...picture} sizes="(max-width: 899px) 44vw, 250px" />)}</div>
      </div></section>

      <PriceRows {...prices} />
      <Questions items={questions} />
      <ReviewSection />
    </main>
    <SiteFooter />
    <StickyReview />
    <HomeInteractions />
  </div>;
}
