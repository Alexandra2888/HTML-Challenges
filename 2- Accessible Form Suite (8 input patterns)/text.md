Good question — the brief is intentionally vague on field counts because real forms vary, but here's a concrete spec for each of the 8 so you can build without re-inventing scope.

For each form I'll list: which inputs to include, what makes the form interesting (the a11y challenge it's drilling), and what to skip so you don't scope-creep.

---

## 1. Simple Login

**Fields:**

- Email (`type="email"`, `required`, `autocomplete="email"`)
- Password (`type="password"`, `required`, `autocomplete="current-password"`, `minlength="8"`)
- Show/hide password toggle (button next to the password field)
- Remember me checkbox
- Submit button

**A11y challenge:** Password show/hide toggle is the trap — it's a button that visually changes an icon. Screen readers need to know its state. Use `aria-pressed="true|false"` and update via tiny JS. Also: the toggle should NOT be inside the `<label>` (or focus order breaks).

**Skip:** "Forgot password" link is fine to show but doesn't need real behavior. No social login buttons (separate complexity).

---

## 2. Registration with Password Rules

**Fields:**

- Full name (`type="text"`, `required`, `autocomplete="name"`)
- Email (`type="email"`, `required`, `autocomplete="email"`)
- Password (`type="password"`, `required`, `autocomplete="new-password"`, `minlength="12"`, `pattern` enforcing one uppercase + one number + one symbol)
- Confirm password (`type="password"`, `required`, `autocomplete="new-password"`)
- Date of birth (`type="date"`)
- Terms checkbox (`required`)
- Submit button

