# 0009. Stop extending the Odoo code

- Status: Accepted
- Date: 2026-11-17

## Context

The shop now runs on Vendure, in the `boutique` repository. The extension was written for Odoo.

## Decision

Do not add features to the Odoo code. The Vendure Admin API and the MCP server of the shop replace the Odoo calls.

This replaces [0004](0004-export-listings-to-odoo.md) and [0008](0008-manage-manual-odoo-products.md).

## Rejected options

- Keep developing the Odoo export: the shop leaves Odoo.

## Consequences

- The code in `utilities/odoo.ts` is still present and still calls Odoo.
- A later record will decide the future role of the extension.

## References

- [`AGENTS.md`](../../AGENTS.md)
- Commit `1310597`
