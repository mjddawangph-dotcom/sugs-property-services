# Credits — three ads for Sug's Property Services

Every asset below is either the client's own, licensed for commercial use, or (for
ads 5–7 only) a generated picture that carries Meta's AI label on the post.
Nothing stock beyond the licensed list.

## Music and sound

| Use | Asset | Licence |
|---|---|---|
| Bed, all three ads | "Down the River" — Alejandro Magaña (A. M.), Mixkit | [Mixkit Music Free](https://mixkit.co/license/#musicFree) |
| Plate carries | "Paper quick slice" (mixkit-2384) | [Mixkit SFX Free](https://mixkit.co/license/#sfxFree) |
| Plate carries / lift-off | "Paper slide" (mixkit-1530) | [Mixkit SFX Free](https://mixkit.co/license/#sfxFree) |

Files: `public/music/bed.mp3`, `public/sfx/*.wav` (fetched, not committed).

## Pictures

All from the client's own site (`site/images/`), copied into `public/photos/`:

- `front-lawn-palms.webp` — front lawn with palms and garage
- `lawn-palm-maintenance.webp` — mown lawn beside a stucco home
- `front-yard-cactus.webp` — front yard, cactus bed, block edge
- `side-walkway-planters.webp` — side walkway and planters
- `backyard-gravel-tree.webp` — backyard, gravel and shade tree
- `side-yard-cactus.webp` — side yard, gravel and cactus
- `owner-portrait.webp` — Gustavo Lopez, owner (the site's own portrait)

## Marks and type

- Emblem: `site/assets/brand/logo.svg` (the client's mark), used in every end card.
- Face: Inter (kit-shipped, SIL Open Font License); the site's own
  `inter-latin.woff2` is the same face. For caption burn-in (2026-12-13) the
  static TTFs `Inter-Regular/SemiBold/Bold.ttf` are in `public/fonts/`, from the
  Inter v4.1 release ([SIL OFL 1.1](https://github.com/rsms/inter/blob/master/LICENSE.txt)).

## Generated hook pictures — ads 5–7 only

| Use | Asset | Terms |
|---|---|---|
| Hook picture, ads 5, 6, 7 | `public/hooks/hook-back-pain-heat.webp`, `hook-overgrown-yard.webp`, `hook-broken-mower.webp` — Recraft `recraft-v4.1-flash-v2` via OpenRouter, $0.007 each | Recraft/OpenRouter terms; **post must carry Meta's AI label** (see `AD.md`, Publishing rules) |

They are the dramatised problem only, never the work, a customer or a result.

## Captions and foley (2026-12-13)

- Captions: `scripts/captions.mjs` → ASS, burned with libass/ffmpeg; font Inter.
- Foley: `scripts/foley.mjs` — the yard sounds are **recorded**, not licensed, and
  land in `public/sfx/foley-*.wav` with `src/foley.ts`. None recorded yet.

## Build

Cinetic kit (MIT) on Remotion 4.0.545. Source: `src/films/{fifty,foxtails,owner}`.

---

# The VSL (see `VSL.md`)

Same music and sound beds as the ads above, plus:

| Use | Asset | Licence |
|---|---|---|
| Voiceover, 14 clips | Deepgram Aura-2 `aura-2-orpheus-en`, generated 2026-12-11 | Deepgram commercial terms (the account's own key) |
| Hook and problem pictures | 3 generated stills, Recraft `recraft-v4.1-flash-v2` via OpenRouter — $0.021 total | Recraft/OpenRouter terms |

The three generated pictures are the dramatised *before* only:
`public/vsl/vsl-overgrown-yard.webp`, `vsl-foxtails.webp`, `vsl-sprinkler.webp`.
Every shot of finished work in the VSL is the client's own photograph from
`site/images/`, and the emblem is `site/assets/brand/logo.svg`. The quote form
shown in the CTA is a rebuild of `site/index.html#quote` (same labels, service
list, button and success line), filled with demo data only.

# VSL 2 — the EffectCraft cut (see `VSL2.md`)

| Use | Asset | Licence |
|---|---|---|
| Voiceover, 14 clips | Deepgram Aura-2 `aura-2-apollo-en`, speed 1.06, silence-trimmed, generated 2026-12-11 | Deepgram commercial terms (the account's own key) |
| Music bed | "Down the River" — Alejandro Magaña (A. M.), Mixkit | [Mixkit Music Free](https://mixkit.co/license/#musicFree) |
| Pictures | the client's own site photographs **and** the three Recraft stills already paid for in the first VSL — **no new image spend** | Recraft/OpenRouter terms |
| Type | Inter (SIL Open Font License), the site's own face | bundled with EffectCraft |

Built in **EffectCraft 0.26.0** (`vsl2.ecproj`, `build.jsx`), with the stills
graded and resampled in **PhotoCraft**. No Remotion: 133 layers, 2600 frames,
H.264 + AAC at 1920×1080 / 30 fps.

Plates made in PhotoCraft: 9 stills, each cropped to 16:9, resampled to
2200×1238 with Lanczos, warm curves, vibrance +18 / saturation −4, Smart Sharpen
62 @ 0.9. The three Recraft "before" pictures are the dramatised hook and problem
only; every shot of finished work is the client's own photograph.
