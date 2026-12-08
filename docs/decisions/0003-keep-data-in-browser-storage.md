# 0003. Keep the data in the browser storage, with no backend

- Status: Accepted
- Date: 2026-02-19

## Context

The extension keeps listings, their details and its settings between browser sessions.

## Decision

Store all of it in the local storage of the extension. Run no server. Import and export of the settings as a file moves them between browsers (2026-03-08).

## Rejected options

- A backend or a database of its own: reason not documented.

## Consequences

- Nothing to host or to secure on a server.
- The data stays in one browser profile. It is lost with the profile if there is no export.
- The settings include the Odoo URL and API key. The exported file contains them: treat it as a secret. This conflicts with the rule in `AGENTS.md` that forbids to store API keys.

## References

- [Settings store](../../stores/settings.ts), [settings types](../../utilities/settings.ts)
- Commits `3e83d3d`, `737a52b`, `2b1665c`, `a50dfc8`
