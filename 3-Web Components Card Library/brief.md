03 — Web Components Card Library
#advanced ~1 day

Concepts: Web Components and templates · DOM, a11y, ARIA · Essential tags

Brief: Build three custom elements with Shadow DOM: <rating-stars> (interactive 5-star rating, exposes value), <expandable-card> (collapsible card with smooth height animation, exposes open), <copy-button> (button that copies a value to clipboard, shows feedback).

Constraints: Use <template> and <slot>. Each element must work without any framework — drop into a plain HTML file and it works. Expose observed attributes + a corresponding JS property API. Emit custom events for state changes.

Deliverables: Three .js files (one per element), one demo index.html using all three.

Stretch: A <theme-provider> that uses CSS custom properties to theme its descendants via CSS variables piercing Shadow DOM.

Interview gold: Web Components are still a "do you understand the platform?" question. Real-world use is rising at companies that ship to many frameworks.
