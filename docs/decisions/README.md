# Architecture decision records

An architecture decision record (ADR) is a short file that records one decision: the context, the decision, the rejected options and the consequences. This folder records the decisions of the browser extension of Mini Train Store. To add one, copy [the template](modele.md) to `NNNN-short-title.md` with the next number, fill in every section and add a row to the table. The status is "Accepted", "Superseded by NNNN" or "Deprecated". Do not rewrite a past decision: when it changes, write a new record and change only the status of the old one.

Decisions that span several repositories are in the [workspace records](https://github.com/MiniTrainStore/espace-de-travail/tree/main/docs/decisions).

| No. | Decision | Status | Date |
| --- | --- | --- | --- |
| [0001](0001-browser-extension-instead-of-python-scripts.md) | Replace the Python scripts with a browser extension | Accepted | 2026-02-19 |
| [0002](0002-wxt-vue-and-shadcn-vue.md) | Build with WXT, Vue 3 and shadcn-vue | Accepted | 2026-02-19 |
| [0003](0003-keep-data-in-browser-storage.md) | Keep the data in the browser storage, with no backend | Accepted | 2026-02-19 |
| [0004](0004-export-listings-to-odoo.md) | Export the listings from the extension to Odoo | Superseded by 0009 | 2026-02-19 |
| [0005](0005-collect-profile-pages-automatically.md) | Collect a profile page automatically on visit | Superseded by 0006 | 2026-02-19 |
| [0006](0006-collect-profiles-on-request.md) | Collect the listings of a profile on request | Superseded by 0010 | 2026-03-02 |
| [0007](0007-classify-listings-with-editable-patterns.md) | Classify the listings with editable patterns | Accepted | 2026-03-07 |
| [0008](0008-manage-manual-odoo-products.md) | Manage the manual Odoo products in the extension | Superseded by 0009 | 2026-04-12 |
| [0009](0009-stop-extending-the-odoo-code.md) | Stop extending the Odoo code | Accepted | 2026-11-17 |
| [0010](0010-act-on-leboncoin-on-request-only.md) | Act on Leboncoin only when the seller presses a button | Accepted | 2026-12-22 |
| [0011](0011-mark-removed-only-after-a-complete-walk.md) | Mark a listing as removed only after a complete walk | Accepted | 2026-12-22 |
| [0012](0012-https-access-only.md) | Ask for access to HTTPS sites only | Accepted | 2026-12-24 |
