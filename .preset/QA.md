# QA — FundGraph Marketing Homepage

## Test results

- Served website/ on localhost:4173 and walked the full page in Chrome: header, hero with 160-cell monitored-universe grid and legend, Signal Feed app mock (sidebar, stats, chips, six day-grouped rows), three pillars, Navigator mock, footer nav and legal bar all render faithful to the design canvas.
- Dark and light themes both verified visually; toggle flips instantly, label swaps, choice persists in localStorage and is applied pre-paint on reload.
- Glass header state verified: scrolled class added past 40px, removed back at top.
- Count-up stats landed on exact values (22,932 / 612 / 18 and the four feed stats), state chips and amber confidence colors correct.
- Zero console errors or exceptions across load, scrolling, theme switches, and clicks.

## Edge cases

- prefers-reduced-motion: motion.js exits before registering anything; the pulse animation is also gated by a media query in CSS.
- GSAP CDN unreachable: motion.js returns on the missing global; page renders complete and static.
- localStorage blocked: reads and writes are wrapped in try/catch; theme falls back to dark per visit.
- Backgrounded tabs throttle requestAnimationFrame, so entrance animations resume when the tab becomes visible; verified this is a tab-visibility artifact, not a page defect.
- Below 1340px viewport width the page scrolls horizontally by design (desktop-first canvas); responsive pass is explicitly out of scope.

## Verdict

PASS.
