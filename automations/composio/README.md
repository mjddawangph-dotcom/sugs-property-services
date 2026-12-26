# Composio gateway CLI

`composio.py` is the one command that reaches the Gus Facebook Page and
Instagram without a browser. The MCP server at `https://connect.composio.dev/mcp`
mounts twelve meta-tools rather than one tool per action, so every change walks
the same ladder, and this script does that ladder for you.

```bash
python3 automations/composio/composio.py tools                 # the meta-tools
python3 automations/composio/composio.py search "page about" --toolkit facebook
python3 automations/composio/composio.py schema FACEBOOK_UPDATE_PAGE
python3 automations/composio/composio.py exec FACEBOOK_UPDATE_PAGE '{"page_id":"...","about":"..."}'
python3 automations/composio/composio.py proxy instagram GET /29602664312683838
python3 automations/composio/composio.py get                    # Instagram profile now
```

- The consumer key comes from `COMPOSIO_GUS_API_KEY`. When that is unset the
  script re-executes itself through the Jarvis vault helper, which reads the
  keyring label `composio-gus-api-key`. The value is never printed.
- **A write needs Marcus's yes first**, with the exact field and value, per
  `AGENTS.md`. `search` and `get` are free reads.
- One exception is documented rather than worked around: Instagram's own profile
  fields have no write endpoint at all. See `../social/instagram-profile.md`.

## Gateway setup and verification

This gateway belongs to this workspace only. Its server key, preset and
credential ref are client-specific and must not be reused in another profile or
copied into a global skill.

Owner-requested on 2026-12-14 for this workspace. Composio is not an official
platform server: it is a vendor-hosted gateway that fronts many app toolkits and
holds the OAuth grants for the connected accounts, so every call transits
Composio's host. The exception is recorded in the global MCP audit rather than
buried here.

| Piece | Value |
|---|---|
| Server key | `composio_gus`, mounted in the `gus-apps` agent preset (`mcp-composio-gus`), not on the global plane |
| Transport | `streamable-http` |
| URL | `https://connect.composio.dev/mcp` |
| Auth | `x-consumer-api-key: ${credential:COMPOSIO_GUS_API_KEY}` |
| Credential | `COMPOSIO_GUS_API_KEY`, from the Composio dashboard (Settings, API keys) |
| Account | Hobby tier: $0, 100,000 tool calls/mo, 50,000 triggers/mo, no card |

The header is `x-consumer-api-key`, per the dashboard's Sessions & API Key page
("MCP clients can authenticate with an API key sent in the `x-consumer-api-key`
header, or with OAuth"). A tokenless `GET` on the MCP URL answers `401`
mentioning `Authorization`; that is the bare refusal, not the scheme to copy.

Measured 2026-12-14 with the live key: `initialize` answers `200` with server
name `mcp-typescript server on vercel`, and `tools/list` returns 12 meta-tools
(`COMPOSIO_SEARCH_TOOLS`, `COMPOSIO_MULTI_EXECUTE_TOOL`,
`COMPOSIO_MANAGE_CONNECTIONS`, `COMPOSIO_PROXY_EXECUTE`, the remote bash and
workbench pair, skills, feedback, and the connection waiter). The schema is
33,555 bytes, about 8,400 tokens in every request, so it lives in the
`gus-apps` preset with `expandTemplates: true` so the credential template
resolves and the key is redacted from diagnostics. A session started on
`standard` pays nothing for it; a session started on `Client Apps` gets all 12
meta-tools. Because presets are profile-wide, the split is enforced by a plugin
rather than by the preset name: `@local/dsh-composio-guard` denies every
`mcp__composio_gus__*` call whose Session cwd is outside this workspace, and
fails closed on an unknown cwd. It is a host-side plugin, so it holds from the
next `dsh-web` start. Preset edits also apply when `dsh-web` next starts, not
live.

## Connected accounts

Verified 2026-12-15 by running real reads through the gateway
(`COMPOSIO_MULTI_EXECUTE_TOOL`):

| Toolkit | Account | Proved by |
|---|---|---|
| `facebook` | `facebook_ampul-pled`, Gustavo Lopez, id 122108476161571168 | `FACEBOOK_GET_CURRENT_USER` returned the profile |
| `instagram` | `instagram_medusa-galli`, `@sugspropertyservices`, id 29602664312683838 | `INSTAGRAM_GET_USER_INFO` returned a BUSINESS account |

Two limits worth knowing before anyone promises a feature. The Facebook toolkit
covers **Pages, not personal profiles**, so page posting needs the page tools,
not the personal account. And the `ck_` key authenticates the MCP endpoint and
`connect.composio.dev`; the REST API at `backend.composio.dev/api/v3` rejects it
(`APIKey_InvalidAPIKey`), so server-side scripts need a different key type.

The dashboard side is the owner's: create the MCP server there, pick the
toolkits, connect each account through Composio's OAuth link (DSH has no
interactive OAuth flow of its own), then save the API key as
`COMPOSIO_GUS_API_KEY` through the MCP clients page, or Settings then
Credentials.
