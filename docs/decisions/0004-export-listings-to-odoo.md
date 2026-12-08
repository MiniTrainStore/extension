# 0004. Export the listings from the extension to Odoo

- Status: Superseded by [0009](0009-stop-extending-the-odoo-code.md)
- Date: 2026-02-19

## Context

The shop ran on Odoo. The seller wanted the Leboncoin listings in the shop.

## Decision

The extension calls the Odoo API directly to search, create, update and archive products. Each listing is a stored product with a quantity of one, and orders without stock are refused (2026-10-11 and 2026-10-12).

## Rejected options

- An intermediate service between the extension and Odoo: reason not documented.

## Consequences

- The user enters the Odoo URL and API key in the settings.
- The URL is free, so the extension asks for access to all sites (`<all_urls>`).
- The code is tied to the Odoo data model.

## References

- [`odoo.ts`](../../utilities/odoo.ts)
- Commits `3e83d3d`, `d7b56e1`, `42940b8`
