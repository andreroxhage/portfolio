# DESIGN.md — the map of the portfolio's design system

> Single source of truth for which tokens and components exist and what each one is for. It holds names, not values. Both human contributors and AI agents follow it.

## 1. How to read this map

- **A name here, a value in one home.** To see or change a value, open its home. Do not copy values into this file.
- **Keep it true.** A token or shared component that is added, renamed or removed changes this file in the same commit.
- **Rules live elsewhere.** How strict each kind of token is: `.claude/rules/tokens.md`. Why something was chosen: `docs/decisions/`.
- **See it live.** `/designsystem` (dev only, 404 in production) shows every token and component. A new token, component or variant is also shown on `/designsystem`.
- **Lint refuses the checkable rules.** `eslint/design-rules.js` errors on a raw colour in brackets, a raw colour string, a Tailwind default palette class and a radius off the section 5 scale; files in `eslint/design-baseline.js` only warn.

| Kind                                        | Home of the values                                                      |
| ------------------------------------------- | ----------------------------------------------------------------------- |
| Colour scales, shadows, sizes, animations   | `src/app/globals.css`, the `@theme inline` block                        |
| Semantic colours, light                     | `src/app/globals.css`, the `:root` block                                |
| Semantic colours, dark                      | `src/app/globals.css`, the `.dark` block                                |
| Always-dark surfaces                        | `src/app/globals.css`, the `.surface-lock-dark` block                   |
| Custom classes and keyframes                | `src/app/globals.css`, after the `@theme inline` block                  |
| Motion durations, easings, stagger          | `src/app/lib/motion.ts`                                                 |
| Radius scale                                | Section 5 of this file (the one table with values, see `docs/decisions/`) |
| Per-project brand colours                   | `src/app/data/projects.ts`                                              |
| Type scale, spacing scale, breakpoints      | Tailwind defaults, plus the few names in section 4 and 6                |

A semantic colour has two names. The class uses the `--color-*` name from `@theme inline` (`bg-background` reads `--color-background`). That name reads a channel variable without the prefix (`--background`), which is set once per theme in `:root` and `.dark`.

## 2. Visual theme

**Identity.** Warm, organic and a little imperfect: cream paper, forest greens, earth tones. More a well-made notebook than a corporate brochure. Light neutrals have a hint of yellow or brown; dark ones are graphite, near neutral.

**Philosophy.** Reductive but not cold. Elements earn their place. The interface steps back so the content can breathe.

- One sans-serif family, the platform's own. Normal weight for reading, medium for headings and UI.
- Warm neutrals on light surfaces, graphite on dark ones, also on the always-dark areas in light mode. Never cool, blue-tinted greys.
- Squircle corners on every rectangular curved surface.
- Green means clickable. It is reserved for interactive elements.
- A glass navigation pill floats above the content.
- Generous space between sections, tight text within them.

## 3. Colour

### Semantic tokens

Use these first. Each flips with the theme.

| Token                                                        | Use                                                                 |
| ------------------------------------------------------------ | ------------------------------------------------------------------- |
| `--color-background`                                         | Page background                                                     |
| `--color-foreground`                                         | Primary text and titles                                             |
| `--color-card`, `--color-card-foreground`                    | Card surface and its text                                           |
| `--color-primary`                                            | The action green: filled buttons and other clickable fills          |
| `--color-primary-hover`                                      | Hover fill of the action green: darker in light mode, lighter in dark |
| `--color-primary-foreground`                                 | Text on the action green: white in light mode, dark green in dark   |
| `--color-secondary`, `--color-secondary-foreground`          | Secondary surface and its text                                      |
| `--color-muted`, `--color-muted-foreground`                  | Muted surface; secondary text (use without an alpha modifier)       |
| `--color-accent`, `--color-accent-foreground`                | Accent surface and its text. Never `text-accent` for text           |
| `--color-border`                                             | Hairline borders, used sparingly                                    |
| `--color-input`                                              | Border of form inputs                                               |
| `--color-ring`                                               | Focus ring; the action green's hue, at least 3:1 on the page        |
| `--color-surface-dark`                                       | Base of the immersive sections and the navigation                   |
| `--color-surface-dark-card`                                  | Card on that surface                                                |
| `--color-surface-dark-elevated`                              | Raised element on that surface                                      |
| `--color-surface-dark-foreground`                            | Text and titles on that surface                                     |
| `--color-surface-dark-muted`                                 | Secondary text on that surface                                      |
| `--color-surface-footer`                                     | Footer background (not used in `src` today)                         |

