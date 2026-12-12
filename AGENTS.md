# Sug's Property Services agent context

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
  smtp.google.com`), so that address can receive mail, but whether the mailbox
  was actually provisioned is unverified. The GBP account is still
  `sugspropertyservices@gmail.com`.
- Live: <https://sugspropertyservices.com/>
- Hosting: Cloudflare Pages, builds from `main`, build output dir `site`
- **The repo is public.** No secrets, home address, ID documents, or `.env`.
- `gh-pages` is a legacy branch. Do not update it.

## Browser work: the client's Chrome profile, always

Every **client-facing** browser step for this client (Search Console, Analytics,
Ads, Business Profile, Workspace admin, Cloudflare, Meta Business Suite, the live
site) runs in the **Gustavo Lopez Chrome profile on the `jarvis-main-seat` seat,
screen 2** (`DISPLAY=:10`). No other profile, no other browser, no other screen.

**Development work is not done on that seat.** Code, builds, tests, local servers,
git and the editor run on **Marcus's main seat, `:0.0`** (2026-12-13). `:10` is
for the client's marketing and management surfaces only.

- Identify it: Chrome **`Profile 3`**, signed in as **Gustavo Lopez**
  (`sugspropertyservices@gmail.com`, with `contact@sugspropertyservices.com`
  also added). Launch explicitly with `--profile-directory="Profile 3"`.
- Not `Default` (Marcus's account), not `Profile 1`
  (`support@sugspropertyservices.com`), not `Profile 5` (the second Gustavo
  Lopez profile, `contact@` only), not Brave. The host display `:0.0` is Marcus's
  dev desk, so client surfaces do not open there.
- Check before the first click of a task: the window's account must read
  Gustavo Lopez. A page signed in as anyone else is a stop-and-say-so, not
  something to repair by switching accounts inside the wrong profile.
- Chrome runs on the host profile (`~/.config/google-chrome`); keep profile,
  cookies and windows intact. Close windows with `wmctrl -c`, never `pkill`.
- If `Profile 3` is ever renamed or removed, pick the profile whose account is
  Gustavo Lopez and correct this rule in the same session, never fall back to
  Marcus's profile.

_Checked 2026-12-11: seat `:10` Chrome was running `Profile 3` (last used, the
client's Ads and Business Suite tabs open), so this is the profile to keep._

### Which identity on which surface

Inside `Profile 3` **both** client accounts are signed in. Marcus's standing
instruction (2026-12-13): Drive, the Workspace Admin console and Cloudflare act
as **`contact@sugspropertyservices.com`**. Everything else keeps the Gmail.

| Surface | Identity |
|---|---|
| Google Drive (`drive.google.com`) | `contact@` |
| Google Workspace Admin console (`admin.google.com`) | `contact@` |
| Cloudflare dashboard (`dash.cloudflare.com`) | `contact@` |
| Search Console, Analytics, Ads, Business Profile, Business Suite, Formspree, Google sign-in | `sugspropertyservices@gmail.com` |

- **Drive**: open
  `https://drive.google.com/?authuser=contact@sugspropertyservices.com`, or
  switch the Drive account chip before the first click. `authuser` takes the
  address itself, so no index guesswork. Verify the chip reads `contact@` before
  creating, editing, moving, sharing or deleting anything.
- **Admin console**: open
  `https://admin.google.com/?authuser=contact@sugspropertyservices.com`. A
  console that answers "you are not an administrator" means `contact@` holds no
  super-admin role: stop and report it. Never fall back to the Gmail admin to
  get the job done, and never grant `contact@` admin rights to satisfy the rule
  without Marcus saying so: that is a change to the client's Workspace.
- **Cloudflare**: not a Google product, so `authuser` does nothing here. Sign
  in at `dash.cloudflare.com` as the user whose login email is `contact@` and
  check the user/account menu reads `contact@`. If the only Cloudflare logins
  belong to another address, stop and say so: adding `contact@` as a member is
  an account change that needs Marcus's go-ahead.
