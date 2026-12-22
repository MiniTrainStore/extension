# 0010. Act on Leboncoin only when the seller presses a button

- Status: Accepted
- Date: 2026-12-22

## Context

The Leboncoin terms of use forbid automation. Leboncoin protects its site against robots. A suspended account would end this sales channel (`boutique/docs/conception/09-leboncoin.md`).

The development configuration hid browser automation from the bot detection. The content script also clicked on the page of a known listing as soon as it opened.

## Decision

The extension does not hide browser automation from Leboncoin.

The extension clicks on a Leboncoin page, or reads the details of a listing, only after the seller presses a button. This applies to the walk through the pages of a profile. On its own, the content script only waits for the page and adds its buttons.

The collection of a profile stays as in 0006: the seller first adds the profile, then asks for its listings.

This replaces [0006](0006-collect-profiles-on-request.md).

## Rejected options

- Keep the automatic reading of the details: it clicks on the page without a request of the seller.
- Keep the browser flag for the development profile: its only purpose was to avoid the bot detection.

## Consequences

- The seller presses one button on each listing to read its details.
- A development browser that WXT starts can show as automated on Leboncoin. Test with a normal browser and a loaded build.
- One button press still reads several pages of a profile, with a delay between pages.

## References

- [Product button](../../components/ProductButton.vue), [content script](../../entrypoints/content.ts), [configuration](../../wxt.config.ts)
