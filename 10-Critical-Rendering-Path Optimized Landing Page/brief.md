10 — Critical-Rendering-Path Optimized Landing Page
#performance #interview-critical ~1 day

Concepts: Critical rendering path · Meta tags, SEO, performance · Essential tags

Brief: Build a landing page (hero, 3 features, testimonials, CTA) that scores 100/100/100/100 on Lighthouse mobile. LCP < 1.5s, CLS < 0.05, TBT < 200ms on simulated Slow 4G.

Constraints: Critical CSS inlined in <head> (under 14KB). Web fonts loaded with font-display: swap + preload of the WOFF2. Hero image preloaded. Below-fold images lazy. Zero third-party JS. Hero text appears within the first paint.

Deliverables: Page + Lighthouse PDF report + notes.md documenting every CRP decision (what got inlined, what was deferred, why).

Stretch: Add a "fake heavy" version that imports jQuery + 5 fonts + 3 trackers. Compare Lighthouse scores. Use this to argue against "just add the library" in a future code review.

Interview gold: "Walk me through Core Web Vitals and how you'd optimize a page" — you have a real example to point at.
