# Impeccable pass — Sug's Property Services

**Date:** 2026-12-07 · **Method:** dual-agent (A: design review · B: detector + browser evidence, run isolated from each other)
**Scope:** working tree `site/` — 15 public pages, `site/style.css`, `site/script.js`. Nothing committed or pushed.

---

## Scores

**Design Health: 25 / 36 (69%) — Acceptable, at the top of the band.** Heuristic 7 scored `n/a` (Persuade surface).

| # | Heuristic | Score | What costs the next point |
|---|---|---|---|
| 1 | Visibility of system status | 3 | No current-page state on nav links; the sticky header never says where you are |
| 2 | Match with the real world | 3 | Four names for overlapping services ("Clean Ups" / "Seasonal Cleanup" / "Property cleanup" / "Yard & property cleanup") |
| 3 | User control and freedom | 3 | Reviews moved with no pause control (now fixed); area-result dialog had one dead exit (now fixed) |
| 4 | Consistency and standards | 2 | Service naming drifts across five surfaces; homepage service cards are the only unlinked cards on the site; 404 uses a different header/footer |
| 5 | Error prevention | 3 | Email required on a call-first business; address is free text though a working ZIP checker exists on the homepage only |
| 6 | Recognition rather than recall | 3 | No phone or CTA in the header on desktop (fixed); service details require remembering to visit /services/ |
| 7 | Flexibility and efficiency | n/a | Persuade surface |
| 8 | Aesthetic and minimalist design | 3 | Faint emblem printed behind every section; eight unillustrated service cards |
| 9 | Error recovery | 3 | Form errors only on submit, signalled mainly by border colour |
| 10 | Help and documentation | 2 | Good FAQ, but 10 collapsed questions with no heading structure (now fixed) and no "not sure" route in the service select (now fixed) |

**Audit Health: 15 / 20 — Good.** A11y 3 · Perf 3 · Theming 3 · Responsive 3 · Integrity 3.

---

## Design specificity verdict

Category-authored, brand-styled — roughly 60/40 transplantable. The cream/forest/lime/pill system is executed well but is the sweetgreen reference applied faithfully; it would dress any lawn-care site. The photography (real High Desert yards, cactus, gravel, palms), the published prices with "what changes the price", and the writing ("we do not install artificial turf", "a quarter-acre of clean lawn and a quarter-acre of knee-high weeds are not the same job") are genuinely this business. The H1 is a keyword string and the type is the safest possible choice.

Detector, rendered at 1440×900: 14 findings — 5 kicker-above-heading, 1 hero eyebrow, marquee, overused font, cream palette, plus 5 line-break advisories. Static scan: 120 findings across the 15 changed pages, of which the 31 cramped-padding and 14 of the 15 marquee reports are verified false positives (B checked computed padding and element presence in Chrome). Real static facts collapse to four: 30 kicker-above-heading, 1 font stack, 1 background token, 1 marquee (homepage only).

---

## Fixed in this pass

| Finding | What changed | Evidence |
|---|---|---|
| No phone in header or first desktop viewport | `tel:` link added before the theme toggle on all 15 pages; full number ≥1100px, 44px icon button 821–1100px, hidden ≤820px where the sticky bar takes over; secondary "Call (909) 582-6445" pill beside the hero CTA | header renders correctly at 1440, 900; phone visible in live preview |
| Input borders at 1.22:1 (WCAG 1.4.11 fail) | `--field-line: #8a927f` — 3.17:1 on the card, 2.9:1 against the page; placeholder darkened to #5f6a60 (5.06:1) | computed contrast; visible in the contact screenshot |
| Reviews marquee had no pause control (WCAG 2.2.2) | A pause control was built, then removed at the owner's instruction — the loop stays, starting only when the section is in view | owner decision |
| Area result dead-ended on "Continue" | Result dialog now offers Call (lime) and Request a quote, with a quiet Close; the result dialog still receives focus | ran ZIP 92392 → "we service your area" → both actions present |
| Carousel dots 20px at 390 (2.5.8) | 24×24 targets with an 8px gap | CSS |
| Skip link target not focusable | `<main id="main" tabindex="-1">` on 13 pages | source |
| FAQ questions invisible to heading navigation | `role="heading" aria-level="3"` on all 10 `<summary>` elements | source |
| Service select had no "not sure" route | "Not sure — describe it below" added to both quote forms | source |
| "Check your address" promised a checker the destination lacks | relabelled "Ask about your ZIP" | source |
| Flat type hierarchy on /services/ (card h2 at body size) | `.price-card h2` and `.service-card h3` to 1.3rem — detector's flat-type-hierarchy finding cleared | detector re-run |
| Focus ring was a stray brown | `--focus` token: forest in light (9:1), warm gold in dark | CSS |
| Action text colour hard-coded three times | `--on-lime` token | CSS |
| Whole site had a horizontal scrollbar on desktop | The looping review track was 3056px wide and its width leaked into the document scroll area (2920px vs 1425px inner). `contain: paint` on `.review-marquee` contains it — re-measured at 1425 = no overflow, marquee fade and animation intact | headless measurement before/after; live window scrollbar gone |
| 404 had no meta description | added | source |
| 49 eyebrow kickers above headings | all removed (30 section labels, 13 hero chips, 6 in-page labels); `.eyebrow` CSS deleted; the lone modal label went, so `.modal-top` now aligns the close control right | detector: kicker-above-heading and hero-eyebrow-chip both drop to 0 |

## Left open — decisions, not defects

| Finding | Sev | Why it is not done |
|---|---|---|
| No before/after pairs; service pages are text-only | P1 | Needs new photographs from Gus — cannot be fabricated |
| Suit-and-tie headshot contradicts "hands-on, no sales script" | P2 | Owner's photo; replacing it is his call |
| Email required on the form | P2 | Changes lead data; owner decides |
| 5% emblem watermark behind every section | P2 | Owner's brand mark; a taste call |
| Dark-mode logo swapped via CSS `content:` (ignored by Firefox) | P2 | Needs a JS `src` swap or a single dual-canvas emblem |
| Homepage service cards not links | P2 | Needs one canonical name per service before linking (F13) |
| 404 ships a different header/footer | P2 | Template work, not a polish edit |
| Reviews still auto-scroll with no stop control | P2 | The owner removed the pause button; hover, focus and reduced-motion still pause it |
| Mobile sticky bar duplicates the hero CTA on first screen | P3 | Deliberate conversion pattern; would need a scroll-aware rule |
| Formspree SDK loaded from unpkg on the conversion path | P3 | Works; a self-hosted copy would remove the CDN dependency |

## Verification

Rendered 1440×900, 1100, 900, 390×844 and dark theme. Zero console errors, zero failed requests; 6 requests, ~278 KiB desktop / ~177 KiB mobile on the homepage (B measured cold cache). No horizontal overflow at 390 (scrollWidth 390 = innerWidth). Area checker and pause control exercised in the live preview.

Re-run: `impeccable detect --json site/*.html` · `impeccable shot http://127.0.0.1:8088/`.
