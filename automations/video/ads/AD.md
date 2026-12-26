# Seven ads — Sug's Property Services

> The long-form VSL built on the same system — 1920×1080, 81.8 s, voiced — is
> `VSL.md` beside this file.

Campaign: owner-operated lawn and property care, Victorville and the High Desert.
One promise per ad, one CTA per ad, silent-first. Built from the live site's own
facts and photographs (`site/`), never from invented numbers.

| Ad | File | Placement | Canvas | Length | Promise |
|---|---|---|---|---|---|
| 1 · Fifty | `AD-1-fifty.md` | Meta Reels / Stories / Shorts | 1080×1920 (9:16) | 12.0 s | A mowed, edged lawn from $50 |
| 2 · Foxtails | `AD-2-foxtails.md` | Meta Reels / Stories | 1080×1920 (9:16) | 15.0 s | The yard problems your kids and dogs run into, handled |
| 3 · The owner | `AD-3-owner.md` | Meta Reels / Stories | 1080×1920 (9:16) | 12.0 s | You talk to the owner |
| 4 · Three prices | `AD-4-prices.md` | Meta Reels / Stories | 1080×1920 (9:16) | 12.0 s | Three published prices, nothing hidden |
| 5 · The back | `AD-5-back.md` | Facebook + Instagram Reels (phone) | 1080×1920 (9:16) | 15.0 s | A mowed lawn without the heat and the back pain |
| 6 · Overgrown | `AD-6-overgrown.md` | Facebook + Instagram Reels (phone) | 1080×1920 (9:16) | 15.0 s | An overgrown yard taken back |
| 7 · The mower | `AD-7-mower.md` | Facebook + Instagram Reels (phone) | 1080×1920 (9:16) | 15.0 s | When the mower quits, the lawn still gets cut |

All seven are re-laid out on their own timeline, not crops of one render. A 4:5
and a 1:1 cut can be laid out from the same `T` later; the 9:16 is the mastering
frame because that is where this business is seen.

**Shared system.** Cream paper ground (`#FAF6EC`), forest ink (`#22382F`), one
gold hairline (`#C89A56`) — the clean edge of a mowed lawn — as the signature.
Photographs sit as full-width plates; the edge travels with the plate it belongs
to, so every plate change is one carried move. The emblem, wordmark, gold rule
and contact block are the same lockup in all three.

**Hook imagery** (ads 5–7): one generated picture per hook, `recraft/recraft-v4.1-flash-v2`
via the `imagegen` MCP tool, 9:16, $0.007 each, saved to
`/home/xadmin0/Documents/sugspropertyservices/Creatives/Assets/` as
`hook-back-pain-heat.webp`, `hook-overgrown-yard.webp`, `hook-broken-mower.webp`
and copied into `public/hooks/`. They are the dramatised hook only; every proof
plate is the client's own photograph.

**Delivered** (`out/deliverables/`):

| File | Spec |
|---|---|
| `ad-sugs-fifty-reels-1080x1920.mp4` | H.264 + AAC, 12.000 s, 12.0 MB, −16.5 LUFS |
| `ad-sugs-foxtails-reels-1080x1920.mp4` | H.264 + AAC, 15.000 s, 13.5 MB, −16.5 LUFS |
| `ad-sugs-owner-reels-1080x1920.mp4` | H.264 + AAC, 12.000 s, 4.5 MB, −16.5 LUFS |
| `ad-sugs-prices-reels-1080x1920.mp4` | H.264 + AAC, 12.000 s, 2.3 MB, −16.6 LUFS |
| `ad-sugs-back-reels-1080x1920.mp4` | H.264 + AAC, 15.000 s, 14.0 MB, −16.5 LUFS |
| `ad-sugs-overgrown-reels-1080x1920.mp4` | H.264 + AAC, 15.000 s, 15.7 MB, −16.5 LUFS |
| `ad-sugs-mower-reels-1080x1920.mp4` | H.264 + AAC, 15.000 s, 15.1 MB, −16.5 LUFS |

Posters beside each file (1.333 s on ads 1–3 and 5–7, 7.5 s on ad 4, its full board).
Ads 5–7 also ship as `sugs-<slug>-2026-12-08.mp4` + `-cover.jpg` + `-post-copy.md`
in the client's `Creatives/Reels/`.
Sound: `CREDITS.md`.

Facts used, all published on the site: mowing from $50; (909) 582-6445; open
daily 7 AM–7 PM; Victorville, Hesperia and Apple Valley; two 5★ Google reviews
quoted verbatim (Katherine Montana only — the two reviewers who share the
owner's surname are deliberately not used); owner Gustavo Lopez. No licences,
founding dates, job counts or invented testimonials.

**What the viewer checks:** frame 0 (the hook) of each ad, the plate carry at
0.8-1.0 s of each word beat, and the end card from 10.5 s (ad 1, ad 3) / 12.0 s
(ad 2). For ads 5–7: the hook at 0–3.2 s (full-bleed photo, type already set),
the lift at 3.2–3.8 s, the plate carries at 6.9 s and 9.7 s, and the end card
from 12.5 s — all judged on a phone, with the top 12 %, bottom 20 % and right
action rail kept clear.

---

## Publishing rules — AI label (decided 2026-12-13)

Ads 5–7 open on a photorealistic generated image (recraft v4.1 flash v2). The
owner's decision is to **keep generated hooks and label every post that uses one**.

- **Label at publish time, in the composer:** Meta's "AI info / Made with AI"
  disclosure on the post. It is not in the file and it is not a caption line.
- **If the composer cannot label it, the post does not go out.** As of
  2026-12-13 this is unverified for the Business Suite bulk reel uploader — it
  publishes to the Page only and has no IG cross-post; use the single-reel
  composer when the post needs the label.
- **Scope:** any post containing a generated picture, generated voice or a
  materially AI-edited frame. A meme hook over Gus's own footage needs no label.
- **Reason:** Meta's 2026-12-02 policy stops recommending realistic AI content
  posted without a label, and repeat violations can remove recommendation
  eligibility for the Page itself
  (<https://creators.facebook.com/blog/evolving-our-approach-to-labeling-ai-generated-content>).
- **Never** present a generated picture as a customer, a result or the client's
  own work — the label is disclosure, not permission.

## Quality contract (from 2026-12-13)

The next reels follow
[the reel quality plan](../../../docs/reviews/2026-12-13-reel-quality-plan.md):
a cut by 0.6 s and three by 2.0 s, a voice in the first 3 s, yard foley, 9–10
frame tails, at least two named cinetic library pieces, no static logo card,
captions word by word. Ads 4–7 are retired and stay in Trash; do not republish
them.
