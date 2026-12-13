# 01 · Inventory and baseline — 2026-12-13

Read-only pass over `main` at `7c3ad67`. Nothing under `src`, `DESIGN.md` or `.claude/` changed.

**Headline numbers**

| #   | Number                                                                             | Value           |
| --- | ---------------------------------------------------------------------------------- | --------------- |
| 1   | Token names in `globals.css` (`@theme` 62 + `:root` 26 + custom classes/utility 7) | 95              |
| 2   | Of the 62 `@theme` names: unused in `src` / single-use                             | 24 / 9          |
| 3   | Drift rows (`DESIGN.md` ≠ code)                                                    | 12              |
| 4   | Component files listed (ui 7 · components 33 · sections 5); never imported         | 45; 10          |
| 5   | Raw-value rows (grep A / B / C)                                                    | 35 / 8 / 5 = 48 |
| 6   | Stale setup references                                                             | 13              |

**Method notes**

- Use counts are regex matches in `src/**/*.{ts,tsx,js,jsx,css,mjs}`, `globals.css` itself excluded unless noted. Colour tokens count any utility prefix (`bg-`, `text-`, `border-`, `ring-`, `fill-`, `stroke-`, `from-`, `to-`, `via-`, `outline-`, `decoration-`, `divide-`, `placeholder-`, `caret-`, `accent-`, `shadow-`, `inset-shadow-`, with variants and `/alpha`) plus `var(--color-…)`. Script: `inventory-count-tokens.py` in this folder (run from the repo root: `python3 -I plans/2026-12-13-design-system-setup/inventory-count-tokens.py`).
- Tailwind 4 also scans `DESIGN.md` and other non-ignored files for class names, so a class mentioned only in docs (e.g. `shadow-customShadow`) is still emitted into the CSS. "Unused" below means unused in `src`.

---

## 1 · Tokens

### 1a · `@theme inline` (`globals.css:16-99`)

U = utility-class matches, F = files, V = `var(--name)` refs (incl. inside `globals.css`).

