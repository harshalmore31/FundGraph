# Codebase Audit

## Archetype match

frontend-web-app. The repo holds an untouched React Router v8 + Vite + Tailwind v4 scaffold in app/ (the future product app) and nothing else. The current task adds a static marketing homepage in a new website/ folder, implemented from the approved Claude Design canvas (FundGraph Website.dc.html).

## Recent activity

None. The repo has zero commits; app/ is untracked scaffold output. Fresh start.

## Blockers

None.

## Warnings

- app/ scaffold and website/ will use different styling approaches (Tailwind vs hand-rolled CSS tokens). Acceptable while the homepage is a standalone static page; revisit if the two merge.
- The design is desktop-first (min-width 1340px). Responsive behavior is out of scope for this pass.

## Recommendations

- Implement website/ as a dependency-free static site: index.html, token-based CSS with dark/light themes, small JS for theme toggle and data-driven mock rows, GSAP via CDN for scroll animations.
- Keep the design's visual system exactly (Instrument Sans/Serif, IBM Plex Mono, oklch accent tokens); add motion and a glass sticky header without redesigning.

## Next phase

Plan and build the homepage in website/, verify rendering in the browser in both themes.
