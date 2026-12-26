import { AuditLeadForm } from "@/components/AuditLeadForm";
import { FormHeading } from "./FormHeading";
import s from "./site.module.css";

/** The contact form, with the free website review. Used at the bottom of the homepage and /websites. */
export function ReviewSection() {
  return <section className={s.end} id="audit"><div className={`${s.wrap} ${s.split}`}>
    <div className={s.say}>
      <FormHeading />
      <p>You’ll hear back from me, Chuck. There’s no call and no obligation.</p>
    </div>
    <AuditLeadForm />
  </div></section>;
}

/** Stays at the bottom of a phone screen once the top has scrolled away, and hides when the form is showing. */
export function StickyReview() {
  return <div className={`sticky-mobile-cta ${s.sticky}`}><a className={s.main} href="?offer=free-review#audit" data-track="cta_click" data-label="free website review" data-location="mobile_sticky" data-offer="free-review">Get my free website review</a></div>;
}
