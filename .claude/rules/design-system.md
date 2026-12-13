---
paths:
  - 'src/**/*.{ts,tsx,js,jsx,css}'
---

# Design System Rule

`DESIGN.md` at the project root is the map: it names every token and shared component and says what each is for. It is the single source of truth for what exists. It holds no values; each value has one home, named in its section 1.

1. **Find before you build.** Read `DESIGN.md` section 9 before adding a component, and sections 3 to 8 before adding a style. Reuse or extend what is there.
2. **Tokens only.** Style with the names in the map. The policy per kind (colour, radius, type, size, motion) and its exceptions are in `.claude/rules/tokens.md`.
   `npm run lint` enforces the colour and radius parts (`eslint/design-rules.js`). Never add a file to `eslint/design-baseline.js` or a disable comment; use the token.
3. **Keep the map true.** When you add, rename or remove a token, a `ui/` primitive or a shared component, update `DESIGN.md` in the same change. A value changes in its home only, never in the map.
   A new token, component or variant is also shown on `/designsystem` (`src/app/designsystem/`, dev only).
4. **Squircle.** Every rectangular curved surface takes `corner-squircle` with an explicit radius from the scale. `rounded-full` takes none.
5. **Reduced motion.** Gate every animation behind `useReducedMotion()`.
6. **Write down the why.** A choice that a later session could undo by accident gets a file in `docs/decisions/` (format in its `README.md`).

Where the map and the code disagree, say so and fix the map; do not change a token value to match the map.

## Content pages are free ground

Rules 1 and 3 are for shared UI. On a content page (`src/app/work/**/content/`), new layouts, visuals and interactions are welcome: inventing a new way to show a project is the point of the page.

- A piece used on one page stays in that page's file or folder. It needs no entry in `DESIGN.md` and none on `/designsystem`.
- It moves to shared components, and into the map, when a second page uses it.
- Colour, radius, squircle and reduced motion (rules 2, 4 and 5) still apply everywhere, and lint checks them here too.
