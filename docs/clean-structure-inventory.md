# Clean structure inventory (2026-12-26)

## Kept
- Routes: /, /speaking, /about, /ventures, /perspectives, /work-with-me, /blog/:slug, /admin, /admin/media, 404.
- Content: hero, stages (Destination Colombia, Black Innovation Zone, Black Travel Expo, Phocuswright scholarship, Founder Games), testimonials (Maurice, Juan, Genevieve, Franiece), features including PhocusWire and Travel Trends listen links, ventures Tourifique/ZaNiheza, press/writing, blog article, guide, newsletter, footer Touri bird and socials, social preview image, all public assets and Supabase/admin data (no DB rows deleted).
- Forms: speaking booking, coaching booking, guide sign-up, newsletter, work-with-me booking. Same Supabase tables; forms were not submitted during verification.

## Moved
- Speaking and coaching full forms: homepage to /speaking#invite and /coaching#request. Homepage keeps CTAs and the guide form once.
- Contribute paths/offers/steps/newsletter content: reused on /coaching with guide as step 1.
- About ventures detail: replaced with a strip link to /ventures (detail kept there).

## Redirected
- /contribute -> /coaching (301 in public/_redirects and React Navigate fallback).
- /blog is now an index; articles keep /blog/:slug with back link to Perspectives.

## Added
- /coaching, /privacy, /blog index, Speaking topics/audiences/formats/stages/testimonial circles, proof strip and two-ways router on homepage and /work-with-me.

## Retired
- Nothing deleted. Old Contribute component remains in code for reference; only its route redirects.
