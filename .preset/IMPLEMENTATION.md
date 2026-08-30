# Implementation — FundGraph Marketing Homepage

## Modules built

- website/index.html — full page markup: sticky header, hero with monitored-universe panel, Signal Feed app-mock scaffold, three pillars, Navigator mock, footer nav and legal bar, theme toggle. GSAP 3.13.0 and ScrollTrigger pinned from cdnjs; fonts from Google Fonts; a head inline snippet applies the stored theme before first paint.
- website/styles.css — dark token set on :root with light overrides on data-theme, including tint-percentage tokens so color-mix values follow the theme; base, header (glass state), hero, market grid with pulse keyframe, pillars, footer, hover micro-interactions, selection and focus-visible styling.
- website/mock.css — the Signal Feed window (sidebar, stats, chips, feed grid) and Navigator window styles.
- website/main.js — theme toggle persisted to localStorage (fg-theme); renders the 160-cell market grid from the design's deterministic formula, the app sidebar nav with composite div icons, and the day-grouped signal feed rows from data tables.
- website/motion.js — glass header class via ScrollTrigger, hero entrance staggers, random-stagger market-cell build-in, count-up for legend and stat values, per-section scroll reveals; exits early under prefers-reduced-motion or if GSAP fails to load.

## Tests

- Served website/ on localhost:4173 and verified in Chrome: hero, Signal Feed mock, pillars, Navigator, and footer all match the design canvas; state chips, amber confidence values, and row backgrounds correct.
- Light theme verified end to end via the toggle; persistence confirmed through localStorage; reset to dark default.
- Glass header class confirmed added past 40px scroll and removed at top.
- Zero console errors across load, scroll, and theme switches.

## Deviations

- Buttons, prompt chips, and cards gained hover transitions, a subtle hero glow, and a pulse on changed market cells; requested as modern touches on top of the canvas, which has no motion spec.
- Verification screenshots were taken with the GSAP timeline fast-forwarded because a backgrounded tab throttles requestAnimationFrame; animations run normally in a visible tab.
