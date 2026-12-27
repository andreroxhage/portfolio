# The code wins where the map had drifted

Date: 2026-12-13 · Status: active · Row D9 superseded by [The action green differs per theme](2026-12-27-action-green-per-theme.md)

## Decided

Where the old `DESIGN.md` and the code disagreed, the new map describes what the site does today. No token value and no component was changed. Each case is listed here so that it can be changed on purpose later.

| #   | The old map said                                   | The code does                                                          | The map now says                                   |
| --- | -------------------------------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------- |
| D1  | The font is Roboto                                 | `--font-sans` names no loaded font; the platform sans-serif renders    | Platform sans-serif, no web font                   |
| D2  | `primary-500` is the action colour                 | `--primary` and `--ring` have their own value, on no scale step        | The action green is `--color-primary`              |
| D3  | Three motion tiers with ranges                     | `motion.ts` has three fixed durations, two of them shorter             | The names in `motion.ts`                           |
| D4  | `text-8.5xl` and `text-9.5xl` are available        | Their tokens use a prefix Tailwind 4 does not read; no class is built  | Listed as defined but not usable                   |
| D5  | Nine radius sizes                                  | One radius token, not used; 35 bracket classes                         | See the radius decision                            |
| D6  | The large shadow in `rgba()`                       | The same colour in another notation                                    | Name only                                          |
| D7  | The glow in `rgba()`                               | The same colour in another notation                                    | Name only                                          |
| D8  | Never hardcode a colour                            | `.shadow-soft-edge` and `.video-shimmer` in `globals.css` hold literals | `globals.css` is the allowed home of values        |
| D9  | Primary foreground is white in dark mode           | A warm off-white                                                       | "Warm off-white"                                   |
| D10 | No `input` token                                   | `--color-input` exists and is used                                     | Listed                                             |
| D11 | Four used names were missing                       | `max-w-2.5xl`, `.image-depth-outline`, `.shadow-soft-edge`, `.video-shimmer` | Listed                                       |
| D12 | Buttons follow the `Button` primitive              | No page imports it; buttons are styled where they are used             | Primitive marked "not imported"; recipe removed    |

## Why

The goal of the setup was no change on screen. A map that describes an intended design would send the next session to "fix" the code towards it, and that changes pages.

## Rejected

- Change the code to match the old map (load Roboto, move the action green to a scale step): visible changes that need their own decision.
- Remove what is not used: 24 token names and 10 component files have no user today. They stay, listed in `DESIGN.md` section 10.

## Open for the owner

D1, D2 and D3 are real design questions: which font, which green, which timings. D4 can be fixed by renaming two tokens or removing them.
