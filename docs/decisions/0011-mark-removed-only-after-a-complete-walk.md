# 0011. Mark a listing as removed only after a complete walk

- Status: Accepted
- Date: 2026-12-22

## Context

The export archives in the shop the product of a removed listing. The former shop is in production. A walk that missed a page marked live listings as removed.

## Decision

The extension marks a listing as removed only when the walk through the profile is complete. A walk is partial when:

- the profile has no pagination;
- a page shows no listing, or only listings that the walk already read;
- the extension cannot read a listing of a page;
- the walk stops before the highest page number.

A partial walk saves the listings that it read. A walk stops and saves nothing when the seller leaves the profile.

## Rejected options

- Stop the walk after a fixed number of page buttons: the pagination can show a window of the pages only.

## Consequences

- A profile with no pagination never marks a listing as removed.
- A change of the Leboncoin page makes the walk partial instead of removing listings.

## References

- [Walk](../../utilities/profile/navigation.ts), [tests](../../tests/walk.test.ts)
