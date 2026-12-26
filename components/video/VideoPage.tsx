import Image from "next/image";
import { FilmButton, type Film } from "./FilmButton";
import { HeroLoop } from "./HeroLoop";
import { SampleForm } from "./SampleForm";
import { business, credits, difference, offer, prices, questions, steps } from "@/lib/video-offer";
import s from "./VideoPage.module.css";

const blackHole: Film = { id: "black-hole", title: "Falling into a black hole", src: "/video/film.mp4", poster: "/video/film.webp", captions: "/video/film.vtt" };
const washFold: Film = { id: "wash-fold", title: "Baryames Cleaners wash and fold ad", src: "/video/wash-fold.mp4", poster: "/video/wash-fold.webp", captions: "/portfolio/20261004/wash-fold.vtt" };

function SoundIcon() {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500H4Z" fill="currentColor" /><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a8 8 0 0 1 0 11" /></svg>;
}

export function VideoPage() {
  return <div className={s.page} id="top">
    <header className={s.top}><div className={s.wrap}>
      <a className={s.logo} href="#top"><Image src="/video/logo.svg" alt="" width={50} height={32} unoptimized /><span>One Prompt Video</span></a>
      <nav aria-label="Main"><a href="#difference">See the difference</a><a href="#prices">Prices</a><a href="#questions">Questions</a></nav>
    </div></header>
    <main id="main-content">
      <div className={s.hero}><div className={s.wrap}>
        <div className={s.words}><h1>{offer.headline.map(line => <span key={line}>{line} </span>)}</h1><p className={s.lead}>{offer.lead}</p><SampleForm location="hero" /></div>
        <div className={s.show}><FilmButton film={blackHole} location="hero" className={s.phone} label="Watch the black hole video with sound"><HeroLoop /><span className={s.sound}><SoundIcon />Watch with sound</span></FilmButton></div>
      </div></div>

      <section className={s.tint} id="difference"><div className={`${s.wrap} ${s.split}`}>
        <div className={s.text}><h2>{difference.title}</h2><p>{difference.text}</p><h3>{difference.getsTitle}</h3><ul className={s.gets}>{difference.gets.map(item => <li key={item}>{item}</li>)}</ul></div>
        <div className={s.pair}>
          <figure><Image src="/video/easy.webp" alt="A flat cartoon astronaut in front of a simple black circle with an orange ring" width={720} height={1280} sizes="(max-width: 900px) 40vw, 300px" /><figcaption>The easy version<small>An example I drew, not a real AI result</small></figcaption></figure>
          <figure><Image src="/video/finished.webp" alt="A lifelike astronaut floating in front of a glowing black hole" width={720} height={1280} sizes="(max-width: 900px) 52vw, 400px" /><figcaption>What I send back<small>A frame from the finished video</small></figcaption></figure>
        </div>
      </div></section>

      <section id="work"><div className={`${s.wrap} ${s.split} ${s.work}`}>
        <FilmButton film={washFold} location="business" className={s.clip} label="Watch the Baryames Cleaners ad with sound"><Image src="/video/wash-fold.webp" alt="A tall video ad for Baryames Cleaners that says folded, wrapped, ready" width={720} height={1280} sizes="(max-width: 900px) 72vw, 340px" /><span className={s.sound}><SoundIcon />Watch with sound</span></FilmButton>
        <div className={s.text}><h2>{business.title}</h2><p>{business.text}</p><p>{business.note}</p></div>
      </div></section>

      <section className={s.tint}><div className={`${s.wrap} ${s.split}`}><div><h2>How it works</h2></div><ol className={s.steps}>{steps.map(step => <li key={step.title}><p className={s.when}>{step.when}</p><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol></div></section>

      <section id="prices"><div className={`${s.wrap} ${s.split}`}><div className={`${s.text} ${s.start}`}><h2>Prices</h2><p>{prices.text}</p></div><dl className={s.prices}>{prices.options.map(option => <div key={option.title}><dt>{option.title}</dt><dd className={s.price}>{option.price}</dd><dd>{option.text}</dd></div>)}</dl></div></section>

      <section className={s.tint} id="questions"><div className={`${s.wrap} ${s.split}`}><div><h2>Questions</h2></div><div className={s.questions}>{questions.map(item => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div></div></section>

      <section className={s.end}><div className={`${s.wrap} ${s.split}`}><h2>What’s your sentence?</h2><SampleForm location="end" /></div></section>
    </main>
    <footer className={s.foot}><p>One Prompt Video is made by <a href="/">Chuck Baryames</a> in Michigan. Email <a href="mailto:chuck@chuckbaryames.com">chuck@chuckbaryames.com</a> or read the <a href="/privacy">privacy policy</a>.</p><p>{credits}</p></footer>
  </div>;
}
