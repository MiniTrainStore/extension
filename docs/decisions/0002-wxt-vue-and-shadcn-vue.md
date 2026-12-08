# 0002. Build with WXT, Vue 3 and shadcn-vue

- Status: Accepted
- Date: 2026-02-19

## Context

The extension needs content scripts on Leboncoin, an interface and builds for more than one browser.

## Decision

Build with WXT (a web extension framework), Vue 3, TypeScript and Tailwind CSS. Use shadcn-vue components, added on 2026-02-28. The buttons on Leboncoin pages render in a shadow DOM.

## Rejected options

- Other frameworks: no source records an alternative. Reason not documented.

## Consequences

- WXT builds for Chrome and Firefox from the same code.
- The shadcn-vue component sources live in `components/ui/` and the project maintains them.
- The styles of Leboncoin and of the extension do not mix on the pages.

## References

- [`wxt.config.ts`](../../wxt.config.ts), [`package.json`](../../package.json)
- Commits `3e83d3d`, `a6f5e28`, `a1c76a1`
