# Reel quality plan — editing, hooks, motion, sound

**Date:** 2026-12-13 · **Owner:** Marcus · **Builds on:**
[reel craft review](2026-12-13-reel-craft-review.md) and
[cinetic audit](2026-12-13-cinetic-audit.md).
**Decisions already taken:** keep photoreal AI hooks but **label every post as AI**;
use cinetic as the technique library and finish gate; focus on editing, hooks and
motion graphics; meme hooks are coming.

This is the working brief for the next four reels. Every rule has a number so it can
be checked on the rendered file, not argued about.

---

## 0. The one-line target

A reel should feel like **a person showing you a job**, not a brand presenting a
poster: a voice in the first second, a cut in the first half-second, real grass
moving, and a last frame you could watch again.

---

## 1. Editing — the cut is the content

| Rule | Number | Why |
|---|---|---|
| Frame 0 is already an event | picture moving **inside** the frame + text set by frame 3 | a push-in on a still is a slideshow |
| First cut | by **0.4–0.6 s**, a second by 1.2 s, a third by 2.0 s | three cuts by 2 s is the retention floor |
| Beat length | **0.6–1.6 s**; never a beat over 2.2 s | cinetic: a new beat every 0.8–2.2 s |
| No two beats the same length | vary ±20 % | equal beats read as a template |
| Cut on an event | action (blade into grass, hand on gate), a whip, or a sound transient | a cut with nothing on it is a blink |
| Voice leads the picture | voice starts **6 frames (0.2 s) before** its picture (J-cut) | speech pulls the cut; the reverse feels late |
| Holds | max **1.2 s**, with subject motion inside, never a frozen frame | the dead hold is the tell |
| End | last frame **is** the first frame (loop) or a hard cut on the last word | the logo card costs 17–22 % of the reel |
| Contact block | 0.8 s max, over the picture, as a lower third | the URL card is a still for the feed, not the film |
| Speed | 0.5× → 2× ramp on one action beat per reel | a ramp is an edit, not an effect |

**Delete from the template:** the 2.5 s end card, the "lift" transition at 3.2 s,
the 13 % push-in, and the three plate carries at identical intervals.

---

## 2. Hooks — a bank, not a line

A hook has three parts that must land in order: **picture (0–0.5 s), line (0.3–1.5 s),
promise (1.5–3 s)**. One sentence, spoken, captioned, under 12 words.

### Hook families (write 3 lines per family, keep the bank at 24)

| Family | Example line | Picture it needs | Sound |
|---|---|---|---|
| Pain question | "Your mower's been sitting since June." | mower under a tarp, tall grass | owner voice |
| Price | "$50. Mow, edge, blow. That's the whole thing." | mower pass + edger cut | voice + mower |
| Local | "It's 104 in Victorville. The mower's already running." | heat shimmer, sweat, thermometer | voice + cicadas |
| Owner | "I'm Gustavo. I mow lawns here. That's the whole company." | owner to camera, truck behind | voice, no music |
| Before/after | "Same corner. Saturday morning." | paired same-angle shots | whoosh on the cut only |
| Comment bait | "Rate this yard 1–10." | the finished lawn, slow orbit | voice |
| **Meme: POV** | "POV: the HOA letter says 'maintain your front yard'." | pan from letter to the weeds | trending or comic sting |
| **Meme: Nobody** | "Nobody: … my neighbour's foxtails: 🌾" | push through waist-high foxtails | sting |
| **Meme: tell me without telling me** | "Tell me you're in the High Desert without telling me." | cracked dirt, cactus, sun-bleached fence | sting |
| **Meme: expectation vs reality** | "Expectation: a $50 mow. Reality: this." | two panels, same yard | hard cut |
| **Meme: rating** | "Rating my neighbour's lawn. 2/10." | slow pan, scorecard overlay | voice |
| **Meme: reaction** | "Me, when the mower starts first pull." | owner's real reaction, 1 s | sting |

### Meme grammar — the rules that make it read in 0.3 s

1. **Two lines max, 2–4 words each**, 96–140 px, centred, top third or lower third —
   never across the face or the Reels rail.
