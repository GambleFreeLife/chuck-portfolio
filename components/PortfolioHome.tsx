import Image from "next/image";
import { HomeInteractions } from "@/components/HomeInteractions";
import { LegacyLinks } from "@/components/site/LegacyLinks";
import { ReviewSection, StickyReview } from "@/components/site/ReviewSection";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { home, projects, steps } from "@/lib/home";
import { primaryCta } from "@/lib/services";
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
        <p className={s.who}><Image src="/home/chuck-small.webp" alt="Chuck Baryames" width={176} height={176} sizes="88px" /><span>{home.about}</span></p>
        <h2 className={site.srOnly}>What do you need?</h2>
        <ServicePicker />
        <div className={s.review}><a className={site.line} href="?offer=free-review#audit" data-track="cta_click" data-label="free website review" data-location="hero" data-offer="free-review">{primaryCta}</a><p>{home.promise}</p></div>
      </div></section>

      <section id="work"><div className={site.wrap}>
        <h2>See the difference</h2>
        <div className={s.projects}>{projects.map(project => <article key={project.id}>
          <div className={site.pair}>{project.shots.map(shot => <figure key={shot.src}><Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="(max-width: 899px) 45vw, 190px" data-shot={project.id} /><figcaption>{shot.label}</figcaption></figure>)}</div>
          <div className={site.say}><h3>{project.name}</h3><p>{project.text}</p><a className={site.go} href={project.href} {...(project.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} data-track="case_study_click" data-project={project.track} data-location="work">{project.link}</a></div>
        </article>)}</div>
      </div></section>

      <section className={site.tint} id="about"><div className={`${site.wrap} ${site.split}`}>
        <h2>How it works</h2>
        <ol className={s.steps}>{steps.map((step, index) => <li key={step.title}><b aria-hidden="true">{index + 1}</b><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      </div></section>

      <ReviewSection />
    </main>
    <SiteFooter />
    <StickyReview />
    <LegacyLinks />
    <HomeInteractions />
  </div>;
}