**A11y challenge:** Live password-rule checklist. Below the password field, a `<ul>` with 4 items: "At least 12 characters", "One uppercase letter", "One number", "One symbol". As the user types, items get marked complete. **The list must be announced via `aria-live="polite"`** (otherwise screen reader users have no idea what's happening). Use ✓/✗ as visual cues but include text-only state for screen readers ("complete" / "incomplete").

Also: the "confirm password must match" error needs the live region too.

**Skip:** Profile picture upload (separate form).

---

## 3. Multi-Step Wizard (4 steps)

**Fields per step:**

- **Step 1 — Account:** username (`type="text"`, `required`, `pattern="[a-zA-Z0-9_]+"`), email, password
- **Step 2 — Profile:** display name, bio (`<textarea>`), website URL (`type="url"`)
- **Step 3 — Preferences:** newsletter checkbox, notification frequency radio group (daily/weekly/never), preferred language `<select>`
- **Step 4 — Confirm:** read-only summary + final submit

**A11y challenge:** The hard parts —

- A `<progress>` element or `<div role="progressbar" aria-valuenow="2" aria-valuemax="4" aria-label="Step 2 of 4">` at the top.
- Each step is a `<fieldset>` with a `<legend>` describing the step.
- Moving between steps: focus must land somewhere predictable (usually the step heading). Use `tabindex="-1"` on the heading and `.focus()` on step change.
- Validation per step: clicking "Next" with errors should focus the first invalid field AND announce the count of errors via a live region.

**Skip:** Don't actually persist between page loads (the localStorage stretch goal is for the wizard project in JS later, not here). Browser back button doesn't need to work for individual steps.

---

## 4. Address Autocomplete (UI only)

**Fields:**

- Street address (`type="text"`, `autocomplete="street-address"`) — this is the one with autocomplete UI
- Apartment/Unit (`autocomplete="address-line2"`)
- City (`autocomplete="address-level2"`)
- State/Region (`<select>`, `autocomplete="address-level1"`)
- Postal code (`autocomplete="postal-code"`, `pattern` for your locale)
- Country (`<select>`, `autocomplete="country"`)

**A11y challenge:** The autocomplete dropdown — this is the WAI-ARIA Combobox pattern, one of the hardest patterns in all of a11y. Use the proper roles:

- Input has `role="combobox"`, `aria-expanded="true|false"`, `aria-controls="suggestions-list"`, `aria-autocomplete="list"`
- Suggestions list has `role="listbox"`, `id="suggestions-list"`
- Each suggestion has `role="option"`, `aria-selected="true|false"`
- Arrow keys navigate, Enter selects, Escape closes
- Use `aria-activedescendant` to track focus within the listbox without moving DOM focus

The suggestions can be hardcoded (e.g., 5 fake Bucharest street names). The challenge is the keyboard + screen reader behavior, not the data.

**Skip:** Real geocoding API. Real country/state cascading data — just hardcode a handful.

---

## 5. File Upload with Drag-Drop

**Fields:**

- File input (`type="file"`, `accept="image/*,.pdf"`, `multiple` if you want)
- Drop zone (`<div>` that visually communicates "drag files here or click to browse")
- File list (appears below as files are added — name, size, remove button per file)
- Submit button

**A11y challenge:** Drag-drop is INHERENTLY inaccessible to keyboard/screen reader users. The fix is:

- The drop zone must ALSO be clickable (acts as a label/proxy for the file input).
- The native `<input type="file">` should be visually hidden but NOT `display: none` (which removes it from the a11y tree). Use a "visually hidden" CSS pattern (clip-path + 1px). The file input is what keyboard users actually focus and activate.
- File list updates announced via `aria-live="polite"`: "image.jpg added, 245 KB."
- Remove button per file: `<button aria-label="Remove image.jpg">×</button>`

**Skip:** Real upload to a server. Just show the file list in memory.

---

## 6. Date Range

**Fields:**

- Start date (`type="date"`, `required`)
- End date (`type="date"`, `required`)
- Optional: time-of-day for each
- Submit button

**A11y challenge:** Cross-field validation — end date must be ≥ start date. The error needs to:

- Appear when both fields are filled or when user blurs the second field
- Be associated with BOTH fields via `aria-describedby` pointing to the same error element
- Be announced via live region the first time it appears

Also: `<input type="date">` native picker has quirks. Just trust the browser default for the picker; focus on the cross-field error behavior.

**Skip:** Custom date picker UI. Native is fine for this project. (Building a custom date picker is a separate 2-day project — WAI-ARIA Date Picker pattern is brutal.)

---

## 7. Search with Suggestions

**Fields:**

- Search input (`type="search"`, `autocomplete="off"`, with placeholder "Search articles...")
- Clear button (×) inside the input, appears when there's text
- Suggestions dropdown below

**A11y challenge:** Same combobox pattern as the address autocomplete (#4), but standalone — single field, no surrounding form. This is where you really cement the WAI-ARIA combobox pattern by doing it a second time.

Use a hardcoded list of 20 fake articles. Filter as the user types. Show top 5 matches. Empty state: "No results for 'xyz'" (also announce via live region).

**Skip:** Recent searches. Saved searches. Real fuzzy matching — substring match is fine.

---

## 8. Settings Toggle Group

**Fields:**

- 6 toggles for various notification preferences (email, SMS, push, marketing, weekly digest, monthly summary)
- Each toggle is a checkbox styled to look like an iOS-style switch
- Group heading: "Notification Settings"

**A11y challenge:**

- Wrap the toggles in a `<fieldset>` with a `<legend>`.
- Each toggle is a real `<input type="checkbox">` with a `<label>`. NO `role="switch"` unless you're 100% sure — for a checkbox, `<input type="checkbox">` already has correct semantics. Reach for `role="switch"` only on a `<button>` that toggles state and never on a real checkbox.
- Visual on/off must not rely solely on color. Use position (knob on left = off, right = on) AND optional text labels.
- This form auto-saves (no submit button) — each toggle change announced via live region: "Email notifications enabled."

**Skip:** Nested settings (no "If email enabled, then choose frequency"). Keep flat.

---

## Page structure tying them all together

```html
<main>
  <h1>Accessible Form Patterns</h1>
  <p>Eight form patterns demonstrating a11y best practices.</p>

  <!-- Skip nav for keyboard users -->
  <nav aria-label="Jump to form">
    <ul>
      <li><a href="#login">Login</a></li>
      <li><a href="#register">Registration</a></li>
      <li><a href="#wizard">Multi-Step Wizard</a></li>
      <li><a href="#address">Address Autocomplete</a></li>
      <li><a href="#upload">File Upload</a></li>
      <li><a href="#daterange">Date Range</a></li>
      <li><a href="#search">Search</a></li>
      <li><a href="#settings">Settings</a></li>
    </ul>
  </nav>

  <section id="login" aria-labelledby="login-h">
    <h2 id="login-h">Login</h2>
    <form>...</form>
  </section>

  <section id="register" aria-labelledby="register-h">
    <h2 id="register-h">Registration</h2>
    <form>...</form>
  </section>

  <!-- etc -->
</main>
```

Each section is independent; the page is a showcase, not a real funnel.

## Tools you'll want

- **VoiceOver on Mac:** Cmd+F5 to toggle. Ctrl+Option+Right Arrow to move through elements. Get used to hearing your forms read aloud — it's eye-opening.
- **aXe DevTools extension** (Chrome/Firefox) — runs an a11y audit on the page. Free, run on each form, fix what it flags.
- **Keyboard-only test:** unplug your mouse for 20 minutes while testing. Every form must be fully usable.

## Suggested order to build

If 1–2 days feels tight, build them in this order — each one teaches a skill the next builds on:

1. Simple Login (easy warm-up, intro to `aria-pressed`)
2. Settings Toggle Group (easy, intro to `<fieldset>` + `<legend>` + live regions)
3. Date Range (intro to cross-field error + `aria-describedby`)
4. Registration with Password Rules (live region + complex `pattern` validation)
5. File Upload with Drag-Drop (visually-hidden input pattern)
6. Multi-Step Wizard (focus management between steps — this is hard)
7. Search with Suggestions (combobox pattern, 1st time)
8. Address Autocomplete (combobox pattern, 2nd time — locks it in)

Stop at #5 or #6 if you're hitting the wall. Better to ship 6 polished forms than 8 broken ones. Pasting after each form for review is also valid — you don't have to wait until all 8 are done.

Want to start with #1 and paste when ready, or do you want me to clarify any pattern before you begin?
