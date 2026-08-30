# Product Definition — FundGraph Marketing Homepage

## Problem

FundGraph has a finished homepage design (FundGraph Website.dc.html) but no public-facing website. The design exists only as a canvas artifact and cannot be hosted, iterated on, or shipped.

## Target user

Business development, client coverage, and strategy teams at fund administrators and third-party ManCos evaluating FundGraph; they land on the homepage from outreach and need to understand the product and book a pilot.

## In scope

- One static homepage in website/ implementing the approved design exactly: header, hero with monitored-universe grid, Signal Feed app mock, three pillars, Navigator mock, footer.
- Dark/light theme with persistence, matching the design token sets.
- GSAP scroll animations, glass sticky header, entrance staggers, count-up stats, and micro-interactions layered onto the design.
- Desktop-first at the design's min-width of 1340px.

## Out of scope

- Responsive/mobile layout, other pages (Pricing, Research), real auth or booking flows, CMS, analytics, deployment.
- Any change to the app/ product scaffold.

## Success metrics

- Renders pixel-faithful to the design canvas in both themes with zero console errors.
- Animations run at 60fps, respect prefers-reduced-motion, and never break layout.
- No build step: the folder serves from any static host.

## Phases

1. Build the static page (markup, tokenized CSS, theme + mock-data JS).
2. Layer motion (GSAP entrance, ScrollTrigger reveals, glass header).
3. Verify in the browser in both themes and fix visual drift.
