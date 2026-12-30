import { AdResults } from "@/components/AdResults";
import { ArtPicture } from "@/components/ArtPicture";
import { HomeInteractions } from "@/components/HomeInteractions";
import { SoupSpoonSlider } from "@/components/SoupSpoonSlider";
import { ReviewSection, StickyReview } from "@/components/site/ReviewSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ads, intro, prices, questions, work } from "@/lib/lansing";
import { primaryCta } from "@/lib/services";
import { more } from "@/lib/websites";
import site from "@/components/site/site.module.css";
import { PriceRows } from "./PriceRows";
import { Questions } from "./Questions";
import s from "./WebsitesPage.module.css";
import f from "./FocusPage.module.css";

const baryames = more.items[0];

export function LansingPage() {
  return <div className={site.page} id="top">
    <a className={site.skip} href="#main-content">Skip to content</a>
    <SiteHeader onBlue reviewHref="?offer=free-review#audit" />
    <main id="main-content">
      <section className={`hero ${s.stage}`}><div className={`${site.wrap} ${s.body}`}>
        <div className={s.words}><h1>{intro.title}</h1><p>{intro.text}</p>
          <div className={s.actions}><a className={site.main} href="?offer=free-review#audit" data-track="cta_click" data-label="free website review" data-location="hero" data-offer="free-review">{primaryCta}</a><a className={site.line} href="#pricing" data-track="cta_click" data-label="see prices" data-location="hero">See prices</a></div>
        </div>
        <figure className={f.shot}><a href={baryames.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${baryames.name}`} data-track="case_study_click" data-project={baryames.id} data-location="hero"><ArtPicture wide={baryames.wide} narrow={baryames.narrow} alt={baryames.alt} eager priority wideSizes="(max-width: 1312px) 52vw, 680px" narrowSizes="92vw" /></a><figcaption>{intro.shot}</figcaption></figure>
      </div></section>

      <section id="work"><div className={site.wrap}>
        <div className={site.say}><h2>{work.title}</h2><p>{work.text}</p><a className={site.go} href="/work/soup-spoon" data-track="case_study_click" data-project="soup-spoon" data-location="work">{work.link}</a></div>
        <div className={f.compare}><SoupSpoonSlider /></div>
      </div></section>

      <section className={site.tint} id="google-ads"><div className={site.wrap}>
        <div className={site.say}><h2>{ads.title}</h2><p>{ads.text}</p></div>
        <div className={f.numbers}><AdResults /></div>
      </div></section>

      <PriceRows {...prices} tint={false} />
      <Questions items={questions} tint />
      <ReviewSection />
    </main>
    <SiteFooter />
    <StickyReview />
    <HomeInteractions />
  </div>;
}
