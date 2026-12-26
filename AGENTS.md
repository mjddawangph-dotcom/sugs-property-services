# Sug's Property Services agent context

Read this before touching the repo. This file is the load-bearing state. The
`docs/` files are the long form and several are older than this file.
Operational history moved out on 2026-12-23 is in
[docs/05-runbook/AGENT_CONTEXT_HISTORY.md](docs/05-runbook/AGENT_CONTEXT_HISTORY.md);
that file is background, not current state.

**Last verified: 2026-12-23 (public and local claims).** The public site,
sitemap, DNS, public social listings, creatives drop folder and local repo state
were re-checked live. Account-only facts were not reopened during this trim and
keep their earlier dates below.

## Profile

This workspace is the Gus profile. Its memory is `memory/` and its generated
snapshot is `AGENTS.local.md`; both are local to this workspace and must not be
copied into Marcus's personal profile or another client. The client-specific
rules below and the user-global rules in `~/.dsh/AGENTS.md` apply here.

## What this is

Owner-operated lawn care and property maintenance, Victorville and the High
Desert, California.

- Owner: Gustavo Lopez · (909) 582-6445
- **Public email `contact@sugspropertyservices.com`** since 2026-12-02, on every
  public marketing page and in the schema. Domain mail is **Google Workspace**
  (`MX smtp.google.com`), so the address can receive mail, but whether the
  mailbox is provisioned is unverified. The GBP account is still
  `sugspropertyservices@gmail.com`.
- Live: <https://sugspropertyservices.com/>
- Hosting: Cloudflare Pages, builds from `main`, build output dir `site`
- **The repo is public.** No secrets, home address, ID documents, or `.env`.
- `gh-pages` is a legacy branch. Do not update it.

## Browser work: seat `:10` and the client's Chrome profile

Every client-facing browser or desktop step (including Flow, the site preview and
marketing or creative production) runs in the **Gustavo Lopez Chrome profile on
the `jarvis-main-seat` seat, screen 2** (`DISPLAY=:10`). That covers Search
Console, Analytics, Ads, Business Profile, Workspace admin, Cloudflare, Meta
Business Suite and the live site. **Development work means code only** (code,
builds, tests, git), in the shell with no display. Marcus's own screen `:0.0` is
never a default; use it only when his instruction names it, for that one thing.
Every GUI command starts with `dsh-x`; a `DSHHarness` window is never a browser.

- **`Profile 3`** is the client profile, signed in as Gustavo Lopez
  (`sugspropertyservices@gmail.com`). Launch with
  `--profile-directory="Profile 3"`. Not `Default`, `Profile 1`, `Profile 5`, or
  Brave.
- On 2026-12-23 `Profile 3/Preferences` listed only the Gmail in `account_info`;
  `contact@` was in `Profile 5`. Before a `contact@` task, confirm it is
  reachable in `Profile 3`; if not, stop and report.
- Before the first click, the window's account must read Gustavo Lopez. A page
  signed in as anyone else is a stop-and-say-so, not something to repair inside
  the wrong profile.
- Chrome runs on `~/.config/google-chrome`; keep profile, cookies and windows
  intact. Close windows with `wmctrl -c`, never `pkill`.
- If `Profile 3` is renamed or removed, pick the profile whose account is
  Gustavo Lopez and correct this rule in the same session, never fall back to
  Marcus's profile.

### Which identity on which surface

The standing instruction (2026-12-13): on Drive, Workspace Admin and Cloudflare
act as **`contact@sugspropertyservices.com`**; everything else keeps the Gmail.

| Surface | Identity |
|---|---|
| Google Drive (`drive.google.com`) | `contact@` |
| Google Workspace Admin console (`admin.google.com`) | `contact@` |
| Cloudflare dashboard (`dash.cloudflare.com`) | `contact@` |
| Search Console, Analytics, Ads, Business Profile, Business Suite, Formspree, Google sign-in | `sugspropertyservices@gmail.com` |

- **Drive**: open
  `https://drive.google.com/?authuser=contact@sugspropertyservices.com`, or
  switch the Drive account chip before the first click. Verify the chip reads
  `contact@` before creating, editing, moving, sharing or deleting anything.
- **Admin console**: open
  `https://admin.google.com/?authuser=contact@sugspropertyservices.com`. A
  console that answers "you are not an administrator" means `contact@` holds no
  super-admin role: stop and report it. Never fall back to the Gmail admin, and
  never grant `contact@` admin rights without Marcus saying so.
