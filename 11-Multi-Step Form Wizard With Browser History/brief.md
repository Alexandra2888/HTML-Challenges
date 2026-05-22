11 — Multi-Step Form Wizard With Browser History
#a11y ~1 day

Concepts: Forms and inputs · Essential tags · DOM, a11y, ARIA · Meta tags

Brief: A 4-step signup wizard (account → profile → preferences → confirm). Each step has its own URL via History API (pushState). Back/forward buttons work. Refresh preserves progress. Validation per step before advance.

Constraints: Native <form> elements only (no React, no custom form lib). Each step is a <fieldset> with a <legend> (announces section to screen readers). Progress bar with role="progressbar" and proper aria-valuenow.

Deliverables: index.html, app.js, notes.md on how you handled the browser back button vs the form's "previous" button.

Stretch: Auto-save draft to localStorage after each step. Resume from last completed step on next visit.

Interview gold: "Multi-step form with browser history" is a classic mid-senior take-home prompt.
