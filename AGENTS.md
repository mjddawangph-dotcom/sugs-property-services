# Sug's Property Services — agent context

Read this before touching the repo. This file is the load-bearing state. The
`docs/` files are the long form and several of them are older than this file.

**Last verified: 2026-12-02.** Every row below was checked against a live system
(DNS, HTTP, `gbp.mjs status`, a token exchange), not copied from a doc.

## What this is

Owner-operated lawn care and property maintenance, Victorville and the High
Desert, California.

- Owner: Gustavo Lopez · (909) 582-6445
- **Public email `contact@sugspropertyservices.com`** since 2026-12-02, on every
  page and in the schema. Domain mail is **Google Workspace** (`MX
  smtp.google.com`), so that address can receive mail — but whether the mailbox
  was actually provisioned is unverified. The GBP account is still
  `sugspropertyservices@gmail.com`.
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
| GBP OAuth token | **Live and durable** — authorized 2026-12-01T18:20Z as `mjddawang.ph@gmail.com` (confirmed a profile manager). Calls still return 429 until quota is granted; that is the only remaining API dependency. |
| Reviews | **4 live reviews, 5.0 average**, all posted 2026-12-02. **All four answered 2026-12-03** via <https://business.google.com/reviews>, shown publicly as "Response from the owner" (checked on the public listing, not the API — `reviews` still 429s). Text and the posting gotchas in `automations/gbp/review-replies.md`; a **weekly DSH task** (*Reply to new Google reviews*, Saturdays 00:00 Asia/Manila) re-checks it and posts replies, holding negative ones for Gus. The `reply` command needs a review ID the API cannot return until quota. **The homepage now carries a reviews section** (`#reviews`, added 2026-12-03 at the owner's instruction): the four 5★ reviews quoted verbatim, cloned into a marquee, and linked to the Maps place. That publishes below the earlier "wait for 10+ reviews" threshold, and two reviewers share the owner's surname — re-check the section as real reviews accumulate. |
| Booking | **Not built.** `automations/bookings/` is empty. |
| Outreach | **Not built.** `automations/outreach/` is empty. |
| Inbound | Formspree `xzeenprg` on `/contact` → **`sugspropertyservices@gmail.com`**, confirmed in the form's Workflow on 2026-12-02. `contact@sugspropertyservices.com` was added as a second linked email but is **PENDING verification**; the form still delivers to the Gmail until it is verified *and* the Workflow email action is repointed. Free plan: 2/2 linked emails, 50 submissions/month. |
| Social | Reels ad source and final MP4 committed at `automations/video/`. No publishing API credentials, so nothing can be posted yet. |
| OAuth consent screen | **In production since 2026-12-02** (published unverified: Danger UI and a hard 100-user cap apply). Branding set: home `https://sugspropertyservices.com/`, privacy `/privacy`, authorized domain `sugspropertyservices.com`. Demo surface at `/app/`. |
| OAuth verification demo | Clickable surface at `/app/` (`site/app/index.html`, `noindex`, absent from the sitemap) plus a `SugsAppSplash` video in `automations/video/`. |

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
- Refresh tokens died every 7 days while the consent screen was in **Testing**
  status, and refreshing an access token never extended that clock. The app moved
  to **In production** on 2026-12-02, so the limit no longer applies — but if it
  is ever moved back to Testing, the 7-day expiry returns.
- The GBP CLI can only `--dry-run` until quota is granted. A live call returns
  429, which is the expected state, not a bug.
- Root `DEV_GUIDE.md` is only a pointer to `docs/05-runbook/DEV_GUIDE.md`. Do
  not add facts to it; it duplicated content and drifted before.

## Layout

`site/` deploy root · `docs/` business plan, SEO, runbook · `automations/` GBP
CLI plus the `video/` Remotion project · `assets/` brand staging.

Unscheduled ideas and future work go in `docs/ROADMAP.md` — not in this file,
which records only verified current state.