The `surface-dark` family follows the theme by default. Inside `.surface-lock-dark` it stays dark in both themes; that block overrides `--surface-dark`, `--surface-dark-card`, `--surface-dark-elevated`, `--surface-dark-foreground`, `--surface-dark-muted`, `--surface-footer` and `--border`.

### Primary scale (green)

Scale steps do not flip with the theme. Use a step only where a semantic token does not fit, mostly for link text.

| Token                 | Use today                                                     |
| --------------------- | ------------------------------------------------------------- |
| `--color-primary-50`  | Not used                                                      |
| `--color-primary-100` | Not used                                                      |
| `--color-primary-200` | Not used                                                      |
| `--color-primary-300` | Link hover on an always-dark surface; link underline          |
| `--color-primary-400` | Link hover in dark mode                                       |
| `--color-primary-500` | Link text in dark mode                                        |
| `--color-primary-600` | Not used on a page; a step in the chart ramp                  |
| `--color-primary-700` | Not used                                                      |
| `--color-primary-800` | Link text on light surfaces                                   |
| `--color-primary-900` | Link hover on light surfaces                                  |
| `--color-primary-950` | Not used                                                      |

The action green is `--color-primary`. It has its own value per theme. Do not swap in a scale step, even where a value is the same: a step does not flip with the theme.

### Neutral scale (warm, except graphite at 400 and from 600)

| Token                 | Use today                                                   |
| --------------------- | ----------------------------------------------------------- |
| `--color-neutral-25`  | Fill of `IsometricStack` in light mode                      |
| `--color-neutral-50`  | Not used                                                    |
| `--color-neutral-100` | Light backdrop of `ProjectImage`                            |
| `--color-neutral-200` | Text selection background                                   |
| `--color-neutral-300` | Stroke in `IsometricStack`, light mode                      |
| `--color-neutral-400` | Footer column headings, always on dark, so graphite         |
| `--color-neutral-500` | Stroke in `IsometricStack`                                  |
| `--color-neutral-600` | Footer button fill                                          |
| `--color-neutral-700` | Stroke in `IsometricStack`, dark mode; text selection background in dark mode |
| `--color-neutral-800` | Not used                                                    |
| `--color-neutral-900` | Dark backdrop of `ProjectImage`; fill of `IsometricStack` in dark mode |
| `--color-neutral-950` | Not used                                                    |
| `--color-neutral-975` | Not used                                                    |

### Chart palette

`--color-chart-1`, `--color-chart-2`, `--color-chart-3`, `--color-chart-4`, `--color-chart-5`: green, clay, blue, ochre, plum. Five categorical slots for charts, in a fixed order that was checked for colour-vision deficiency in both themes. No chart uses them yet. How to build charts lives in the `portfolio-charts` skill (`.claude/skills/portfolio-charts/`).

- Assign slots in order and never cycle. A sixth series folds into "Other" or becomes small multiples.
- Scatter plots and small multiples take at most three series.
- Magnitude uses the primary scale as a one-hue ramp, not the slots.
- Chart text stays in `foreground` or `muted-foreground`, never in a slot colour.
- After changing a slot, run `node .claude/skills/portfolio-charts/scripts/check-chart-palette.mjs`.

### Colour rules

- **Token classes only.** No hex, rgb or oklch literal in a component. The exceptions are listed in `.claude/rules/tokens.md`.
- **Light neutrals are warm, dark neutrals are graphite.** Dark surfaces carry almost no tint; do not warm them up again. No Tailwind grey palette (`slate`, `zinc`, `gray`, `stone`).
- **Green means clickable.** Buttons, links, focus rings and their hover, active and current states. Nothing that cannot be clicked is green.
  - **Titles** use `text-foreground`, or `text-surface-dark-foreground` on a `bg-surface-dark` page. A project title may wear its brand colour instead.
  - **Link text** is `text-primary-800` on light surfaces and `text-primary-500` in dark mode. Hover is `primary-900` in light, `primary-400` in dark, `primary-300` on an always-dark surface.
  - **Diagram tones.** `you` is a solid `foreground` fill with `background` text, so it inverts with the theme. `agent` is a quiet neutral card.
