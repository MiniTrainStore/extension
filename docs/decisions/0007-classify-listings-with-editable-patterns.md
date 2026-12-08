# 0007. Classify the listings with editable patterns

- Status: Accepted
- Date: 2026-03-07

## Context

The shop needs a category, tags and a weight for each product. A Leboncoin listing gives a title and a free text description.

## Decision

Match the title against patterns (regular expressions) to find the category and the tags. The user edits these patterns in the extension (2026-03-08). Read the weight from a "poids" or "masse" line of the description (2026-04-05).

## Rejected options

- Choose the category and tags by hand for each listing: reason not documented.
- Patterns fixed in the code only: the editors let the user change them without a new build.

## Consequences

- Classification is predictable and works with no network service.
- A listing that matches no pattern has no category.
- The patterns live in the browser settings, not in a repository.

## References

- [Categories](../../utilities/category.ts), [tags](../../utilities/tag.ts), [weight](../../utilities/weight.ts)
- Commits `8b0428a`, `c808d06`, `958ab46`
