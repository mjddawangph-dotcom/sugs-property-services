# Reel craft review — why the last four read flat, and what to cut

**Date:** 2026-12-13 · **Subject:** ads 4–7 (`prices`, `back`, `overgrown`, `mower`),
the four reels published 2026-12-08 → 2026-12-09 and deleted 2026-12-12.
**Evidence:** the rendered files in `automations/video/ads/out/deliverables/`, their
source (`src/films/{prices,back,overgrown,mower}/Film.tsx`, `src/shared/`), the hook
images in `public/hooks/`, and `ffprobe`/`ffmpeg` measurements taken today. Frame
numbers below are 30 fps.

---

## 1. Verdict

They are not badly made. They are **the same film four times**, and the one moving
thing in each is a photograph being pushed 13–20 % while two words sit on it. That
is a slideshow with good typography — and since 2026-12-02 it is also a distribution
risk, because every one of them opens on a photorealistic AI image.

Three fixes matter more than any polish: a real person speaking in the first second,
real footage of real work instead of generated stills, and sound that belongs to the
yard instead of a library bed. Everything else on this page is downstream of those.

---

## 2. Why they read flat — seven causes, with evidence

| # | Cause | Evidence in our own files |
|---|---|---|
| 1 | **The hook is a still, not an event.** Nothing happens in frame 0: a photo pushes in, two words are already set. A thumb decides in ~0.5 s whether motion is *inside* the frame. | `Hook.tsx`: `Photo … zoom/panX` + `HookLine`, text `start={-10}` (already on). No subject motion, no cut, no sound. |
| 2 | **Photoreal AI hooks — the visible tell and now a reach penalty.** The "back pain" man has plastic skin, an impossible spine twist, and a mower with no handle at the wrong scale; the overgrown yard's fence and eaves melt; the mower's cord "snaps" into nothing. | `public/hooks/hook-{back-pain-heat,overgrown-yard,broken-mower}.webp`, recraft v4.1 flash v2, $0.007 each. Frame 0 of ads 5–7. |
| 3 | **One skeleton, four times.** Hook → lift → three plates → price → end card. Same type position, same size, same gold edge, same lift. | `src/shared/{Hook,Plate,EndCard}.tsx` + identical beat tables in `AD-5/6/7`. Ad 7 is ad 5 with the words swapped. |
| 4 | **The real photographs are shown small and flat.** The client's own work sits in a 1080-px band over a blurred copy of itself, centred, with cream margins — a picture in a template, never a full-bleed "look at this". | `Plate.tsx` band layout; contact sheets at 1.3 s / 6 s / 8 s. |
| 5 | **No human, no voice, no yard sound.** The only person is the generated one. Audio is one Mixkit bed plus two *paper* SFX, placed at the same frames in all three films. | `Film.tsx` lines 92–97 / 75–80 / 90–95: cues at frames 82, 186, 276 — identical; `Music src="music/bed.mp3"` in all, only `startFrom` differs (10.44 / 14.2 / 16.6 s) to disguise it. |
| 6 | **The last 17–22 % of each reel is a logo card.** 2.5–2.6 s of emblem + number + hours, identical in all four, at the exact moment a loop or a spoken CTA would earn a rewatch. | Ad 5–7: frames 375–450 (12.5–15.0 s). Ad 4: 282–360 (9.4–12.0 s). |
| 7 | **Generic claims, no local specifics.** "We mow it." "Knee-high weeds." "We take it back." Nothing names a street, a time, a temperature, a price early, or the man who does it. | `COPY` in each `Film.tsx`; prices land at 9.7 s of 15 s. |

Loudness is fine (−16.5 LUFS, −2.3 dBTP), codec and safe zones are fine. The problem
is not the render — it is the **idea density**: roughly one idea per four seconds,
held in the same place, with no voice and no sound from the world being sold.

---

## 3. What 2026 reels actually reward

1. **Speech inside three seconds.** Emplifi's study of 10,110 Facebook Reels across
   704 brand pages found human speech in the first 3 s lifts 10-second retention by
   ~25 % versus opening on music or silence. Our four open on music and text only.