- **Secondary text is `text-muted-foreground` with no alpha.** An opacity modifier drops it below 4.5:1. Decorative separators may use alpha.
- **Text selection** uses `--color-neutral-200` in light mode and `--color-neutral-700` in dark mode, with `foreground` text, set globally by `::selection` in `globals.css`.
- **Per-project brand colours** live in `src/app/data/projects.ts` (`titleColor` for dark, `titleColorLight` for light) and are applied by `ProjectHeader`. Each must reach 3:1 on its theme's surface.
- **Chart colours are data, not UI.** They never style buttons, links or text.

### Quick reference

| Need            | Class                                              |
| --------------- | -------------------------------------------------- |
| Primary action  | `bg-primary text-primary-foreground`, hover `bg-primary-hover` |
| Page background | `bg-background`                                    |
| Dark surface    | `bg-surface-dark`                                  |
| Text            | `text-foreground` / `text-surface-dark-foreground` |
| Secondary text  | `text-muted-foreground` / `text-surface-dark-muted` |
| Link text       | `text-primary-800 dark:text-primary-500`           |
| Border          | `border-border`                                    |
| Focus ring      | `ring-ring`; `outline-ring` on a `shadow-soft-edge` surface |
| Chart series    | `fill-chart-1` to `fill-chart-5`                   |

## 4. Type

### Font

`--font-sans` is the only family. It resolves to the platform's default sans-serif: no web font is loaded. There is no display and text split. The Transcript landing page is the exception: its titles use Special Gothic.

`--font-size-8\.5xl` and `--font-size-9\.5xl` are defined but produce no class (see section 10).

### Hierarchy

Sizes, weights, tracking and leading are Tailwind's built-in classes.

| Role            | Mobile      | Desktop                 | Weight        | Tracking           | Leading           | Use                             |
| --------------- | ----------- | ----------------------- | ------------- | ------------------ | ----------------- | ------------------------------- |
| Display hero    | `text-6xl`  | `text-8xl`              | `font-medium` | `tracking-tighter` | `leading-snug`    | Main name, hero moments         |
| Page title      | `text-4xl`  | `text-6xl`              | `font-medium` | `tracking-tighter` | `leading-tight`   | Page headings, footer call      |
| Section heading | `text-2xl`  | `text-4xl`              | `font-medium` | `tracking-tight`   | `leading-tight`   | Section intros                  |
| Card title      | `text-xl`   | `text-2xl` – `text-3xl` | `font-medium` | `tracking-tight`   | `leading-tight`   | Project cards, list items       |
| Body            | `text-base` | `text-lg`               | `font-normal` | `tracking-normal`  | `leading-relaxed` | Descriptions, paragraphs        |
| Small / meta    | `text-xs`   | `text-sm`               | `font-normal` | `tracking-normal`  | `leading-normal`  | Timestamps, metadata            |
| Label           | `text-xs`   | `text-xs`               | `font-normal` | `tracking-wide`    | `leading-normal`  | Section labels in lists         |

The `h1` is there for search engines on every page. Its size may vary by page; detail pages may use a smaller one.

### Type rules

- **Weight.** `font-normal` for reading text. `font-medium` for headings, navigation, buttons and labels. `font-semibold` sparingly, for emphasis inside content. No `font-light` or `font-bold` in new work.
- **Tracking.** Negative on headlines only: `tracking-tighter` from `text-4xl` up, `tracking-tight` from `text-xl` to `text-3xl`. Body keeps `tracking-normal`.
- **Leading.** Headlines compress, body opens: "compression within, expansion between".
- **Alignment.** Body copy is left-aligned. Only headlines may centre.

## 5. Radius

This table is the declared home of the radius values. They are written as bracket classes and always paired with `corner-squircle`.

| Name     | Class             | Use                                   |
| -------- | ----------------- | ------------------------------------- |
| Hairline | `rounded-[2px]`   | Image accent borders                  |
| Small    | `rounded-[8px]`   | Toggles, small cards, dropdown items  |
| Base     | `rounded-[12px]`  | Dropdowns, list rows, small panels    |
| Medium   | `rounded-[20px]`  | Media containers, progressive images  |
| Large    | `rounded-[28px]`  | Cards, compact or mobile              |
| XL       | `rounded-[40px]`  | Video previews, footer, section tops  |
| 2XL      | `rounded-[50px]`  | Cards, desktop or expanded            |
| Pill     | `rounded-[140px]` | Navigation, pill shapes               |
| Circle   | `rounded-full`    | Avatars, circular buttons             |

