# The radius scale lives in the map

Date: 2026-12-13 · Status: active

## Decided

The nine radius sizes keep their home in `DESIGN.md` section 5. That table is the one place in the map that holds values. Code writes them as bracket classes (`rounded-[20px]`) with `corner-squircle`. A bracket radius that is on the scale is correct; one that is not is refused.

## Why

`globals.css` has one radius token, `--radius-4xl`, and nothing uses it. All 35 bracket radii in `src` are on the scale already, so the scale works; it only lacks names in CSS. Giving it names means new tokens in `globals.css`, and this setup was not allowed to change that file.

## Rejected

- Add `@theme` names with the same values: no visible change, but it edits the token file and then 35 class names in components. It can be done later as its own change; this decision is then superseded.
- Drop the table: the values would have no home at all.

## What this costs

Lint must know the scale from a list, not from the token file. Of the 35 baselined radii, only the two `rounded-[28px]` have a token to move to.
