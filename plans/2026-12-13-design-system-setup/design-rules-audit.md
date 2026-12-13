# Design rules audit — sprint 09 (2026-12-13)

The design system on `design-system-setup` (`7bd259a`), checked against the owner's Notion page **Design rules** and its eleven subpages. All twelve pages were fetched with the Notion connector on 2026-12-13 (last edited 3 Dec 2026). Rules are cited by page title. Each finding also names the AI for UI skill and section behind it (DISPATCH rule 12); section 0 says which skill sources were read and where they differ. No repo file was changed.

Sprints 10 and 11 apply batch A and batch B, one commit per finding, on the local branch `design-system-fixes`. Each fix names the file, the class or token, the value before and after, and the page that shows it.

## How this was measured

- **Contrast** is computed, not judged. Each oklch value from `src/app/globals.css` is converted OKLab → linear sRGB → sRGB (clipped to gamut), then WCAG 2.x relative luminance. An alpha colour is blended over its real surface in sRGB, as the browser does. Check: the converter gives `rgb(115,184,125)` for `--primary` (light), the same as Chrome's canvas.
- **Surfaces.** Each pair was taken from a real class in `src` (a grep of every colour class), on the surface it sits on, light and dark, including the `.surface-lock-dark` block (nav, footer, home project grid).
- **Browser** (dev server on port 3109, stopped after): `/`, `/work`, `/work/project/join-cx`, `/work/experiment/varv`, `/work/experiment/meal-planning-agents` and `/designsystem` at 320 px for reflow; the same pages at 720 px with the root font size at 200 % for text zoom; light and dark; a keyboard Tab walk of `/`. The dev server answered one request with 500 because it ran with placeholder R2 values (the video API); not a design finding.
- **Limits.** Screen readers and `forced-colors` were not tested in a real mode. Content pages (`src/app/work/**/content/`) were audited for colour, radius, squircle and reduced motion only (`.claude/rules/design-system.md`, "Content pages are free ground").

## 0. Skill sources (DISPATCH rule 12)

Two read-only sources, used next to the Notion rules.

- **Website** `https://aiforui.dev/skills` (page updated 2026-12-08), fetched 2026-12-13: the index and all 21 skill pages plus 4 workflow pages answered 200. Only the linked `mental-models.md` was not fetched. The site is Emil Kowalski's motion-first set (`emil-design-eng`, `animate`, `choreograph`, `review-animations`, `mobile-native`, `gestures`, `break-ui`, `fix-layout-shift`, `pick-ui-library` and others). It lists **none** of `better-*`, `build-design`, `explain-interface` or `interface-review`; of the brief's list only `pick-ui-library` is on it. It has almost no numbers for contrast, radius, type or focus.
- **Installed** `~/Projects/Personal/home/skills/`. Read: `better-accessibility` (`SKILL.md`, `focus-and-keyboard.md`, `motion-and-zoom.md`, `hit-areas.md`), `better-colors` (`SKILL.md`, `contrast.md`, `color-usage.md`, `token-naming.md`), `better-ui` (`SKILL.md`, `surfaces.md`, `icons.md`), `better-typography` (`SKILL.md`, `spacing-and-sizing.md`), `better-layout/SKILL.md`, `better-writing/SKILL.md`, `better-interface/SKILL.md`, `interface-review/SKILL.md`, `break/SKILL.md`, and the installed copies of the website's `animate`, `choreograph`, `review-animations` (`SKILL.md`, `STANDARDS.md`), `emil-design-eng` and `mobile-native`. `build-design`, `explain-interface` and `pick-ui-library` cover no audit topic. Dates: the `better-*` and `break` files 2026-10-11; the Emil copies 2026-11-15.

**Where the website and the installed skills differ** (rule 12: follow the newer, which is the website):

1. **Break.** The installed `break` is a different skill from the website's "Break UI": it renders one component on a scratch page and only observes, naming a `better-*` owner per break. The website's version feeds worst-case data and adds a "Demo data / Worst case" toggle. Followed the website for the idea (worst-case data per component, section 7); no harness page was built, because this sprint changes no file.
2. **Missing locally.** The website lists 11 skills that are not installed (`animation-vocabulary`, `ask-emil`, `apple-design`, `animation-performance`, `fix-layout-shift`, `interrupt-ui`, `find-animation-opportunities`, `improve-animations`, `remove-animations`, `animate-expo`, `ask-sonner`). Only `fix-layout-shift` (`tabular-nums`) bears on this audit; the repo passes it.
3. **Hover gating.** The installed `mobile-native` and `review-animations` ask for `(hover: hover) and (pointer: fine)`; the website's Mobile Native page as fetched names `(hover: hover)`. Following the website, Tailwind 4's `hover:` passes; the stricter installed form is in "only listed" 15.
4. **Same values.** Easing `cubic-bezier(0.23, 1, 0.32, 1)` for UI, never ease-in on UI, UI motion under 300 ms, stagger 30–80 ms with the group done in about 300 ms: identical on the website and in the installed copies.

**Where the installed `better-*` skills differ from Notion or the Emil set** (no website version exists to break the tie):

5. **Stagger and exit.** `better-ui` uses a 100 ms stagger, 12 px travel and 4 px blur; Notion says 6–8 px travel and the website's Choreograph says 30–80 ms. Followed Notion and the website (newer) in #15.
6. **Focus style.** `better-accessibility` prefers the browser's own focus ring; Notion asks for a 2 px ring with a 2 px offset. The owner's Notion rule wins in #4 and #5; "only listed" 1 now notes that the browser ring passes the skill.
7. **Reduced motion.** `better-ui`, `review-animations` (standard 8) and Notion keep an opacity fade under reduced motion and drop only movement, scale and blur. The repo's rule 5 says gate every animation. So #16 is now an owner call (N7).
8. **Theme switch.** `better-ui` says suppress transitions on a theme switch; `DESIGN.md` and the showcase document a 0.3 s cross-fade. Owner call (N9).
9. **Icon stroke.** `better-ui` measures the rendered stroke: a 24 px-grid icon drawn at 16 px scales its stroke by 16/24. Notion gives the same px targets. Owner call (N8).

## 1. Contrast, measured

Thresholds from **Color and contrast**: 4.5:1 for text, 3:1 for large text (24 px, or 18.67 px bold), 3:1 for UI boundaries, states and focus rings. L = light theme, D = dark theme. "Lock" = inside `.surface-lock-dark`.

### Text

