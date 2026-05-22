12 — Video Player With Custom Controls + Captions
#a11y ~1 day

Concepts: HTML5 multimedia · DOM, a11y, ARIA · Events · Essential tags

Brief: Replace the native <video controls> with custom controls: play/pause, scrubber, volume, captions toggle, fullscreen, playback speed. Keyboard accessible (space, arrows, F, M, C).

Constraints: Real <video> element underneath — you're just hiding default controls. Captions via <track> and kind="captions". All custom buttons have aria-label + aria-pressed where applicable. Scrubber is a real <input type="range">, styled.

Deliverables: Custom player + WCAG-compliant keyboard map documented in notes.md.

Stretch: Picture-in-picture toggle. Chapter markers (parse a VTT chapters track).

Interview gold: "Build a video player" appears in YouTube/Netflix interviews and in any role touching media.
