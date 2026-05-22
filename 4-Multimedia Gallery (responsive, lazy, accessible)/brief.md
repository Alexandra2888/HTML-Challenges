04 — Multimedia Gallery (responsive, lazy, accessible)
#performance #a11y ~1 day

Concepts: HTML5 multimedia · Meta tags, SEO, performance · DOM, a11y, ARIA

Brief: A gallery of 30+ images and 3 videos. Mixed orientations. Lightbox on click. Captions, alt text, video subtitles (VTT). Lazy-load below-the-fold.

Constraints: <picture> with srcset + sizes for art-directed and resolution-switched images. <video> with <track kind="captions">. loading="lazy". decoding="async". Lightbox focus-trapped, ESC closes, returns focus to opener. No external lightbox lib.

Deliverables: Working gallery + notes.md on the difference between <picture> and srcset, and when to use which.

Stretch: AVIF + WebP fallback chain. Blur-up placeholders generated as base64 data URLs.

Interview gold: <picture> vs srcset is a senior frontend bait question. Most candidates conflate them.
