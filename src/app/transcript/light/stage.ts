// Runs the light: measures the page, follows the scroll, times the one-time
// parts, hands every scene its numbers and decides when to draw.
import {
  CELL,
  createFlatPlate,
  createPlate,
  type Plate,
  type Title,
} from './plate';
import { ROOM, drawShade, drawTitles, type Shade } from './letters';
import { SCENES } from './scenes';
import { joints } from './joints';
import { levelAt } from './level';
import { BLACK, WARM, clamp, glow, ink, mix, ramp, smooth } from './shapes';
import type { Grid, Point, Rect, Scene, Shot } from './types';

/** Extra page drawn above and below the screen, so fast scrolls show no edge */
const MARGIN = 160;
/** How far outside its own stretch a scene's light may reach */
const REACH = 320;
const POINTER_REST_MS = 900;
const PHONE = 768;
/** How far from a name the light starts and ends its work on it */
const PASS = 90;

interface Take {
  scene: Scene;
  el: HTMLElement;
  /** Top of the section on the page */
  top: number;
  bottom: number;
  enter: Point;
  exit: Point;
  shot: Shot;
  progress: number;
}

/**
 * ?scene=who&p=0.5 shows one scene at one moment. &once=0.4 sets the one-time
 * part, and any number a section shares goes by its name: &reads=2. Dev only.
 */
function fixedFrame() {
  const q = new URLSearchParams(window.location.search);
  const id = q.get('scene');
  if (process.env.NODE_ENV === 'production' || !id) {
    return null;
  }
  return {
    id,
    p: clamp(Number(q.get('p') ?? 1)),
    once: clamp(Number(q.get('once') ?? 1)),
    state: Object.fromEntries([...q].map(([k, v]) => [k, Number(v)])),
  };
}