- Every rectangular radius pairs with `corner-squircle`. Never `corner-squircle` without an explicit radius.
- `rounded-full` does not take `corner-squircle`.
- Side-specific forms (`rounded-t-[40px]`) use the same scale.
- `--radius-4xl` equals Large and `--radius` is a leftover; neither is used (section 10).

## 6. Size and layout

| Token                    | Class          | Use                                          |
| ------------------------ | -------------- | -------------------------------------------- |
| `--max-width-2\.5xl`     | `max-w-2.5xl`  | Reading column on `/work` and detail pages   |
| `--container-8xl`        | `max-w-8xl`    | Widest container, for full-bleed layouts     |
| `--breakpoint-3xl`       | `3xl:`         | Extra-wide screens (not used in `src` today) |

- **Spacing** is Tailwind's scale. Section gap is usually `mb-16`. Horizontal padding is `px-4` on mobile and `px-6` on desktop. Card padding is `p-6`. Grid gaps run from `gap-x-6` to `gap-x-10`.
- **Containers.** `max-w-7xl` for most content, `max-w-8xl` for full-bleed.
- **Breakpoints** are Tailwind's `sm`, `md`, `lg`, `xl`, `2xl`, plus `3xl`. Type scales up from `md`; the full desktop layout starts at `lg`.
- **Section rhythm.** Warm-light sections (`bg-background`, `bg-secondary`) alternate with immersive ones (`bg-surface-dark`). A rounded top edge (`rounded-t-[40px] corner-squircle`) marks the change. Sections keep full-width colour blocks at every breakpoint.
- **Touch targets** are at least 44px. Navigation links are taller.
- **Collapsing.** Project grids go to one column. The navigation pill stays and its content folds into a menu. Images scale inside their squircle container and are never cropped.

## 7. Depth

Most elements have no shadow. Elevation comes from surface colour.

| Token or class               | Use                                                                    |
| ---------------------------- | ---------------------------------------------------------------------- |
| `--inset-shadow-border-glow` | Inner catch-light on dark surfaces (`inset-shadow-border-glow`)        |
| `--shadow-customShadow`      | Deep, directional shadow for rare emphasis (not used in `src` today)   |
| `.shadow-soft-edge`          | Soft edge in place of a hard border: layered in light, one white ring in dark |
| `.shadow-soft-edge-hover`    | Its hover step (not used in `src` today)                               |
| `.image-depth-outline`       | Thin inset outline that gives an image an edge on a same-tone surface  |

- **Flat** is the default.
- **Glass** is for the floating navigation only: `backdrop-blur-md` with `inset-shadow-border-glow` and `shadow-lg`.
- No drop shadow on images; the container gives the shape.

## 8. Motion

Durations and easings for Framer Motion come from `src/app/lib/motion.ts`.

| Name                 | Use                                       |
| -------------------- | ----------------------------------------- |
| `DURATION.FAST`      | Button press, hover feedback              |
| `DURATION.MEDIUM`    | Dropdowns, component transitions          |
| `DURATION.SLOW`      | Page transitions, large movements         |
| `EASING.ENTER`       | Entrances                                 |
| `EASING.EXIT`        | Exits                                     |
| `EASING.STANDARD`    | Continuous transitions                    |
| `STAGGER.DELAY`      | Delay between list items                  |
| `BUTTON_PRESS_SCALE` | Scale of a pressed button                 |

| Token or class            | Use                                                              |
| ------------------------- | ---------------------------------------------------------------- |
| `.video-shimmer`          | Loading placeholder for video containers                         |
| `html.theme-transition`   | Short colour cross-fade while the theme changes (`ThemeContext`) |
| `--animate-shimmer`       | Shimmer as a utility (not used in `src` today)                   |
| `--animate-aurora`        | Slow ambient background (not used in `src` today)                |

- **Reduced motion always.** Gate every animation behind `useReducedMotion()` from `src/app/hooks/useReducedMotion.ts`. `globals.css` also has a `prefers-reduced-motion` block.
- Springs are preferred for interactive elements.
- Exits are faster than entrances.
- Framer Motion for components. CSS keyframes for ambient effects only.

## 9. Components

Look here before building something new. "Not imported" means no page uses the file today, apart from the dev-only `/designsystem`.

This section lists shared parts only. A piece that one content page uses (`src/app/work/**/content/`) lives with that page and is not listed until a second page uses it (`.claude/rules/design-system.md`, "Content pages are free ground").

### Primitives — `src/components/ui/` (shadcn/ui)

