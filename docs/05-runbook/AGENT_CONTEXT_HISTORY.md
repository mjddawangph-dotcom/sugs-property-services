# Agent context history

Long-form background split out of [AGENTS.md](../../AGENTS.md) on 2026-12-23.
`AGENTS.md` is the current, load-bearing state. This file keeps dated incidents,
checks and detailed evidence that used to load on every request. It is background,
not current state: re-check a live system before acting on any detail here.

## Browser seat and Chrome profile

### The 2026-12-13 seat incident

Two sessions on 2026-12-13 opened Flow on Marcus's main screen. They ran bare
`xdotool`, which inherits `DISPLAY=:0`; the Chrome lookup matched nothing, and the
URL went into the active `DSHHarness` window, navigating his Harness app to Flow.
That is why every GUI command here starts with `dsh-x`, why a `DSHHarness` window
is never treated as a browser, and why `:0.0` is never a default.

The same instruction made the split explicit: every browser or desktop step in
this workspace goes to `jarvis-main-seat`, screen 2 (`DISPLAY=:10`). Flow is
marketing and content creation, not development. Development work means code
only (code, builds, tests, git) and runs in the shell with no display. The site
preview is the one deliberate client-facing check that stays on `:10`.

### Profile checks

- **2026-12-11:** seat `:10` Chrome was running `Profile 3` (last used, the
  client's Ads and Business Suite tabs open), so that was the profile to keep.
- **2026-12-13:** `Profile 3/Preferences` had two accounts in `account_info`:
  index 0 `sugspropertyservices@gmail.com` (Gustavo Lopez, Chrome default) and
  index 1 `contact@sugspropertyservices.com` (Gustavo Lopez). Both were signed
  in then.
- **2026-12-23:** `Profile 3/Preferences` listed only
  `sugspropertyservices@gmail.com`. `Profile 5` held
  `contact@sugspropertyservices.com`; no Chrome process was running. The standing
  identity rule is unchanged, but `contact@` must be confirmed reachable in
  `Profile 3` before relying on it there.

Other profiles: `Default` is Marcus (`mjddawang.ph@gmail.com`), `Profile 1` is
`support@sugspropertyservices.com`, and `Profile 5` is the second Gustavo Lopez
profile (`contact@` only). Brave is not the client browser. Chrome runs on the
host profile at `~/.config/google-chrome`; close windows with `wmctrl -c`, never
`pkill`.

### Identity checks and open questions

The standing rule is that Drive, Workspace Admin and Cloudflare act as
`contact@`, while Search Console, Analytics, Ads, Business Profile, Business
Suite, Formspree and Google sign-in keep the Gmail. Do not change Chrome's
Google-wide default account (`google.services.account_id`) to achieve this: it
would reroute other links, and Chrome rewrites `Preferences` on exit.

As of the 2026-12-13 checks, neither of these had been confirmed: whether
`contact@` is a Cloudflare user at all, and whether it holds Workspace
super-admin. No Cloudflare credential was in the vault and the admin console had
not been opened as `contact@`. Confirm in the member list or admin badge at the
first task on either surface, and report before acting if it is not there.

## Social posting history

### Manual Business Suite era

- **2026-12-12:** at Marcus's request, all then-live posts were deleted: the five
  Page posts (four reels plus one photo, 2026-12-05 to 2026-12-09) and the one
  Instagram reel moved to Business Suite Trash, recoverable for 30 days. No
  scheduled content was left. Nothing was live on either surface at that point.
- **First reel live 2026-12-08 06:02:** ad 4 *Three prices*
  (`automations/video/ads/out/deliverables/ad-sugs-prices-reels-1080x1920.mp4`)
  went to the Page and Instagram (`sugspropertyservices`), Public, with IG
  cross-publish on.
- Ads 5 to 7 followed on 2026-12-08 23:00, 2026-12-09 02:00 and 2026-12-09
  05:00 via Planner, *Create post* then *Bulk upload reels*. Asia/Manila was
  entered as the picker's Asia/Shanghai (same UTC+8).
- Those posts were made by hand before the Composio gateway existed. The bulk
  uploader publishes to the Facebook Page only, with no Instagram cross-publish;
  the single-reel composer (`/latest/reels_composer`) has no schedule control.
- Business Suite menus are two to three hover levels deep, and pixel-chasing them
  is a dead end. On 2026-12-12 an hour went into flyouts that reopen, close on a
  stray click, and move with every row. A published row's `⋯` does not offer
  Delete directly. Reels: `… → Manage post → Delete post`. A crossposted post
  splits into `Facebook post →` and `Instagram post →` first, each with its own
  `Manage post`; deleting one side leaves the other live. Delete sends the post
  to Trash, recoverable for 30 days, not immediate destruction.
- Use `sandbox/tools/menu_path.py` (Jarvis) instead of screenshots: launch the
  seat Chrome with `--remote-debugging-port=9222`, then

  ```bash
  menu_path.py --url-substr business.facebook.com --open-point <row ⋯ centre> \
    --path "Instagram post>Manage post>Delete reel" \
    --expect "Move post to trash"
  ```

  It hovers each level, proves the next label exists, and only then clicks the
  last one. Without the debug port it exits 2 and prints the relaunch command.

### Composio publishing era

- **2026-12-15 03:57 Manila:** the oregano sketch from the creatives drop folder
  (`Lawn_worker_eating_oregano_9eb74241.mp4`, 1280x720, 10.03 s) was published as
  the first API reel at <https://www.instagram.com/reel/Dg8QUqYhJXX/>, media id
  `18102114668450661`.
- **2026-12-21 05:33 Manila:** the Chihuahua sketch (`Man_refuses_to_mow_lawn_ee8eab11.mp4`,
  1280x720, 10.03 s) was published at
  <https://www.instagram.com/reel/DhL4KjwBs5X/>, media id `17920856715520728`.
  The caption was stored in the post.
- Both were published through the Composio API, not Business Suite, as REELS
  shared to the feed, and no Facebook counterpart was recorded.
- **2026-12-23:** the public Instagram profile read 2 followers and 2 posts. The
  creatives drop folder held the two MP4s above; the newest by mtime was the
  Chihuahua file. The 2026-12-15 check had found only the oregano file.
- The video generator delivered 1280x720. A Reel cut from it is letterboxed
  inside a 9:16 frame; that is the creative as delivered, not a defect to quietly
  fix.

## Composio account evidence

The gateway was verified on 2026-12-15 with real calls, not just connection
status.

- Facebook: Page "Sug's Property Services", id `1516483611552023`, tasks MANAGE
  and CREATE_CONTENT. `about`, `phone`, `emails`, `description` and the Page
  profile picture are writable. Personal profiles are not editable by any API.
- Instagram: `@sugspropertyservices`, BUSINESS, id `29602664312683838`, display
  name `Gustavo Lopez`; it had 1 follower and 0 media at that check. The profile
  fields are the one surface with no write path. The Composio Instagram toolkit's
  40 actions included none that edits the name, bio, link or picture, and a no-op
  `POST /29602664312683838` (`name` sent unchanged) through
  `COMPOSIO_PROXY_EXECUTE` answered `code 100 / subcode 33`, "Unsupported post
  request ... does not support this operation". Meta's IG User node is GET only,
  so the bio, display name, link and picture have to be typed in the app by a
  human; everything else on the account is API-first.
- The exact profile text to paste, with character counts, is
  `automations/social/instagram-profile.md`.
- Instagram's container API takes media by public URL only. The toolkit's
  `video_file` and `image_file` arguments want a Composio S3 key, and there was
  no route to one from here: the backend files API rejected the `ck_` consumer
  key with 401 on 2026-12-15. The public upload was therefore part of the post:

  ```bash
  curl -sS -F reqtype=fileupload \
    -F "fileToUpload=@<the mp4>" https://catbox.moe/user/api.php
  # answers https://files.catbox.moe/<id>.mp4; confirm it with a byte-for-byte cmp
  ```

  Create the container with `ig_user_id` `29602664312683838`,
  `media_type` `REELS`, the `video_url`, `caption` and `share_to_feed: true`, poll
  its status to `FINISHED`, and publish that container id. The catbox URL is a
  third party and the file stays there, so the upload is part of the post and
  belongs in the approval ask.

## Trim check, 2026-12-23

What was re-checked live for the trim:

- `site/`: 16 HTML files. The 13 sitemap URLs all returned HTTP 200. GA4
  `G-9S905HZ28N` appeared in 15 of the 16 files, every page except the noindex
  `site/app/index.html`; the gtag endpoint returned 200.
- DNS: MX `smtp.google.com`; three `google-site-verification` TXT records; no
  Bing verification TXT. `/BingSiteAuth.xml` returned 404.
- Public site: home 200; `/app/` 200 with `noindex, follow`; no explicit tel or
  form-submit GA4 event calls in the site source.
- Public social: both reel URLs returned 200; the Instagram profile read 2
  followers and 2 posts.
- Creatives drop folder: two MP4s; the newest was
  `Man_refuses_to_mow_lawn_ee8eab11.mp4`, 1280x720, h264 + aac, 10.03 s.
- Local records: `automations/gbp/gbp.mjs status` showed the GBP token present,
  authorized 2026-12-01T18:20Z. `automations/bookings/` and
  `automations/outreach/` had no content. `site/index.html` had `#reviews`.
- Chrome: `Profile 3` had only the Gmail in `account_info`; `Profile 5` had
  `contact@`; no Chrome process was running.
- Not re-opened during this trim: GBP quota or review API; the Formspree
  Workflow and pending address; the live Chrome sessions and their cookies;
  Cloudflare and Workspace roles; the scheduled review task. Those keep their
  earlier dated checks in `AGENTS.md`.
