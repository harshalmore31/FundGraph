# Architecture — FundGraph Marketing Homepage

## Modules

- website/index.html — full page markup and all one-off marketing copy; slim mounts for procedural UI.
- website/styles.css — theme tokens (dark default, light override on data-theme), base, header, hero, pillars, footer.
- website/mock.css — the two product mock windows (Signal Feed app, Navigator) rendered inside the page.
- website/main.js — theme toggle with localStorage persistence; renders the procedural mock internals (160-cell market grid, app sidebar nav, signal feed rows) from data tables.
- website/motion.js — GSAP + ScrollTrigger: hero entrance, section reveals, count-up legend stats, glass sticky header; no-ops under prefers-reduced-motion.

## Data model

None persisted. Static content lives in HTML; repetitive mock UI lives as const data tables in main.js mirroring the design canvas data. localStorage key fg-theme holds "dark" | "light".

## API contracts

None. External surface is two CDN scripts (gsap, ScrollTrigger from cdnjs, pinned) and Google Fonts.

## Deployment shape

Plain static folder; serves from any static host or file server. No build step, no dependencies to install.

## Decisions

- Static HTML/CSS/JS over a second Vite app: one page, no routing, no state; a toolchain adds cost with no benefit. Content stays in HTML for no-JS readability; only screenshot-like mock internals are JS-rendered.
- Theme via data-theme attribute on the root element with token overrides, matching the design's DARK/LIGHT palettes; tint percentages exposed as tokens so color-mix values follow the theme.
- Motion is additive: CSS handles hover micro-interactions; GSAP handles entrance and scroll reveals only, so the page is complete with JS disabled.