| Component                    | File             | Use                                                        |
| ---------------------------- | ---------------- | ---------------------------------------------------------- |
| `Badge`                      | `badge.tsx`      | Small status label. Variants: `default`, `secondary`, `destructive`, `outline`. Not imported |
| `Breadcrumb`                 | `breadcrumb.tsx` | Breadcrumb parts. Reached only through `ProjectBreadcrumb` |
| `Button`                     | `button.tsx`     | Button. Variants: `default`, `destructive`, `outline`, `secondary`, `ghost`, `link`. Sizes: `default`, `sm`, `lg`, `icon`. Not imported |
| `Card`                       | `card.tsx`       | Card with header and footer. Not imported                  |
| `Select`                     | `select.tsx`     | Radix select. Not imported                                 |
| `Separator`                  | `separator.tsx`  | Divider line, `horizontal` or `vertical`. Not imported     |
| `Tabs`                       | `tabs.tsx`       | Tabs. Not imported                                         |

A row names every variant and size, so check the row before you add one. `Card`, `Select`, `Tabs` and `Breadcrumb` have none.

No page uses the `Button` primitive. Buttons on screen are styled where they are used, with `bg-primary text-primary-foreground`.

### Shared components — `src/app/components/`

| Component                                      | File                                        | Use                                                            |
| ---------------------------------------------- | ------------------------------------------- | -------------------------------------------------------------- |
| `DiagramFrame`, `DiagramChip`, `DiagramNode`, `DiagramConnector`, `DiagramGroup`, `DiagramFanOut` | `Diagram/index.tsx` | Flow diagrams in experiment pages, with `you` and `agent` tones |
| `FilmHeader`                                   | `FilmHeader.tsx`                            | Header of a project page that opens with a film: breadcrumb, title and any download, then the film |
| `FilmPlayer`                                   | `FilmPlayer.tsx`                            | The large film in `FilmHeader`: loops, with pause and (if it has sound) sound controls in the bottom left corner and full screen in the bottom right, never a dimmed film; the poster until Play with reduced motion |
| `ImageFader`                                   | `ImageFader.js`                             | Cross-fading image set inside project cards                    |
| `ListRow`                                      | `ListRow.tsx`                               | Link row with a title and a description                        |
| `MagneticWrapper`                              | `MagneticWrapper.js`                        | Makes its child follow the pointer a little                    |
| `MobilePhotoCollage`                           | `MobilePhotoCollage.js`                     | Photo stack on the mobile home page                            |
| `FloatingNav`                                  | `Navbar/FloatingNav.tsx`                    | The glass navigation pill; always dark                         |
| `OceanTransition`                              | `OceanTransition/OceanTransition.tsx`       | three.js ocean section on the home page                        |
| `OceanTransitionLoader`                        | `OceanTransition/OceanTransitionLoader.tsx` | Lazy loader; import this one                                   |
| `PhotoCollage`                                 | `PhotoCollage/PhotoCollage.tsx`             | Hand-placed photo collage on desktop                           |
| `ProgressiveMedia`                             | `ProgressiveMedia.tsx`                      | Image or video that loads blur-up                              |
| `PageVideo`                                    | `PageVideo.tsx`                             | Looping clip with a caption on a content page; the poster only with reduced motion |
| `ProjectBreadcrumb`                            | `ProjectBreadcrumb.tsx`                     | Breadcrumb on the shadcn primitive. Not imported               |
| `ProjectHeader`                                | `ProjectHeader.tsx`                         | Title block of a project page, with the brand title colour     |
| `MiddleSection`, `WideSection`, `SectionHeading`, `ProjectImage` | `ProjectLayout.tsx`       | Layout parts for detail-page content                           |
| `ProjectsPageContent`                          | `ProjectsPageContent.tsx`                   | Old projects page body. Not imported                           |
| `QueryProvider`                                | `QueryProvider.tsx`                         | React Query provider in the root layout                        |
| `RepoHeaderLink`, `RepoCallout`, `DownloadLink` | `RepoLink.tsx`                             | Link to a GitHub repository: next to a title, or as a callout. `DownloadLink` is the primary Download button under a project title, shown when the registry entry has `download` |
| `IsometricStack`                               | `SVGgraphics/IsometricStack.tsx`            | Isometric card stack with a spring hover                       |
| `SimpleList`                                   | `SimpleList.tsx`                            | The list on `/work`                                            |
| `ThemeToggle`                                  | `ThemeToggle.tsx`                           | Light and dark switch                                          |
| `VideoLoadingAnimation`                        | `VideoLoadingAnimation.tsx`                 | Video loading placeholder. Not imported                        |
| `WebGLCanvas`                                  | `WebGLCanvas/WebGLCanvas.tsx`               | Topographic lines in the hero                                  |
| `WebGLCanvasLoader`                            | `WebGLCanvas/WebGLCanvasLoader.tsx`         | Lazy loader; import this one                                   |
| `WorkBreadcrumb`                               | `WorkBreadcrumb.tsx`                        | Back link on detail pages                                      |
| `WorkNavigation`                               | `WorkNavigation.tsx`                        | Previous and next links between detail pages                   |
| `ZoomParallax`                                 | `ZoomParallax/ZoomParallax.js`              | Scroll-driven zoom; legacy, with its own CSS module            |
| `ProjectCard`                                  | `projectHoverEffect/ProjectCard.tsx`        | Mobile project card. Not imported                              |
| `ProjectCardDesktop`                           | `projectHoverEffect/ProjectCardDesktop.tsx` | Desktop project card                                           |
| `ProjectsGrid`                                 | `projectHoverEffect/ProjectsGrid.tsx`       | Home project grid with a hover preview                         |