2. **High contrast, hard edge:** cream `#FAF6EC` on forest `#22382F` stroke 8 px, or
   white on black 10 px. No soft shadow, no gradient.
3. **Text already on at frame 0**, no typing, no fade. The joke is the first frame.
4. **The cut is the punchline:** land the reaction/pan on the beat drop or a hard cut
   at 0.8–1.2 s, not after a build.
5. **No logo, no brand bug, no gold rule** in the first 3 s. Meme hooks borrow
   credibility from looking native, and the brand bug is what breaks it.
6. **Own footage, own joke.** Do not lift movie stills or viral images — rights
   exposure plus it reads as stolen. Build the meme from Gus's footage with the
   text convention doing the work.
7. **Sound:** a trending sound only if it can be attached in the composer at post
   time; otherwise bake a licensed sting and keep the file self-contained. *Unverified:
   whether Business Suite's bulk reel uploader can attach library audio — check before
   scheduling a trend-audio hook; the single-reel composer is the fallback.*
8. **AI label:** a meme over real footage needs no label. A meme over a generated
   image does — and per the decision, every AI post gets labelled, including these.

### Hook tests (the copy that decides)

- Say it out loud in one breath. If it needs two, cut it.
- Read it in 0.8 s; if the last word is a surprise, it is a hook; if it is the point,
  it is a caption.
- The first frame must make sense with the sound off **and** the first second must
  make sense with the text off.
- Never a question the viewer can answer "no" to in the first second.

---

## 3. Motion graphics — use the library, fix the curves

The gate found **0 of 192 library pieces** used, **8–14 pops**, **1–3 dead stops**,
**4–8 stepping frames** and **tails of 17–91 frames** where good motion is 9–10.
That is the whole "flat" feeling in one line: arrivals settle for up to three
seconds, and ten frames a reel pop.

| Job | Piece (cinetic library) | Note |
|---|---|---|
| photo → photo join | `VelocityCut` (11 f), `WhipGate` (22 f), `DiveInto` (20 f) | carry the subject, no cross-fade |
| hook word in | `ScaleJump` (30 f), `WeightLine` (40 f), `InkLine` (45 f) | one scale jump per reel |
| price/number | `RollType` (30 f) | whole digits, no bounce |
| detail → full frame | `ChipBloom` (7 f) | the detail the hook names |
| photo bands / reveal | `SliceShift` (40 f) | hairline-led, brand edge |
| ending | `FrameCollapse` (31 f) or hard cut to frame 0 | no static card |
| texture | none | no grain on flat ground; no glow |

**Curve rules:** entrance 9–10 frame tail, exit 6–8; no overshoot except one price
landing; no stepped pixels at 30 fps; two planes moving at different rates in every
photo beat (subject + background), one light direction.

**Brand in details, not as the ground:** the gold hairline rides the joining edge, the
emblem appears as a 120 px watermark from 3 s, the palette lives in the type and the
line — the frames themselves are Gus's photographs and footage. This resolves the
cinetic "house palette" tell without dropping the client's brand.

---

## 4. Sound — the fastest quality win

| Layer | What | Level |
|---|---|---|
| Voice | Gus, phone voice memo, one take per line, close, no music under the first line | −3 dB under the bed at its peak, ducked 6 dB |
| Foley | mower start, mower pass, edger scrape, blower, secateurs, gate latch — `foley.mjs plan` lists the 8, `ingest` trims and normalises them | −12 to −18 dB, transient on the frame |
| Bed | one licensed track per reel, **different track per reel**, no Mixkit default | −18 to −22 LUFS under voice |
| Mix | voice forward, bed −6 dB under it, foley −12; master −16 LUFS / −1.5 dBTP | measured with `ebur128` |
| Silence | one 6–10 frame gap before the promise line | the cheapest emphasis there is |

**Never again:** paper-slice SFX on grass; the same bed across four reels; a music-led
open with no voice. Emplifi's 10,110-Reel study: speech in the first 3 s ≈ +25 %
ten-second retention versus music/silence.

---

## 5. Captions — installed, not promised

Word-by-word, 2–3 words a line, max two lines, 64–92 px, cream with an 8 px forest
stroke, sitting above the bottom 20 %; each word on **1 frame before** its onset
(the eye leads the ear). No black caption box, no full sentence, no emoji.

