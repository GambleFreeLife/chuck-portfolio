"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { findFilm } from "@/lib/video-films";
import { Turnstile } from "@/components/Turnstile";
import site from "@/components/site/site.module.css";
import { trackEvent } from "@/lib/analytics";
import { getLeadContext } from "@/lib/lead-context";
import { offer, sampleArrives } from "@/lib/video-offer";
import { checkIdea, checkSampleRequest, purposes, type Purpose, type SampleKind } from "@/lib/video-sample";
import s from "./VideoPage.module.css";

type Step = "idea" | "details" | "done";
const ask = {
  idea: { label: "Make a video about", placeholder: "our sale, or why cats purr", other: "I have audio or video instead" },
  clip: { label: "Paste a link to your audio or video", placeholder: "drive.google.com/your-clip", other: "I have an idea instead" },
} as const;

/** What "Get one like this" puts in the box, to be swapped for a real idea. */
const starter = "my idea";

export function SampleForm({ location }: { location: "hero" | "end" }) {
  const [step, setStep] = useState<Step>("idea");
  const [kind, setKind] = useState<SampleKind>("idea");
  const [idea, setIdea] = useState("");
  const [purpose, setPurpose] = useState<Purpose | "">("");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const inFlight = useRef(false), submission = useRef({ id: "", fingerprint: "" });
  const details = useRef<HTMLDivElement>(null), done = useRef<HTMLDivElement>(null), ideaInput = useRef<HTMLTextAreaElement>(null);
  const id = (name: string) => `${name}-${location}`;

  useEffect(() => { if (step === "details") details.current?.focus(); if (step === "done") done.current?.focus(); }, [step]);

  // "Get one like this" in the player starts the form off with that video, here or from the homepage.
  useEffect(() => {
    if (location !== "end") return;
    const toClip = () => { setKind("clip"); setStep(now => now === "done" ? now : "idea"); setIdea(""); setError(""); };
    const like = (id: unknown) => {
      const film = typeof id === "string" ? findFilm(id) : undefined;
      if (film?.wide) toClip();
      else if (film) { setKind("idea"); setStep(now => now === "done" ? now : "idea"); setIdea(`${starter}, in the style of “${film.title}”`); }
    };
    const fromPlayer = (event: Event) => like((event as CustomEvent).detail);
    const url = new URL(window.location.href);
    if (url.searchParams.has("like")) { like(url.searchParams.get("like")); url.searchParams.delete("like"); window.history.replaceState(window.history.state, "", url); }
    window.addEventListener("like-film", fromPlayer);
    return () => window.removeEventListener("like-film", fromPlayer);
  }, [location]);

  function swap() { setKind(kind === "idea" ? "clip" : "idea"); setIdea(""); setError(""); ideaInput.current?.focus(); }

  function next(event: FormEvent) {
    event.preventDefault();
    const checked = checkIdea(kind, idea);
    if (!checked.ok) { setError(checked.error); ideaInput.current?.focus(); return; }
    if (idea.startsWith(starter)) { setError("Swap “my idea” for what your video is about."); ideaInput.current?.focus(); ideaInput.current?.setSelectionRange(0, starter.length); return; }
    setError(""); setStep("details");
    trackEvent("sample_idea", { location, method: kind });
  }

  async function send(event: FormEvent) {
    event.preventDefault();
    if (inFlight.current) return;
    const checked = checkSampleRequest({ kind, idea, purpose, email });
    if (!checked.ok) { setError(checked.error); return; }
    if (!token) { setError("Give the security check a moment to finish, then try again."); return; }
    inFlight.current = true; setSending(true); setError("");
    try {
      const request = { ...checked.data, companyWebsite: trap, context: getLeadContext() };
      // An unchanged retry keeps its id, so Chuck gets one email and not two.
      const fingerprint = JSON.stringify(request);
      if (submission.current.fingerprint !== fingerprint) submission.current = { id: crypto.randomUUID(), fingerprint };
      const response = await fetch("/api/video-sample", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...request, turnstileToken: token, submissionId: submission.current.id }), signal: AbortSignal.timeout(25000) });
      const result = await response.json() as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) { setError(result.error || "Your request could not be sent. Please try again."); return; }
      if (!trap.trim()) trackEvent("generate_lead", { method: "video_sample", offer: "video-sample", label: checked.data.purpose, location });
      setStep("done");
    } catch { setError("I could not confirm it was sent. Your details are still here, so please try again."); }
    finally { inFlight.current = false; setSending(false); setToken(""); setResetKey(value => value + 1); }
  }

  if (step === "done") return <div className={s.sent} role="status" tabIndex={-1} ref={done}><strong>Got it. Your free sample is next.</strong><p>It will be in your inbox {sampleArrives}. Check your spam folder if you don’t see it.</p><p>Don’t want to wait? <a href="#prices" data-track="cta_click" data-label="buy now" data-location={`sample_${location}`}>Order the whole video now</a>.</p></div>;

  const problem = error && <p className={s.error} role="alert" id={id("error")}>{error}</p>;
  return <form className={s.form} onSubmit={step === "idea" ? next : send} aria-busy={sending} noValidate>
    <noscript>This form needs JavaScript. Please email chuck@chuckbaryames.com with your idea.</noscript>
    {step === "idea" ? <>
      <div className={s.box}>
        <label htmlFor={id("idea")}>{ask[kind].label}</label>
        <textarea ref={ideaInput} id={id("idea")} name="idea" rows={2} value={idea} maxLength={500} autoComplete="off" enterKeyHint="next" onKeyDown={event => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} placeholder={ask[kind].placeholder} aria-invalid={Boolean(error)} aria-describedby={error ? id("error") : undefined} onChange={event => { setIdea(event.target.value); setError(""); }} />
        <button type="submit" className={site.main}>Get my free sample</button>
      </div>
      {problem}
      <p className={s.note}><span>{offer.promise}{kind === "clip" && <> No link? Email the file to <a href="mailto:chuck@chuckbaryames.com" data-track="email_click" data-location={`sample_${location}`}>chuck@chuckbaryames.com</a>.</>}</span><button type="button" className={s.swap} onClick={swap}>{ask[kind].other}</button></p>
    </> : <div className={s.details} ref={details} tabIndex={-1}>
      <p className={s.chosen}><span>{ask[kind].label} <strong>{idea.trim()}</strong></span><button type="button" className={s.swap} onClick={() => { setError(""); setStep("idea"); }}>Change it</button></p>
      <fieldset><legend>What’s this video for?</legend><div className={s.choices}>{Object.entries(purposes).map(([value, label]) => <label key={value}><input type="radio" name={id("purpose")} value={value} checked={purpose === value} onChange={() => { setPurpose(value as Purpose); setError(""); }} /><span>{label}</span></label>)}</div></fieldset>
      <label className={s.email} htmlFor={id("email")}>Where should I send it?<input id={id("email")} name="email" type="email" value={email} maxLength={160} autoComplete="email" placeholder="you@email.com" onChange={event => { setEmail(event.target.value); setError(""); }} /></label>
      <label className={s.trap} aria-hidden="true">Company website<input name="companyWebsite" tabIndex={-1} autoComplete="off" value={trap} onChange={event => setTrap(event.target.value)} /></label>
      <p className={s.small}>You’ll also get my newsletter about making videos like this. Unsubscribe any time. <a href="/privacy">Privacy policy</a></p>
      <Turnstile action="video_sample" onToken={setToken} resetKey={resetKey} />
      <button type="submit" className={site.main} disabled={sending}>{sending ? "Sending..." : "Email me my sample"}</button>
    </div>}
    {step === "details" && problem}
  </form>;
}
