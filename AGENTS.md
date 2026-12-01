# Sug's Property Services — agent context

Read this before touching the repo. This file is the load-bearing state. The
`docs/` files are the long form and several of them are older than this file.

**Last verified: 2026-12-02.** Every row below was checked against a live system
(DNS, HTTP, `gbp.mjs status`, a token exchange), not copied from a doc.

## What this is

Owner-operated lawn care and property maintenance, Victorville and the High
Desert, California.

- Owner: Gustavo Lopez · (909) 582-6445 · sugspropertyservices@gmail.com
- Live: <https://sugspropertyservices.com/>
- Hosting: Cloudflare Pages, builds from `main`, build output dir `site`
- **The repo is public.** No secrets, home address, ID documents, or `.env`.
- `gh-pages` is a legacy branch. Do not update it.

## Current state (verified)

| Item | State |
|---|---|
| Site | 15 HTML files; 13 sitemap URLs; all return 200 |
| GA4 | `G-9S905HZ28N` in every page head, confirmed serving |
| GA4 events | **none** — no `tel:` tap or form-submit events. Pageviews only. |
| Google Search Console | **Domain verified** — two `google-site-verification` TXT records live in DNS. Sitemap submission **not confirmed**. |
| Bing Webmaster | **Unverified** — no `BingSiteAuth.xml` and no verification TXT found |
| Google Business Profile | Verified 2026-11-24 · Place ID `ChIJPQJ1OqW3VyIRKWMs3o_qEcg` |
| GBP API access | Project `536180103951`. OAuth wired end to end. **Quota 0 QPM.** Eligible to request access **2027-01-23**. |
| GBP OAuth token | **Dead** — expired 2026-11-30 from the 7-day Testing-mode limit. Nothing depends on it yet. |
| Reviews | None. No reviews section on the site by design until 10+ real Google reviews exist. |
| Booking | **Not built.** `automations/bookings/` is empty. |
| Outreach | **Not built.** `automations/outreach/` is empty. |
| Inbound | Formspree `xzeenprg` on `/contact` → Gmail. No CRM, no auto-reply. |
| Social | Reels ad source and final MP4 committed at `automations/video/`. No publishing API credentials, so nothing can be posted yet. |
| OAuth verification demo | Clickable surface at `/app/` (`site/app/index.html`, `noindex`, absent from the sitemap) plus a `SugsAppSplash` video in `automations/video/`. Consent screen is **still in Testing**; nothing has been published or submitted. |

## Hard rules

- **Never fabricate** reviews, ratings, review counts, licence numbers, insurance
  claims, founding dates, neighbourhoods, or job histories. If a field is not
  confirmed, it stays absent from the site and from structured data.
- Approved published prices: **$50** mow, **$150** cleanup, **$85** irrigation.
- Do not invent city-page detail. Hesperia and Apple Valley pages wait on real
  local facts from the owner.
- Commit identity comes from the workspace `.gitconfig`. Remote is SSH.

## Known traps

- Several docs still assert that Search Console is unverified and that there is
  no analytics. **They are wrong.** Trust the table above; re-check with `dig`
  before repeating any of it.
- The OAuth refresh token dies every 7 days while the consent screen sits in
  **Testing** status. Refreshing an access token does not extend it — the clock
  is on the grant. Publishing the app removes the limit.
- The GBP CLI can only `--dry-run` until quota is granted. A live call returns
  429, which is the expected state, not a bug.
- Root `DEV_GUIDE.md` is only a pointer to `docs/05-runbook/DEV_GUIDE.md`. Do
  not add facts to it; it duplicated content and drifted before.

## Layout

`site/` deploy root · `docs/` business plan, SEO, runbook · `automations/` GBP
CLI plus the `video/` Remotion project · `assets/` brand staging.

Unscheduled ideas and future work go in `docs/ROADMAP.md` — not in this file,
which records only verified current state.
