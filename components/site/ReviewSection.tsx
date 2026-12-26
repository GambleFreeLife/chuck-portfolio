import Image from "next/image";
import { AuditLeadForm } from "@/components/AuditLeadForm";
import s from "./site.module.css";

/** The contact form, with the free website review. Used at the bottom of the homepage and /websites. */
export function ReviewSection() {
  return <section className={s.end} id="audit"><div className={`${s.wrap} ${s.split}`}>
    <div className={s.say}>
      <h2 id="contact-title" tabIndex={-1}>Get a free website review</h2>
      <p>Send your website and I’ll email three things I’d fix within 2 business days. Or pick a service and tell me about your project.</p>
      <p className={s.person}><Image src="/home/chuck.webp" alt="Chuck Baryames" width={760} height={950} sizes="96px" /><span>You’ll work directly with me. No call and no obligation.</span></p>
    </div>
    <AuditLeadForm />
  </div></section>;
}

/** Stays at the bottom of a phone screen once the top has scrolled away, and hides when the form is showing. */
export function StickyReview() {
  return <div className={`sticky-mobile-cta ${s.sticky}`}><a className={s.main} href="?offer=free-review#audit" data-track="cta_click" data-label="free website review" data-location="mobile_sticky" data-offer="free-review">Get my free website review</a></div>;
}
