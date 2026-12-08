# 0001. Replace the Python scripts with a browser extension

- Status: Accepted
- Date: 2026-02-19

## Context

The seller lists items on leboncoin.fr. Python scripts (zendriver) read these listings and published them to the Odoo shop. Leboncoin has no public API for these listings.

## Decision

A browser extension reads the listings from the Leboncoin pages that the user opens. It replaces the scripts.

## Rejected options

- Keep the Python scripts that drive a separate browser: reason not documented.

## Consequences

- The extension runs in the browser of the user, with an interface for non-technical use.
- The extension depends on the HTML of Leboncoin. A change of the site breaks the selectors, and they need an update.
- The scripts were removed from the former repository on 2026-03-08.

## References

- [Selectors](../../utilities/profile/selectors.ts)
- Leboncoin design of the shop: `docs/conception/09-leboncoin.md` in the private [boutique](https://github.com/MiniTrainStore/boutique) repository
- Commit `3e83d3d`