| Kind              | Token                                 | Line  | U   | F   | V   | Mark                                                      |
| ----------------- | ------------------------------------- | ----- | --- | --- | --- | --------------------------------------------------------- |
| font              | `--font-sans`                         | 18    | 1   | 1   | 0   | single-use (`layout.tsx`)                                 |
| font size         | `--font-size-8\.5xl`                  | 21    | 0   | 0   | 0   | **unused**; wrong TW4 namespace (see drift D4)            |
| font size         | `--font-size-9\.5xl`                  | 22    | 0   | 0   | 0   | **unused**; same                                          |
| colour · neutral  | `--color-neutral-25`                  | 25    | 1   | 1   | 0   | single-use                                                |
|                   | `--color-neutral-50`                  | 26    | 0   | 0   | 0   | **unused**                                                |
|                   | `--color-neutral-100`                 | 27    | 1   | 1   | 0   | single-use                                                |
|                   | `--color-neutral-200`                 | 28    | 1   | 1   | 2   | used by `::selection` (globals 276, 281) + 1 class        |
|                   | `--color-neutral-300`                 | 29    | 1   | 1   | 0   | single-use                                                |
|                   | `--color-neutral-400`                 | 30    | 0   | 0   | 0   | **unused**                                                |
|                   | `--color-neutral-500`                 | 31    | 2   | 1   | 0   |                                                           |
|                   | `--color-neutral-600`                 | 32    | 2   | 1   | 0   | (both in `Footer.js:38`)                                  |
|                   | `--color-neutral-700`                 | 33    | 1   | 1   | 0   | single-use                                                |
|                   | `--color-neutral-800`                 | 34    | 0   | 0   | 0   | **unused**                                                |
|                   | `--color-neutral-900`                 | 35    | 2   | 2   | 0   |                                                           |
|                   | `--color-neutral-950`                 | 36    | 0   | 0   | 0   | **unused**                                                |
|                   | `--color-neutral-975`                 | 37    | 0   | 0   | 0   | **unused**                                                |
| colour · primary  | `--color-primary-50`                  | 40    | 0   | 0   | 0   | **unused**                                                |
|                   | `--color-primary-100`                 | 41    | 0   | 0   | 0   | **unused**                                                |
|                   | `--color-primary-200`                 | 42    | 0   | 0   | 0   | **unused**                                                |
|                   | `--color-primary-300`                 | 43    | 9   | 2   | 0   |                                                           |
|                   | `--color-primary-400`                 | 44    | 6   | 5   | 0   |                                                           |
|                   | `--color-primary-500`                 | 45    | 6   | 6   | 0   |                                                           |
|                   | `--color-primary-600`                 | 46    | 1   | 1   | 0   | single-use                                                |
|                   | `--color-primary-700`                 | 47    | 0   | 0   | 0   | **unused**                                                |
|                   | `--color-primary-800`                 | 48    | 7   | 6   | 0   |                                                           |
|                   | `--color-primary-900`                 | 49    | 2   | 2   | 0   |                                                           |
|                   | `--color-primary-950`                 | 50    | 0   | 0   | 0   | **unused**                                                |
| colour · semantic | `--color-background`                  | 53    | 12  | 11  | 0   |                                                           |
|                   | `--color-foreground`                  | 54    | 41  | 14  | 0   |                                                           |
|                   | `--color-card`                        | 55    | 1   | 1   | 0   | single-use                                                |
|                   | `--color-card-foreground`             | 56    | 1   | 1   | 0   | single-use                                                |
|                   | `--color-primary`                     | 57    | 6   | 3   | 0   |                                                           |
|                   | `--color-primary-foreground`          | 58    | 3   | 3   | 0   |                                                           |
|                   | `--color-secondary`                   | 59    | 18  | 8   | 0   |                                                           |
|                   | `--color-secondary-foreground`        | 60    | 2   | 2   | 0   |                                                           |
|                   | `--color-muted`                       | 61    | 2   | 2   | 0   |                                                           |
|                   | `--color-muted-foreground`            | 62    | 54  | 13  | 0   |                                                           |
|                   | `--color-accent`                      | 63    | 4   | 2   | 0   |                                                           |
|                   | `--color-accent-foreground`           | 64    | 7   | 4   | 0   |                                                           |
|                   | `--color-border`                      | 65    | 6   | 5   | 0   | (plus global `border-color` reset, globals 270)           |
|                   | `--color-input`                       | 66    | 3   | 1   | 0   |                                                           |
|                   | `--color-ring`                        | 67    | 9   | 6   | 0   |                                                           |
| colour · surface  | `--color-surface-dark`                | 68    | 8   | 7   | 0   |                                                           |
|                   | `--color-surface-dark-card`           | 69    | 10  | 8   | 0   |                                                           |
|                   | `--color-surface-dark-elevated`       | 70    | 6   | 4   | 0   |                                                           |
|                   | `--color-surface-dark-foreground`     | 71    | 62  | 18  | 0   |                                                           |
|                   | `--color-surface-dark-muted`          | 72    | 43  | 17  | 0   |                                                           |
|                   | `--color-surface-footer`              | 73    | 0   | 0   | 0   | **unused**                                                |
| colour · chart    | `--color-chart-1` … `--color-chart-5` | 74-78 | 0   | 0   | 0   | **unused** (5 names; reserved for charts)                 |
| shadow            | `--shadow-customShadow`               | 81    | 0   | 0   | 0   | **unused** in `src`                                       |
| shadow            | `--inset-shadow-border-glow`          | 82    | 3   | 3   | 0   |                                                           |
| radius            | `--radius-4xl` (28px)                 | 86    | 0   | 0   | 0   | **unused** — code uses `rounded-[28px]` instead           |
| radius            | `--radius` (0.5rem)                   | 87    | 0   | 0   | 0   | **unused** (shadcn leftover)                              |
| size              | `--max-width-2\.5xl` (45rem)          | 90    | 12  | 8   | 0   | works: computed `max-width: 720px` on `/work`             |
| size              | `--container-8xl` (90rem)             | 91    | 1   | 1   | 0   | single-use                                                |
| breakpoint        | `--breakpoint-3xl` (1600px)           | 94    | 0   | 0   | 0   | **unused**                                                |
| animation         | `--animate-shimmer`                   | 97    | 0   | 0   | 0   | **unused** (`.video-shimmer` uses the keyframes directly) |
| animation         | `--animate-aurora`                    | 98    | 0   | 0   | 0   | **unused**                                                |

Totals: 62 names (chart counted as 5). **Unused 24:** neutral-50/400/800/950/975, primary-50/100/200/700/950, surface-footer, chart-1…5, font-size ×2, shadow-customShadow, radius-4xl, radius, breakpoint-3xl, animate-shimmer, animate-aurora. **Single-use 9** (exactly one match in `src`, no `var()` ref): font-sans, neutral-25, neutral-100, neutral-300, neutral-700, primary-600, card, card-foreground, container-8xl. (`neutral-200` has one class use plus two `var()` refs in `globals.css`, so it is not counted.)