2. **Native and lo-fi over glossy.** The 2026 performance-creative shift is explicit:
   audiences read "too polished" as an ad and scroll. A phone-shot clip of a real
   edger out-performs a graded template. ([LBB, Oct 2026](https://lbbonline.com/news/the-shift-from-high-production-to-lo-fi-performance-creative))
3. **Watch time, completion, shares and saves are the currency** — not follower
   count, not production value. Shorter, loopable, one idea per reel.
   ([Hootsuite](https://blog.hootsuite.com/instagram-reels/), [Later](https://later.com/blog/instagram-reels-algorithm/))
4. **The hook is a visual event plus a line**, not a caption over a still: motion in
   frame, a sound on the cut, text that reads in under a second.
5. **The transformation is the ad.** Before/after from the *same angle*, mowing in
   real time, the edge line appearing — the thing a homeowner cannot Fake.
6. **Original or trending audio, and sound design that belongs to the subject.**
   Mower start, edger scrape, blower whine, secateurs, wind — not paper slices.
7. **Captions on every spoken word, always** — and speech on top, not instead. Muted
   comprehension and sound-on retention are two different jobs.
8. **Local specificity is the only moat a small operator has**: the street, the heat,
   the HOA, the water bill, "done before 9 am in July".
9. **One idea, three executions.** Owner-to-camera, POV job, price board — shoot once,
   cut three, test which hook holds.
10. **Disclose AI, or don't use photoreal AI.** Meta's 2026-12-02 update: realistic
    AI images, video and audio posted without a label **lose recommendation
    eligibility** on Facebook and Instagram; repeat violations can remove it for the
    whole Page or profile. ([Meta Creators](https://creators.facebook.com/blog/evolving-our-approach-to-labeling-ai-generated-content),
    [Meta transparency](https://transparency.meta.com/enforcement/taking-action/transparency-for-ai-generated-media),
    [summary](https://www.digitaltoday.co.kr/en/view/134512/meta-to-limit-recommendations-for-realistic-ai-content-without-labels-repeat-violations-may-trigger-account-wide-penalties))

The relevant skills practitioners actually use, beyond shooting: a written hook bank,
a beat sheet before any code, transcript-first scripting, a foley pass, a colour
grade that matches the phone footage, and a retention read of the first 3 s and the
loop point. We have all of that machinery except the footage and the voice.

---

## 4. The four reels, one at a time

| Reel | What is worth keeping | What has to go | Rebuild? |
|---|---|---|---|
| **4 · Three prices** (12 s) | The price board as a *format*: three numbers, nothing hidden, gold rule. Genuinely useful, saveable content. | Flat cream page, no voice, 2.6 s logo card, no local framing. | Yes — re-cut as a 7 s price board **plus** 8 s of the owner saying the same three numbers over real work. |
| **5 · The back** (15 s) | "From $50 · a cut" beat; the walkway plate. | The AI man in pain — the single most "AI slop" frame we have shipped. | Yes, but re-shoot: owner wiping his brow, then the mower doing the work. |
| **6 · Overgrown** (15 s) | The promise ("taken back") and the three-word close (Mowed/Edged/Blown). | AI overgrown yard is a tell; three plates that are already-mown lawns contradict "overgrown". | Yes — this one *needs* a real before/after pair; without one it is a claim with no proof. |
| **7 · The mower** (15 s) | "We show up." is the best line of the four. | AI rusted mower with a snapped cord; it is ad 5 again. | Merge into 5. Four near-identical reels is why the feed looked automated. |

Net: **two formats, not four** — a price board and a "we do the work you can't"
story, each in three executions.

---

## 5. Current skills for designing audio and video

What is installed in `~/.dsh/skills/`, what each actually owns, and what I would do
with it for reel work.

### Video

| Skill | Owns | Verdict |
|---|---|---|
| **cinetic** | The filmcraft layer: story, beats, joins, one world, type, camera, the motion library, **sound design**, licensed music/SFX catalogues, and **real stock-footage recipes** (Coverr / Mixkit Video / Burst) with licence checks. Gates via `frames.mjs`. | **Keep — core.** It is also the answer to "no real footage yet": its asset recipes fetch licensed real clips of real people doing real work. |
| **create-ad** | The ad layer: length, hook obligation, CTA, placement sizes and safe zones, delivery and finish gates. | **Keep, amend.** Its rule "generate one image per hook with recraft" is what produced causes 1–2, and since 2026-12-02 it is a reach risk. |
| **remotion** | Machine facts only: scaffold, headless shell, ffprobe, render troubleshooting. | **Keep — thin and cheap.** |
| **craft** | PhotoCraft (stills, layers, grade) + EffectCraft (After-Effects-class comps). The VSL-2 cut was built in EffectCraft. | **Scope.** Stills grading and the odd comp. Not the reel default — one pipeline, not two. |
| **design-taste-frontend** | Website/page craft; its own text says its rules contradict a film's beats and frame checks. | **Cut from video work.** Keep for the site. |
| **impeccable** | UI/UX critique and build for web and native screens. | **Cut from video work.** Same reason. |
| **caveman** | Reply style compression. | Irrelevant to reels; leave it, it costs nothing. |
| **unlazy** | Completion discipline, gates, evidence. | **Keep** for any multi-part build. |
| *(adjacent)* `adb`, `jarvis`, `ui-act` | Phone and desktop control. | Not creative. `adb` becomes useful the day we capture a screen recording on the phone, not before. |

### Audio

There is **no dedicated audio skill**. What exists is a layer inside cinetic plus one
local script:

| Layer | What it gives us | Gap |
|---|---|---|
| cinetic `sound-design.md` + kit (`Music`, `Cues`, `Sfx`, `db`) | Measured rules: dry short effects, transient on the frame, few and quiet, music carries the ending, never a bell/whoosh/trailer sound. | Excellent craft rules; we used two paper SFX on photographs of grass. |
| `scripts/sfx.mjs` + `sfx-catalogue.json` | Fetches and *measures* real SFX (onset, peak, loudness, centroid) with role mapping. | Catalogue has no mower, edger, blower or secateur — the sounds this business actually owns. |
| `scripts/music-shortlist.json` | Licensed beds with measured BPM/first beat. Human-made library music, no AI. | One bed reused across four reels. Shortlist is tuned for tech launch films, not a lawn-care page. |
| `scripts/vo.mjs` | Deepgram Aura-2 TTS per beat, measured timings, plus transcription that proves the digits were said right. | Used only by the VSL. **No reel has ever had a voice.** |
| captions | — | **Nothing installed.** `create-ad` delegates to a `remotion-captions` skill that is not present. The pipeline promises captions and cannot deliver them. |
| mix / master | ffmpeg `ebur128` only, by hand | No loudness or ducking step in the pipeline; the VSL's voice-over-music balance was done ad hoc. |

So: the **video** stack is strong and overlapping; the **audio** stack is one good
reference file, two good scripts, and a hole where voice, foley and captions should be.

---

## 6. Cuts I recommend

**Out of the reel pipeline (not deleted, just not loaded):**

1. `design-taste-frontend` — a page skill; it fights film beats.
2. `impeccable` — a UI skill; same.
3. `craft` as a default — it created a second pipeline (VSL-2) with its own type and grade. Keep it for grading plates.
4. `create-ad`'s "generated hook image" default — replace with: real licensed footage, the client's own photo, or type-only. AI only when the brief is explicitly a dramatisation, and then labelled.

**In:**

5. One page, one owner: a **reel contract** inside `create-ad` (section 7 below), so
   the next four reels cannot differ in skeleton by accident.
6. A **caption path** that exists — word-by-word burn-in from the transcript `vo.mjs`
   already produces. Cheapest honest option: `vo.mjs --verify` writes the transcript;
   burn it with ffmpeg `subtitles`/ASS. No new skill needed, one script.
7. A **foley pass** before the music: mower start, idle, blade in grass, edger on
   concrete, blower, snips. Five sounds we can record in ten minutes at a real job.
8. **One voice**: the owner's, recorded on the phone, not TTS. TTS stays for the VSL
   where it is a narrator, not for a local business pretending to be a person.

---

## 7. The reel contract (proposed amendment to `create-ad`)

1. **Real picture or real type.** No photoreal generated imagery unless the brief says
   "dramatisation" and the post carries Meta's AI label. Frame 0 is footage or a
   designed board, never a generated still.
2. **A human voice in the first three seconds**, one sentence, captioned. Owner's
   voice where possible.
3. **The hook is an event inside the frame** — blade hitting grass, edger throwing
   dust, the before/after cut — not a push-in on a photograph.
4. **Sound belongs to the yard**: one bed, 3–5 real foley cues, voice on top, ducked.
   No paper SFX on grass.
5. **One idea per reel.** Price board ≤ 8 s; story 12–18 s. Never two promises.
6. **End on the loop or the line, not a logo card.** The URL card is a still for the
   feed, not two seconds of the film.
7. **Local proof on screen**: street or city, time, temperature, price, the owner's
   name.
8. **Three executions per idea** — owner-to-camera, POV job, price board — so the test
   is the hook, not the whole concept.

---

## 8. The shoot that unblocks all of it

Thirty minutes, one phone, one real job. Six shots, vertical, natural light, no
tripod:

1. Owner to camera: "I'm Gustavo. I mow lawns in Victorville. Fifty dollars." (3 takes)
2. Mower start, then a walking pass — 20 s continuous.
3. Edger along a concrete edge — 15 s, close.
4. Blower clearing a walkway — 10 s.
5. Before/after: same corner, same angle, five seconds each, cut in camera.
6. Hands, sweat, water bottle, the truck door with the number.

That footage plus the ten minutes of foley is worth more than every template upgrade
we could make. Until it exists, cinetic's licensed stock recipes (real crews, real
mowers) are the honest stand-in — not generated stills.

---

## 9. Decisions (answered 2026-12-13)

1. **AI hooks:** **keep them, and label every post that uses one** — chosen over
   dropping them, so the label is now a publishing gate in `ads/AD.md`. The reach
   trade-off is accepted and recorded there.
2. **Skill stack:** not answered as a cut — instead *"is cinetic even a good skill?"*
   Audited: [cinetic audit](2026-12-13-cinetic-audit.md) — 8/10 as filmcraft, 4/10
   as a social system; keep as the technique library, stop letting `create-ad`
   override its "no generated images" rule, and add a thin social layer.
3. **Next reel:** *"focus on quality of editing, hooks and motion graphics; meme hooks
   coming"* — so the work moved to [the reel quality plan](2026-12-13-reel-quality-plan.md):
   editing rhythm, a 24-line hook bank including meme grammar, library motion, voice,
   foley and captions.

---

## Sources

- Meta, *Evolving our approach to labeling AI-generated content*, 2026-12-02 —
  <https://creators.facebook.com/blog/evolving-our-approach-to-labeling-ai-generated-content>
- Meta, *AI-generated media transparency*, updated 2026-12-02 —
  <https://transparency.meta.com/enforcement/taking-action/transparency-for-ai-generated-media>
- Digital Today, *Meta to limit recommendations for realistic AI content without
  labels*, 2026-12-02 —
  <https://www.digitaltoday.co.kr/en/view/134512/meta-to-limit-recommendations-for-realistic-ai-content-without-labels-repeat-violations-may-trigger-account-wide-penalties>
- Emplifi study (10,110 Facebook Reels, 704 pages), summarised 2026-03-22 —
  <https://www.techjuice.pk/new-data-shows-simplest-way-to-boost-instagram-reels-performance/>
- Hootsuite, *Instagram Reels for business in 2026*, 2026-10-26 —
  <https://blog.hootsuite.com/instagram-reels/>
- Later, *Instagram Reels algorithm in 2026*, 2026-06-24 —
  <https://later.com/blog/instagram-reels-algorithm/>
- LBB, *The shift from high-production to lo-fi performance creative*, 2026-10-11 —
  <https://lbbonline.com/news/the-shift-from-high-production-to-lo-fi-performance-creative>
- Superside, *TikTok ad creative in 2026* —
  <https://www.superside.com/blog/tiktok-ad-creative-examples>