- **Cloudflare**: `authuser` does nothing here. Sign in as the user whose login
  email is `contact@` and check the user/account menu reads `contact@`. If the
  only Cloudflare logins belong to another address, stop and say so: adding
  `contact@` as a member is an account change that needs Marcus's go-ahead.
- Do not change Chrome's Google-wide default account (`google.services.account_id`,
  currently the Gmail): it would reroute Search Console, GBP and Ads links, and
  Chrome rewrites `Preferences` on exit.
- **Unverified and first to settle:** whether `contact@` is a Cloudflare user at
  all, and whether it holds Workspace super-admin. Confirm in the member list or
  admin badge at the first task on either surface, and report before acting if
  it is not there.

## Current state (verified)

| Item | State |
|---|---|
| Site | 18 HTML files; 15 sitemap URLs, all return 200 (page count re-checked 2026-12-26). `site/app/` is `noindex` and absent from the sitemap. |
| GA4 | `G-9S905HZ28N` in every page head except the `noindex` `/app/`; the tag loads. |
| GA4 events | **None**: no `tel:` tap or form-submit event code in the site. Pageviews only. |
| Google Search Console | **Domain verified**: three `google-site-verification` TXT records live in DNS. Sitemap submission **not confirmed**. |
| Bing Webmaster | **Unverified**: no `BingSiteAuth.xml` and no verification TXT found. |
| Google Business Profile | Verified 2026-11-24 · Place ID `ChIJPQJ1OqW3VyIRKWMs3o_qEcg` |
| GBP API | Project `536180103951`; OAuth wired end to end. **Quota 0 QPM**, eligible to request access **2027-01-23**. Token authorized 2026-12-01T18:20Z as `mjddawang.ph@gmail.com` (profile manager), present in local status 2026-12-23. Calls still return 429 until quota. |
| Reviews | **Four live reviews, 5.0 average**, posted 2026-12-02; all four answered 2026-12-03 via <https://business.google.com/reviews>, public as "Response from the owner" (public listing check). The **weekly DSH task** (*Reply to new Google reviews*, Saturdays 00:00 Asia/Manila) rechecks and replies, holding negatives for Gus; `reply` needs a review ID unavailable until quota. Reply text and gotchas: `automations/gbp/review-replies.md`. Homepage `#reviews` quotes the four 5★ reviews verbatim and links Maps; added 2026-12-03 below the earlier 10+ threshold, and two reviewers share the owner's surname, so recheck. |
| Booking | **Not built.** `automations/bookings/` is empty. |
| Outreach | **Not built.** `automations/outreach/` is empty. |
| Inbound | Formspree `xzeenprg` on `/contact` delivers to **`sugspropertyservices@gmail.com`** (Workflow confirmed 2026-12-02). `contact@` is a second linked email but **PENDING verification**; repoint the Workflow after verifying. Free plan: 2/2 linked emails, 50 submissions/month. |
| Social | **Two Instagram reels live**, API-published through Composio and shared to feed, no Facebook counterpart recorded: the oregano reel <https://www.instagram.com/reel/Dg8QUqYhJXX/> and the Chihuahua reel <https://www.instagram.com/reel/DhL4KjwBs5X/>. Public profile read 2 followers and 2 posts on 2026-12-23. Earlier posts and media ids are in the history file. |
| OAuth | Consent screen **in production since 2026-12-02** (published unverified: Danger UI, 100-user cap). Branding: home, `/privacy`, authorized domain `sugspropertyservices.com`. Demo: `/app/` (`site/app/index.html`, `noindex`, absent from the sitemap) and the `SugsAppSplash` composition in `automations/video/`. |

## Hard rules

- **Never fabricate** reviews, ratings, review counts, licence numbers, insurance
  claims, founding dates, neighbourhoods, or job histories. If a field is not
  confirmed, it stays absent from the site and structured data.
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
  second screen, in the Gustavo Lopez profile (see *Browser work* above), never
  in the browser the GUI is running in. The preview serves uncommitted files,
  blocks GA4, and publishes nothing. Building, editing and testing the site
  happens in the shell, on no screen at all; the preview and every other visible
  surface stay on `:10`.

## Known traps

- Several docs still assert that Search Console is unverified and that there is
  no analytics. **They are wrong.** Trust the table above; re-check with `dig`
  before repeating any of it.
- Refresh tokens died every 7 days while the consent screen was in **Testing**.
  The app moved to **In production** on 2026-12-02, so the limit no longer
  applies, but moving it back to Testing brings the expiry back.
- The GBP CLI can only `--dry-run` until quota is granted. A live call returns
  429, the expected state, not a bug.