- Do not change Chrome's Google-wide default account (`google.services
  .account_id`, currently the Gmail) to achieve any of this: it would re-route
  Search Console, GBP and Ads links too, and Chrome rewrites `Preferences` on
  exit so the edit would be lost anyway. The rule plus the `authuser` URL is the
  durable form.

_Checked 2026-12-13 against `Profile 3/Preferences`: `account_info` holds exactly
two accounts: index 0 `sugspropertyservices@gmail.com` (Gustavo Lopez, Chrome's
default) and index 1 `contact@sugspropertyservices.com` (Gustavo Lopez). Both
signed in, so `contact@` is reachable on the Google surfaces today._

_**Unverified, and the first thing to settle:** whether `contact@` is a
Cloudflare user at all, and whether it holds Workspace super-admin. Neither has
been checked: no Cloudflare credential is in the vault and the admin console has
not been opened as `contact@`. Confirm in the member list / admin badge at the
first task on either surface, and report before acting if it is not there._

## Current state (verified)

| Item | State |
|---|---|
| Site | 15 HTML files; 13 sitemap URLs; all return 200 |
| GA4 | `G-9S905HZ28N` in every page head, confirmed serving |
| GA4 events | **none**: no `tel:` tap or form-submit events. Pageviews only. |
| Google Search Console | **Domain verified**: two `google-site-verification` TXT records live in DNS. Sitemap submission **not confirmed**. |
| Bing Webmaster | **Unverified**: no `BingSiteAuth.xml` and no verification TXT found |
| Google Business Profile | Verified 2026-11-24 · Place ID `ChIJPQJ1OqW3VyIRKWMs3o_qEcg` |
| GBP API access | Project `536180103951`. OAuth wired end to end. **Quota 0 QPM.** Eligible to request access **2027-01-23**. |
| GBP OAuth token | **Live and durable**: authorized 2026-12-01T18:20Z as `mjddawang.ph@gmail.com` (confirmed a profile manager). Calls still return 429 until quota is granted; that is the only remaining API dependency. |
| Reviews | **4 live reviews, 5.0 average**, all posted 2026-12-02. **All four answered 2026-12-03** via <https://business.google.com/reviews>, shown publicly as "Response from the owner" (checked on the public listing, not the API, where `reviews` still 429s). Text and the posting gotchas in `automations/gbp/review-replies.md`; a **weekly DSH task** (*Reply to new Google reviews*, Saturdays 00:00 Asia/Manila) re-checks it and posts replies, holding negative ones for Gus. The `reply` command needs a review ID the API cannot return until quota. **The homepage now carries a reviews section** (`#reviews`, added 2026-12-03 at the owner's instruction): the four 5★ reviews quoted verbatim, cloned into a marquee, and linked to the Maps place. That publishes below the earlier "wait for 10+ reviews" threshold, and two reviewers share the owner's surname, so re-check the section as real reviews accumulate. |
| Booking | **Not built.** `automations/bookings/` is empty. |
| Outreach | **Not built.** `automations/outreach/` is empty. |
| Inbound | Formspree `xzeenprg` on `/contact` → **`sugspropertyservices@gmail.com`**, confirmed in the form's Workflow on 2026-12-02. `contact@sugspropertyservices.com` was added as a second linked email but is **PENDING verification**; the form still delivers to the Gmail until it is verified *and* the Workflow email action is repointed. Free plan: 2/2 linked emails, 50 submissions/month. |
| Social | **All posts deleted 2026-12-12** at Marcus's request: the five Page posts (four reels + one photo, 2026-12-05 → 2026-12-09) and the one Instagram reel were moved to **Trash** in Business Suite, recoverable there for 30 days, and no scheduled content was left. Nothing is live on either surface; re-check both lists before any republish. History: **first reel live 2026-12-08 06:02**: ad 4 *Three prices* (`automations/video/ads/out/deliverables/ad-sugs-prices-reels-1080x1920.mp4`) went to the Page **and** Instagram (`sugspropertyservices`), Public, IG cross-publish on; three more (ads 5–7) followed on 2026-12-08 23:00 / 2026-12-09 02:00 / 2026-12-09 05:00 via Planner → *Create post ▾ → Bulk upload reels* (Asia/Manila entered as the picker's **Asia/Shanghai**, same UTC+8). Posted by hand in Business Suite, with no publishing API credentials, so every post stays manual, in the Gustavo Lopez profile (see *Browser work*). The bulk uploader publishes to the **Facebook Page only, with no Instagram cross-publish**; the single-reel composer (`/latest/reels_composer`) has **no** schedule control. |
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

## Website editing: local first

- **Never commit, push, or deploy on your own initiative.** Every change to
  `site/` stays in the working tree until Gus explicitly says to commit and
  push in that conversation. Cloudflare Pages builds from `main`, so a push is
  a publish.
- Preview edits with the **Preview site** button beside the composer mode chips.
  It opens the working tree's `site/` folder on loopback, in Chrome on the
  second screen, in the Gustavo Lopez profile (see *Browser work* above),
  never in the browser the GUI is running in. The preview serves uncommitted
  files, blocks GA4, and publishes nothing. **This is the one deliberate overlap
  with the dev rule**: the preview is a client-facing check in the client's own
  browser so it stays on `:10`; building, editing and testing the site still
  happens on `:0.0`.

## Known traps

- Several docs still assert that Search Console is unverified and that there is
  no analytics. **They are wrong.** Trust the table above; re-check with `dig`
  before repeating any of it.
- Refresh tokens died every 7 days while the consent screen was in **Testing**
  status, and refreshing an access token never extended that clock. The app moved
  to **In production** on 2026-12-02, so the limit no longer applies, but if it
  is ever moved back to Testing, the 7-day expiry returns.
- The GBP CLI can only `--dry-run` until quota is granted. A live call returns
  429, which is the expected state, not a bug.
- Root `DEV_GUIDE.md` is only a pointer to `docs/05-runbook/DEV_GUIDE.md`. Do
  not add facts to it; it duplicated content and drifted before.
- **Business Suite menus are 2–3 hover levels deep, and pixel-chasing them is a
  dead end** (2026-12-12: an hour went into flyouts that reopen, close on a
  stray click, and move with every row). A published row's `⋯` does not offer
  Delete directly. Reels: `… → Manage post → Delete post`. A crossposted post
  splits into `Facebook post →` and `Instagram post →` first, each with its own
  `Manage post`; deleting one side leaves the other live. Delete sends the post
  to **Trash**, recoverable for 30 days, not immediate destruction, and worth
  saying when the owner asks for a delete.
  Use `sandbox/tools/menu_path.py` (Jarvis) for this instead of screenshots:
  launch the seat Chrome with `--remote-debugging-port=9222`, then
  `menu_path.py --url-substr business.facebook.com --open-point <row ⋯ centre>
  --path "Instagram post>Manage post>Delete reel" --expect "Move post to trash"`.
  It hovers each level, proves the next label exists, and only then clicks the
  last one. Without the debug port it exits 2 and prints the relaunch command.

## Layout

`site/` deploy root · `docs/` business plan, SEO, runbook · `automations/` GBP
CLI plus the `video/` Remotion project · `assets/` brand staging.

Unscheduled ideas and future work go in `docs/ROADMAP.md`, not in this file,
which records only verified current state.
