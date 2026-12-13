# Named Tailwind radii are refused

Date: 2026-12-13 · Status: active

## Decided

Lint refuses named radius classes (`rounded-sm` to `rounded-4xl`, also with a side such as `rounded-t-xl`). `rounded-full` and `rounded-none` stay allowed. The nine files that used a named radius on this date are on a baseline of their own in `eslint/design-baseline.js`: there the rule warns, and the colour rules stay errors.

## Why

`.claude/rules/tokens.md` allows only the scale in `DESIGN.md` section 5, in bracket form. A named radius hides its value and may be off the scale. The first lint rule only read bracket radii, so the proof run could add `rounded-md` unseen.

## Rejected

- Fix the nine files now: it changes pixels, so it waits for the fixes branch.
- Put the files on the main baseline: that would turn the colour rules into warnings in the `ui/` primitives.