| Pair (class on surface)                                            | Where it is used                                                         | L                                                                            | D                  | Need | Result                       |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------ | ---------------------------------------------------------------------------- | ------------------ | ---- | ---------------------------- |
| `foreground` on `background`                                       | Body text, every page                                                    | 10.93                                                                        | 13.76              | 4.5  | pass                         |
| `muted-foreground` on `background`                                 | Secondary text, `/work`                                                  | 5.58                                                                         | 7.63               | 4.5  | pass                         |
| `muted-foreground` on `secondary`                                  | `ListRow` hover and focus                                                | 5.26                                                                         | 7.10               | 4.5  | pass                         |
| `muted-foreground` on `muted`                                      | `ListRow` active; `Tabs` list                                            | 4.59                                                                         | 7.21               | 4.5  | pass (thin margin in L)      |
| `muted-foreground` on `card`                                       | `ui/card`                                                                | 5.91                                                                         | 6.78               | 4.5  | pass                         |
| `card-foreground` on `card`                                        | `ui/card`                                                                | 11.59                                                                        | 16.60              | 4.5  | pass                         |
| `secondary-foreground` on `secondary`                              | `Badge`/`Button` secondary                                               | 10.31                                                                        | 15.44              | 4.5  | pass                         |
| `surface-dark-foreground` on `surface-dark`                        | Detail-page titles, nav                                                  | 10.93                                                                        | 17.67 (lock 18.15) | 4.5  | pass                         |
| `surface-dark-muted` on `surface-dark`                             | Meta text                                                                | 6.92                                                                         | 13.01 (lock 13.36) | 4.5  | pass                         |
| `surface-dark-muted` on `surface-dark-card`                        | `DiagramNode`, select                                                    | 7.33                                                                         | 12.22              | 4.5  | pass                         |
| `surface-dark-muted` on `surface-dark-elevated`                    | Card hover                                                               | 6.52                                                                         | 10.80              | 4.5  | pass                         |
| `surface-dark-foreground` on `surface-dark-elevated`               | Card hover                                                               | 10.31                                                                        | 14.68              | 4.5  | pass                         |
| `surface-dark-muted` on `background`                               | Detail pages (they sit on `bg-background`)                               | 6.92                                                                         | 13.76              | 4.5  | pass                         |
| `background` on `foreground`                                       | `not-found` button, `Diagram` "you" tone                                 | 10.93                                                                        | 13.76              | 4.5  | pass                         |
| **`primary-foreground` on `primary`**                              | `RepoCallout` button (16 px / 500), `Badge`/`Button` default             | **2.37**                                                                     | **2.69**           | 4.5  | **FAIL** (#1)                |
| **`primary-foreground` on `primary-600`**                          | `RepoCallout` button hover                                               | **2.68**                                                                     | **2.60**           | 4.5  | **FAIL** (#1)                |
| **`accent-foreground` on lock `surface-dark-elevated`**            | `ProjectCardDesktop` "View Project" hover (the home grid is locked dark) | **2.22**                                                                     | 6.22               | 4.5  | **FAIL** (#6)                |
| `accent-foreground` on `accent`                                    | `Button` outline/ghost hover, `Badge` outline hover (not imported)       | 4.77                                                                         | **1.20**           | 4.5  | **FAIL** D (#10)             |
| **`surface-dark-muted/60` on `background`**                        | "Content coming soon" fallback, experiment and writing pages             | **2.76**                                                                     | 5.25               | 4.5  | **FAIL** L (#7)              |
| **`::selection`: `foreground` on `neutral-200`**                   | Selected text, every page                                                | 10.31                                                                        | **1.30**           | 4.5  | **FAIL** D (#8)              |
| **Footer heading `surface-dark-foreground/50`** on the photo scrim | `Footer.js:65`, `:117` (lock, 18–20 px / 500)                            | 4.93 on pure black; **4.16** where the `black/80` scrim covers a white pixel | same (locked)      | 4.5  | **FAIL** worst case (#9)     |
| `primary-800` link on `background`                                 | `AtWorkSection` "See my work", `Prose` links, `RepoHeaderLink`           | 4.56                                                                         | —                  | 4.5  | pass (by 0.06)               |
| `primary-800` on `secondary` / `sd-elevated`                       | No live link sits there today                                            | 4.30 / 4.30                                                                  | —                  | 4.5  | fail, not used (only listed) |
| `primary-900` link hover on `background` / `sd-elevated`           | Hover                                                                    | 6.73 / 6.34                                                                  | —                  | 4.5  | pass                         |
| `primary-500` link on `background` / `sd-elevated`                 | Dark links                                                               | —                                                                            | 9.54 / 7.49        | 4.5  | pass                         |
| `primary-400` hover on `background`                                | Dark hover                                                               | —                                                                            | 10.93              | 4.5  | pass                         |
| `primary-300` hover on lock `surface-dark`                         | Nav hover                                                                | 13.12                                                                        | 13.12              | 4.5  | pass                         |
| **`text-primary`** on `background`                                 | `Button` `link` variant (not imported)                                   | **2.21**                                                                     | 7.37               | 4.5  | **FAIL** L (#11)             |
| Brand title colours (`projects.ts`) on `background`                | `ProjectHeader`, large text                                              | 8.76 / 6.50 / 6.52                                                           | 7.85 / 7.39 / 6.16 | 3.0  | pass                         |

### UI parts and focus

| Pair                                                                        | Where                                                  | L          | D         | Need                                     | Result                     |
| --------------------------------------------------------------------------- | ------------------------------------------------------ | ---------- | --------- | ---------------------------------------- | -------------------------- |
| **`ring` on `background`**                                                  | `ListRow`, `Prose` link focus                          | **2.21**   | 7.37      | 3.0                                      | **FAIL** L (#2)            |
| **`ring` on `secondary`**                                                   | `ListRow` focus (the row turns `bg-secondary`)         | **2.08**   | 6.86      | 3.0                                      | **FAIL** L (#2)            |
| **`ring/50` on `background`**                                               | `RepoLink` focus; `Badge`, `Button`, `Tabs`            | **1.46**   | **2.53**  | 3.0                                      | **FAIL** (#4)              |
| **`primary-500` ring on `surface-dark-card`**                               | `Select` trigger `focus:ring-1` (not imported)         | **2.11**   | 8.48      | 3.0                                      | **FAIL** L (#5)            |
| **`input` border on `background`**                                          | `Select`, `Button` outline in dark (not imported)      | **1.22**   | **1.27**  | 3.0                                      | **FAIL** (#12)             |
| Diagram connectors `foreground/30` on the `bg-secondary` frame              | `Diagram/index.tsx:126`, `:146`, `:228`; `varv.tsx:55` | 1.73       | 2.18      | 3.0 if needed to understand              | fail (needs your call, N4) |
| `ListRow` chevron `muted-foreground/35`                                     | `ListRow.tsx:36`                                       | 1.64       | 1.81      | 3.0 if needed                            | decorative (only listed)   |
| Footer back-to-top icon `neutral-200` on `neutral-600`; hover `primary-500` | `Footer.js:38`                                         | 6.52; 3.48 | same      | 3.0                                      | pass                       |
| `border` token on `background`                                              | Hairlines, dividers                                    | 1.23       | 1.21      | none (structure, not a control boundary) | n/a                        |
| Chart slots                                                                 | `check-chart-palette.mjs`                              | all ≥ 3:1  | all ≥ 3:1 | 3.0                                      | pass (script)              |

## 2. Rules that pass

- **Accessibility.** Reflow at 320 px: no horizontal scroll on any of the six pages. No `maximum-scale` or `user-scalable`. Every focusable element shows a focus ring (browser default or a styled ring); the ring is not always the site's own (see "only listed").
- **Radius and nesting.** `Select` content 12 = item 8 + 4 padding. `RepoCallout` (20, `p-6`) and `DiagramNode` (12, `p-4`): padding ≥ 24 px or larger than the radius, so the inner element keeps its own small radius, as the rule says. `image-depth-outline` is exactly the rule's `outline: 1px solid; outline-offset: -1px` at 10 % black / white.
- **Surfaces.** `.shadow-soft-edge` light values match the Notion card ring (0.06 / 0.06 / 0.04, hover +0.02). Dividers (`WorkNavigation` `border-t`, footer `hr`, nav `hr`) are structure and stay borders. No `z-[…]` values.
- **Type.** Titles use `leading-tight` (1.25). `tabular-nums` is on the one counter (`DiagramNode` step). No prices, timers or numeric columns exist. `-webkit-font-smoothing` is set once on `body`.
- **Interaction states.** Tailwind 4 `hover:` is gated by `(hover: hover)`. `BUTTON_PRESS_SCALE` is 0.96. Touch targets: `ThemeToggle` `size-11`, footer button 64 px, links `min-h-11`.
- **Consistency.** Lint already refuses raw colours and off-scale radii.
- **Skill checks that pass.** `lang="en"` on `<html>` and `antialiased` once on the root (`better-typography`); no `...`, `--` or "Click here" / "Oops" strings (`better-typography`, `better-writing`); no `px` letter-spacing or line height; `select-none` only on separators and a select item (`better-typography`); `tabular-nums` on the one counter (website Fix Layout Shift).

## 3. Findings

Ranked: accessibility failures first, then system-wide token fixes, then single components. Type of change: **token value change**, **new token**, **class swap** or **component change**.

### Accessibility failures

**#1 · White text on the action green fails AA.** _Color and contrast_ ("Put white text on step 600, not 500"; AA 4.5:1).
Skill: `better-colors` (`contrast.md`; "`text-white` on a `500` fill → move the fill to `600`"); `better-interface` (escalation trigger: text contrast).
Evidence: `primary-foreground` on `primary` 2.37 L / 2.69 D; on the hover fill `primary-600` 2.68 L / 2.60 D. Live on every experiment page with a repo (`RepoLink.tsx:78`, 16 px / 500, measured in the browser). The `Badge` and `Button` default variants use the same pair.
Fix: a taste call between two token value changes → **N1**.

**#2 · The focus ring is too pale in light mode.** _Interaction states and details_ ("a 2px ring with a 2px offset, at 3:1 against everything it crosses"); _Color and contrast_.
Skill: `better-accessibility` (`focus-and-keyboard.md`: a custom ring needs 3:1 against every colour it crosses).
Evidence: `--ring` `0.72 0.11 148` gives 2.21 on `background`, 2.08 on `secondary` (`ListRow` focus).
Fix (token value change): `src/app/globals.css`, `:root`, `--ring: 0.72 0.11 148;` → `--ring: 0.62 0.11 148;`. New ratios: 3.23 on `background`, 3.05 on `secondary`, 3.42 on `card`. Hue and chroma kept; dark `--ring` unchanged (7.37). `DESIGN.md` needs no edit. Shows on: `/work` (Tab to a row).
Batch A · visible: yes, on keyboard focus only.

**#3 · The closed nav menu keeps four invisible tab stops.** _Accessibility_ ("Give every pointer path a keyboard path"); WCAG 2.4.7 / 2.4.11.
Skill: `better-accessibility` (`focus-and-keyboard.md`: never leave focusable elements in a hidden region; `inert`, not `aria-hidden`); `better-interface` (trigger: focus with no visible indicator).
Evidence: on `/`, Tab 3 to 6 land on "About me", "Work", "LinkedIn" and the e-mail link while the menu is closed. Their container has `height: 0`, `opacity: 0` and `pointer-events: none` but stays focusable (`FloatingNav.tsx:561–571`).
Fix (component change): `src/app/components/Navbar/FloatingNav.tsx:561`, on the `motion.div` with `ref={contentRef}`, add `inert={!isExpanded}` (React 19.2 takes a boolean). Shows on: every page, keyboard.
Batch A · visible: no.

**#4 · Half-alpha focus rings fail 3:1.** _Interaction states and details_; _Color and contrast_ ("Use solid tokens under text; alpha colours cannot be checked reliably").
Skill: `better-accessibility` (`focus-and-keyboard.md`, 3:1 ring); `better-colors` (`contrast.md`: no alpha colours where contrast matters). The skill's cheaper fix is the browser ring (section 0, point 6).
Evidence: `ring/50` is 1.46 L / 2.53 D on `background`.
Fix (class swap), in each place `focus-visible:ring-[3px] focus-visible:ring-ring/50` → `focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`:

- `src/app/components/RepoLink.tsx:13` (live: experiment pages with a repo)
- `src/components/ui/badge.tsx:7`
- `src/components/ui/button.tsx:8`
- `src/components/ui/tabs.tsx:45` (keep its `focus-visible:border-ring`; drop `focus-visible:outline-ring focus-visible:outline-1`, the ring replaces it)
  New ratio: 3.23 L (after #2) / 7.37 D. Shows on: `/work/experiment/meal-planning-agents` (Tab to "GitHub"), `/designsystem`.
  Batch A · visible: yes, on keyboard focus only.

**#5 · The `Select` trigger has a 1 px `:focus` ring at 2.11.** _Interaction states and details_ ("Style `:focus-visible`, not `:focus`").
Skill: `better-accessibility` (`focus-and-keyboard.md`: style `:focus-visible`).
Evidence: `src/components/ui/select.tsx:21` `focus:ring-1 focus:ring-primary-500`; 2.11 on `surface-dark-card` (L). Not imported.
Fix (class swap): `'focus:ring-1 focus:ring-primary-500'` → `'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'`. New ratio 3.42 L (after #2) / 6.55 D. `DESIGN.md` section 3, `--color-primary-500` row: drop "focus ring of the select primitive". Shows on: `/designsystem`.
Batch A · visible: no (only `/designsystem`).

**#6 · "View Project" hover text is 2.22 on the locked-dark card.** _Color and contrast_ ("Never borrow a token for another role"; AA).
Skill: `better-colors` (`color-usage.md`: one role per token; `contrast.md`: measure the rendered pair).
Evidence: `src/app/components/projectHoverEffect/ProjectCardDesktop.tsx:150` `hover:text-accent-foreground`. The home grid sits in `surface-lock-dark` (`RecentProjects.tsx:13`), but `--accent-foreground` does not flip there: 0.45 on 0.25 = 2.22 in light mode. The accent-foreground token is borrowed as link text.
Fix (class swap): `hover:text-accent-foreground` → `hover:text-primary-300` (the map's link hover on an always-dark surface). New ratio 10.61 in both themes. Shows on: `/` (desktop, expand a project card, hover "View Project").
Batch A · visible: yes (hover colour).

**#7 · "Content coming soon" is 2.76.** _Color and contrast_ (solid tokens under text); `DESIGN.md` section 3 ("use without an alpha modifier").
Skill: `better-colors` (`contrast.md`: no text on alpha colours).
Evidence: `text-surface-dark-muted/60` on `background`, 2.76 L.
Fix (class swap): `src/app/work/experiment/[slug]/ExperimentPageClient.tsx:67` and `src/app/work/writing/[slug]/WritingPageClient.tsx:61`, `text-surface-dark-muted/60` → `text-surface-dark-muted`. New ratio 6.92 L / 13.76 D. Shows on: only a page with no content file (none today).
Batch A · visible: no.

**#8 · Selected text is unreadable in dark mode.** _Color and contrast_ ("Measure each pair on the surface it really sits on… in every theme and state").
Skill: `better-typography` (Keep useful text selectable: the selected pair stays legible); `better-colors` (`contrast.md`).
Evidence: `globals.css` `::selection` uses `--color-neutral-200` (does not flip) with `oklch(var(--foreground))` (flips to 0.87): 1.30 D.
Fix (component change in `globals.css`; no token value changes): after the two `::selection` blocks add

```css
:is(.dark) ::selection {
  background-color: var(--color-neutral-700);
}
:is(.dark) ::-moz-selection {
  background-color: var(--color-neutral-700);
}
```

New ratio 7.93 D (light unchanged, 10.31). `DESIGN.md` section 3: the `--color-neutral-700` row gets "text selection background in dark mode"; the "Text selection" rule says light uses `neutral-200`, dark `neutral-700`. Shows on: any page, dark, select text.
Batch A · visible: yes (dark selection colour).

**#9 · Footer column headings drop to 4.16 over the photo.** _Color and contrast_ (solid tokens under text; AA for 18–20 px / 500).
Skill: `better-colors` (`contrast.md`: no text on alpha colours; measure on the real surface).
Evidence: `src/app/sections/Footer.js:65` and `:117` `text-surface-dark-foreground/50` over a scrim of `md:from-black/80` on a photo: 4.93 on pure black, 4.16 where the scrim covers a white pixel.
Fix (class swap): both lines, `text-surface-dark-foreground/50` → `text-surface-dark-muted`. New ratio 8.53 at the worst point. The headings get brighter but stay below the link text (`surface-dark-foreground`). Shows on: `/` footer.
Batch A · visible: yes.

**#10 · Accent text on the accent fill is 1.20 in dark mode.** _Color and contrast_ ("Fix contrast by changing lightness, not hue").
Skill: `better-colors` (`contrast.md`: fix by lightness, hold the hue).
Evidence: `.dark` `--accent-foreground: 0.7 0.09 148` on `--accent: 0.75 0.1 148` = 1.20. Used by `Button` outline/ghost hover and `Badge` outline hover (not imported). Apply after #6, which removes the only other use.
Fix (token value change): `globals.css`, `.dark`, `--accent-foreground: 0.7 0.09 148;` → `--accent-foreground: 0.375 0.09 148;`. New ratio 4.59. Light unchanged (4.77). Shows on: `/designsystem` (dark, hover the outline button).
Batch A · visible: no (only `/designsystem`).

**#11 · The `Button` `link` variant is 2.21 in light mode.** _Color and contrast_; `DESIGN.md` section 3 ("Link text is `text-primary-800` on light surfaces and `text-primary-500` in dark mode").
Skill: `better-colors` (`contrast.md`).
Evidence: `src/components/ui/button.tsx:22` `text-primary`, 2.21 L. Not imported.
Fix (class swap): `link: 'text-primary underline-offset-4 hover:underline'` → `link: 'text-primary-800 dark:text-primary-500 underline-offset-4 hover:underline'`. New ratio 4.56 L / 9.54 D. Shows on: `/designsystem`.
Batch A · visible: no.

**#12 · The input border is 1.22.** _Color and contrast_ ("3:1 for UI boundaries").
Skill: `better-colors` (`contrast.md`, 3:1 for control boundaries); `better-accessibility` (WCAG 1.4.11).
Evidence: `--input` `0.91 0.025 80` L / `0.25 0.01 70` D on `background`: 1.22 / 1.27. Used by `Select` and the dark `Button` outline (not imported); no form on the live site.
Fix (token value change): `globals.css` `:root` `--input: 0.91 0.025 80;` → `--input: 0.65 0.025 80;`; `.dark` `--input: 0.25 0.01 70;` → `--input: 0.475 0.01 70;`. New ratio 3.01 L / 3.05 D on `background`. Shows on: `/designsystem`.
Batch A · visible: no (only `/designsystem`).

**#13 · Scroll-driven zoom up to 9× ignores reduced motion.** _Accessibility_ ("Wrap movement in `prefers-reduced-motion: no-preference`"); `.claude/rules/design-system.md` rule 5.
Skill: `better-accessibility` (`motion-and-zoom.md`: stop parallax entirely under reduced motion); `review-animations` (standard 8); `better-interface` (trigger: motion ignoring reduced motion).
Evidence: `src/app/components/ZoomParallax/ZoomParallax.js:22–26` scale 2.5× to 9× on scroll; no `useReducedMotion`. The `globals.css` reduced-motion block cannot stop a Framer Motion value. On the home page (md and up).
Fix (component change): import `useReducedMotion` from `@/app/hooks/useReducedMotion`; add `const reducedMotion = useReducedMotion();` after line 16; on lines 22–26 each output range becomes `reducedMotion ? [1, 1] : [1, 2.5]` (and `[1, 5]`, `[1, 6]`, `[1, 8]`, `[1, 9]`). Shows on: `/` with reduced motion on, desktop.
Batch B · visible: no (only with reduced motion on).

**#14 · The project card image fader cycles forever and ignores reduced motion.** _Accessibility_ (anything that moves on its own for more than 5 seconds needs a pause control); _Motion_ ("Never ease-in on UI"); rule 5. Review input.
Skill: `better-accessibility` (`motion-and-zoom.md`: WCAG 2.2.2 and no autoplay under reduced motion); `review-animations` and `emil-design-eng` (never ease-in on UI; website and installed agree).
Evidence: `src/app/components/ImageFader.js:11–18` `setInterval` every 5 s, no reduced-motion check; `:62` `transition={{ duration: 0.28, ease: [0.4, 0, 1, 1] }}` is ease-in. The alt text is hard-coded to Join's mockup (`:41–43`), but the fader also shows another project's image (`projects.ts:36`).
Fix (component change), `ImageFader.js`:

- import `useReducedMotion` and `{ DURATION, EASING }` from `@/app/lib/motion`; `const reducedMotion = useReducedMotion();`; first line of the interval effect: `if (reducedMotion || images.length < 2) return;`, and add `reducedMotion` to its deps.
- `:62` → `transition={{ duration: DURATION.MEDIUM, ease: EASING.ENTER }}`.
- signature `({ images, intervalTime = 5000, alt = '' })`, `:41–43` → `alt={alt}`; in `ProjectsGrid.tsx` at the `<ImageFader` call (about line 158) add ``alt={`${item!.title} interface`}``.
  Shows on: `/` desktop, expand "Join CX".
  Batch B · visible: no (reduced motion only; the fade curve changes within 80 ms).

**#15 · The project grid's entrances ignore reduced motion and travel 64 px.** _Motion_ ("keep travel small (6–8px)"; "Exit faster and smaller than enter"); rule 5.
Skill: `better-ui` (Motion: movement only under `no-preference`); `review-animations` (standard 8; UI under 300 ms); travel from Notion, not `better-ui`'s 12 px (section 0, point 5).
Evidence: `src/app/components/projectHoverEffect/ProjectsGrid.tsx:65` `y: 12`, `:148` and `:175` `y: -64`, `:150` and `:177` exit `y: 16`, durations 0.4 to 0.6 s; no reduced-motion check.
Fix (component change): import `useReducedMotion`; `const reducedMotion = useReducedMotion();`; `:65` `initial={reducedMotion ? false : { opacity: 0, y: 12 }}`; `:148` and `:175` `initial={{ opacity: 0, y: reducedMotion ? 0 : -8 }}`; `:150` and `:177` `exit={{ opacity: 0, y: reducedMotion ? 0 : 8 }}`. Durations stay (raw values; see "only listed" 6).
Batch B · visible: yes (the preview panel drops 8 px instead of 64 px).

**#16 · Three page fades ignore reduced motion. Moved to N7.** Rule 5; _Motion_.
Skill: `better-ui` (Motion: the reduced-motion fallback is an opacity cross-fade); `review-animations` (standard 8: keep opacity, drop movement). Both, and Notion, allow these fades; only repo rule 5 does not. So it is an owner call.
Evidence: opacity-only fades with no check: `WorkNavigation.tsx:81–83`, `work/project/[slug]/ProjectPageClient.tsx:22–24`, `work/project/[slug]/layout.tsx:49–52` (a full-screen fade from black).
Fix: see N7.

**#17 · Diagram chips overflow at 200 % text zoom.** _Accessibility_ ("Survive 200% text zoom… without horizontal scroll"); _Design-system consistency and stress tests_.
Skill: `better-layout` (Plan for growth and clipping; 200 % zoom clipping is `HIGH`); `better-typography` (Wrap deliberately: `nowrap` only where a break looks broken, never at the cost of overflow).
Evidence: at 720 px with 200 % text, `/work/experiment/varv` scrolls to 748 px and `/work/experiment/meal-planning-agents` to 774 px; the offender is `DiagramChip` (`Diagram/index.tsx:68`, `whitespace-nowrap`). All other pages: no overflow.
Fix (class swap): `Diagram/index.tsx:68`, `whitespace-nowrap` → `max-w-full text-balance`. Shows on: the two experiment pages at 200 % zoom.
Batch B · visible: no at 100 % (chips fit on one line today).

### System-wide token and shared-component fixes

**#18 · Named radii and a squircle-less `Badge`.** _Radius and nesting_ ("Keep one small radius scale… write it down"; "Outer radius = inner radius + padding"; "Try `corner-shape: squircle`"); `tokens.md` radius policy. Review input.
Skill: `better-ui` (`surfaces.md`: concentric radius). `better-interface` says a radius you only disagree with is no finding; this one breaks the project's own scale (`DESIGN.md` section 5, `tokens.md`).
Evidence: 14 named radii in 9 files (the `namedRadiusBaseline` in `eslint/design-baseline.js`). `badge.tsx:7` and `button.tsx:8` have no `corner-squircle`. `Tabs`: list `rounded-lg` (8) with `p-1` holds a trigger `rounded-md` (6): 8 ≠ 6 + 4.
Fix (class swap), each to the scale in `DESIGN.md` section 5, with `corner-squircle`:

- `rounded-xl` → `rounded-[12px]` (same 12 px): `not-found.tsx:16`, `:22`; `ProjectLayout.tsx:111`, `:122`; `ProjectPageClient.tsx:31`; `ExperimentPageClient.tsx:55`; `WritingPageClient.tsx:51`; `ui/card.tsx:10` (add `corner-squircle` there).
- `rounded-md` → `rounded-[8px] corner-squircle`: `badge.tsx:7`, `button.tsx:8`; `button.tsx:26` and `:27` → `rounded-[8px]` (the base adds the squircle).
- `tabs.tsx:29` `rounded-lg` → `rounded-[12px] corner-squircle`; `tabs.tsx:45` `rounded-md` → `rounded-[8px] corner-squircle` (12 = 8 + 4).
- Then empty `namedRadiusBaseline` in `eslint/design-baseline.js` (keep the export). Lint must show 0 named-radius warnings.
  Shows on: `/designsystem`; any unknown URL (404).
  Batch B · visible: no on live pages (12 = 12); yes on `/designsystem` (6 → 8 px, tabs 8 → 12 px).

**#19 · The dark soft edge glows instead of one ring.** _Surfaces, borders and shadows_ ("In dark mode, drop depth shadows: use a lighter surface plus one white ring, `0 0 0 1px oklch(1 0 0/0.08)` (hover 0.13)").
Skill: `better-ui` (`surfaces.md`: dark mode, one ring at 0.08, hover 0.13; the same values as Notion).
Evidence: `globals.css` `:is(.dark) .shadow-soft-edge` is three white layers at 0.06 / 0.04 / 0.02; hover 0.08 / 0.06 / 0.04.
Fix (token value change): `:is(.dark) .shadow-soft-edge { box-shadow: 0 0 0 1px oklch(1 0 0 / 0.08); }` and `:is(.dark) .shadow-soft-edge-hover { box-shadow: 0 0 0 1px oklch(1 0 0 / 0.13); }`. Shows on: `/designsystem` Depth (dark); after #20–#22 also the cards that take the class.
Batch B · visible: yes (dark edges a little crisper).

**#20 · `ProjectCardDesktop` has an inline shadow with no token.** _Surfaces, borders and shadows_ ("Store shadows as tokens"; light-mode card ring); `tokens.md` do/don't. Review input.
Skill: `better-ui` (`surfaces.md`: the shadow recipe; `1px solid transparent` under the ring).
Evidence: `ProjectCardDesktop.tsx:68–71` inline `boxShadow` (inset glow + black 0.04 / 0.04 / 0.02). Its only lint warning.
Fix (class swap): delete the `style={{ boxShadow: … }}` prop; on `:67` add `border border-transparent shadow-soft-edge` (the transparent border keeps an edge in forced-colors mode). Remove the file from `designBaseline` in `eslint/design-baseline.js`. Lint must show 0 warnings for the file. Shows on: `/` desktop project grid.
Batch B · visible: yes (edge 0.04 → 0.06 in light; in dark the 1 px top glow becomes the #19 ring).

**#21 · Cards and a secondary button drawn with hard borders.** _Surfaces, borders and shadows_ ("Use shadows for elevation and borders for structure"; "Keep `border: 1px solid transparent` under a shadow ring").
Skill: `better-ui` (`surfaces.md`: shadows for depth, transparent border); `better-layout` (Group with space, not lines).
Evidence and fix (class swap):

- `RepoLink.tsx:56` (`RepoCallout` card): `border border-border` → `border border-transparent shadow-soft-edge`.
- `RepoLink.tsx:32` (`RepoHeaderLink`): `border border-border` → `border border-transparent shadow-soft-edge`.
- `not-found.tsx:22`: `border border-border` → `border border-transparent shadow-soft-edge`.
- `Diagram/index.tsx:93` (`DiagramNode`): `border border-foreground/10` → `border border-transparent shadow-soft-edge`.
- `Diagram/index.tsx:250` (fan-out lanes, `bg-secondary` on a `bg-secondary` frame): `border border-foreground/10` → `border border-transparent shadow-soft-edge`.
- `Diagram/index.tsx:20` tone `agent`: `border-foreground/10` → `border-transparent shadow-soft-edge`.
- `Diagram/index.tsx:41` (`DiagramFrame`; its shade already separates it): `border border-foreground/5` → `border border-transparent`.
  Kept as borders (structure): the `DiagramGroup` dashed outline and the dividers.
  Shows on: `/work/experiment/meal-planning-agents` (diagram, GitHub link and callout), the 404 page.
  Batch B · visible: yes.

**#22 · `Card` and the `Button` outline variant stack a border and a shadow.** _Surfaces, borders and shadows_.
Skill: `better-ui` (`surfaces.md`).
Evidence: `ui/card.tsx:10` `border … shadow-sm`; `ui/button.tsx:17` `border bg-background shadow-xs … dark:border-input`. Not imported.
Fix (class swap): `card.tsx:10` `border py-6 shadow-sm` → `border border-transparent py-6 shadow-soft-edge`; `button.tsx:17` → `'border border-transparent bg-background shadow-soft-edge hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:hover:bg-input/50'`. Shows on: `/designsystem`.
Batch B · visible: no (only `/designsystem`).

**#23 · `DiagramGroup` breaks the nesting formula.** _Radius and nesting_.
Skill: `better-ui` (`surfaces.md`: outer = inner + padding; past 24 px padding the layers are separate surfaces).
Evidence: `Diagram/index.tsx:205` group `rounded-[20px]` with `p-3 sm:p-4` holds `DiagramNode` `rounded-[12px]`: 12 + 12 = 24 and 12 + 16 = 28, not 20. Under 640 px the group (20) sits in the frame (28, `p-4`), where the inner radius should be 12.
Fix (class swap): `Diagram/index.tsx:41` `p-4 sm:p-8` → `p-6 sm:p-8` (padding ≥ 24, so the formula stops at the frame); `:205` `rounded-[20px] … p-3 sm:p-4` → `rounded-[28px] … p-4` (28 = 12 + 16). Shows on: `/work/experiment/meal-planning-agents` (any diagram with a group), 390 px.
Batch B · visible: yes (group corners rounder; 8 px more frame padding under 640 px).

**#24 · Card body text at weight 100, balanced.** _Type and line height_ ("Keep weight 400 or heavier below 18px"; "`text-wrap: pretty` on body and card text"); `tokens.md` (no `font-light`).
Skill: `better-typography` (Fewer fonts, sizes and weights: `400` or heavier below 18 px; Wrap deliberately: `balance` never on paragraphs).
Evidence: `ProjectCardDesktop.tsx:132` `text-base md:text-lg font-thin … text-balance`.
Fix (class swap): `font-thin` → `font-normal`; `text-balance` → `text-pretty`. Shows on: `/` desktop, expanded project card.
Batch B · visible: yes.

**#25 · Card titles have body line height.** _Type and line height_ ("headings and card titles 1.2–1.3"); Design rules, "Check these first" 2.
Skill: `better-typography` (Line-height by role: headings 1.2–1.3; tight leading only on text that stays under three lines, which card titles do).
Evidence: `ProjectCardDesktop.tsx:97` and `:127` (card titles, `text-base md:text-lg`) inherit 1.5 / 1.56; `ui/card.tsx:35` `CardTitle` `leading-none` (1.0); `DESIGN.md` section 4 lists the card title as `leading-snug` (1.375).
Fix (class swap): add `leading-tight` to `ProjectCardDesktop.tsx:97` and `:127`; `card.tsx:35` `leading-none` → `leading-tight`; `DESIGN.md` section 4, Card title row: `leading-snug` → `leading-tight`. Shows on: `/` desktop project grid.
Batch B · visible: yes (cards about 5 px shorter).

**#26 · Icon stroke and set do not match the text.** _Cards, lists and type icons_ ("one icon library, outline style, one stroke weight… 1.5px at 400, 2px at 500–600"; render at the native grid); `DESIGN.md` section 9 (Tabler, 16 / 20 / 24).
Skill: `better-ui` (`icons.md`: one library per surface; rendered stroke matches text weight; inline icons at 1–1.25em).
Evidence: `RepoLink.tsx:40`, `:83` `stroke={1.5}` beside `font-medium` text. Heroicons (24 px art, stroke 1.5, scaled to 16–20 px so the stroke drops to 1–1.25 px): `ProjectCardDesktop.tsx:8` (`PlusIcon` `w-5` beside weight-500 text; `ArrowRightIcon` `w-4`) and `AtWorkSection.tsx:12` (`ArrowRightIcon` `w-4`). Off-grid sizes: `WorkBreadcrumb.tsx:38` `size={15}`; `FloatingNav.tsx:404`, `:406` `size={18}`.
Rendered stroke (`better-ui` `icons.md`): Tabler draws on a 24 px grid, so `stroke={1.5}` renders 1.0 px at 16 px and 1.25 px at 20 px; `stroke={2}` renders 1.33 / 1.67 px. Today every icon is thinner than its text.
Fix (component change). Set swap and sizes go in batch B; the stroke numbers wait for **N8**, and the `stroke` props below show option (b): `RepoLink.tsx:40`, `:83` `stroke={1.5}` → `stroke={2}`. `ProjectCardDesktop.tsx`: `import { IconPlus, IconArrowRight } from '@tabler/icons-react'`; `<IconPlus size={20} stroke={2} className="text-surface-dark-muted shrink-0" />`; `<IconArrowRight size={16} stroke={1.5} className="inline mb-1" />`. `AtWorkSection.tsx`: `<IconArrowRight size={16} stroke={1.5} className="transition-transform duration-200 group-hover:translate-x-1" />`. `WorkBreadcrumb.tsx` `size={15}` → `size={16}`. `FloatingNav.tsx:404`, `:406` `size={18}` → `size={20}`. Shows on: `/`, experiment pages with a repo.
Batch B · visible: yes (slightly heavier arrows).

**#27 · `transition-all` where named properties are meant.** _Motion_ ("Name the properties; never `transition: all`").
Skill: `better-ui` (Motion: name the properties); `review-animations` (escalation trigger: `transition: all`).
Evidence: `ui/button.tsx:8`, `ProjectCardDesktop.tsx:67`, `Footer.js:38`.
Fix (class swap): `button.tsx:8` `transition-all` → `transition-[color,background-color,box-shadow]`; `ProjectCardDesktop.tsx:67` `transition-all` → `transition-colors`; `Footer.js:38` `transition-all` → `transition-[color,transform]`. Shows on: `/`.
Batch B · visible: no.

## 4. Final table

| # | Rule (Notion page) | Skill (section) | Evidence | Exact fix | Batch | Visible |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | White text on step 600; AA 4.5 (Color and contrast) | better-colors (contrast.md) | `primary-foreground` on `primary` 2.37 L / 2.69 D, hover 2.68 / 2.60; `RepoLink.tsx:78` | See N1 | needs your call | yes |
| 2 | Focus ring 3:1 (Interaction states and details) | better-accessibility (focus-and-keyboard.md) | `--ring` 2.21 on bg, 2.08 on secondary | `globals.css` `:root` `--ring` `0.72 0.11 148` → `0.62 0.11 148` (3.23 / 3.05) | A | yes, focus only |
| 3 | Keyboard path (Accessibility) | better-accessibility (focus-and-keyboard.md) | 4 hidden nav links take focus; `FloatingNav.tsx:561` | add `inert={!isExpanded}` | A | no |
| 4 | Focus ring 3:1, solid tokens (Interaction states; Color and contrast) | better-accessibility (focus-and-keyboard.md); better-colors (contrast.md) | `ring/50` 1.46 L / 2.53 D | `RepoLink.tsx:13`, `badge.tsx:7`, `button.tsx:8`, `tabs.tsx:45` → `ring-2 ring-ring ring-offset-2 ring-offset-background` (3.23 / 7.37) | A | yes, focus only |
| 5 | `:focus-visible`, not `:focus` (Interaction states) | better-accessibility (focus-and-keyboard.md) | `select.tsx:21` 1 px `primary-500`, 2.11 | → `focus-visible:ring-2 ring-ring ring-offset-2` (3.42 / 6.55); map row | A | no |
| 6 | Never borrow a token; AA (Color and contrast) | better-colors (color-usage.md, contrast.md) | `ProjectCardDesktop.tsx:150` 2.22 on the locked card | `hover:text-accent-foreground` → `hover:text-primary-300` (10.61) | A | yes |
| 7 | Solid tokens under text (Color and contrast) | better-colors (contrast.md) | `/60` 2.76 L | `ExperimentPageClient.tsx:67`, `WritingPageClient.tsx:61` → `text-surface-dark-muted` (6.92) | A | no |
| 8 | Measure every theme and state (Color and contrast) | better-typography (Keep useful text selectable); better-colors (contrast.md) | dark `::selection` 1.30 | `globals.css`: dark `::selection` bg `neutral-700` (7.93); map rows | A | yes |
| 9 | Solid tokens under text; AA (Color and contrast) | better-colors (contrast.md) | `Footer.js:65`, `:117` 4.16 worst | `text-surface-dark-foreground/50` → `text-surface-dark-muted` (8.53) | A | yes |
| 10 | Fix by lightness (Color and contrast) | better-colors (contrast.md) | dark `accent-foreground` on `accent` 1.20 | `.dark` `--accent-foreground` `0.7 0.09 148` → `0.375 0.09 148` (4.59); after #6 | A | no |
| 11 | AA; map link rule (Color and contrast) | better-colors (contrast.md) | `button.tsx:22` `text-primary` 2.21 L | → `text-primary-800 dark:text-primary-500` (4.56 / 9.54) | A | no |
| 12 | UI boundaries 3:1 (Color and contrast) | better-colors (contrast.md); better-accessibility | `--input` 1.22 L / 1.27 D | `:root` `0.91 0.025 80` → `0.65 0.025 80`; `.dark` `0.25 0.01 70` → `0.475 0.01 70` (3.01 / 3.05) | A | no |
| 13 | Reduced motion (Accessibility) | better-accessibility (motion-and-zoom.md); review-animations (standard 8) | `ZoomParallax.js:22–26` scale to 9×, ungated | `useReducedMotion`; ranges `[1, 1]` when reduced | B | no |
| 14 | Pause / reduced motion; no ease-in (Accessibility; Motion) | better-accessibility (motion-and-zoom.md); review-animations (standard 3) | `ImageFader.js:11–18`, `:62`; wrong alt `:41` | stop the interval when reduced; `DURATION.MEDIUM` / `EASING.ENTER`; `alt` prop | B | no |
| 15 | Small travel; reduced motion (Motion) | better-ui (Motion); review-animations (standard 8) | `ProjectsGrid.tsx:65`, `:148`, `:150`, `:175`, `:177` (`y: -64`) | gate; `y` −64 → −8, exit 16 → 8 | B | yes |
| 16 | Reduced motion (rule 5) | better-ui (Motion); review-animations (standard 8) | `WorkNavigation.tsx:81`, `ProjectPageClient.tsx:22`, `layout.tsx:49` (opacity only) | See N7 | needs your call | no |
| 17 | 200 % zoom without scroll (Accessibility) | better-layout (Plan for growth and clipping); better-typography (Wrap deliberately) | `Diagram/index.tsx:68`; pages scroll to 748 / 774 px | `whitespace-nowrap` → `max-w-full text-balance` | B | no |
| 18 | One radius scale; nesting; squircle (Radius and nesting) | better-ui (surfaces.md, concentric radius) | 14 named radii in 9 files; `Badge` no squircle; tabs 8 ≠ 6 + 4 | each to `rounded-[8px]` / `[12px]` + `corner-squircle`; empty `namedRadiusBaseline` | B | no (live), yes (`/designsystem`) |
| 19 | Dark: one white ring (Surfaces, borders and shadows) | better-ui (surfaces.md) | dark `.shadow-soft-edge` has 3 white layers | `0 0 0 1px oklch(1 0 0 / 0.08)`, hover `/ 0.13` | B | yes |
| 20 | Shadows as tokens (Surfaces, borders and shadows) | better-ui (surfaces.md) | `ProjectCardDesktop.tsx:68–71` inline shadow | delete `style`; `border border-transparent shadow-soft-edge`; drop from `designBaseline` | B | yes |
| 21 | Shadows for elevation, borders for structure (Surfaces, borders and shadows) | better-ui (surfaces.md); better-layout (Group with space) | `RepoLink.tsx:32`, `:56`; `not-found.tsx:22`; `Diagram/index.tsx:20`, `:41`, `:93`, `:250` | → `border-transparent shadow-soft-edge` (frame: `border-transparent` only) | B | yes |
| 22 | Same (Surfaces, borders and shadows) | better-ui (surfaces.md) | `card.tsx:10`, `button.tsx:17` border + shadow | → `border-transparent shadow-soft-edge` | B | no |
| 23 | Outer = inner + padding (Radius and nesting) | better-ui (surfaces.md) | `Diagram/index.tsx:205` 20 ≠ 12 + 12 | frame `p-4` → `p-6`; group `rounded-[28px] p-4` | B | yes |
| 24 | ≥ 400 below 18 px; `pretty` on body (Type and line height) | better-typography (Fewer weights; Wrap deliberately) | `ProjectCardDesktop.tsx:132` `font-thin text-balance` | → `font-normal text-pretty` | B | yes |
| 25 | Card titles 1.2–1.3 (Type and line height) | better-typography (Line-height by role) | `ProjectCardDesktop.tsx:97`, `:127` at 1.5; `card.tsx:35` at 1.0; map says `leading-snug` | `leading-tight`; map row | B | yes |
| 26 | One icon set, stroke matches weight (Cards, lists and type icons) | better-ui (icons.md) | Heroicons in 2 live files; sizes 15, 18; rendered strokes 1.0–1.67 px | Tabler swaps; sizes 16, 20; stroke values per N8 | B (strokes: N8) | yes |
| 27 | Never `transition: all` (Motion) | better-ui (Motion); review-animations (escalation triggers) | `button.tsx:8`, `ProjectCardDesktop.tsx:67`, `Footer.js:38` | named properties | B | no |
| N1–N9 | See section 5 | | | | needs your call | |

**Counts.** Batch A: 11 (#2–#12). Batch B: 14 (#13–#15, #17–#27; #26's stroke values wait for N8). Needs your call: 9 (N1–N9; N1 is #1, N7 is #16, N8 is part of #26). Only listed: 17.

**Order.** Sprint 10: #6 before #10 (#10 changes the token that #6 stops borrowing); #2 before #4 and #5 (their new ratios assume the new ring). Sprint 11: #19 before #20–#22, so the dark edges are judged once.

## 5. Needs your call

**N1 · The action green and its text (finding #1, an AA failure).** Both options reach AA; neither keeps today's look.

- (a) **Darken the green, keep white text.** `:root` `--primary: 0.72 0.11 148` → `0.555 0.11 148`; `.dark` `--primary: 0.68 0.1 148` → `0.55 0.1 148`. New ratios 4.52 L / 4.51 D. The hover fill must stay darker: `RepoLink.tsx:78` `hover:bg-primary-600` → `hover:bg-primary-900` (7.23 L / 7.03 D). A much deeper forest green wherever the action colour shows. `--ring` stays separate (#2).
- (b) **Keep the green, put dark text on it.** `:root` and `.dark` `--primary-foreground` → `0.115 0.008 70` (the `neutral-975` value). New ratios 8.59 L / 7.37 D; hover on `primary-600` 7.61. `DESIGN.md` section 3: "Text on the action green (a warm off-white in dark mode)" → "Text on the action green (near-black in both themes)".
  Recommendation: (b). It is the smaller move and keeps the brand green.

**N2 · The `destructive` variant has no token** (review input). _Color and contrast_ ("only the status colours you render"; "Never borrow a token"); _Design-system consistency and stress tests_ ("Cut variants").

- (a) **Remove the variant.** Delete `destructive:` from `badge.tsx:16` and `button.tsx:15`; remove the `aria-invalid:*destructive*` classes from `badge.tsx:7` and `button.tsx:8`; the `DESIGN.md` section 9 rows drop `destructive`; the showcase drops it. Nothing on the site uses it. This also removes the `text-white` the review flagged.
- (b) **Add the token.** `@theme inline` `--color-destructive: oklch(var(--destructive));` and `--color-destructive-foreground: oklch(var(--destructive-foreground));`; `:root` `--destructive: 0.55 0.19 27; --destructive-foreground: 1 0 0;`; `.dark` `--destructive: 0.55 0.17 27; --destructive-foreground: 0.99 0.005 85;`; variant `text-white` → `text-destructive-foreground`. New ratios 5.34 L / 5.13 D. Map and showcase entries.
  Recommendation: (a). No page shows an error state.

**N3 · Easing curves.** _Motion_ ("Ease-out for enter and exit… Never ease-in on UI"; one curve set).
Evidence: `motion.ts` `EXIT: [0.4, 0, 1, 1]` is ease-in (used 6× in `FloatingNav.tsx` and in `VideoLoadingAnimation.tsx:38`); `ENTER` and `STANDARD` are the same curve.

- (a) **Smallest:** `EXIT` → `[0.4, 0, 0.2, 1]` (same as `ENTER`). Fixes the ease-in only.
- (b) **Notion's set:** `ENTER` and `EXIT` → `[0.23, 1, 0.32, 1]`, `STANDARD` → `[0.77, 0, 0.175, 1]`. Changes the feel of every animation on the site.

Skill: `emil-design-eng` and `review-animations` (`STANDARDS.md`): `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` and never ease-in on UI; the website and the installed copies agree. Both options remove the ease-in; only (b) matches the skill curve.

**N4 · Diagram connector lines** (`foreground/30`: 1.73 L / 2.18 D on the frame). _Color and contrast_ (3:1 for graphics needed to understand).

- (a) **Treat them as needed:** `Diagram/index.tsx:126`, `:146`, `:228` and `varv.tsx:55` `text-foreground/30` → `text-muted-foreground`; `:221` `bg-foreground/30` → `bg-muted-foreground` (5.26 L / 7.10 D). The lines get much darker.
- (b) **Treat them as decoration:** step numbers and the top-to-bottom order already carry the flow. Leave as is and write it down in `docs/decisions/`.

Skill: `better-colors` (`contrast.md`: 3:1 only for graphics needed to understand the content), so the skill leaves the same call open.

**N5 · One radius for all controls.** _Radius and nesting_ ("one radius for all controls"; "Use one radius per button type").
Evidence: 8 px on the `RepoCallout` button, `ThemeToggle`, the `Prose` link and `Button` (after #18); 12 px on `RepoHeaderLink` and both `not-found` buttons.

- (a) All controls 8 px: `RepoLink.tsx:32` and `not-found.tsx:16`, `:22` → `rounded-[8px]`.
- (b) All controls 12 px: `RepoLink.tsx:78`, `ThemeToggle.tsx:43`, `Prose.tsx:100` and the `Button` base → `rounded-[12px]`.

**N6 · Pure black** (review input: `text-white`, `bg-black` pass lint). _Color and contrast_ ("Avoid pure `#000` and `#fff`").
Evidence: `work/project/[slug]/layout.tsx:49` `bg-black` (a fade cover that flashes black in light mode); `Footer.js:26` `from-black/85 to-black md:from-black/80 md:to-black` (the photo scrim). `text-white` lives only in the `destructive` variants (N2).

- (a) Swap to the warm near-black: `bg-black` → `bg-neutral-975`; in the footer, `black` → `neutral-975` in all four stops. Remeasure the footer text after (`neutral-975` is L 0.115, so the scrim gets slightly lighter).
- (b) Keep black: a scrim over a photo and a one-frame cover are not UI surfaces. Add a lint rule for `bg-black` / `text-white` elsewhere (review item 5).

**N7 · Opacity-only page fades under reduced motion (finding #16).** Rule 5 says gate every animation; Notion (_Motion_), `better-ui` (Motion) and `review-animations` (standard 8) keep an opacity fade and drop only movement.
Evidence: `WorkNavigation.tsx:81–83`, `work/project/[slug]/ProjectPageClient.tsx:22–24`, `work/project/[slug]/layout.tsx:49–52` (a full-screen fade from black); opacity only, no reduced-motion check.

- (a) **Gate them (rule 5 as written).** In each, import `useReducedMotion` and call it at the top of the component. `WorkNavigation.tsx:81` and `ProjectPageClient.tsx:22`: `initial={{ opacity: 0 }}` → `initial={reducedMotion ? false : { opacity: 0 }}`. `layout.tsx`: `if (!shouldFade)` → `if (!shouldFade || reducedMotion)`. Batch B; visible only with reduced motion on.
- (b) **Keep the fades; narrow rule 5.** `.claude/rules/design-system.md` rule 5 → "Gate movement, scale and blur behind `useReducedMotion()`; an opacity fade may stay." Add a `docs/decisions/` file. No code change.
  Recommendation: (b). Three sources agree, and an opacity fade is the fallback they ask for.

**N8 · Icon stroke: nominal or rendered (part of finding #26).** _Cards, lists and type icons_ and `better-ui` (`icons.md`) both give rendered targets: 1.5 px beside weight 400, 2 px beside 500–600. Tabler scales its stroke by size / 24.

- (a) **Rendered stroke.** Set `stroke` = target px × 24 / size: beside weight 500, `size={16}` → `stroke={3}`, `size={20}` → `stroke={2.4}`; beside weight 400, `size={16}` → `stroke={2.25}`, `size={20}` → `stroke={1.8}`. In `RepoLink.tsx:38`, `:40`, `:83`, `ProjectCardDesktop.tsx` (plus 2.4, arrow 2.25), `AtWorkSection.tsx` (2.25). Icons get clearly heavier; check them beside the text before merging.
- (b) **Nominal stroke.** `stroke={2}` beside 500 and `stroke={1.5}` beside 400, as written in #26. Renders 1.0–1.67 px, lighter than the text; the smallest change.
  Recommendation: (a). It is what both sources measure. Choose (b) if the heavier icons look wrong.

**N9 · The theme-switch cross-fade.** `better-ui` (Motion): suppress transitions on a theme switch. `DESIGN.md` and the showcase (`Showcase.tsx:339`) document the opposite. Notion says nothing.
Evidence: `ThemeContext.tsx:39–40` adds `html.theme-transition` for 300 ms; `globals.css:310–318` gives every element a 0.3 s `ease` colour transition with `!important`. Its selector also beats the reduced-motion block, which is fine for colour fades.

- (a) **Switch instantly.** Delete `globals.css:309–318` and `ThemeContext.tsx:39–40`; drop the line in `DESIGN.md` and `Showcase.tsx:339`.
- (b) **Keep it and write down why.** The skill's reason is that elements with their own transitions change at different speeds; this block forces one shared 0.3 s on all of them, which removes that problem. Add a `docs/decisions/` file.
  Recommendation: (b). It is a deliberate, documented choice that already meets the skill's reason.

## 6. Not fixed, only listed

1. **The focus style is the browser default** on 11 components (`FloatingNav`, `ThemeToggle`, `ProjectCardDesktop`, `WorkNavigation`, `WorkBreadcrumb`, `AtWorkSection`, `not-found` and others). It is visible and passes AA, but it is not the 2 px ring + 2 px offset of _Interaction states and details_. A global `:focus-visible { outline: 2px solid oklch(var(--ring)); outline-offset: 2px }` in `@layer base` would do it (ring 0.62 gives 5.2 to 6.1 on the dark surfaces). A site-wide behaviour change, so the owner decides. `better-accessibility` (`focus-and-keyboard.md`) prefers the browser's own ring, so the current state passes the skill; only Notion asks for the custom ring. The smallest step towards Notion is `outline-offset: 2px` alone.
2. `primary-800` link on `secondary` / `sd-elevated` is 4.30; no live link sits there. On `background` it passes by 0.06 (4.56). Lowering `--color-primary-800` to `0.525 0.07 148` gives 4.86 / 4.58 if a link ever moves there.
3. `ListRow` chevron (`/35`) and `WorkBreadcrumb` separators (`/35`, `/40`): decorative; the repo allows alpha on separators.
4. `ProjectCardDesktop` is a `div role="button"` that holds a link: an interactive element inside another (_Cards, lists and type icons_: secondary actions sit above the link layer). A structural change.
5. `ImageFader` still cycles every 5 s without a pause control when reduced motion is off. It only runs while a card is expanded. A pause control is new UI.
6. Raw motion values: `ProjectCardDesktop.tsx` (0.3, 0.82, 0.16), `ProjectsGrid.tsx` (0.4–0.6), `ZoomParallax.js:73` (0.4), `ProjectPageClient.tsx:24` (0.4). `tokens.md` says move them when the line is touched. `review-animations` (standard 4) keeps UI motion under 300 ms; the project panel's 0.4–0.6 s is over it.
7. The nav keeps `shadow-lg` in dark mode (_Surfaces, borders and shadows_: dark drops depth shadows). It is invisible on a near-black page anyway.
8. No `prefers-contrast: more` values (_Color and contrast_; `better-colors` asks for its own value per appearance). A new feature.
9. No `text-box: trim` in buttons, badges or card headers (_Type and line height_). It would change the vertical rhythm of every control.
10. Map drift: `DESIGN.md` section 4 says the hero is `text-6xl` / `text-8xl` `leading-snug`; `HeroSection.tsx:93`, `:117` use `text-2xl` / `text-4xl` `leading-tight`. Body text in `ListRow` and `SimpleList` is `tracking-wide`; the map says `tracking-normal`. DISPATCH rule 9: the code wins; fix the map later.
11. Fan-out lanes `truncate` (`Diagram/index.tsx:250`) with no way to the full text (_Type and line height_). Layout of a content diagram.
12. Copy: "View Project" (title case) next to "See my work" (sentence case) (_Copy_: one capitalization rule per element type). A content change.
13. Scrollbar thumb `muted-foreground / 0.3` on `background`. Browser chrome, not a page control.
14. `transition-all` in `ProjectsPageContent.tsx:27` and `ProjectCard.tsx:9`: both not imported; fix them if they come back.
15. Hover gating: Tailwind 4's `hover:` checks `(hover: hover)` only. The installed `mobile-native` and `review-animations` also ask for `(pointer: fine)`, for touch screens that claim hover. The website (newer) asks for `(hover: hover)`, which passes (section 0, point 3).
16. `min-h-screen` on the hero (`HeroSection.tsx:66`) and the detail pages, and `h-screen` / `100vh` in `ProjectsPageContent.tsx:91` (showcase only) and `ZoomParallax/styles.module.css:10` (desktop only). `better-layout` (Before you finish) asks for `dvh` on full-height mobile panes; on a phone the hero centres under the browser toolbar. `min-h-screen` → `min-h-dvh` would fix it.
17. Measure: experiment and writing text sits in `max-w-2.5xl` (45 rem, 688 px of text at 16 px). `better-typography` caps long text at 60–75 characters; my estimate is about 80 to 85. **Not verified** in a browser.

## 7. Stress tests (Design-system consistency and stress tests)

| Test                     | Result                                                                                                     |
| ------------------------ | ---------------------------------------------------------------------------------------------------------- |
| 320 px                   | `/`, `/work`, `/work/project/join-cx`, two experiment pages, `/designsystem`: `scrollWidth` = 320 on all   |
| 200 % text zoom (720 px) | `/`, `/work`, `/work/project/join-cx`: pass. Experiment pages with a diagram: `DiagramChip` overflow (#17) |
| Dark mode                | Every token pair in section 1; dark-only fails: #8, #10, #12, and #1, #4 in both themes                    |
| Long data                | Titles in `WorkNavigation` truncate; the target page shows the full title. Lanes: only listed 11           |
| Empty data               | The writing section is hidden when its registry is empty; the experiment fallback text fails contrast (#7) |
| Reduced motion           | #13–#15 and N7 (#16); the other 17 files that use Framer Motion check it                                   |
| Keyboard                 | Every focusable element shows a ring; 4 invisible stops in the closed nav (#3)                             |
| Worst-case data (Break UI, website) | Card titles and lanes handled as in "Long data"; no harness page built (this sprint changes no file), so per-component worst cases beyond these are **Not verified** |
