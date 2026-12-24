// Pictures of the page's text for the light: the letters of the titles, so the
// plate can light their edges, and a soft shade where any text stands.
import { CELL, LETTERS, type Title } from './plate';
import type { Rect } from './types';

/** Room for the edge of the outer letters */
export const ROOM = 4;

/** Every title's letters under each other, white on black */
export function drawTitles(
  els: HTMLElement[],
  boxes: Rect[]
): { picture: HTMLCanvasElement; titles: Title[] } {
  const picture = document.createElement('canvas');
  const ctx = picture.getContext('2d') as CanvasRenderingContext2D;
  let row = 0;
  const titles = boxes.map(({ x, y, w, h }) => {
    const title = {
      x: x - ROOM,
      y: y - ROOM,
      w: w + ROOM * 2,
      h: h + ROOM * 2,
      row,
    };
    row += Math.ceil(title.h * LETTERS);
    return title;
  });
  picture.width = Math.max(1, ...titles.map(({ w }) => Math.ceil(w * LETTERS)));
  picture.height = Math.max(1, row);
  ctx.fillRect(0, 0, picture.width, picture.height);
  ctx.fillStyle = 'white';
  const range = document.createRange();
  els.forEach((el, i) => {
    const { left, top } = el.getBoundingClientRect();
    ctx.setTransform(
      LETTERS,
      0,
      0,
      LETTERS,
      ROOM * LETTERS,
      titles[i].row + ROOM * LETTERS
    );
    ctx.font = getComputedStyle(el).font;
    const { fontBoundingBoxAscent: ascent } = ctx.measureText('M');
    const texts = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      const { data } = texts.currentNode as Text;
      // One letter at a time: the page knows where each one stands
      for (let n = 0; n < data.length; n++) {
        range.setStart(texts.currentNode, n);
        range.setEnd(texts.currentNode, n + 1);
        const at = range.getBoundingClientRect();
        ctx.fillText(data[n], at.left - left, at.top - top + ascent);
      }
    }
  });
  return { picture, titles };
}

export interface Shade extends Rect {
  picture: HTMLCanvasElement;
}

/**
 * Calm behind words. It has the shape of the lines and no edge: the light fades on
 * its way in, over `soft` pixels.
 */
export function drawShade(
  lines: Rect[],
  pitch: number,
  { grow, soft }: { grow: number; soft: number }
): Shade {
  const k = CELL / pitch;
  const out = grow + soft * 1.6;
  const x = Math.min(...lines.map(r => r.x)) - out;
  const y = Math.min(...lines.map(r => r.y)) - out;
  const w = Math.max(...lines.map(r => r.x + r.w)) + out - x;
  const h = Math.max(...lines.map(r => r.y + r.h)) + out - y;
  const picture = document.createElement('canvas');
  picture.width = Math.max(1, Math.ceil(w * k));
  picture.height = Math.max(1, Math.ceil(h * k));
  const ctx = picture.getContext('2d') as CanvasRenderingContext2D;
  // Only the shadow lands in the picture. The boxes that cast it stand outside.
  const away = picture.width * 2;
  ctx.shadowOffsetX = away;
  ctx.shadowColor = 'black';
  // Wide and soft, then once more close to the words
  for (const near of [1, 0.6, 0.35]) {
    ctx.shadowBlur = soft * near * k * 1.6;
    ctx.beginPath();
    for (const r of lines) {
      ctx.roundRect(
        (r.x - x - grow * near) * k - away,
        (r.y - y - grow * near) * k,
        (r.w + grow * near * 2) * k,
        (r.h + grow * near * 2) * k,
        grow * near * k
      );
    }
    ctx.fill();
  }
  return { x, y, w, h, picture };
}
