# DESIGN.md is a names-only map

Date: 2026-12-13 · Status: active

## Decided

`DESIGN.md` names every token and shared component and says what each is for. It holds no colour, shadow or timing values. Each value has one home: `src/app/globals.css` for tokens, `src/app/lib/motion.ts` for motion. The one exception is the radius table (see the radius decision).

## Why

The old file repeated values from `globals.css`. On 2026-12-13 twelve of them disagreed with the code, among them the font, the action green and the motion timings. A copy goes stale without anyone noticing; a name either exists or it does not, and that can be checked with a search.

## Rejected

- Keep the values and add a check that compares them: more tooling for a problem that removing the copy solves.
- Generate `DESIGN.md` from `globals.css`: the roles and rules are written by hand, so only half the file could be generated.
