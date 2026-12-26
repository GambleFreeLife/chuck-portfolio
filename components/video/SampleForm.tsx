"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Turnstile } from "@/components/Turnstile";
import site from "@/components/site/site.module.css";
import { trackEvent } from "@/lib/analytics";
import { getLeadContext } from "@/lib/lead-context";
import { offer, sampleArrives } from "@/lib/video-offer";
import { checkIdea, checkSampleRequest, purposes, type Purpose, type SampleKind } from "@/lib/video-sample";
import s from "./VideoPage.module.css";

type Step = "idea" | "details" | "done";
const ask = {
  idea: { label: "Make a video about", placeholder: "falling into a black hole", other: "I have a clip instead" },
  clip: { label: "Paste a link to your clip", placeholder: "drive.google.com/your-clip", other: "I have an idea instead" },
} as const;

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
  const details = useRef<HTMLDivElement>(null), done = useRef<HTMLDivElement>(null), ideaInput = useRef<HTMLInputElement>(null);
  const id = (name: string) => `${name}-${location}`;

  useEffect(() => { if (step === "details") details.current?.focus(); if (step === "done") done.current?.focus(); }, [step]);

  function swap() { setKind(kind === "idea" ? "clip" : "idea"); setIdea(""); setError(""); ideaInput.current?.focus(); }

  function next(event: FormEvent) {
    event.preventDefault();
    const checked = checkIdea(kind, idea);
    if (!checked.ok) { setError(checked.error); ideaInput.current?.focus(); return; }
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

  return <form className={s.form} onSubmit={step === "idea" ? next : send} aria-busy={sending} noValidate>
    <noscript>This form needs JavaScript. Please email chuck@chuckbaryames.com with your idea.</noscript>
    {step === "idea" ? <>
      <div className={s.box}>
        <label htmlFor={id("idea")}>{ask[kind].label}</label>
        <input ref={ideaInput} id={id("idea")} name="idea" value={idea} maxLength={500} autoComplete="off" placeholder={ask[kind].placeholder} aria-invalid={Boolean(error)} aria-describedby={error ? id("error") : undefined} onChange={event => { setIdea(event.target.value); setError(""); }} />
        <button type="submit" className={site.main}>Get my free sample</button>
      </div>
      <p className={s.note}><span>{offer.promise}</span><button type="button" className={s.swap} onClick={swap}>{ask[kind].other}</button></p>
    </> : <div className={s.details} ref={details} tabIndex={-1}>
      <p className={s.chosen}><span>{ask[kind].label} <strong>{idea.trim()}</strong></span><button type="button" className={s.swap} onClick={() => { setError(""); setStep("idea"); }}>Change it</button></p>
      <fieldset><legend>What’s this video for?</legend><div className={s.choices}>{Object.entries(purposes).map(([value, label]) => <label key={value}><input type="radio" name={id("purpose")} value={value} checked={purpose === value} onChange={() => { setPurpose(value as Purpose); setError(""); }} /><span>{label}</span></label>)}</div></fieldset>
      <label className={s.email} htmlFor={id("email")}>Where should I send it?<input id={id("email")} name="email" type="email" value={email} maxLength={160} autoComplete="email" placeholder="you@email.com" onChange={event => { setEmail(event.target.value); setError(""); }} /></label>
      <label className={s.trap} aria-hidden="true">Company website<input name="companyWebsite" tabIndex={-1} autoComplete="off" value={trap} onChange={event => setTrap(event.target.value)} /></label>
      <Turnstile action="video_sample" onToken={setToken} resetKey={resetKey} />
      <button type="submit" className={site.main} disabled={sending}>{sending ? "Sending..." : "Send my free sample"}</button>
      <p className={s.small}>You’ll also get my newsletter about making videos like this. Unsubscribe any time. <a href="/privacy">Privacy policy</a></p>
    </div>}
    {error && <p className={s.error} role="alert" id={id("error")}>{error}</p>}
  </form>;
}