Support files, not components to reuse: `OceanTransition/createOceanSceneV2.ts`, `OceanTransition/oceanShaders.ts`, `WebGLCanvas/createScene.ts`, `WebGLCanvas/shaders.ts`, `ZoomParallax/styles.module.css`.

### Experiment prose — `src/components/experiment/`

| Component                     | File        | Use                                            |
| ----------------------------- | ----------- | ---------------------------------------------- |
| `Lead`, `P`, `SectionHeading`, `SubHeading`, `Block`, `ItemList`, `ExternalLink` | `Prose.tsx` | Text parts for the short-form experiment pages |

### Home sections — `src/app/sections/`

| Component          | File                   | Use                               |
| ------------------ | ---------------------- | --------------------------------- |
| `AtWorkSection`    | `AtWorkSection.tsx`    | "At work" introduction            |
| `ElsewhereSection` | `ElsewhereSection.tsx` | "Elsewhere" introduction          |
| `Footer`           | `Footer.js`            | Footer with links and back-to-top |
| `HeroSection`      | `HeroSection.tsx`      | Hero with WebGL lines and a photo |
| `RecentProjects`   | `RecentProjects.tsx`   | Wraps `ProjectsGrid`              |

### Component rules

- **Images** sit in a squircle container with a radius from the scale. They load through `ProgressiveMedia`. Avatars are `rounded-full`.
- **Cards** use a semantic surface (`bg-card`, `bg-surface-dark-card`), stay flat, and draw their edge with `border-transparent shadow-soft-edge`. `border-border` is for structure, such as the outline button.
- **Navigation.** The pill carries `surface-lock-dark`. Its background alpha stays high enough that the light label keeps 4.5:1 over the cream page. The menu marks the current page with `aria-current` and medium weight.
- **Icons.** `@tabler/icons-react` for new work. `@heroicons/react` is legacy; do not add more. Icons take `currentColor`. Sizes: 16px with small text, 20px with body, 24px with headings.
- **Classes** are merged with `cn()` from `@/lib/utils`.
- **No CSS modules** in new components. The Transcript landing page is the exception.
- **No textures or complex gradients.** Solid semantic colours; the shimmer and aurora effects are the exceptions.

## 10. Defined but not used today

These names exist in `globals.css` and nothing in `src` uses them, apart from the dev-only `/designsystem` (`src/app/designsystem/`), which shows them. They stay. Check `.claude/rules/tokens.md` before removing one.

- Colour steps: `--color-neutral-50`, `--color-neutral-800`, `--color-neutral-950`, `--color-neutral-975`, `--color-primary-50`, `--color-primary-100`, `--color-primary-200`, `--color-primary-600`, `--color-primary-700`, `--color-primary-950`.
- `--color-surface-footer`.
- `--color-chart-1` to `--color-chart-5`: reserved for charts.
- `--font-size-8\.5xl`, `--font-size-9\.5xl`: Tailwind 4 reads another prefix for font sizes, so `text-8.5xl` and `text-9.5xl` do not exist as classes.
- `--shadow-customShadow`, `.shadow-soft-edge-hover`.
- `--radius-4xl`, `--radius`.
- `--breakpoint-3xl`.
- `--animate-shimmer`, `--animate-aurora`.
- Components marked "Not imported" in section 9.