export function startStage(
  host: HTMLElement,
  wanted: Readonly<Record<string, number>>
) {
  const page = host.parentElement as HTMLElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const field = document.createElement('canvas');
  const ctx = field.getContext('2d') as CanvasRenderingContext2D;
  const fixed = fixedFrame();

  let canvas: HTMLCanvasElement;
  let plate: Plate;
  let flat = false;
  let pitch = 0;
  let width = 0;
  let height = 0;
  let takes: Take[] = [];
  let shades: { el: HTMLElement; box: Rect; shade: Shade }[] = [];
  let headings: HTMLElement[] = [];
  let titles: Title[] = [];
  let letters: HTMLCanvasElement | null = null;
  let names: Rect[] = [];
  let parts: {
    el: HTMLElement;
    box: Rect;
    /** What the light passes in it, and how far down */
    marks: { el: HTMLElement; y: number }[];
  }[] = [];
  let words: { el: HTMLElement; box: Rect; hero: boolean; glow: string }[] = [];

  let alive = true;
  let raf = 0;
  let last = 0;
  let reading = -1;
  /** Seconds played of every scene's one-time part, kept when the page is resized */
  const played: Record<string, number> = {};
  const state: Record<string, number> = { ...wanted };
  let tail: { x: number; y: number; a: number }[] = [];
  let pointer = { x: 0, y: 0, at: -1e4 };
  let slow = 0;
  /** A timer while the page slides */
  let settling = 0;
  let fastest = 1000;
  let density = 1;

  const setPlate = () => {
    canvas?.removeEventListener('webglcontextlost', onLost);
    plate?.dispose();
    canvas?.remove();
    canvas = document.createElement('canvas');
    host.append(canvas);
    const radius = pitch * 0.205;
    if (!flat) {
      try {
        plate = createPlate(canvas, field, pitch, radius);
        canvas.addEventListener('webglcontextlost', onLost);
      } catch {
        flat = true;
        setPlate();
        return;
      }
    } else {
      plate = createFlatPlate(canvas, field, pitch, radius);
    }
    // Without WebGL a part draws its own face, in page.css
    host.dataset.plate = flat ? 'flat' : 'metal';
    density = Math.min(width < PHONE ? 2 : 1.5, window.devicePixelRatio || 1);
    plate.setDensity(density);
    if (letters) {
      plate.setLetters(letters);
    }
  };
  // A dropped WebGL canvas paints white, so plain dots take over
  const onLost = (event: Event) => {
    event.preventDefault();
    if (alive) {
      flat = true;
      setPlate();
      wake();
    }
  };

  const nearestHole = (x: number, y: number): Point => {
    const row = Math.floor(y / pitch);
    return [
      (row % 2 ? Math.round(x / pitch) : Math.floor(x / pitch) + 0.5) * pitch,
      (row + 0.5) * pitch,
    ];
  };
  /** The holes, seen from a section that starts `top` down the page */
  const gridAt = (top: number): Grid => ({
    pitch,
    row: y => nearestHole(0, y + top)[1] - top,
    hole: (x, y) => {
      const [hx, hy] = nearestHole(x, y + top);
      return [hx, hy - top];
    },
    holes: box => {
      const out: Point[] = [];
      const end = box.y + box.h;
      for (let y = nearestHole(0, box.y + top)[1] - top; y < end; y += pitch) {
        for (let x = box.x; x < box.x + box.w; x += pitch) {
          const [hx, hy] = nearestHole(x, y + top);
          out.push([hx, hy - top]);
        }
      }
      return out;
    },
  });

  /** With `moved` the page only slides: the pictures of its text go along */
  const measure = (moved = false) => {
    width = page.clientWidth;
    height = page.offsetHeight;
    const phone = width < PHONE;
    const next = phone ? 7 : 8;
    if (next !== pitch) {
      pitch = next;
      setPlate();
    }
    const p = page.getBoundingClientRect();
    const boxOf = (el: Element): Rect => {
      const r = el.getBoundingClientRect();
      return { x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height };
    };
    const all = <T>(selector: string, make: (el: HTMLElement) => T) =>
      [...page.querySelectorAll<HTMLElement>(selector)].map(make);

    /** To the lines between the holes, so the same number stands round every part */
    const snap = ({ x, y, w, h }: Rect): Rect => {
      const on = (v: number) => Math.round(v / pitch) * pitch;
      return { x: on(x), y: on(y), w: on(x + w) - on(x), h: on(y + h) - on(y) };
    };
    /** Every line of text in it */
    const linesOf = (el: HTMLElement): Rect[] => {
      const range = document.createRange();
      const texts = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const lines: Rect[] = [];
      while (texts.nextNode()) {
        // A closed answer has a place too, but nobody sees it
        const closed = texts.currentNode.parentElement?.closest(
          'details:not([open]) > :not(summary)'
        );
        if (closed) {
          continue;
        }
        range.selectNodeContents(texts.currentNode);
        for (const r of range.getClientRects()) {
          if (r.width > 1) {
            lines.push({
              x: r.left - p.left,
              y: r.top - p.top,
              w: r.width,
              h: r.height,
            });
          }
        }
      }
      return lines;
    };

    // On a phone the light has only the margins beside the text
    const size = phone ? { grow: 10, soft: 14 } : { grow: 20, soft: 56 };
    if (moved) {
      shades = shades.map(({ el, box, shade }) => {
        const now = boxOf(el);
        const y = shade.y + now.y - box.y;
        return { el, box: now, shade: { ...shade, y } };
      });
      titles = titles.map((title, i) => ({
        ...title,
        y: boxOf(headings[i]).y - ROOM,
      }));
    } else {
      shades = all('[data-dim]', el => ({
        el,
        box: boxOf(el),
        shade: drawShade(linesOf(el), pitch, size),
      }));
      headings = all('h1, h2', el => el);
      const drawn = drawTitles(headings, headings.map(boxOf));
      titles = drawn.titles;
      letters = drawn.picture;
      plate.setLetters(letters);
    }
    names = all('[data-light=folders] span', boxOf);
    parts = all('[data-part]', el => {
      const box = boxOf(el);
      const face = snap(box);
      // The face is a few pixels off the part's own box
      el.style.setProperty('--fx', `${face.x - box.x}px`);
      el.style.setProperty('--fy', `${face.y - box.y}px`);
      el.style.setProperty('--fw', `${face.w}px`);
      el.style.setProperty('--fh', `${face.h}px`);
      return {
        el,
        box: face,
        marks: [...el.querySelectorAll<HTMLElement>('[data-mark]')].map(
          mark => {
            const { y, h } = boxOf(mark);
            return { el: mark, y: y + h / 2 };
          }
        ),
      };
    });
    words = all('h1, h1 ~ p, h2, [data-dim]', el => ({
      el,
      box: boxOf(el),
      hero: el.closest('[data-scene=hero]') !== null,
      glow: '',
    }));
    const rects = Object.fromEntries(
      all('[data-light]', el => [
        el.dataset.light as string,
        parts.find(part => part.el === el)?.box ?? boxOf(el),
      ])
    );
    const sections = SCENES.map(
      ({ id }) => page.querySelector(`[data-scene=${id}]`) as HTMLElement
    );
    const boxes = sections.map(boxOf);
    const at = joints(rects, boxes, width, phone);

    takes = SCENES.map((scene, i) => {
      const { y: top } = boxes[i];
      const local = ([x, y]: Point): Point => [x, y - top];
      const [enter, exit] = [local(at[i]), local(at[i + 1])];
      return {
        scene,
        el: sections[i],
        top,
        bottom: top + boxes[i].h,
        enter,
        exit,
        progress: takes[i]?.progress ?? -1,
        shot: scene.stage({
          view: { w: width, phone },
          grid: gridAt(top),
          rects: Object.fromEntries(
            scene.wants.map(name => [
              name,
              { ...rects[name], y: rects[name].y - top },
            ])
          ),
          enter,
          exit,
        }),
      };
    });
    if (fixed) {
      const take = takes.find(t => t.scene.id === fixed.id);
      if (take) {
        const y = take.top + mix(take.enter[1], take.exit[1], fixed.p);
        window.scrollTo({
          top: y - window.innerHeight * 0.62,
          behavior: 'instant',
        });
      }
    }
    wake();
  };

  /** Shades the parts between two heights on the page */
  const shadeParts = (
    from: number,
    to: number,
    [x, y]: Point,
    radius: number,
    alpha: number
  ) => {
    const passOf = (at: number) =>
      (alpha ? Math.max(-1, Math.min(1, (y - at) / PASS)) : 1).toFixed(3);
    for (const { el, box, marks } of parts) {
      if (box.y > to || box.y + box.h < from) {
        continue;
      }
      el.style.setProperty('--lx', `${Math.round(x - box.x)}px`);
      el.style.setProperty('--ly', `${Math.round(y - box.y)}px`);
      el.style.setProperty('--lr', `${Math.round(radius)}px`);
      el.style.setProperty('--la', alpha.toFixed(3));
      for (const mark of marks) {
        mark.el.style.setProperty('--pass', passOf(mark.y));
      }
      // What comes when they are all done follows the last one
      const end = marks.at(-1);
      if (end) {
        el.style.setProperty('--pass', passOf(end.y));
      }
    }
  };

  /**
   * Text is lightest while the light passes it, and settles when it has gone by.
   * A strong light reaches all the text on the screen. In the first screen it
   * steps back while the film shows its own words.
   */
  const lightWords = (vh: number, level: number, still: boolean) => {
    for (const word of words) {
      const { y, h } = word.box;
      const near =
        ramp(reading - y, -0.42 * vh, -0.06 * vh) *
        (1 - ramp(reading - y - h, 0.2 * vh, 0.66 * vh));
      const strength = still
        ? 1
        : clamp(near * mix(0.4, 1, clamp(level)) + ramp(level, 1.1, 1.6));
      const lit =
        word.hero && !still
          ? strength * mix(0.1, 1, ramp(state.film ?? 1, 0.35, 1))
          : strength;
      const next = lit.toFixed(2);
      if (next !== word.glow) {
        word.glow = next;
        word.el.style.setProperty('--glow', next);
      }
    }
  };

  const drawPointer = (now: number, dt: number) => {
    const fresh = now - pointer.at < POINTER_REST_MS;
    if (fresh) {
      const [x, y] = nearestHole(pointer.x, pointer.y);
      if (tail[0]?.x !== x || tail[0]?.y !== y) {
        tail = [
          { x, y, a: 0 },
          ...tail.filter(t => t.x !== x || t.y !== y),
        ].slice(0, 4);
      }
    }
    tail = tail.filter((t, i) => {
      const on = fresh && i === 0;
      t.a += ((on ? 1 : 0) - t.a) * (1 - Math.exp(-dt * (on ? 30 : 7)));
      glow(ctx, t.x, t.y, pitch, pitch, WARM, t.a * 1.6);
      return on || t.a > 0.02;
    });
    return tail.length > 0;
  };

  const frame = (now: number) => {
    raf = 0;
    if (!alive || document.hidden) {
      return;
    }
    const still = reduce.matches;
    const measured = last > 0;
    const gap = measured ? now - last : 16;
    const dt = Math.min(0.05, gap / 1000);
    last = now;
    let busy = false;

    const vh = window.innerHeight;
    const y0 = -page.getBoundingClientRect().top;
    const y1 = y0 + vh;

    // The reading line: 62% down the screen, and all the way down at the end
    const toEnd = height - y1;
    const goal = y0 + vh * (0.62 + 0.3 * smooth(1 - toEnd / (vh * 0.7)));
    const lag = goal - reading;
    if (reading < 0 || still) {
      reading = goal;
    } else {
      reading += lag * (1 - Math.exp(-dt * 5));
      // The light may trail a fast scroll, but it never leaves the screen
      reading = Math.min(
        y1,
        goal + vh * 0.3,
        Math.max(goal - vh * 0.5, reading)
      );
    }
    if (Math.abs(goal - reading) > 0.5) {
      busy = true;
    } else {
      reading = goal;
    }

    // The arrow answers a click on the button once it stands there
    const landed =
      (played.finale ?? 0) >=
      (SCENES.find(({ id }) => id === 'finale')?.once?.seconds ?? 0);
    for (const name of Object.keys(wanted)) {
      const want = fixed?.state[name] ?? wanted[name];
      const from = state[name] ?? want;
      if (name === 'got' && want > from && !landed && !still && !fixed) {
        continue;
      }
      let next = want;
      if (!still && !fixed) {
        // The click light runs evenly, and the film's light changes slowly
        const speed = name === 'film' || name === 'coral' ? 2 : 6;
        next =
          name === 'got'
            ? Math.min(want, from + dt / 0.9)
            : mix(from, want, 1 - Math.exp(-dt * speed));
      }
      const done = Math.abs(want - next) < 0.005;
      state[name] = done ? want : next;
      busy ||= !done;
    }

    // The field, in page pixels
    const cell = 2 * pitch;
    const top = Math.max(0, Math.floor((y0 - MARGIN) / cell) * cell);
    // In steps, so a scroll or a phone's address bar doesn't resize the canvas
    const h = Math.ceil((vh + MARGIN * 2 + cell) / (cell * 8)) * cell * 8;
    const fw = (Math.ceil(width / pitch) + 1) * CELL;
    const fh = (Math.ceil(h / pitch) + 1) * CELL;
    if (field.width !== fw || field.height !== fh) {
      field.width = fw;
      field.height = fh;
    }
    const k = CELL / pitch;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'black';
    ctx.fillRect(0, 0, fw, fh);

    // The scene that has the light says how strong it is
    const holder = fixed
      ? takes.find(t => t.scene.id === fixed.id)
      : takes.findLast(t => reading >= t.top + t.enter[1]);
    const level =
      still || !holder
        ? 1
        : levelAt(
            holder.scene.id,
            fixed?.p ??
              (reading - holder.top - holder.enter[1]) /
                (holder.exit[1] - holder.enter[1])
          );
    lightWords(vh, level, still);

    let lit: Point = [width / 2, reading];
    for (const take of takes) {
      const { scene, shot, enter, exit } = take;
      const shown = !fixed || fixed.id === scene.id;
      const at = fixed
        ? mix(enter[1], exit[1], fixed.p)
        : still
          ? 1e6
          : reading - take.top;
      const progress = clamp((at - enter[1]) / (exit[1] - enter[1]));

      if (take.progress !== progress) {
        take.progress = progress;
        take.el.style.setProperty('--light', progress.toFixed(3));
      }
      if (progress > 0 && progress < 1 && shown) {
        const [x, y] = shot.light?.(at) ?? [
          mix(enter[0], exit[0], progress),
          at,
        ];
        lit = [x, y + take.top];
      }

      const near =
        take.top + Math.min(0, enter[1]) - REACH < top + h &&
        Math.max(take.bottom, take.top + exit[1]) + REACH > top;
      if (!near || !shown) {
        continue;
      }
      let once = 1;
      if (scene.once && !still) {
        const { at: start, seconds } = scene.once;
        const seen = played[scene.id] ?? (progress >= start ? 0 : -1);
        if (seen >= 0) {
          // By the clock: a slow computer drops frames and keeps the pace
          played[scene.id] = Math.min(
            seconds,
            seen + Math.min(0.2, gap / 1000)
          );
          busy ||= seen < seconds;
        }
        once = fixed ? fixed.once : clamp(seen / seconds);
      }
      ctx.setTransform(k, 0, 0, k, 0, (take.top - top) * k);
      ctx.globalCompositeOperation = 'lighter';
      ctx.save();
      shot.draw({ field: ctx, progress, at, once, level, still, state });
      ctx.restore();
    }

    ctx.setTransform(k, 0, 0, k, 0, -top * k);
    ctx.globalCompositeOperation = 'source-over';
    // Weaker here, stronger in the plate. The pointer's light keeps its own.
    if (level < 1) {
      ctx.fillStyle = ink(BLACK, 1 - level);
      ctx.fillRect(0, top, width + pitch * 2, h + pitch * 2);
    }
    // No light behind a face: what falls on it comes from the holes round it
    const inView = (r: Rect) =>
      r.y < top + h + pitch && r.y + r.h > top - pitch;
    const near = parts.map(({ box }) => box).filter(inView);
    for (const f of near) {
      ctx.fillStyle = ink(BLACK, 1);
      ctx.fillRect(f.x - pitch, f.y - pitch, f.w + pitch * 2, f.h + pitch * 2);
    }
    // Quiet behind words
    for (const { shade } of shades) {
      if (inView(shade)) {
        ctx.drawImage(shade.picture, shade.x, shade.y, shade.w, shade.h);
      }
    }
    // The folders' names stand close to the folders, so only just behind the words,
    // and only once the names show (the numbers are in Projects.module.css)
    const folders = takes.find(t => t.scene.id === 'projects');
    const named = still
      ? 1
      : clamp(((folders?.progress ?? 0) - (width < PHONE ? 0.24 : 0.5)) * 9);
    for (const n of names) {
      for (const [grow, alpha] of [
        [12, 0.5],
        [8, 0.88],
      ]) {
        ctx.fillStyle = ink(BLACK, alpha * named);
        ctx.fillRect(n.x - grow, n.y - grow / 2, n.w + grow * 2, n.h + grow);
      }
    }
    ctx.globalCompositeOperation = 'lighter';
    if (!still && !fixed && drawPointer(now, dt)) {
      busy = true;
    }

    canvas.style.transform = `translateY(${top}px)`;
    plate.draw(
      width,
      h,
      top,
      [width / 2, y0 + vh / 2],
      Math.max(1, level),
      near,
      titles.filter(inView)
    );
    if (still) {
      shadeParts(0, height, [0, 0], 9999, 0);
    } else {
      shadeParts(
        y0 - MARGIN,
        y1 + MARGIN,
        lit,
        width < PHONE ? 460 : width * 0.62,
        0.21
      );
    }

    // On a slow machine, draw fewer pixels rather than fewer frames. A screen
    // that never goes faster than this (30 Hz, a phone saving power) isn't slow.
    if (measured && gap > 7) {
      fastest = Math.min(fastest, gap);
    }
    slow =
      !settling && busy && gap > 26 && gap > fastest * 1.7 && gap < 200
        ? slow + 1
        : Math.max(0, slow - 0.5);
    if (slow > 12 && density > 0.75) {
      density = density > 1 ? 1 : 0.75;
      plate.setDensity(density);
      slow = 0;
    }

    if (busy && !fixed) {
      wake();
    } else {
      last = 0;
      host.dataset.rest = 'true';
    }
  };
  const wake = () => {
    if (!raf && alive) {
      delete host.dataset.rest;
      raf = requestAnimationFrame(frame);
    }
  };

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse' || !fine.matches || reduce.matches) {
      return;
    }
    const p = page.getBoundingClientRect();
    pointer = {
      x: event.clientX - p.left,
      y: event.clientY - p.top,
      at: performance.now(),
    };
    wake();
  };
  const onVisible = () => {
    last = 0;
    wake();
  };

  measure();
  // An answer that opens slides the page for a while: follow it, and draw the text's
  // pictures again when it stands still
  const settle = () => {
    clearTimeout(settling);
    settling = window.setTimeout(() => {
      settling = 0;
      measure();
    }, 400);
  };
  const resized = new ResizeObserver(() => {
    const moved = page.clientWidth === width;
    measure(moved);
    if (moved) {
      settle();
    }
  });
  resized.observe(page);
  // Two answers of the same height change places without a new page height
  page.addEventListener('toggle', settle, true);
  // The title font can change the width of a line without changing the page
  document.fonts.ready.then(() => alive && measure());
  window.addEventListener('scroll', wake, { passive: true });
  window.addEventListener('resize', wake);
  page.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('visibilitychange', onVisible);
  reduce.addEventListener('change', wake);

  return {
    wake,
    stop() {
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(settling);
      resized.disconnect();
      page.removeEventListener('toggle', settle, true);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
      page.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', onVisible);
      reduce.removeEventListener('change', wake);
      plate.dispose();
      canvas.remove();
    },
  };
}
