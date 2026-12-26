# decisions.md

2026-05-07 - Added project operating files - The repo was missing AGENTS.md and `_os/`, so the project rules were added before implementation work.
2026-05-07 - Added Phase 2 productized service flow - The static portfolio was migrated to Next.js so intake, Stripe Checkout, Supabase storage, and webhook routes can run on Vercel.
2026-05-07 - Added setup automation scripts - Local Supabase, Stripe, and Vercel environment setup can now be driven from PowerShell prompts without putting secrets in chat.
2026-05-07 - Added Stripe price creation helper - The $497 product and one-time price can now be created from PowerShell using Cha's local Stripe key.
2026-05-07 - Added local secret repair helper - PowerShell secure paste captured one-character secrets, so a repair script now supports safer re-entry and validation.
2026-05-07 - Fixed setup scripts to write env files without BOM - Supabase CLI could not parse PowerShell's default UTF-8 BOM in `.env.local`.
2026-05-07 - Added Phase 3 Resend email notifications - Stripe payment completion now sends admin and client emails from React Email templates.
2026-05-07 - Added email env setup helper - Resend, from-address, and admin-recipient configuration can now be added locally from PowerShell.
2026-05-07 - Made webhook email failures non-blocking - Payment fulfillment should stay successful even if Resend rejects a test-mode recipient.
2026-05-07 - Updated customer-facing name to Chuck - Email and thank-you copy now match the owner's preferred name.
2026-05-07 - Added codebase audit export helper - The project can now generate a Claude-ready source bundle without secrets or build artifacts.
2026-05-08 - Repositioned homepage around the build-first landing page offer - LinkedIn traffic now sees the $50 commitment, 48-hour preview, and pay-after-approval mechanism before secondary offers.
2026-05-08 - Refactored homepage into React components - The homepage no longer depends on a giant HTML string and can be edited section by section.
2026-05-08 - Removed the free teardown modal - The page now focuses on the productized offer and no longer stores trapped leads in localStorage.
2026-05-08 - Updated Stripe and webhook observability - The Stripe API version now uses the documented current API version and missing intake metadata is logged.
2026-05-08 - Fixed the thank-you email fallback - Customers now see cbaryames24@gmail.com instead of a placeholder when FROM_EMAIL is not set.
2026-05-08 - Simplified the homepage hero - The headline now leads with the 48-hour preview and pay-after-approval mechanism instead of making visitors calculate the offer.
2026-05-08 - Added offer details and fit checks - The homepage now explains deliverables and screens for right-fit buyers before visitors reach the intake form.
2026-05-08 - Upgraded the intake brief UI - The form now has guided sections, progress feedback, stronger helper text, and a sidebar that reduces buyer uncertainty.
2026-05-08 - Switched intake checkout to a $50 deposit - The productized landing page flow now collects only the upfront commitment while the $447 balance is billed manually after approval.
2026-05-08 - Added production env guard for Stripe setup - The Vercel env helper now stops before pushing test Stripe keys to production.
2026-05-08 - Added a production deposit price fallback - The checkout route uses the live $50 price if STRIPE_DEPOSIT_PRICE_ID is missing, while still allowing the env var to override it.
2026-05-08 - Wired portfolio images into case cards - The homepage now shows polished visual proof instead of gradient placeholders.
2026-05-08 - Changed the hero to a price-contrast hook - The first viewport now makes the agency alternative and $50 starting commitment obvious.
2026-05-08 - Compressed hero proof bullets - Visitors can scan the start, preview, and balance-payment promise faster.
2026-05-08 - Unified primary CTA copy - Nav, hero, and final CTA now all send visitors to start the build for $50.
2026-05-08 - Opened key FAQ items by default - Deadline, deposit, and proof answers now address cold-visitor objections before extra clicks.
2026-05-08 - Reduced the hero photo size - The first viewport now gives more space to the conversion offer.
2026-05-08 - Reframed intake progress around time - The form now signals a short 4-minute commitment instead of emphasizing field count.
2026-05-08 - Rewrote About for trust - The section now explains Chuck's background and why the fast build process exists.
2026-05-08 - Added a social share image - LinkedIn and other previews now have a branded Open Graph image.
2026-05-08 - Added subtle depth to Other Offerings - The secondary pricing section now feels intentional without competing with the cards.
2026-05-08 - Softened productized-scope rejection copy - Bigger projects are routed to the higher-scope tiers instead of being turned away.
2026-05-08 - Hardened the portfolio and checkout path - The app now has clearer intake validation, safer checkout setup, baseline security headers, patched dependencies, self-hosted fonts, reduced-motion handling, and regression tests.
2026-05-08 - Added LinkedIn Remotion video project - The repo now has a self-contained 4:5 proof-of-work video package for marketing the landing page service.
2026-05-08 - Tightened the LinkedIn video script and captions - The marketing video now uses fewer lines, longer centered text holds, and calls out the $50 down and 48-hour delivery offer.
2026-05-08 - Revised the LinkedIn video hierarchy - The video now uses scene-specific motion text and a diagnosis rail so captions do not compete with webpage mockups.
2026-05-11 - Rendered three showcase variants - VideoShowcase section now has brand intro, service explainer, and testimonial cinematic examples covering the three most common video use cases.
2026-05-11 - Built video-first component suite - HeroVideo, VideoShowcase, TheStack, Pricing, StickyMobileCTA, and VideoOrderForm are now available for the page restructure, replacing OtherOfferings with the new four-tier Pricing component.
2026-05-11 - Wired video-first homepage layout - Hero, Nav, HowItWorks, AntiObjectionFAQ, Portfolio, About, FinalCTA, and HomeInteractions updated to reflect video-as-hero positioning. OtherOfferings replaced by four-tier Pricing component. StickyMobileCTA enabled on mobile after hero scroll-past.
2026-05-11 - Created remotion-branded-video-system skill - The Remotion video production patterns are now captured in linkedin-landing-page-video/SKILL.md so future client work and showcase variants can reference the standard without re-spec'ing.
2026-05-11 - Rendered conversion-focused hero video - HeroConverter composition addresses the three primary buyer objections (price, speed, suspicion) through structure and demonstrates the mechanism that makes the offer real. Output at public/demo/hero-converter.*
2026-05-11 - Wired the video order flow - /order-video page, /api/video-order route, /video-thank-you page, Stripe webhook handling for video orders, and two new email templates are live. The video CTAs no longer 404.
2026-05-12 - Split video and landing page services into focused pages - The homepage now sells video services only, while /landing-pages carries the landing page offer, pricing, proof, and conversion positioning with shared navigation.
2026-05-13 - Recorded Stripe account ownership map - Charles Baryames is the Bet On Recovery Stripe account, while Chuck Baryames is the portfolio account for video and landing page services.
2026-05-13 - Updated branded domain and reply email defaults - Metadata, thank-you pages, mailto links, and Vercel env helper now use chuckbaryames.com and chuck@chuckbaryames.com without committing secrets.
2026-05-13 - Smoothed video checkout conversion issues - Contact CTA contrast, plan switching, lenient brief validation, and style choices now reduce friction before Stripe checkout.
2026-08-25 - Repositioned the homepage around local-business growth outcomes - Real Baryames proof, fixed-price entry offers, and a proof-first funnel now lead the site while video remains a secondary capability.
2026-08-25 - Strengthened the portfolio around verifiable proof - The homepage and landing-page portfolio now lead with current Baryames website and growth work, Bet on Recovery full-stack product proof, and real Baryames brand videos while keeping the free teardown as the primary client-acquisition CTA.
2026-08-26 - Rebuilt the portfolio around authentic proof and onsite audit capture - Live Baryames and Bet on Recovery proof, paired campaign creative, and a short audit form now reduce positioning ambiguity and lead friction.

