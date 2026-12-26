# VSL 2 — Sug's Property Services (EffectCraft build)

Built from Marcus's VSL script, in **EffectCraft** (no Remotion), voiced with
Deepgram Aura-2 `apollo`, photography passed through **PhotoCraft** as 2200×1238
graded plates. This is the EffectCraft comparison cut — a different film from the
Remotion VSL in `VSL.md`, not a rebuild of it.

| Output | Spec |
|---|---|
| Canvas | 1920 × 1080, 30 fps |
| Length | 86.0 s (2580 frames) |
| Voice | Deepgram Aura-2 `apollo`, 14 clips, speed 1.06, silence-trimmed |
| Music | "Down the River" — Alejandro Magaña (A.M.), Mixkit free licence, bed at −20 dB |
| File | `out/deliverables/vsl-sugs-effectcraft-1920x1080.mp4` |

## Promise

*Your yard gets handled by a crew that shows up on time, at a price you agreed to
before anyone unloads a tool.*

## What changed from the Remotion VSL

- **The brand name is spoken correctly.** The old cut's TTS read "Sug's" as
  *Suds*; the new one is `aura-2-apollo-en`, whose read transcribes as "Suggs".
  Verified by transcribing the generated audio, not by hope.
- Dark ink ground (`#0B120E`) and a terracotta rule (`#C4603A`) instead of the
  cream/gold boards. Typeset in **Inter** — the site's own typeface.
- Every still is a PhotoCraft plate: 16:9 cropped, resampled to 2200 px with
  Lanczos, warm curves, vibrance, smart sharpen. The film never upscales at
  render time.
- Cuts carry: each photo slides in over the previous one with a terracotta bar on
  the leading edge. No dissolves anywhere.

## Beats

| Frames | What the viewer sees | On-screen text |
|---|---|---|
| 0–40 | overgrown yard, fast push-in | "Tired of landscapers who don't show up?" |
| 40–250 | whip to the clean cactus front yard | — |
| 116–352 | clean yard, slow push; the three cities | "Victorville · Hesperia · Apple Valley" |
| 250–352 | carry to the palm driveway | "No surprise fees." |
| 352–688 | foxtails, then the leaking sprinkler | "High Desert heat + missed weeks = a yard out of control." |
| 688–962 | sprinkler push-in, then the overgrown crop | "One broken sprinkler." / "Nobody has time for that." |
| 962–1239 | mowed lawn with palms | "Show up on time." / "Every detail." |
| 1239–1461 | pan: gravel beds → side-yard cactus | "Mowing from $50 / cut" · "Cleanups from $150 / visit" · "Irrigation from $85 / visit" |
| 1461–1709 | the cactus front yard returns | "Agreed before we unload a tool." |
| 1709–2039 | shaded backyard gravel, three review cards | "★★★★★ Rated 5/5 by High Desert homeowners" |
| 2039–2323 | the site's real quote form, typed and submitted | "Get your free quote at sugspropertyservices.com or call (909) 582-6445" |
| 2323–2540 | the clean front yard, the number huge | "(909) 582-6445" |
| 2540–2580 | ink lockup | wordmark · URL · number |

## Facts, all published

Mowing from $50, cleanups from $150, irrigation from $85; (909) 582-6445;
Victorville, Hesperia, Apple Valley; four 5★ Google reviews. The three quoted on
screen are verbatim from the public listing — Emylou Dawang, Maita Dawang and
Katherine Montana — shortened only by ending the quote, never reworded. The form
is the site's own: Name, Phone, Email, Property address, Service needed,
"Request my quote". Demo data only (`1841 Palm Ave, Victorville` is fictional).

## Not in it

No licence, insurance, founding year, job count, customer count or invented
testimonial. No generated image stands in for finished work: the three dramatised
"before" pictures are the hook and the problem, and every shot of finished
property is the client's own photograph.

## Delivered

| File | Spec |
|---|---|
| `out/deliverables/vsl-sugs-effectcraft-1920x1080.mp4` | H.264 + AAC 192k, 86.700 s, 1920×1080, 30 fps, 97.9 MB, 9.0 Mbps |
| `out/deliverables/vsl-sugs-effectcraft-cover.jpg` | frame at 79.6 s — the number over the clean cactus yard |

Source lives outside the repo, in the EffectCraft agent folder:
`~/Documents/ArtCraft/Agents/EffectCraft/vsl2/` — `vsl2.ecproj` (the project,
133 layers) and `build.jsx` (the script that assembles it, so every change is
reproducible). Plates: `~/Documents/ArtCraft/Agents/PhotoCraft/vsl2/plates/`.

## Checked, not assumed (2026-12-11)

| Measure | Value | How |
|---|---|---|
| Duration | 86.700 s | `ffprobe` |
| Picture | 1920×1080 H.264, 30/1 fps | `ffprobe` |
| Sound | AAC 48 kHz stereo, −15.6 LUFS, −1.5 dBTP | `loudnorm` two-pass on the master |
| Render | 2600/2600 frames, 24 min, 1.81 fps | EffectCraft render log |
| Brand name | transcribes as "Suggs", not "Suds" | Deepgram Nova-3 on the generated clip |
| Price / number | "$50 a cut", "(909) 582-6445" both transcribe correctly | same |
| Picture-to-voice sync | every cut sits on the frame its line starts | measured from the clip durations, not typed in |

**Open for the ear, not the eye:** Aura reads the possessive as a hard *g*.
It transcribes as "Suggs" and no longer as "Suds", but whether it sounds like
the owner saying it is a judgement only Gus can make by listening.
