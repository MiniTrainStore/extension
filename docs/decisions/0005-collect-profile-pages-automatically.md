# 0005. Collect a profile page automatically on visit

- Status: Superseded by [0006](0006-collect-profiles-on-request.md)
- Date: 2026-02-19

## Context

The extension must know the listings of a seller profile.

## Decision

When the user opens a profile page, the extension reads its listings without any action. It also reads them again when the page content changes.

## Rejected options

- Only a button: reason not documented. The first version also had a button.

## Consequences

- No action is needed.
- The extension stores the listings of every profile that the user visits.

## References

- Commit `3e83d3d`
