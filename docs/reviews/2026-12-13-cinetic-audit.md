# cinetic audit — is it a good skill?

**Date:** 2026-12-13 · **Scope:** `~/.dsh/skills/cinetic` (SKILL.md, 28 references,
`kit/` with 7 example films, 4 scripts, 4 catalogues), compared with `create-ad`,
`remotion` and `craft`, and tested against the four reels we shipped.
**Method:** measured the files, checked every local link, ran the scripts, ran its
own gate (`frames.mjs check`) on all four rendered reels, and read the rules against
what we actually built.

---

## Verdict

**Yes — it is a good skill.** It is rigorous, specific, internally consistent, its
links all resolve, its scripts run, and its own quality rubric correctly diagnoses
the "flat, AI slop" problem in our last four reels. As a **filmcraft library** I would
score it 8/10.

It is **not a social-video system** (4/10 for that job): it has no meme grammar, no
voice or caption method, and its taste bar is a frontier-lab launch film, which is
the polish that now reads as an ad on a phone. And we used it badly in two ways it
explicitly forbids — generated hook images and zero motion-library pieces.

Keep it. Do not replace it. Add a thin social layer above it, and stop letting
`create-ad` override its core rule.

---

## 1. What is actually in it

| Part | Size | Note |
|---|---|---|
| `SKILL.md` | 257 lines / 3,644 words (~5k tokens) | the doctrine: 9 laws, layout, type, ending, vertical, never-list |
| `references/` | 28 files / 133,159 words (~180k tokens) | read on demand; `INDEX.md` alone is 805 lines |
| `kit/src` | 280k words of TSX | the kit, the 192-piece motion library, 7 example films |
| catalogues | music 3.3k lines, SFX 3.5k, footage recipes 4.9k, logos 6.2k | licensed, measured, with licence records |
| scripts | `frames.mjs` (1,416 lines), `assets.mjs` (2,354), `logos.mjs` (2,012), `sfx.mjs` (446) | all four run and self-document |

That is 535k words total. Nobody loads this at once, and nobody should — the
references are a library, not a brief. The cost is real though: the agent has to
navigate 28 files, and `INDEX.md` is heavier than most skills' whole SKILL.md.

---

## 2. Health checks — all pass

| Check | Result |
|---|---|
| Local markdown links | **1,007 checked, 0 dead** (871 with anchors, all resolve) |
| Scripts | `frames.mjs --help`, `sfx.mjs --help`, `assets.mjs --help` all run; `frames.mjs library` filters correctly |
| Kit drift | our vendored `ads/src/kit` and `ads/scripts/{frames,sfx,assets}.mjs` are **byte-identical** to the skill's kit; `cinetic-kit.json` pins commit `5b945a01ed71`, 2026-12-06 |
| Licence discipline | every audio/image asset carries a licence id + page; `assets.mjs get` re-reads the licence at source before download |
| Gate on real output | ran `frames.mjs check` on all four reels — **all pass**, with the motion flags below |

The gate is the strongest thing in the skill: it measures air, coverage, pace,
stillness, pops, dead stops, stepping, tail length, sound loudness and the ending
on the rendered file, and it refuses to pretend those are enough.

---

## 3. What it does well

1. **Rules are testable, not vibes.** "Tail about 9–10 f", "no word under 64 px",
   "claim and lockup ≤ a fifth of the film", "effect dies in 60–180 ms" — each has a
   number and a checker.
2. **The motion library is the asset.** 192 finished moves (43 type, 23 turns, 35 UI,
   and the rest camera, fx, hosts, objects, grounds, designs), filterable by purpose,
   subject and mood (`frames.mjs library --subject photo`). A hand-built move is the
   exception, and the skill says so.
3. **`taste.md` is a real rubric.** 22 named tells of a generated/template film,
   scored against a contact sheet before the final render.
4. **Sound is measured, not decorative** — onsets, decay, level over the bed,
   spectral centroid, event rate; and a hard ban on bells, whooshes and trailer sounds.
5. **Licences are first-class** — music and footage are fetched with a licence record,
   never committed blind.
6. **It already condemns our reels.** See §4 — this is the part that matters.

---

## 4. It condemns what we shipped (evidence)

`frames.mjs check` on the four delivered files, `--format launch`:

| Reel | Pops | Dead stops | Hard starts | Stepping | Median tail | Library pieces | Edge-cut samples |
|---|---|---|---|---|---|---|---|
| prices | 14 | 1 | 5 | 4 | 25.0 f | 0 | 0 % |
| back | 10 | 3 | 1 | 7 | **91.0 f** | 0 | 73 % |
| overgrown | 14 | 2 | 1 | 8 | 25.0 f | 0 | 73 % |
| mower | 8 | 3 | 2 | 7 | 17.0 f | 0 | 65 % |

Good motion is a **9–10 frame tail**; ours settle for 0.6–3 seconds, which is why
every arrival feels soft and slow. Ten-plus pops, seven stepping frames and three
dead stops per reel are visible stutters. **Zero of 192 library pieces imported** —
every move in all four reels was hand-built.

And the `taste.md` tell list reads like a description of our reels:

