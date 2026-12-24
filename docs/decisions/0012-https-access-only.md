# 0012. Ask for access to HTTPS sites only

- Status: Accepted
- Date: 2026-12-24

## Context

The extension asked for access to all sites (`<all_urls>`, see 0004). This access includes local files and clear text sites. The extension sends the Odoo API key to the address in its settings. The manifest cannot name that address, because the seller types it.

## Decision

The manifest asks for `https://*/*`, `http://localhost/*` and `http://127.0.0.1/*`.

The extension refuses an Odoo address that does not use HTTPS, except on `localhost` or `127.0.0.1`.

The content script runs on the HTTPS pages of Leboncoin only.

The extension downloads listing photos from `https://img.leboncoin.fr` only.

## Rejected options

- Ask for the Odoo host when the seller saves the address (`optional_host_permissions`): it adds a feature to the Odoo code, against 0009.

## Consequences

- An Odoo instance on clear text HTTP, on another computer, does not work.
- The extension can still read every HTTPS site. When the Odoo code is removed, the manifest needs the Leboncoin hosts only.
- If Leboncoin serves photos from another host, the extension does not import them.

## References

- [`wxt.config.ts`](../../wxt.config.ts), [`odoo.ts`](../../utilities/odoo.ts), [`photo.ts`](../../utilities/product/photo.ts)
