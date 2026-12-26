# Google Analytics for Sug's Property Services

Client-owned reference. Keep these ids in this workspace, never in a global
skill or another profile.

## Live ids

Created 2026-12-01 on project `sugs-property-services`:

| Piece | Value |
|---|---|
| Account | `accounts/417756210`, Sug's Property Services |
| Property | `properties/566275835`, Sug's Property Services - Website |
| Web stream | `16449393333`, https://sugspropertyservices.com |
| Measurement ID | `G-9S905HZ28N` |
| Google tag container | `GTM-PWJ5SLGF` |
| Service account | `mcp-connector@sugs-property-services.iam.gserviceaccount.com` (Viewer) |

The service account reads the property and its streams through the Admin API
(verified with a signed-JWT REST call, HTTP 200). The gtag.js snippet is in every
page of `site/` (commit `3182cca`), and `site/privacy.html` discloses the
analytics cookies.
