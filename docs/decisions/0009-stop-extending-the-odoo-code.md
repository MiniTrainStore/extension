# 0009. Stop extending the Odoo code

- Status: Accepted
- Date: 2026-11-17

## Context

The shop now runs on Vendure, in the `boutique` repository. The extension was written for Odoo.

## Decision

Do not extend the Odoo code without checking the shop design first. The Vendure Admin API and the MCP server of the shop replace the Odoo calls. The Leboncoin synchronisation is planned in the shop, with the shop as the source of truth.

This replaces [0004](0004-export-listings-to-odoo.md) and [0008](0008-manage-manual-odoo-products.md).

## Rejected options

- Keep developing the Odoo export: the shop leaves Odoo.

## Consequences

- The code in `utilities/odoo.ts` is still present and still calls Odoo.
- The future role of the extension is not decided. The shop design does not mention it.

## References

- [`AGENTS.md`](../../AGENTS.md)
- Shop design: `docs/conception/09-leboncoin.md` and `12-mcp.md` in the private [boutique](https://github.com/MiniTrainStore/boutique) repository
- Commit `1310597`
