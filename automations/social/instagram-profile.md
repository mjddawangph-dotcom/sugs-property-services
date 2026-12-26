# Instagram profile: the exact text to paste

Read `AGENTS.md` first. **The Instagram profile is the one surface with no write
path**: the Composio Instagram toolkit has no profile action and Meta's IG user
node is `GET` only, so a `POST` there answers `code 100 / subcode 33`. Everything
else on this account is API-first; this file exists so nobody opens a browser to
edit it, and the owner pastes four short fields instead.

**Last verified: 2026-12-15**, read live through `INSTAGRAM_GET_USER_INFO`:

| Field | Now | Should be |
|---|---|---|
| Username | `sugspropertyservices` | unchanged |
| Display name | `Gustavo Lopez` | `Sug's Property Services` |
| Bio | empty | the 137-character line below |
| Website | empty | `https://sugspropertyservices.com/` |
| Category | not returned by the API | `Landscaper` or `Lawn Care Service`, whichever the picker offers |
| Contact | none | email `contact@sugspropertyservices.com`, phone `(909) 582-6445`, city Victorville, CA only |
| Picture | not returned by the API, so unverified | check it in the app; the logo crop is the brand mark |

## The bio, 137 of 150 characters

```text
Lawn care & landscaping in Victorville, Hesperia & Apple Valley. Mowing $50, cleanup $150, irrigation $85. Daily 7-7. Call (909) 582-6445
```

Why this one: Instagram search weighs the name and bio, so the three cities and
the word "lawn" carry discovery; the three approved prices match the site and the
Google Business Profile (never publish a price Gus has not approved); hours and
the phone match every page of the site.

## The display name, 23 of 30 characters

```text
Sug's Property Services
```

A keyword variant fits too, `Sug's Lawn Care · Victorville` at 29 characters.
Brand first is the safer pick: the handle already carries the service words, and
a name that does not match the logo, the Page and the GBP costs recognition.

## Contact block

- Email: `contact@sugspropertyservices.com` (public since 2026-12-02)
- Phone: `(909) 582-6445`
- Address: city and state only, Victorville, CA. Never a street address.

## What not to write

No licence number, insurance claim, founding year, review count or "family owned
since" line. None of it is confirmed, and `AGENTS.md` bans inventing it.