| `taste.md` tell | Our reel |
|---|---|
| #4 "the house palette: warm cream or warm near-black with a hot accent from the yellow-orange-red arc in every film" | cream `#FAF6EC` + gold `#C89A56` as the full-frame ground |
| #1 "a short line alone on a dead ground beat after beat" | "Your back / can't keep up." on flat cream |
| #18 "symmetric easing at every join … everything eases to a stop, holds, then the next thing eases from rest: a slideshow" | the plate carries |
| #15 "generic claims" | "We mow it." "We take it back." |
| #21 "dead holds and aimless float"; "a camera drifting under everything with no direction" | the 13–20 % push under a two-word hook |
| #13 "medium everything … no contrast of scale" | same 104–116 px, same centre position, every beat |

So the skill is not the source of the slop. **Our application of it is**, and two
of the violations were mandated by our own ad layer:

- `create-ad` §"Hook imagery" says generate one image per hook with recraft.
  `cinetic` says **"No generated images"** in three places (SKILL.md §never,
  `assets.md`, `formats.md`), and `taste.md` is titled *"what separates a premium film
  from a generated one"*.
- `create-ad` never told us to use the library; the gate reports 0 pieces, and its
  LOOK line says so on every film.

---

## 5. Where it falls short for this work

1. **It is a launch-film doctrine at 15 s.** Nine laws, a turn at 20–30 %, a lockup
   grown out of an object — applied to a 12 s reel this produces a miniature launch
   film, which is exactly what our four are. `formats.md` has a *Vertical teaser*
   (8–15 s) that fits better, but SKILL.md's default path leads to the long form.
2. **The house-palette trap for a cream-and-gold brand.** Law 3 says "a supplied brand
   wins"; tell #4 says cream + hot accent "in every film" is a slop signal. For Sug's
   the brand *is* cream and gold, so both rules fire at once and the skill does not
   resolve it. Our answer: keep the brand in *details* (the gold hairline, the emblem)
   over real pictures, and stop using it as the flat ground for type cards.
3. **No voice, no captions.** The only mention of a voice is a line in
   `library-type.md`; there is no recording, level, ducking or caption method. Our
   VSL used Deepgram TTS with ad-hoc mixing; the reels had no voice at all.
4. **No meme or social-native grammar.** Zero occurrences of "meme", "UGC",
   "handheld", "lo-fi", "trend audio". The 2026 feed lives on those.
5. **It is tuned for tech/UI.** `music-shortlist.json` says "premium tech launch
   films"; footage recipes are product inputs (voice memo, parcel, speaking into a
   phone). For a lawn-care page, much of the library (UI, hosts, logos, designs) is
   inert — useful for the logo lockup and type, not for the story.

---

## 6. Scorecard

| Dimension | Score | Why |
|---|---|---|
| Internal consistency | 9/10 | no dead links, no contradictions inside cinetic |
| Actionability | 8/10 | numbers and scripts, but 133k words to navigate |
| Craft bar | 9/10 | genuinely frontier-lab standard |
| Fit to 15 s social | 4/10 | launch-film default, no native/meme/voice layer |
| Fit to this client | 5/10 | tech/UI tuning; cream+gold brand collides with tell #4 |
| Verification | 9/10 | `frames.mjs check` is real and it caught our flaws |
| Cost | 6/10 | 535k words on disk; SKILL.md ~5k tokens is fine, the index is not |

**Overall: 8/10 as filmcraft, 4/10 as a social-video system.**

---

## 7. Keep / trim / rewrite

**Keep, and use more:**
- `frames.mjs check` + `sheet` as the finish gate on every reel — it already finds
  what the eye feels.
- The **motion library** — 0/192 used is the single biggest quality miss. Start with:
  `VelocityCut`, `WhipGate`, `DiveInto`, `ShapeMatch` (photo→photo joins);
  `ScaleJump`, `WeightLine`, `InkLine`, `BarStack` (hook lines); `RollType` (prices);
  `ChipBloom` (a detail in a sentence opening to full frame); `SliceShift` (photo
  bands); `FrameCollapse` (ending on the loop).
- `sound-design.md` — but with **yard foley**, not paper.
- `assets.mjs` recipes + `music-shortlist` — the licensed real-footage route until
  Gus's own footage exists.

**Trim (do not delete; just don't load for a reel):** `library-ui.md`,
`library-hosts.md`, `library-designs.md`, `library-fx.md`, `motion/cards-ui.md`,
`motion/imagery.md`'s product sections. A reel needs 7 references, not 28:
SKILL.md, `formats.md` (Vertical teaser), `film-grammar.md` (story/rhythm/joins),
`motion/text.md`, `motion/entrances.md`, `sound-design.md`, `taste.md`.

**Rewrite / resolve:**
1. The generated-image conflict: `create-ad` must defer to cinetic's ban.
2. The brand-vs-house-palette conflict: write the client rule (brand in details, not
   as the ground).
3. The missing social layer: a thin `reel-craft` brief that owns hooks (including
   memes), captions, voice, native look and publishing — and calls cinetic for
   technique only.

---

## 8. Recommendation

Keep `cinetic` as the technique library and the finish gate. Fix `create-ad` so it
cannot contradict it. Put a one-page **reel-craft** layer in front of both, because
the thing we lack is not craft rules — it is social-native direction: hook families,
meme grammar, captions, a voice, and a reason to watch past 3 seconds.

The audit's one-line answer: **the skill is good; the way we aimed it at a 15-second
phone feed is not.**
