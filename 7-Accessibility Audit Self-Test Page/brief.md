07 — Accessibility Audit Self-Test Page
#a11y #interview-critical ~half-day

Concepts: DOM, a11y, ARIA · Essential tags · Forms

Brief: A single page that intentionally fails 15+ specific a11y rules (low contrast, missing alt, wrong heading hierarchy, click-only events without keyboard, no labels, color-only state, autoplay video, etc.). Then build a "fixed" version. Side-by-side.

Constraints: Every failure is documented inline with <!-- FAIL: WCAG 1.3.1 ... --> comments. The fixed version maps each fix back to its WCAG criterion.

Deliverables: broken.html, fixed.html, audit.md listing all 15+ violations and the WCAG rule each violates.

Stretch: Run aXe-Core on both pages, paste output, comment on what aXe caught vs missed.

Interview gold: Best a11y interview prep that exists — you've now lived through every common violation.
