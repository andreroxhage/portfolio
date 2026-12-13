# Owner review: footer headings and the card shadow

Date: 2026-12-13 · Status: active

## Decided

- Footer column headings use `text-neutral-400`. This sits between the old `text-surface-dark-foreground/50` and the first fix, `text-surface-dark-muted`.
- The desktop project card keeps its inline `boxShadow`. The soft-edge trial (#20) stays reverted, and its lint warning stays on the baseline.

## Why

The owner reviewed the before and after page. The first footer fix made the headings as loud as the links below them; the old value failed AA at the worst point of the photo (4.16). `neutral-400` is a solid token and gives about 6.8 there, computed from the token values. The owner did not like how the card looked with the soft edge.

## Rejected

- `text-surface-dark-muted` on the headings: too close to the link colour.
- An alpha colour on the headings: text sits on solid tokens.
- `.surface-lock-dark .shadow-soft-edge` for the card: the owner prefers the card as it is.