### 1b · Channel variables (`:root` 172-205, `.dark` 208-239, `.surface-lock-dark` 242-251)

All are oklch channel triples consumed as `oklch(var(--x))` by the `@theme` aliases above. Direct `var()` refs outside `globals.css`:

| Var                                  | Light line | Dark line | Lock line | Direct refs in `src` (files) |
| ------------------------------------ | ---------- | --------- | --------- | ---------------------------- |
| `--background`                       | 173        | 209       | —         | 0                            |
| `--foreground`                       | 174        | 210       | —         | 0                            |
| `--card` / `--card-foreground`       | 175/176    | 211/212   | —         | 0                            |
| `--primary` / `--primary-foreground` | 177/178    | 213/214   | —         | 0                            |
| `--secondary` / `-foreground`        | 179/180    | 215/216   | —         | 0                            |
| `--muted` / `-foreground`            | 181/182    | 217/218   | —         | 0                            |
| `--accent`                           | 183        | 219       | —         | 4 (1)                        |
| `--accent-foreground`                | 184        | 220       | —         | 0                            |
| `--border`                           | 185        | 221       | 250       | 0                            |
| `--input`                            | 186        | 222       | —         | 0                            |
| `--ring`                             | 187        | 223       | —         | 0                            |
| `--surface-dark`                     | 192        | 226       | 243       | 1 (1)                        |
| `--surface-dark-card`                | 193        | 227       | 244       | 0                            |
| `--surface-dark-elevated`            | 194        | 228       | 245       | 1 (1)                        |
| `--surface-dark-foreground`          | 195        | 229       | 246       | 5 (2)                        |
| `--surface-dark-muted`               | 196        | 230       | 247       | 0                            |
| `--surface-footer`                   | 197        | 231       | 248       | 0                            |
| `--chart-1` … `--chart-5`            | 200-204    | 234-238   | —         | 0                            |

26 vars. None is dead: each feeds a `--color-*` alias. The `--chart-*` and `--surface-footer` aliases are unused (1a), so their channels are only reachable through them.

### 1c · Custom classes and utilities

| Name                          | Line     | Uses              | Files | Note                                                           |
| ----------------------------- | -------- | ----------------- | ----- | -------------------------------------------------------------- |
| `@utility corner-squircle`    | 8        | 44                | 24    |                                                                |
| `.image-depth-outline`        | 102      | 9                 | 6     | not in `DESIGN.md`                                             |
| `.shadow-soft-edge`           | 111      | 1                 | 1     | not in `DESIGN.md`; raw `rgba()` inside                        |
| `.shadow-soft-edge-hover`     | 117      | 0                 | 0     | **unused**; not in `DESIGN.md`                                 |
| `.video-shimmer`              | 137      | 1                 | 1     | hard-codes neutral-900/800 values (140-142) instead of `var()` |
| `.surface-lock-dark`          | 242      | 3                 | 3     |                                                                |
| `html.theme-transition`       | 310      | 2                 | 1     | set by `ThemeContext.tsx`                                      |
| `@custom-variant dark`        | 4        | —                 | —     | `.dark` on `<html>`                                            |
| keyframes `shimmer`, `aurora` | 149, 158 | 0 outside globals | —     |                                                                |

### 1d · Motion (`src/app/lib/motion.ts`)

`DURATION.FAST` 0.1 (l.17), `DURATION.MEDIUM` 0.2 (l.18), `DURATION.SLOW` 0.4 (l.19), `EASING.ENTER` (l.27), `EASING.EXIT` (l.32), `EASING.STANDARD` (l.37, same curve as ENTER), `STAGGER.DELAY` 0.06 (l.45), `BUTTON_PRESS_SCALE` 0.96 (l.51).

---

## 2 · Drift (`DESIGN.md` vs code)

Primary scale (`DESIGN.md:32-42` vs `globals.css:40-50`), neutral scale (`48-60` vs `25-37`), the semantic values table (`88-98` vs `173-248`), chart slots (`119-123` vs `200-238`), selection (`109`, `184` vs `28`, `276`), `max-w-8xl` (`261` vs `91`) and `3xl` (`263`, `361` vs `94`) all match. These do not:

| #   | `DESIGN.md`                                                                                            | Code                                                                                                                                              | Difference                                                                                                                |
| --- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| D1  | `:15`, `:137` — "Roboto … set globally via `--font-sans`"                                              | `globals.css:18` — `'Sans', 'Sans Fallback', sans-serif`; no `@font-face` or `next/font` anywhere in `src`                                        | The site renders the platform default sans, not Roboto. **Worst.**                                                        |
| D2  | `:37` — `primary-500` `oklch(0.75 0.105 148)` is "**Primary action color**"; `:71`, `:76` primary/ring | `globals.css:177`, `:187` — `--primary`/`--ring` light `0.72 0.11 148`; `:213`, `:223` dark `0.68 0.1 148`                                        | The real action colour is on neither scale stop.                                                                          |
| D3  | `:224-228` — Micro 150-200 ms, Standard 250-350 ms, Dramatic 400-600 ms                                | `motion.ts:17-19` — FAST 100 ms, MEDIUM 200 ms, SLOW 400 ms                                                                                       | Two of three tiers disagree; `motion.ts` is cited as home (`:238`).                                                       |
| D4  | `:139` — `text-8.5xl`, `text-9.5xl` available                                                          | `globals.css:21-22` — defined as `--font-size-*`; Tailwind 4 reads `--text-*`                                                                     | Classes are never generated (compiled CSS has no `8.5xl` rule although `DESIGN.md` names it). Unused, so nothing visible. |
| D5  | `:280-290` — radius scale, nine names, bracket values                                                  | `globals.css:86` — only `--radius-4xl` 28px exists (unused); `:87` `--radius` 0.5rem not in the map                                               | Eight of nine sizes have no token; one token is not used. (Item 02's question.)                                           |
| D6  | `:302` — `shadow-customShadow` = `rgba(0,0,0,0.95)`                                                    | `globals.css:81` — `oklch(0 0 0 / 0.95)`                                                                                                          | Same colour, different notation. Unused in `src`.                                                                         |
| D7  | `:313` — glow `rgba(255,255,255,0.08)`, `…0.05`                                                        | `globals.css:83` — `oklch(1 0 0 / 0.08)`, `oklch(1 0 0 / 0.05)`                                                                                   | Notation only.                                                                                                            |
| D8  | `:102`, `:322` — "never hardcode hex or rgb"                                                           | `globals.css:113-133` (`.shadow-soft-edge*` in `rgba()`), `:140-142` (`.video-shimmer` hard-codes neutral-900/800 values)                         | The token file breaks its own rule.                                                                                       |
| D9  | `:71` — primary-foreground "white text" in dark                                                        | `globals.css:214` — `0.99 0.005 85`                                                                                                               | Warm off-white, not white. Minor wording.                                                                                 |
| D10 | `:66-82` semantic table                                                                                | `globals.css:66`, `:186`, `:222` — `input`                                                                                                        | `input` is defined and used (3) but not in the map.                                                                       |
| D11 | (absent)                                                                                               | `globals.css:90` `max-w-2.5xl` (12 uses), `:102` `.image-depth-outline` (9 uses), `:111/117` `.shadow-soft-edge(-hover)`, `:137` `.video-shimmer` | Used names missing from the map.                                                                                          |
| D12 | `:309` — "`shadow-xs` on buttons"; `:194` hover `bg-primary-600`                                       | `src/components/ui/button.tsx` is never imported (section 3)                                                                                      | The documented button is not the one on screen.                                                                           |

**Three worst:** D1 (font is not Roboto), D2 (action green is off-scale), D3 (motion tiers disagree with `motion.ts`).

---

## 3 · Components

Importers are resolved from `import`/dynamic `import()` statements (both `@/` and relative).

### `src/components/ui/` (shadcn primitives)

| File             | What                       | Imported by                                            |
| ---------------- | -------------------------- | ------------------------------------------------------ |
| `badge.tsx`      | Badge + `badgeVariants`    | **none**                                               |
| `breadcrumb.tsx` | Breadcrumb list primitives | `app/components/ProjectBreadcrumb.tsx` (itself unused) |
| `button.tsx`     | Button + `buttonVariants`  | **none**                                               |
| `card.tsx`       | Card, header, footer       | **none**                                               |
| `select.tsx`     | Radix select               | **none**                                               |
| `separator.tsx`  | Separator                  | **none**                                               |
| `tabs.tsx`       | Tabs, list, trigger        | **none**                                               |

### `src/app/components/`

| File                                        | What                                                                         | Imported by                                                              |
| ------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `Diagram/index.tsx`                         | Flow-diagram vocabulary (`DiagramFrame`, `DiagramChip`, `you`/`agent` tones) | `experiment/content/meal-planning-agents.tsx`, `varv.tsx`                |
| `ImageFader.js`                             | Cross-fading image set for project cards                                     | `projectHoverEffect/ProjectsGrid.tsx`                                    |
| `ListRow.tsx`                               | Title + description link row                                                 | `SimpleList.tsx`, `sections/AtWorkSection.tsx`                           |
| `MagneticWrapper.js`                        | Magnetic hover wrapper                                                       | `sections/Footer.js`                                                     |
| `MobilePhotoCollage.js`                     | Mobile photo stack                                                           | `app/page.tsx`                                                           |
| `Navbar/FloatingNav.tsx`                    | Glass pill nav, always dark                                                  | `app/layout.tsx`                                                         |
| `OceanTransition/OceanTransition.tsx`       | three.js ocean section                                                       | `OceanTransitionLoader.tsx`                                              |
| `OceanTransition/OceanTransitionLoader.tsx` | Lazy loader                                                                  | `app/page.tsx`                                                           |
| `OceanTransition/createOceanSceneV2.ts`     | Scene setup                                                                  | `OceanTransition.tsx`                                                    |
| `OceanTransition/oceanShaders.ts`           | GLSL                                                                         | `createOceanSceneV2.ts`                                                  |
| `PhotoCollage/PhotoCollage.tsx`             | Desktop hand-placed collage                                                  | `app/page.tsx`                                                           |
| `ProgressiveMedia.tsx`                      | Blur-up image / video                                                        | 5 experiment content files                                               |
| `ProjectBreadcrumb.tsx`                     | Breadcrumb on shadcn primitive                                               | **none**                                                                 |
| `ProjectHeader.tsx`                         | Project title block, brand title colours                                     | `work/project/[slug]/ProjectPageClient.tsx`                              |
| `ProjectLayout.tsx`                         | `MiddleSection`, `WideSection`, `SectionHeading`, `ProjectImage`             | 10 content files + `components/experiment/Prose.tsx`                     |
| `ProjectsPageContent.tsx`                   | Old projects page body                                                       | **none**                                                                 |
| `QueryProvider.tsx`                         | React Query provider                                                         | `app/layout.tsx`                                                         |
| `RepoLink.tsx`                              | GitHub repo link next to title                                               | `work/experiment/[slug]/ExperimentPageClient.tsx`                        |
| `SVGgraphics/IsometricStack.tsx`            | Isometric card stack with spring hover                                       | `sections/AtWorkSection.tsx`                                             |
| `SimpleList.tsx`                            | `/work` list                                                                 | `work/page.tsx`, `ProjectsPageContent.tsx`                               |
| `ThemeToggle.tsx`                           | Light/dark toggle                                                            | `app/layout.tsx`                                                         |
| `VideoLoadingAnimation.tsx`                 | Video loading placeholder                                                    | **none**                                                                 |
| `WebGLCanvas/WebGLCanvas.tsx`               | Hero topographic lines                                                       | `WebGLCanvasLoader.tsx`                                                  |
| `WebGLCanvas/WebGLCanvasLoader.tsx`         | Lazy loader                                                                  | `sections/HeroSection.tsx`                                               |
| `WebGLCanvas/createScene.ts`                | Scene setup                                                                  | `WebGLCanvas.tsx`                                                        |
| `WebGLCanvas/shaders.ts`                    | GLSL                                                                         | `createScene.ts`                                                         |
| `WorkBreadcrumb.tsx`                        | Back link on detail pages                                                    | `ProjectHeader.tsx`, `ExperimentPageClient.tsx`, `WritingPageClient.tsx` |
| `WorkNavigation.tsx`                        | Previous / next between detail pages                                         | Project, Experiment, Writing page clients                                |
| `ZoomParallax/ZoomParallax.js`              | Scroll zoom parallax (CSS module, legacy)                                    | `app/page.tsx`                                                           |
| `ZoomParallax/styles.module.css`            | Its styles                                                                   | `ZoomParallax.js`                                                        |
| `projectHoverEffect/ProjectCard.tsx`        | Mobile project card                                                          | **none**                                                                 |
| `projectHoverEffect/ProjectCardDesktop.tsx` | Desktop project card                                                         | `ProjectsGrid.tsx`                                                       |
| `projectHoverEffect/ProjectsGrid.tsx`       | Home project grid with hover preview                                         | `sections/RecentProjects.tsx`, `ProjectsPageContent.tsx`                 |

### `src/app/sections/`

| File                   | What                              | Imported by    |
| ---------------------- | --------------------------------- | -------------- |
| `AtWorkSection.tsx`    | "At work" intro                   | `app/page.tsx` |
| `ElsewhereSection.tsx` | "Elsewhere" intro                 | `app/page.tsx` |
| `Footer.js`            | Footer with links and back-to-top | `app/page.tsx` |
| `HeroSection.tsx`      | Hero with WebGL lines and photo   | `app/page.tsx` |
| `RecentProjects.tsx`   | Wraps `ProjectsGrid`              | `app/page.tsx` |

Also relevant (outside the three folders): `src/components/experiment/Prose.tsx` (`Lead`, `P`, `SectionHeading` for experiment pages).

**Never imported (10):** `ui/badge`, `ui/button`, `ui/card`, `ui/select`, `ui/separator`, `ui/tabs`, `ProjectBreadcrumb`, `ProjectsPageContent`, `VideoLoadingAnimation`, `projectHoverEffect/ProjectCard`. (`ui/breadcrumb` is only reached through the unused `ProjectBreadcrumb`.)

---

## 4 · Raw values

Counts on 2026-12-13: **A = 35, B = 8, C = 5** — unchanged from the prompt.

Replacement key: the only radius token is `rounded-4xl` (= 28px, `globals.css:86`); the rest of the radius scale lives only in `DESIGN.md:280-290` (item 02 decides its home). "Map name" is the `DESIGN.md` scale name.

### A · `\[#hex\]`, `rounded-[…]`, `(bg|text|border)-[oklch|rgb|hsl…]` — 35 rows

| #   | File:line                                                             | Match             | Token today   | Map name |
| --- | --------------------------------------------------------------------- | ----------------- | ------------- | -------- |
| 1   | `src/app/sections/RecentProjects.tsx:13`                              | `rounded-[40px]`  | none          | XL       |
| 2   | `src/app/components/RepoLink.tsx:32`                                  | `rounded-[12px]`  | none          | Base     |
| 3   | `src/app/components/RepoLink.tsx:56`                                  | `rounded-[20px]`  | none          | Medium   |
| 4   | `src/app/components/RepoLink.tsx:78`                                  | `rounded-[8px]`   | none          | Small    |
| 5   | `src/app/components/ImageFader.js:48`                                 | `rounded-[2px]`   | none          | Hairline |
| 6   | `src/app/components/ImageFader.js:67`                                 | `rounded-[2px]`   | none          | Hairline |
| 7   | `src/app/components/ListRow.tsx:18`                                   | `rounded-[12px]`  | none          | Base     |
| 8   | `src/app/components/ProgressiveMedia.tsx:86`                          | `rounded-[20px]`  | none          | Medium   |
| 9   | `src/app/components/ProgressiveMedia.tsx:114`                         | `rounded-[20px]`  | none          | Medium   |
| 10  | `src/app/components/MobilePhotoCollage.js:30`                         | `rounded-[20px]`  | none          | Medium   |
| 11  | `src/app/components/MobilePhotoCollage.js:47`                         | `rounded-[20px]`  | none          | Medium   |
| 12  | `src/app/components/MobilePhotoCollage.js:61`                         | `rounded-[20px]`  | none          | Medium   |
| 13  | `src/app/components/Navbar/FloatingNav.tsx:312`                       | `rounded-[140px]` | none          | Pill     |
| 14  | `src/app/components/Diagram/index.tsx:41`                             | `rounded-[28px]`  | `rounded-4xl` | Large    |
| 15  | `src/app/components/Diagram/index.tsx:41`                             | `rounded-[40px]`  | none          | XL       |
| 16  | `src/app/components/Diagram/index.tsx:68`                             | `rounded-[140px]` | none          | Pill     |
| 17  | `src/app/components/Diagram/index.tsx:93`                             | `rounded-[12px]`  | none          | Base     |
| 18  | `src/app/components/Diagram/index.tsx:95`                             | `rounded-[8px]`   | none          | Small    |
| 19  | `src/app/components/Diagram/index.tsx:205`                            | `rounded-[20px]`  | none          | Medium   |
| 20  | `src/app/components/Diagram/index.tsx:250`                            | `rounded-[8px]`   | none          | Small    |
| 21  | `src/app/components/ThemeToggle.tsx:43`                               | `rounded-[8px]`   | none          | Small    |
| 22  | `src/app/components/projectHoverEffect/ProjectCard.tsx:9`             | `rounded-[28px]`  | `rounded-4xl` | Large    |
| 23  | `src/app/components/projectHoverEffect/ProjectsGrid.tsx:136`          | `rounded-[40px]`  | none          | XL       |
| 24  | `src/app/components/projectHoverEffect/ProjectCardDesktop.tsx:67`     | `rounded-[50px]`  | none          | 2XL      |
| 25  | `src/app/components/ZoomParallax/ZoomParallax.js:85`                  | `rounded-[2px]`   | none          | Hairline |
| 26  | `src/app/components/PhotoCollage/PhotoCollage.tsx:107`                | `rounded-[2px]`   | none          | Hairline |
| 27  | `src/app/work/experiment/[slug]/content/meal-planning-agents.tsx:141` | `rounded-[12px]`  | none          | Base     |
| 28  | `src/app/work/experiment/[slug]/content/meal-planning-agents.tsx:164` | `rounded-[12px]`  | none          | Base     |
| 29  | `src/app/work/experiment/[slug]/content/meal-planning-agents.tsx:202` | `rounded-[20px]`  | none          | Medium   |
| 30  | `src/app/work/experiment/[slug]/content/varv.tsx:218`                 | `rounded-[12px]`  | none          | Base     |
| 31  | `src/app/work/experiment/[slug]/content/varv.tsx:224`                 | `rounded-[8px]`   | none          | Small    |
| 32  | `src/app/work/experiment/[slug]/content/varv.tsx:242`                 | `rounded-[20px]`  | none          | Medium   |
| 33  | `src/components/ui/select.tsx:79`                                     | `rounded-[12px]`  | none          | Base     |
| 34  | `src/components/ui/select.tsx:130`                                    | `rounded-[8px]`   | none          | Small    |
| 35  | `src/components/experiment/Prose.tsx:100`                             | `rounded-[8px]`   | none          | Small    |

All 35 are radii; no bracket hex or bracket oklch/rgb/hsl colour class exists. Every value is on the map's scale.

### B · six-digit hex outside `globals.css` — 8 rows

| #   | File:line                         | Match                          | Token today                                                                           |
| --- | --------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------- |
| 1   | `src/app/icon.svg:8`              | `#80d88e`                      | none (favicon asset; CSS vars do not apply)                                           |
| 2   | `src/app/icon.svg:9`              | `#5ba56d`                      | none (asset)                                                                          |
| 3   | `src/app/icon.svg:10`             | `#2d5038`                      | none (asset)                                                                          |
| 4   | `src/app/icon.svg:14`             | `#a8eab5`                      | none (asset)                                                                          |
| 5   | `src/app/icon.svg:15`             | `#6dcc7f`                      | none (asset)                                                                          |
| 6   | `src/app/icon.svg:16`             | `#3a6542`                      | none (asset)                                                                          |
| 7   | `src/app/manifest.webmanifest:16` | `#1c1a17` (`theme_color`)      | none; JSON cannot read CSS. Nearest is `neutral-950`/`surface-footer` dark, not exact |
| 8   | `src/app/manifest.webmanifest:17` | `#1c1a17` (`background_color`) | same                                                                                  |

None is in a component. All 8 are candidates for a lint/baseline exclusion rather than a fix.

### C · Tailwind palette classes — 5 rows

| #   | File:line                                  | Match                    | Token today                       | Note                                                                                                         |
| --- | ------------------------------------------ | ------------------------ | --------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 1   | `src/app/sections/Footer.js:38`            | `bg-neutral-600`         | is a token (warm `neutral` scale) | no semantic equivalent at 0.45 L except `surface-dark-muted` light (`0.45 0.01 90`) — but that flips in dark |
| 2   | `src/app/sections/Footer.js:38`            | `text-neutral-200`       | is a token                        | —                                                                                                            |
| 3   | `src/app/sections/Footer.js:38`            | `bg-neutral-600` (hover) | is a token                        | —                                                                                                            |
| 4   | `src/app/components/ProjectLayout.tsx:98`  | `bg-neutral-100`         | is a token                        | nearest semantic: none exact (`card` is 0.995 0 0)                                                           |
| 5   | `src/app/components/ProjectLayout.tsx:100` | `bg-neutral-900`         | is a token                        | nearest semantic: none exact                                                                                 |

All five match because the grep lists `neutral`, but `neutral-*` is the project's own warm scale (`globals.css:25-37`), not Tailwind's grey. No cool grey (`gray|zinc|slate|stone`) or `red|green|blue` class exists in `src`. Item 03/06 should decide whether `neutral-*` steps are allowed or must go through semantic names.

### Outside the three greps (for item 06)

- Side-specific radii the pattern misses: `Footer.js:20`, `:26` `rounded-t-[40px]`; `varv.tsx:97` `rounded-tl-[12px]`, `:98` `rounded-bl-[12px]` (4 rows).
- Inline `rgba()`: `ProjectCardDesktop.tsx:70` (3 values, a soft-edge shadow copy).
- In `globals.css` itself: `rgba()` at 113-133 and literal oklch at 140-142 (D8).

---

## 5 · Setup residuals

| #   | File:line                                             | Says                                                                           | Reality                                                           |
| --- | ----------------------------------------------------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| R1  | `.claude/rules/content.md:11`                         | `.claude/skills/personal-voice/SKILL.md`                                       | Not in repo; skill is global (`~/.claude/skills/personal-voice`)  |
| R2  | `.claude/rules/content.md:13`                         | `docs/experiment-page-template.md`                                             | Missing in this checkout (`docs/` is gitignored, `.gitignore:66`) |
| R3  | `CLAUDE.md:53`, `:68`, `:97`                          | same template path                                                             | same — missing locally                                            |
| R4  | `.claude/agents/content-editor.md:13`, `:26`          | `src/app/data.js`                                                              | Gone; registries are `src/app/data/*.ts`                          |
| R5  | `.claude/agents/content-editor.md:15`                 | `src/app/projects/[projectSlug]/page.tsx`                                      | Now `src/app/work/project/[slug]/page.tsx`                        |
| R6  | `.claude/agents/design-discoverer.md:70`, `:80-83`    | `brand-blackish`, `brand-vanilla`, `brand-cream`, `brand-grey` with hex values | Removed (`globals.css:13-15`: brand aliases merged into neutral)  |
| R7  | `.claude/agents/design-discoverer.md:3`               | audit "for dark mode planning"                                                 | Dark mode shipped                                                 |
| R8  | `.claude/agents/evaluator.md:24`                      | "vanilla, cream, green palette"                                                | vanilla scale removed                                             |
| R9  | `.claude/agents/evaluator.md:85`, `frontend-dev.md:8` | `frontend-style` skill                                                         | Not in `.claude/skills/` or `~/.claude/skills/`                   |
| R10 | `.claude/agents/frontend-dev.md:25`                   | "vanilla, cream, greens"                                                       | as R8                                                             |
| R11 | `.claude/agents/frontend-dev.md:26`                   | "Font: Roboto"                                                                 | Font stack is `'Sans'`, no Roboto loaded (D1)                     |
| R12 | `.claude/agents/frontend-dev.md:30`                   | `bg-brand-cream`, `text-brand-grey` are valid                                  | Those classes do not exist                                        |
| R13 | `CLAUDE.md` architecture tree (`:28-60`)              | lists `data/` files                                                            | Omits `data/preview.ts` and `src/components/experiment/`          |

`.claude/rules/design.md:8` ("single source of truth") is accurate today; item 02 changes it.

---

## Baseline screenshots

`baseline/` — 24 PNGs, named `<route>--<theme>--<width>.png`, full page, taken 2026-12-13 against `npm run dev` on `localhost:3000` with Playwright MCP.

| Route key                         | URL                                                                |
| --------------------------------- | ------------------------------------------------------------------ |
| `home`                            | `/`                                                                |
| `work`                            | `/work`                                                            |
| `project-join-cx`                 | `/work/project/join-cx`                                            |
| `experiment-meal-planning-agents` | `/work/experiment/meal-planning-agents`                            |
| `experiment-varv`                 | `/work/experiment/varv` (stands in for a writing page — see below) |
| `404`                             | `/this-page-does-not-exist`                                        |

Settings to reproduce: viewport 1440×900 and 390×844; `colorScheme` and `localStorage.theme` both set to the theme; `reducedMotion: 'reduce'` (static WebGL frames, so shots are comparable); page scrolled to the bottom in 400px steps then back to top, 1.2 s settle, then `fullPage` screenshot.

Known noise: the Next.js dev "1 Issue" badge shows bottom-left; `/` and the meal-planning page never reach network-idle (video streams), so they were shot after the 60 s timeout; photo collage images may differ in load state.

**Writing page:** `writingRegistry` is empty (`src/app/data/writing.ts:3`), so no writing page exists; any `/work/writing/<slug>` returns the 404 already captured. Per DISPATCH rule 3 (least change), a second experiment page was taken instead: `varv`, which holds the Diagram component and six of the raw radii above.
