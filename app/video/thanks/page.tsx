import type { Metadata } from "next";
import { sans } from "@/app/fonts";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import site from "@/components/site/site.module.css";
import { PurchaseTracked } from "@/components/video/PurchaseTracked";
import s from "@/components/video/VideoPage.module.css";
import { getStripe } from "@/lib/server/stripe";
import { readPurchase } from "@/lib/server/video-checkout";
import { dollars, packageName, videoArrives } from "@/lib/video-offer";

export const metadata: Metadata = { title: "Thanks for your order | One Prompt Video", robots: { index: false, follow: false }, icons: { icon: "/video/icon.svg" } };

/** Asks Stripe whether this really was paid. Anything else gets a page that makes no claim. */
async function findPurchase(id: string | undefined) {
  if (!id || !/^cs_(live|test)_[A-Za-z0-9]{10,200}$/.test(id)) return null;
  try { return readPurchase(await getStripe().checkout.sessions.retrieve(id)); }
  catch (error) { console.error("Thank-you page could not reach Stripe.", error instanceof Error ? error.message : "Unknown error"); return null; }
}

export default async function VideoThanksPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const purchase = await findPurchase((await searchParams).session_id);
  const more = purchase ? purchase.pack.videos - 1 : 0;
  return <div className={sans.variable}><div className={`${site.page} ${s.video}`} id="top">
    <a className={site.skip} href="#main-content">Skip to content</a>
    <SiteHeader video />
    <main id="main-content"><section><div className={site.wrap}><div className={s.thanks}>
      {purchase ? <>
        <h1>Thanks. I got your order.</h1>
        <p className={s.lead}>You bought {packageName(purchase.pack)} for {dollars(purchase.cents)}. I’m sending a confirmation to the email you used.</p>
        <ol>
          <li><h2 className={s.step}>I start on your {more ? "first " : ""}video</h2><p>It arrives by email {videoArrives}.</p></li>
          <li><h2 className={s.step}>You tell me what to change</h2><p>One round of changes is included. Just reply to the email.</p></li>
          {more > 0 && <li><h2 className={s.step}>You send your other {more === 1 ? "idea" : "ideas"}</h2><p>You have {more} more to use in the next 12 months. Reply to your confirmation email with them.</p></li>}
        </ol>
        <PurchaseTracked id={purchase.paymentId} cents={purchase.cents} pack={purchase.pack.id} />
      </> : <>
        <h1>Looking for your order?</h1>
        <p className={s.lead}>I can’t show it here, but if you paid, Stripe has it and so do I. Email me and I’ll look it up.</p>
      </>}
      <p>Questions? Email <a href="mailto:chuck@chuckbaryames.com">chuck@chuckbaryames.com</a>.</p>
      <p><a className={site.line} href="/video">Back to One Prompt Video</a></p>
    </div></div></section></main>
    <SiteFooter />
  </div></div>;
}
