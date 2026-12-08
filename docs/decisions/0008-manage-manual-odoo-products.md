# 0008. Manage the manual Odoo products in the extension

- Status: Superseded by [0009](0009-stop-extending-the-odoo-code.md)
- Date: 2026-04-12

## Context

The shop also sells products that have no Leboncoin listing.

## Decision

Add a tab to create, edit and delete these products in Odoo, with weight, category and tags.

## Rejected options

- Manage them in the Odoo back office: reason not documented.

## Consequences

- The extension becomes a second back office for the shop, beyond the Leboncoin import.

## References

- [Manual products tab](../../components/OdooManualTab.vue)
- Commits `b81015f`, `3acf082`, `7b1b223`