Built 2026-12-13: `scripts/captions.mjs` reads the Deepgram word JSON, the VSL's
`voTiming.ts`, or a plain line with a start and duration, groups 2–3 words a line,
writes ASS in the brand type and burns it with ffmpeg/libass. It refuses an ASS
file built for another frame size and writes check frames for the safe band. One
implementation, in the repo — verified on the VSL (81 lines, 59 px at 1080p) and on
a 1080×1920 still (106 px, cream on forest stroke).

---

## 6. The reel system

- **3 formats:** owner-to-camera (trust), POV job (proof), price board (offer).
- **3 executions per idea**, published a few days apart, so the test is the hook, not
  the whole concept.
- **Length:** price board 6–8 s; story 12–18 s; meme hook 4–8 s.
- **Cadence:** 3 reels a week, one of them a meme hook, one a job, one an offer.
- **Publishing:** single-reel composer when the post needs library audio or the AI
  label; bulk uploader only for batches that need neither (it publishes to the Page
  only — no Instagram cross-post).

---

## 7. Sequence

**Week 1 — tooling (built 2026-12-13).**
- ✅ `scripts/captions.mjs` — word-timed ASS from the voice clips (`--json`,
  `--from-timing`, `--text`), burns with Inter and checks its own size and safe band.
  Verified on the VSL: 81 lines / 224 words, 59 px at 1080p, 106 px at 1080×1920,
  cream on a forest stroke, no box, no fade.
- ✅ `scripts/foley.mjs` — `plan` (the 8 sounds), `ingest` (trim lead silence,
  normalise −20 LUFS, write `src/foley.ts` with `leadMs`), `levels`. Verified on
  synthetic recordings: 300 ms lead measured, −19.9 LUFS. **Real recordings still
  needed** at the next job.
- ✅ `create-ad` 1.2.0 — generated-hook mandate replaced by the real-picture ladder,
  AI label is finish gate G6, captions/foley have an implementation, `remotion-captions`
  reference retired.
- ✅ Hook bank: [HOOKS.md](../../automations/video/ads/HOOKS.md) — 24 lines, 8 meme formats.
- ⬜ Reel brief template (one page per reel, mirroring the acceptance gates).
- ⬜ Inter TTFs are in `public/fonts/`; keep them when the project is re-cloned.

**Week 2 — two reels from existing photos, no AI.** One price board, one POV job, both
with Gus's voice recorded on his phone. Same gate, side by side against the old four.

**Week 3 — shoot day (30 min, one phone).** Six shots: owner line, mower start + pass,
edger close, blower, before/after same angle, hands/truck. Then three meme hooks from
that footage.

**Week 4 — publish labelled, measure.** 3-second view rate, average watch time,
completion, shares/saves. Keep the hook that wins; rewrite the other two.

---

## 8. Acceptance gates (fail any one, do not publish)

1. A cut by 0.6 s and three by 2.0 s.
2. Voice audible in the first 3 s, captioned word by word.
3. No beat longer than 2.2 s; no hold without motion inside it.
4. Tail 9–10 frames; zero pops, dead stops and stepping frames in `frames.mjs check`.
5. At least two named library pieces used, written into `BEATS.md`.
6. One scale jump; brand in details, not as a flat ground.
7. Foley from the yard; a bed that is not the previous reel's.
8. End = first frame, or hard cut on the last word; contact block ≤ 0.8 s.
9. Captions inside the safe zone; top 12 % and bottom 20 % clear.
10. −16 LUFS ±0.5, true peak ≤ −1.5 dBTP.
11. Every generated image labelled on the post; every asset in `CREDITS.md`.
12. A poster frame that works as a still.

---

## 9. What this changes about the last four

| Old | New |
|---|---|
| 3 s hook over a pushed still | 0.5 s hook over moving footage, voice on it |
| 3 plate beats, same layout | 3 different compositions, library joins between them |
| paper SFX + one bed | yard foley + voice + a different bed |
| 2.5 s logo card | loop or hard cut, contact as a lower third |
| generated hook, unlabelled | real footage, or a generated hook with the AI label |
| 0 library pieces | 2–3 measured pieces per reel |