2026-09-08 - Focused the portfolio on local website fixes and inspectable proof - Replaced unreliable screenshots, clarified fixed-price scope, improved audit delivery handling, and prepared optional GA4 measurement for prospect outreach.
2026-09-08 - Added a native audit form response - Prospects can request a review even when client JavaScript does not load.
2026-09-09 - Redesigned the homepage around visible Baryames work and scoped custom website projects. Added $500 refresh, $1,000 homepage, and website from $2,500 offers with package context in inquiries. Preserved existing payment contracts and original dirty checkout. See REDESIGN-REVIEW.md for evidence and limits.
2026-09-22 - Rebuilt the portfolio around scoped $350, $950, and $1,750 website and ads offers, added server-verified Turnstile to public forms, and patched vulnerable dependencies - Clear deliverables and a short inquiry path are conversion hypotheses; real CAPTCHA configuration and production validation remain release gates. See RESEARCH-AND-RELEASE-20260922.md.
2026-09-22 - Added a root documentation index, synchronized the design guide with the new service ladder and form behavior, and labeled the September 8 update historical - Current setup guidance now distinguishes verified local checks from the blocked Cloudflare production activation.
2026-09-22 - Deployed dependency security patches separately through PR #7 - The live site receives known vulnerability fixes while redesign PR #6 waits for real Cloudflare keys, without disabling existing inquiries.
2026-09-22 - Used the uncommitted checkout work, unpublished design, and live site as references for a stronger case study and project-goal prompt - Gstack headless verified three project views, mobile controls, keyboard operation, and video playback/recovery while preserving the user's affordable service ladder and original dirty checkout.
2026-09-22 - Restyled the inquiry confirmation with an explicit sent heading, checkmark, readable next steps, and scoped light colors - The owner confirmed real email delivery but reported that inherited dark styles obscured success.

