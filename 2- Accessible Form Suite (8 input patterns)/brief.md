## 02 — Accessible Form Suite (8 input patterns)

`#interview-critical` `#a11y` `~1–2 days`

**Concepts:** Forms and inputs · DOM, a11y, ARIA · Essential tags

**Brief:** A single page with 8 form patterns, each fully accessible: simple login, registration with password rules, multi-step wizard, address autocomplete (UI only), file upload with drag-drop, date range, search with suggestions, settings toggle group.

**Constraints:** Every input has a `<label>`, every error is announced via `aria-live="polite"`, every required field is marked both visually and via `aria-required`. Tab order is logical. Pure HTML + CSS — JS only for the bits HTML can't do (live regions, drag visuals). Use native validation (`required`, `pattern`, `type=`) wherever possible.

**Deliverables:** `index.html` + minimal `app.js`. Run through with VoiceOver/NVDA and write 200-word `notes.md` on what the screen reader said for each form.

**Stretch:** Re-implement one form as a custom element (web component) with proper internals.

**Interview gold:** "How would you make this form accessible?" is the most common a11y interview question. Having lived through 8 patterns puts you ahead of 95% of candidates.
