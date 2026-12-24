// The seam between the stage and the scenes. A scene draws one section's light.
// It gets measurements and numbers, and never touches the page, a clock or
// another scene. All points are in section space: x from the left edge of the
// page, y from the top of the section, in CSS pixels.

export type Rgb = readonly [number, number, number];
export type Point = readonly [number, number];
export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}
/** The light field: draw light on black, and every hole shows what is behind it */
export type Field = CanvasRenderingContext2D;

/** The holes. Odd rows are shifted half a step. */
export interface Grid {
  pitch: number;
  /** Middle of the row of holes nearest to y: level lines are then one hole thick */
  row(y: number): number;
  /** The hole nearest to a point */
  hole(x: number, y: number): Point;
  /** Every hole in a box */
  holes(box: Rect): Point[];
}

/** Measured once, and again when the page changes size */
export interface Layout {
  /** The page's width */
  view: { w: number; phone: boolean };
  grid: Grid;
  /** The elements the scene asked for in `wants`, found by data-light */
  rects: Record<string, Rect>;
  /** Where the light comes in and goes out. The scenes around it use the same points. */
  enter: Point;
  exit: Point;
}

export interface Frame {
  field: Field;
  /** 0 to 1 from enter to exit, driven by the scroll */
  progress: number;
  /**
   * The same, as a height: the reading line's y. It runs on past exit.y, so the
   * end of a trail can fade after the light has left.
   */
  at: number;
  /** 0 to 1, for a scene that asks for `once` */
  once: number;
  /**
   * How strong the light is here, about 0.1 to 1.6 (light/level.ts). The stage
   * makes everything darker or brighter by it, so a scene needs it only for
   * sizes: head() and trail() grow and shrink with it.
   */
  level: number;
  /** Reduced motion: draw everything finished, with no head and no glow around it */
  still: boolean;
  /** Numbers a section shares with setLight(), eased by the stage */
  state: Readonly<Record<string, number>>;
}

export interface Shot {
  /**
   * Called with 'lighter' blending. One bright head comes in at `enter` for
   * progress 0 and is at `exit` for progress 1. What the light has drawn may
   * stay, dimmer than the head.
   */
  draw(frame: Frame): void;
  /** What is lit now, for the shade over the app parts. Default: the reading line. */
  light?(at: number): Point;
}

export interface Scene {
  id: string;
  /** data-light names this scene measures */
  wants: string[];
  /** A one-time part: starts when progress first passes `at` */
  once?: { at: number; seconds: number };
  stage(layout: Layout): Shot;
}
