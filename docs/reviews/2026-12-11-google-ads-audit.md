# Google Ads audit — account 457‑681‑9166, campaign "Lawn care"

**Date:** 2026‑12‑11 · **Reviewed by:** DSH session on the client's Ads account,
Chrome `Profile 3` (Gustavo Lopez) on `jarvis-main-seat`, screen 2.
**Read‑only:** nothing was changed during the audit.

## Verdict

The campaign is live and the ad copy is sound, but it is **not set up to
perform**: no conversion is being measured, the Business Profile link that the
whole ad format depends on is broken, and location targeting includes a town in
India while missing Victorville. At $4.30/day it will spend very little, and
right now it cannot learn who converts.

## What the campaign is

| Item | State |
|---|---|
| Campaign | `Lawn care` — **Smart campaign** (not Search/PMax) |
| Status | **Enabled**, **Eligible**, ad "shown within the last 2 hours" |
| Budget | **$4.30/day**, $130.72/month max, no end date, shows **any time** |
| Landing page | **the Google Business Profile** (`SUGS Property Services`), not the website |
| Ad | 3 headlines + 2 descriptions (updated 2026‑12‑10), `Call business` button |
| Images | 1 rectangular (max 3), ≥1 square, 2 logos |
| Billing | Visa •••• 1717, postpay, **no backup payment method** |
| Delivery so far | 0 impressions, 0 clicks, $0.00 spend for Dec 3–9; nothing charged yet (new account) |

## Findings, worst first

### 1. No conversion tracking — critical
Account goals exist (`Phone call lead`, `Contact`, `Get directions`) but every
one reads **"Needs attention"** with **"Campaigns 0 of 0"**, and the goals page
says *"You're not measuring any goals here right now."* Nothing is recording a
call or a form fill.

Effect: Smart bidding optimises for **clicks**, not customers, and there is no
way to judge cost per lead. For a phone‑driven lawn service this is the single
biggest gap.

### 2. Business Profile link is broken — critical
The campaign dashboard carries **"Can't link ads to your Business Profile"**, and
the Business info tab says *"To show your business name and address in your ads,
relink your ads to your Business Profile."*

The ad's landing page **is** that profile, and the ad format is
`Ad · Business profile` with a call button. With the link broken the local format
and call asset are unreliable, and call conversions cannot be attributed.

### 3. Location targeting — critical waste
Target list, verbatim:

> Apple Valley, Bloomington, Chino, Chino Hills, Claremont, Colton, Fontana,
> Hesperia, Loma Linda, Ontario, Rancho Cucamonga, Redlands, Rialto,
> San Bernardino, Upland and **Kaisarganj**

- **Kaisarganj** is a town in Uttar Pradesh, India — a stray target on a
  Victorville lawn service. The campaign map is centred on Asia because of it.
- **Victorville is not in the list**, although the business and the ad copy are
  there. The cities targeted start 15–20 miles south and run to Ontario/Chino,
  roughly 50–60 miles away.
- A mow‑and‑cleanup business does not drive to Rancho Cucamonga or Upland; those
  clicks are pure waste at ~$4/day.

### 4. Landing page sends no traffic to the website
Clicks land on the Business Profile, so the site (with GA4 `G-9S905HZ28N`) sees
none of the paid traffic, and the site's services/prices/reviews can't do the
selling. Fine if the goal is calls and directions; a problem if the site is meant
to be the funnel. Either choice is defensible — it just has to be deliberate.

### 5. Ad copy — good, with room
Current: `Lawn care in Victorville` · `Mowing, cleanups, trimming` ·
`Hesperia & Apple Valley`, plus an owner‑operated description and a
price‑and‑towns description. Accurate, no phone number in text (Google rejects
that), keyword‑led, location‑led.

Only 3 of 5 headline slots and 2 of 4 description slots are used. Adding
`Tree & bush trimming`, `Weed control`, `Irrigation repair` as extra headlines
would cover more service queries.

### 6. Keyword themes — unverified
The search terms report is empty ("will show here soon") and Google itself warns
*"double check your selected keyword themes"*. The theme editor could not be
opened without risking a save, so this needs a look in the campaign edit flow.
Smart campaigns choose themes automatically; if they are broad, budget leaks to
irrelevant searches.


