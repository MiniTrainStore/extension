# 0006. Collect the listings of a profile on request

- Status: Accepted
- Date: 2026-03-02

## Context

The extension collected every profile that the user visited.

## Decision

The user first adds a profile with a button on its page. A second button then reads all the pages of its listings. When the user opens the page of a known listing that has no details yet, the extension still reads them automatically.

This replaces [0005](0005-collect-profile-pages-automatically.md).

## Rejected options

- Automatic collection of every visited profile: the sources do not state why it was dropped.

## Consequences

- The extension keeps only the chosen profiles.
- Reading all pages clicks the pagination buttons automatically. The shop design states that the Leboncoin terms forbid automation, and it keeps every publication under human control.
- `README.md` still describes the automatic collection of 0005.

## References

- [Profile button](../../components/ProfileButton.vue), [content script](../../entrypoints/content.ts)
- Leboncoin design of the shop: `docs/conception/09-leboncoin.md` in the private [boutique](https://github.com/MiniTrainStore/boutique) repository
- Commit `a1c76a1`