- Root `DEV_GUIDE.md` is only a pointer to `docs/05-runbook/DEV_GUIDE.md`. Do not
  add facts to it; it duplicated content and drifted before.
- **Business Suite menus are 2 to 3 hover levels deep.** Delete a reel via
  `… → Manage post → Delete post`; crossposts split into Facebook and Instagram
  sides and deleting one leaves the other. Delete goes to **Trash**, recoverable
  for 30 days. Use `sandbox/tools/menu_path.py`; the exact command and the
  2026-12-12 incident are in the history file.

## Connected accounts (Composio)

**Every change to these accounts goes through this gateway first, never through a
browser** (Marcus, 2026-12-15). Open the seat browser only for a field no API
exposes, and say which endpoint was tried and what it answered.

Facebook Page and Instagram are reachable through the **`gus-apps`** agent preset:
Composio MCP at `https://connect.composio.dev/mcp`, server `composio_gus`, key
reference `COMPOSIO_GUS_API_KEY` in the desktop keyring (`vault.py` label
`composio-gus-api-key`), never in this public repo. The server mounts 12
**meta-tools**: a change is always `COMPOSIO_SEARCH_TOOLS` then
`COMPOSIO_MULTI_EXECUTE_TOOL`, with `COMPOSIO_PROXY_EXECUTE` for a raw call.
`automations/composio/composio.py` wraps that in one command (`tools`, `search`,
`schema`, `exec`, `proxy`, `get`) and works in presets that do not mount the
meta-tools.

Verified 2026-12-15 with real calls:

- Facebook: Page "Sug's Property Services", id `1516483611552023`, tasks MANAGE
  and CREATE_CONTENT. `about`, `phone`, `emails`, `description` and the Page
  profile picture are writable. Personal profiles are not editable by any API.
- Instagram: `@sugspropertyservices`, BUSINESS, id `29602664312683838`, display
  name `Gustavo Lopez`. Name, bio, link and picture have **no write path** (tested;
  Meta's IG User node is `GET` only); use `automations/social/instagram-profile.md`.
  Everything else on the account is API-first.
- Writes on a client account carry platform-restriction risk: draft the call,
  state the exact field and value, and wait for a yes before it runs.

- **Facebook Page permission lost (2026-12-26):** the `facebook` connection was
  active as Gustavo Lopez, but `FACEBOOK_LIST_MANAGED_PAGES` returned no Pages
  and a photo post to Page `1516483611552023` failed with Graph API code 100
  (missing `pages_read_engagement`). Reconnect the Facebook account in Composio
  before the next Page post. Instagram `instagram_medusa-galli` still posts.

This gateway belongs to this workspace only. Marcus's own Composio is separate
(`composio` / `COMPOSIO_API_KEY`) and must not borrow these names.

Full gateway setup, verification and limits:
[automations/composio/README.md](automations/composio/README.md). Analytics
admin ids and the GA4 property:
[docs/05-runbook/ANALYTICS.md](docs/05-runbook/ANALYTICS.md).

## Posting for Gus: the creatives drop folder

When Marcus says "post the newest reel" (or asks to post for Gus without naming a
file), the source is **the newest file by mtime in**

`/home/xadmin0/Documents/sugspropertyservices/Assets/Creatives/Assets/Reels/`

a flat drop folder of finished MP4s. List it, take the latest, and check its
duration and aspect with `ffprobe` before drafting anything. The 1280x720 that
the generator has delivered is letterboxed inside a 9:16 frame; that is the
creative as delivered, not a defect to quietly fix.

### Publishing is Composio and needs a public URL

`INSTAGRAM_POST_IG_USER_MEDIA` then `INSTAGRAM_POST_IG_USER_MEDIA_PUBLISH`, both
through `automations/composio/composio.py exec`. Instagram's container API takes
media by **public URL** only; the toolkit's `video_file` and `image_file`
arguments want a Composio S3 key, and there is no route to one from here. Upload
the file to a public `https://` URL first (currently catbox, with a byte-for-byte
comparison; exact command in the history file), then create the container with
`ig_user_id` `29602664312683838`, `media_type` `REELS`, the `video_url`, `caption`
and `share_to_feed: true`. Poll its status to `FINISHED` and publish that
container id. The catbox URL is a third party and the file stays there, so the
upload is part of the post and belongs in the approval ask.

## Layout

`site/` deploy root · `docs/` business plan, SEO, runbook · `automations/` GBP
CLI, the `composio/` gateway CLI, the `social/` post-ready copy, plus the
`video/` Remotion project · `assets/` brand staging.

Unscheduled ideas and future work go in `docs/ROADMAP.md`, not in this file,
which records only verified current state.