**Follow-up, same day:** the editor was opened read-only and cancelled; the 10
selected themes and the empty negative-theme list are captured in
[keyword-theme-audit.md](2026-12-11-keyword-theme-audit.md), with a per-theme
rubric and the competitive field.

### 7. Images and billing — housekeeping
- 1 of 3 rectangular and 1 of 3 square image slots used; 2 logos present.
  Filling the remaining slots is free reach on Display.
- No backup card: a single failed charge pauses the whole campaign.

### 8. Browser note (not the campaign)
The seat's Chrome profile runs an ad blocker that Google Ads warns about, and it
is what made several settings pages render blank during this audit. Allow
`ads.google.com` — the blocker also hides parts of reporting.

## Fix order

1. Relink the Business Profile (unblocks the local format and call tracking).
2. Create/attach one conversion action for calls, and set the campaign goal to it.
3. Locations: add **Victorville** (and Adelanto if served), delete **Kaisarganj**,
   delete the far Inland Empire cities.
4. Decide the landing page: Business Profile, or `https://sugspropertyservices.com/`.
5. Add a backup payment method.
6. Fill the remaining image slots and add 2–3 service headlines.

## Checked / not checked

Checked live in the account: campaign status and type, budget and schedule,
landing page tab, ad text, images tab, business info tab, location list, goals
and conversion status, billing summary and payment methods, campaign table.

Not checked: keyword themes (editor not opened), change history, policy details
beyond "Eligible", and post‑click experience on the Business Profile.

## How to fix the Business Profile link (checked 2026-12-11, 04:15)

**The link is not missing and the login is not under-privileged.** Both were
checked live:

*Business Profile → Business Profile settings → People and access*
(profile ID `om-7102365733664528272`):

| Person | Role | Account |
|---|---|---|
| Gustavo Lopez (you) | **Primary owner** | sugspropertyservices@gmail.com |
| Gustavo Lopez | Owner | contact@sugspropertyservices.com |
| Marcus Dawang | Manager | mjddawang.ph@gmail.com |

*Business Profile Manager → Linked accounts*: **Linked accounts (2), Requests
(0)** —

| Account | Requester | Scope | Since |
|---|---|---|---|
| **4576819166** (the running account) | sugspropertyservices@gmail.com | All locations | 11/4/26 |
| 5339450258 | sugspropertyservices@gmail.com | All locations | 11/25/25 |

So Google's "re-link at account level / check you are owner" advice does not
apply here: the account is linked to the profile, from the same login, with no
pending request, and the login is the profile's primary owner. The
"Can't link ads to your Business Profile" banner is therefore an **Ads-side
binding problem on this campaign**, not a permissions problem. Nothing needs to
be re-invited or re-approved.

**Do not unlink first.** Unlinking clears the association for *both* Ads accounts
listed above and resets Google's 24–48 hour sync clock, which makes a cosmetic
warning worse.

**Try, in this order:**

1. **Re-bind on the campaign.** Campaign → *Ad text, images & landing page* →
   **Business info** → Edit → confirm the profile → save. This re-writes the
   campaign's own association without touching the account link. Check the banner
   after ~1 hour.
2. **Fresh campaign.** A Smart campaign binds its business info when it is
   created. If the old association is stuck, build a new Smart campaign on the
   same account (same budget, same ad text, corrected locations) and remove the
   old one — this is the fastest clean bind and leaves the account link alone.
3. **Support ticket.** The account-level link is provably in place, so this is
   Google's side. Give them: Google Ads account `457-681-9166`, campaign
   `24433775167`, Business Profile `om-7102365733664528272`, plus the Linked
   accounts screenshot showing 11/4/26 with no pending requests.
4. **Last resort: unlink and relink** from Business Profile → Linked accounts,
   then re-link from Ads → *Fix it*. Expect 24–48 hours before the profile
   becomes selectable again, and note both Ads accounts lose the link meanwhile.

**What the banner actually costs.** The campaign is still serving ("ads shown
within the last 3 hours"), so this is not a spend blocker: it stops the business
name and address from rendering in the ad and keeps the call asset's reporting
from being attributable. The second linked Ads account (5339450258, linked
11/25/25) is worth a look as well — two Ads accounts on one profile is the usual
source of a campaign resolving the wrong business identity.
