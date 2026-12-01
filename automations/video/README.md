# Sug's Property Services — video project

Remotion (React → MP4) builds for this business. Two compositions live here:

| Composition | What it is |
|---|---|
| `SugsReel30` | the 30 s vertical ad for Facebook and Instagram Reels |
| `SugsAppSplash` | a 4 s app-splash screen for the Google OAuth verification demo |

Everything is built from the photos and facts on
[sugspropertyservices.com](https://sugspropertyservices.com/).

| Output | Spec |
|---|---|
| Canvas | 1080 × 1920 (9:16) |
| Length | 30.000 s — 900 frames @ 30 fps |
| Codec | H.264, yuv420p, CRF 18 |
| File | `out/sugs-reels-30s.mp4` |
| Cover | `out/cover.jpg` (1080 × 1920) |
| Audio | silent AAC stereo track (keeps editors and ad platforms happy); add trending audio in the Meta app |

## Structure

| Time | Scene | On screen |
|---|---|---|
| 0.0–3.5 | **Hook** | "STILL MOWING YOUR YARD IN 100°+ HEAT?" + area kicker |
| 3.5–7.5 | **Logo** | emblem draws itself on, wordmark sets, badge lands in the corner |
| 7.5–11.5 | Turn | "WE DO." — owner-operated, not a call center |
| 11.5–17.0 | Offer | one crew, the whole yard + mowing $50 / cleanup $150 / irrigation $85 |
| 17.0–21.0 | Proof | "DETAILS THAT SHOW FROM THE CURB." |
| 21.0–25.0 | Trust | on time, upfront pricing, open 7 days + service area |
| 25.0–30.0 | Ask | get your property quote · (909) 582-6445 · site |

### The hook (0.0–3.5s)

> **STILL MOWING / YOUR YARD / IN 100°+ HEAT?**

Full-bleed front-yard shot, a fast settle out of a 1.19× punch-in, three lines of
104 px weight-900 Inter masked up one after another (0.27 s apart), then a gold
rule. The question is the whole hook: it names the summer chore the viewer is
already dreading and does it in nine words, so it survives being read in under a
second while scrolling. Kicker — *Victorville · Hesperia · Apple Valley* — lands
first so the right local viewer knows in frame 1 that this is for them.

### The logo sting (3.5–7.5s)

The emblem is **inlined from the repo's `site/assets/brand/logo.svg`**
(`src/components/Logo.tsx`) rather than dropped in as an `<img>`, so it stays
vector-crisp at 420 px and can be animated:

1. the cream badge scales in on a dark forest field with a soft gold halo (0.1 s),
2. the two rings draw themselves on with a stroke sweep (0.4–1.3 s),
3. house → leaves → grasses → ground sweeps fade in, staggered (1.0–2.1 s),
4. "SUG'S / PROPERTY SERVICES" sets underneath with a gold rule (1.2–2.4 s),
5. the badge shrinks into the top-left corner and becomes the persistent brand
   bug for the rest of the reel (2.9–3.5 s).

Both sides of the sting cross-fade: the hook's last frame fades out behind it,
and the next scene's blurred backdrop fades in under it, so the two cuts are
invisible and the badge is pixel-identical at the seam.

## Why the photos sit in a band

Source photos are 1600 × 893, so a full-bleed 9:16 crop would be a 2.1× upscale
(soft). After the hook, each photo sits in a sharp 1080-px band over a blurred,
darkened field of the same image — a downscale, so it stays crisp — and the band
frees the top and bottom of the frame for type that stays clear of the Reels UI.

## Facts used — all published on the site

| Claim | Source |
|---|---|
| Owner-operated lawn care, landscaping, cleanups, irrigation | `site/index.html` meta description |
| Starting prices: $50 mow, $150 cleanup, $85 irrigation | `site/index.html` pricing section |
| (909) 582-6445 | `site/index.html` `tel:` links + LocalBusiness JSON-LD |
| Open daily 7 AM–7 PM | `site/index.html` quote box + footers |
| Victorville · Hesperia · Apple Valley | `site/index.html` `areaServed` |

No reviews, ratings, licences, insurance, or founding-year claims appear in the
ad. "100°+" is the one claim that is illustrative rather than published — it is
true of High Desert summer days (Victorville's July normal high is ~98 °F, with
record highs of 110–111 °F) but it is an ad hook, not a measured stat. Swap it in
`src/theme.ts` → `hookLines` if you'd rather say "IN THIS HEAT?".

## Edit the copy

Every word on screen lives in `src/theme.ts` (`COPY`), plus the photo map
(`PHOTOS`). Timings and the scene list are in `src/Reel.tsx` (`DURATIONS`), and
the shared geometry is in `src/layout.ts`. Animations are all pure functions of
`useCurrentFrame()`, so any frame can be rendered on its own.

```bash
npm run studio      # interactive preview at http://localhost:3000
npm run still       # one frame → out/still.png
npm run render      # full 30s → out/sugs-reels-30s.mp4
npm run mux         # add the silent AAC track, picture untouched
npm run typecheck
```

First render downloads a 102 MB headless Chromium into `node_modules/.remotion/`.
If `npm install` fails with `EROFS … _cacache`, `~/.npm` is read-only in this
shell — prefix with `npm_config_cache=/tmp/remotion-npm-cache`.

## Logo files

- `site/assets/brand/logo.svg` — the original in the repo (source of truth).
- `src/components/Logo.tsx` — the same artwork inlined, with `draw` (0→1) driving
  the stroke sweep and the staggered fill groups.
- `public/brand/logo.svg` — a copy kept beside the render for reference; it is no
  longer referenced by the composition, so the on-screen mark is always the
  inline vector.

## Audio

The render is silent on purpose: no track here is licensed, and Meta lets you add
trending or licensed audio to a muted upload, which also helps distribution.
`npm run mux` puts a silent AAC stereo track on the file so editing tools don't
warn about missing audio; the picture is copied untouched.

To bake in a track you own, drop it in `public/` and pass
`--audio=public/track.mp3` to `remotion render` (or add `<Audio>` in
`src/Reel.tsx`) and skip the mux step.

## App splash composition — OAuth verification demo

A second composition lives in this project: `SugsAppSplash`, **4.0 s at
1080×1920, 30 fps**. The emblem draws itself on, the wordmark sets underneath,
and "Coming soon" arrives last. `src/AppSplash.tsx`.

It exists so there is a visible product surface for Google's sensitive-scope
verification of the GBP OAuth client. It is **not** a shipping app: Remotion
renders a video, not a runnable application. If a reviewer needs a clickable
surface, that is a separate one-file HTML page.

```bash
npm run still:app     # one frame → out/app-splash.png
npm run render:app    # 4 s → out/app-splash.mp4
```

`out/` is gitignored, but `out/app-splash.mp4` and its still are committed
explicitly, the same way the reel's final render is.

## Upload notes

- Upload `out/sugs-reels-30s.mp4` as a **Reel**; keep "Original audio" or add
  audio in the app.
- All type sits between y≈110 and y≈1600, clear of the Reels caption, profile,
  and action-button overlays.
- Caption copy is in [`post-copy.md`](post-copy.md).
