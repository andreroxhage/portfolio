# Raw values are baselined, then fixed

Date: 2026-12-13 · Status: active

## Decided

The raw style values in `src` on 2026-12-13 go on a baseline list. Lint refuses new ones from then on. The listed ones are replaced in a later, separate change, with screenshots compared before and after.

The count on that day was 48: 35 bracket radii (all on the radius scale), 8 hex values in the icon and the web manifest, and 5 `neutral-*` classes.

## Why

Fixing them together with the new rules would mix a setup change with edits to many components. If a page then looked different, the cause would be hard to find. A baseline lets the rules start at once without touching what is on screen.

## Rejected

- Fix everything first, then turn the rules on: the rules would wait on the riskiest part.
- Warnings instead of errors: a warning that nobody has to act on is soon not read.