2026-10-04: Implemented Chuck's approved portfolio upgrade on an isolated preview branch. Published prices are 750/1950/3250 with three founding places at 550/1450/2450; email is 240/month. New GA4 Chuck Portfolio property 557332122 uses public tag G-SHJDZ2K0BS. Production and Stripe release require separate user checkpoints. Legacy intake/payment routes retain agreed prices; the obsolete landing-page sales route redirects to current pricing. See IMPLEMENTATION-20261004.md.
2026-10-04 - Added the approved /thanks next-steps page and payment-link privacy details after checkpoint 2 approval - New scoped services get a clear handoff while existing checkout confirmations and agreed prices remain intact; production and Stripe live mode still require checkpoint 3 approval.
2026-10-20 - Rebuilt the homepage around a Soup Spoon Cafe before and after slider, Google score proof, and a new /work/soup-spoon case study, and Chuck approved the new homepage H1 to H3 and the case study metadata - Visitors see verified, real results in the first screen, while the homepage title, description, schema, and prices stay unchanged.
2026-12-14 - Published the Soup Spoon Google Ads lead count (20 recorded through Nov 22, 2026, none before the rebuild) in the homepage stat strip, the Google Ads job card and a new results block on the case study - Chuck cleared conversion counts for public use on Dec 14, while quote-request counts, bookings, ad spend and cost per lead stay hidden until the client approves them.
2026-12-25 - Added the One Prompt Video page at /video with a free sample form, and replaced the old video prices on the homepage with a link to it - Chuck approved the Clean studio design, $149 and $79 prices, one business day for samples and full videos, and full payment before a full video starts. Every price and promise lives in lib/video-offer.ts.
2026-12-25 - Rebuilt the homepage around three choices (Websites, Google Ads, Video) and moved packages, prices, scores and questions to /websites - Chuck picked "Tap to switch" with the Baryames site first; prices are now 550/1250/1950 and Google Ads 300/month, one price each with no founding rate; old homepage links forward to the new page, and nothing is published yet.
2026-12-26 - Added buying to /video: 1, 3 or 10 videos for $49, $119 or $349, paid on Stripe Checkout with prices sent straight from lib/video-offer.ts - Fiverr's own data on 33,021 orders puts a 30 to 60 second AI video at a $40 median, so $149 was too high; the free sample stays, and the Stripe webhook emails Chuck and the buyer.
2026-12-26 - Gave every page one menu with Home in it, added a sitemap, robots file and service data for Google, and sent the old /order-video page to the new prices - Chuck asked for better navigation and Google setup, and Search Console is now verified for chuckbaryames.com.
2026-12-26 - Rebuilt /video, the homepage and /websites around finished videos and real results - Chuck asked for more videos up top, copy that sells the value, his real Google Ads numbers, a better photo and a much more impressive design. The seven videos live in lib/video-films.ts, the ad numbers in lib/ad-results.ts (Soup Spoon's spend and cost per lead still stay off), and the call-tracking note now matches Google's free call reporting.
