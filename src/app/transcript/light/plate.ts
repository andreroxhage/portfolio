// The plate: black metal with a hole in every cell of the grid, drawn on the GPU.
// Behind it lies the field, a small picture with two pixels per hole. A hole
// shows the light right behind it, and that light spills over the metal round it.
// No light, no plate.
//
// Where a part of the app stands, the plate has no holes: whole holes stop at an
// even distance from it. A part is a smooth face in the same metal, and its edge
// takes its light from the plate right outside it. The letters of the titles do the
// same: this draws the light on them, and the page's own text lies on top.
import {
  CanvasTexture,
  HalfFloatType,
  LinearFilter,
  Mesh,
  NoColorSpace,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
  Vector4,
  WebGLRenderTarget,
  type IUniform,
  type Texture,
} from 'three';
import type { Rect } from './types';

/** Field pixels per hole */
export const CELL = 2;
/** The first holes stand this many steps from an edge. The rest is smooth metal. */
const COLLAR = 1.25;
/** Corners of a face, in steps. page.css has the same in --hole. */
const CORNER = 2;
/** The page has 5, so a tall screen can show them all */
const FACES = 6;
/** The page has 9 titles, and a tall screen shows most of them */
const TITLES = 10;
/** Pixels in the picture of the letters per page pixel */
export const LETTERS = 2;

/** A title: its place on the page, and where its letters start in the picture */
export interface Title extends Rect {
  row: number;
}

const VERT =
  'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }';

const BLUR = `varying vec2 v; uniform sampler2D map; uniform vec2 d; uniform float s;
void main(){
  vec3 c = vec3(0.); float w = 0.;
  for (int i = -8; i <= 8; i++) { float x = float(i), g = exp(-.5 * x * x / (s * s)); c += texture2D(map, v + d * x).rgb * g; w += g; }
  gl_FragColor = vec4(c / w, 1.);
}`;

const PLATE = `precision highp float; varying vec2 v;
uniform sampler2D field, near, wide, far; uniform vec2 size, grid, at, eye; uniform float P, R, px, gain; uniform vec4 face[${FACES}];
uniform sampler2D letters; uniform vec2 sheet; uniform vec4 title[${TITLES}]; uniform float row[${TITLES}];
vec2 q(vec2 p){ return vec2(p.x / grid.x, 1. - p.y / grid.y); }
float lum(vec3 c){ return dot(c, vec3(.3, .55, .15)); }
float away(vec2 p, vec4 f){
  // To the edge of a squircle, negative inside
  float r = P * ${CORNER.toFixed(1)};
  vec2 k = abs(p - f.xy) - f.zw + r, o = max(k, 0.);
  o *= o;
  return min(max(k.x, k.y), 0.) + sqrt(sqrt(dot(o, o))) - r;
}
float letter(vec2 p, vec4 t, float at){
  vec2 k = clamp(p - t.xy, vec2(0.), t.zw) * ${LETTERS.toFixed(1)};
  return texture2D(letters, vec2(k.x, k.y + at) / sheet).r;
}
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec2 p = vec2(v.x, 1. - v.y) * size;
  float line = floor(p.y / P), odd = mod(line, 2.);
  float x = odd > .5 ? floor(p.x / P + .5) * P : (floor(p.x / P) + .5) * P;
  vec2 c = vec2(x, (line + .5) * P), o = p - c;
  float d = length(o), aa = .75 * px;
  float open = 1., to = 1e4; vec4 on = vec4(0.);
  for (int i = 0; i < ${FACES}; i++) {
    if (face[i].z <= 0.) break;
    open *= step(P * ${COLLAR.toFixed(2)}, away(c, face[i]));
    float t = away(p, face[i]);
    if (t < to) { to = t; on = face[i]; }
  }
  // The lamp sits deep behind the hole, so it shifts in it as the page moves by.
  vec2 lean = clamp((c - eye) / 900., -1., 1.) * R * .75;
  float dl = length(o + lean);
  vec3 lamp = texture2D(field, q(c)).rgb, n1 = texture2D(near, q(p)).rgb, n2 = texture2D(wide, q(p)).rgb, n3 = texture2D(far, q(p)).rgb;
  lamp *= gain * open; n1 *= gain; n2 *= gain; n3 *= gain;
  float each = .82 + .36 * h(floor(vec2(c.x, line + at.y / P)) + .5);
  lamp *= (lamp * .55 + .5) * each;
  vec3 spill = n1 * n1 * .24 + n1 * .05 + (n2 * .2 + n3 * .1) * gain;
  float e = P * 1.6;
  vec2 g = vec2(lum(texture2D(near, q(p + vec2(e, 0.))).rgb) - lum(texture2D(near, q(p - vec2(e, 0.))).rgb), lum(texture2D(near, q(p + vec2(0., e))).rgb) - lum(texture2D(near, q(p - vec2(0., e))).rgb));
  g += 3. * vec2(lum(texture2D(wide, q(p + vec2(e, 0.))).rgb) - lum(texture2D(wide, q(p - vec2(e, 0.))).rgb), lum(texture2D(wide, q(p + vec2(0., e))).rgb) - lum(texture2D(wide, q(p - vec2(0., e))).rgb));
  vec2 dir = g / (length(g) + .004), n = o / max(d, .001);
  float inside = open * (1. - smoothstep(R - aa, R + aa, d));
  float rim = open * smoothstep(R - aa, R + aa, d) * (1. - smoothstep(R + .25, R + 1.3, d));
  // Brushed along x: long thin scratches, and a slow drift in tone.
  vec2 m = p + at;
  float grain = 1. + .26 * (h(floor(vec2(m.x * .06, m.y * 1.4))) - .5) + .16 * (h(floor(vec2(m.x * .5, m.y * 1.4))) - .5);
  vec3 metal = spill * grain * (1. + rim * (max(0., -dot(n, dir)) * 4.2 - max(0., dot(n, dir)) * .7));
  // The far wall of the hole catches light from the holes round it.
  vec3 wall = spill * .2 * max(0., -dot(n, dir)) * smoothstep(R * .2, R, d);
  vec3 bulb = lamp * (.72 + 1.5 * exp(-dl * dl / (R * R * .34)));
  vec3 col = mix(metal, wall + bulb, inside) + lamp * exp(-max(0., d - R) / (R * .6)) * .32 * (1. - inside);
  // Calm under words: light may fall on a face, but never as bright as beside it.
  float onto = 1. - smoothstep(-aa, aa, to);
  vec3 calm = spill * grain * .5;
  calm *= .045 / (.045 + lum(calm));
  if (onto > 0.) {
    vec2 u = normalize(vec2(away(p + vec2(1., 0.), on) - away(p - vec2(1., 0.), on), away(p + vec2(0., 1.), on) - away(p - vec2(0., 1.), on)) + 1e-5);
    // The chamfer sees the holes outside, on its own side only
    vec2 past = q(p + u * P * 2.);
    vec3 beside = (texture2D(near, past).rgb * .85 + texture2D(wide, past).rgb * .8 + texture2D(far, past).rgb * .3) * gain;
    float bevel = smoothstep(-1.6 - aa, -1.6 + aa, to);
    calm += vec3(.0062, .006, .0057) + bevel * (beside + vec3(.034, .033, .031));
  }
  col = mix(col, calm, onto);
  // A letter is cut from the same metal: light falls on it from the plate round it,
  // and its edge sees the holes on its own side.
  for (int i = 0; i < ${TITLES}; i++) {
    vec4 t = title[i];
    if (t.z <= 0.) break;
    if (p.x < t.x || p.y < t.y || p.x > t.x + t.z || p.y > t.y + t.w) continue;
    float m = letter(p, t, row[i]), e = 1.1;
    if (m < .01) continue;
    vec2 slope = vec2(letter(p - vec2(e, 0.), t, row[i]) - letter(p + vec2(e, 0.), t, row[i]), letter(p - vec2(0., e), t, row[i]) - letter(p + vec2(0., e), t, row[i]));
    vec2 past = q(p + slope / (length(slope) + .001) * P * 5.);
    vec3 beside = (texture2D(near, past).rgb * .8 + texture2D(wide, past).rgb * 2. + texture2D(far, past).rgb * 5.) * gain + vec3(.1, .096, .09);
    vec3 on = n2 * .25 + n3 * 1.4;
    col = mix(col, on + beside * min(1., length(slope)) * .9, m);
  }
  col = 1. - exp(-col * 1.5);
  gl_FragColor = vec4(col + (h(p + .5) - .5) / 255., 1.);
}`;

type Uniforms = Record<string, IUniform>;

export interface Plate {
  /**
   * width, height and top in page pixels; eye is the middle of the screen. gain
   * over 1 makes the light stronger than a field can, and it spills further.
   */
  draw(
    w: number,
    h: number,
    top: number,
    eye: [number, number],
    gain: number,
    faces: Rect[],
    titles: Title[]
  ): void;
  /** The picture of the letters, white on black. Call it again when it changes. */
  setLetters(picture: HTMLCanvasElement): void;
  setDensity(density: number): void;
  dispose(): void;
}

export function createPlate(
  canvas: HTMLCanvasElement,
  field: HTMLCanvasElement,
  pitch: number,
  radius: number
): Plate {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(1);
  // The shader writes screen colours itself
  renderer.outputColorSpace = 'srgb-linear';

  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const scene = new Scene();
  const quad = new PlaneGeometry(2, 2);
  const material = (fragmentShader: string, uniforms: Uniforms) =>
    new ShaderMaterial({
      vertexShader: VERT,
      fragmentShader,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });
  const target = () =>
    new WebGLRenderTarget(4, 4, {
      type: HalfFloatType,
      depthBuffer: false,
      minFilter: LinearFilter,
      magFilter: LinearFilter,
    });
  const v2 = () => ({ value: new Vector2(1, 1) });

  const [a, near, b, wide, c, far] = Array.from({ length: 6 }, target);
  const blur = material(BLUR, {
    map: { value: null },
    d: v2(),
    s: { value: 1 },
  });
  const plate = material(PLATE, {
    field: { value: null },
    near: { value: near.texture },
    wide: { value: wide.texture },
    far: { value: far.texture },
    size: v2(),
    grid: v2(),
    at: v2(),
    eye: v2(),
    P: { value: pitch },
    R: { value: radius },
    px: { value: 1 },
    gain: { value: 1 },
    face: { value: Array.from({ length: FACES }, () => new Vector4()) },
    letters: { value: null },
    sheet: v2(),
    title: { value: Array.from({ length: TITLES }, () => new Vector4()) },
    row: { value: new Float32Array(TITLES) },
  });
  const mesh = new Mesh(quad, blur);
  mesh.frustumCulled = false;
  scene.add(mesh);

  let source: Texture | null = null;
  let letters: Texture | null = null;
  const toTexture = (from: HTMLCanvasElement) => {
    const texture = new CanvasTexture(from);
    texture.generateMipmaps = false;
    texture.minFilter = texture.magFilter = LinearFilter;
    texture.colorSpace = NoColorSpace;
    return texture;
  };
  let fieldKey = '';
  let sizeKey = '';
  let density = 1;

  const pass = (m: ShaderMaterial, to: WebGLRenderTarget | null) => {
    mesh.material = m;
    renderer.setRenderTarget(to);
    renderer.render(scene, camera);
  };
  const soften = (
    from: Texture,
    to: WebGLRenderTarget,
    x: number,
    y: number,
    s: number
  ) => {
    blur.uniforms.map.value = from;
    blur.uniforms.d.value.set(x, y);
    blur.uniforms.s.value = s;
    pass(blur, to);
  };

  return {
    setDensity(next) {
      density = next;
    },
    setLetters(from) {
      letters?.dispose();
      letters = toTexture(from);
      letters.flipY = false;
      plate.uniforms.letters.value = letters;
      plate.uniforms.sheet.value.set(from.width, from.height);
    },
    draw(w, h, top, eye, gain, faces, titles) {
      const fw = field.width;
      const fh = field.height;
      if (!source || fieldKey !== `${fw},${fh}`) {
        fieldKey = `${fw},${fh}`;
        source?.dispose();
        source = toTexture(field);
        plate.uniforms.field.value = source;
        [a, near].forEach(t => t.setSize(fw, fh));
        [b, wide].forEach(t => t.setSize(fw >> 1, fh >> 1));
        [c, far].forEach(t => t.setSize(fw >> 2, fh >> 2));
      }
      const cw = Math.round(w * density);
      const ch = Math.round(h * density);
      if (sizeKey !== `${cw},${ch}`) {
        sizeKey = `${cw},${ch}`;
        renderer.setSize(cw, ch, false);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
      }
      source.needsUpdate = true;
      soften(source, a, 1 / fw, 0, 1.9);
      soften(a.texture, near, 0, 1 / fh, 1.9);
      soften(near.texture, b, 2.6 / fw, 0, 4);
      soften(b.texture, wide, 0, 2.6 / fh, 4);
      soften(wide.texture, c, 7 / fw, 0, 4);
      soften(c.texture, far, 0, 7 / fh, 4);
      const u = plate.uniforms;
      u.size.value.set(w, h);
      u.grid.value.set((fw * pitch) / CELL, (fh * pitch) / CELL);
      u.at.value.set(0, top);
      u.eye.value.set(eye[0], eye[1] - top);
      u.px.value = 1 / density;
      u.gain.value = gain;
      u.face.value.forEach((to: Vector4, i: number) => {
        const f = faces[i];
        if (f) {
          to.set(f.x + f.w / 2, f.y - top + f.h / 2, f.w / 2, f.h / 2);
        } else {
          to.set(0, 0, 0, 0);
        }
      });
      u.title.value.forEach((to: Vector4, i: number) => {
        const t = titles[i];
        if (t) {
          to.set(t.x, t.y - top, t.w, t.h);
          u.row.value[i] = t.row;
        } else {
          to.set(0, 0, 0, 0);
        }
      });
      pass(plate, null);
    },
    dispose() {
      [a, near, b, wide, c, far].forEach(t => t.dispose());
      source?.dispose();
      letters?.dispose();
      blur.dispose();
      plate.dispose();
      quad.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

// Without WebGL the lit holes are drawn as plain dots, so the folders, the Mac
// and the arrow are still there.
export function createFlatPlate(
  canvas: HTMLCanvasElement,
  field: HTMLCanvasElement,
  pitch: number,
  radius: number
): Plate {
  const ctx = canvas.getContext('2d');
  return {
    setDensity() {},
    setLetters() {},
    draw(w, h, top, _eye, _gain, faces) {
      const light = field.getContext('2d');
      if (!ctx || !light) {
        return;
      }
      canvas.width = Math.round(w);
      canvas.height = Math.round(h);
      const { data, width } = light.getImageData(
        0,
        0,
        field.width,
        field.height
      );
      for (let row = 0; row * pitch < h; row++) {
        for (let col = 0; col * pitch <= w; col++) {
          const x = row % 2 ? col * pitch : (col + 0.5) * pitch;
          const i =
            (row * CELL * width +
              Math.min(width - 1, Math.round((x * CELL) / pitch))) *
            4;
          const y = top + (row + 0.5) * pitch;
          const room = pitch * COLLAR;
          const covered = faces.some(
            f =>
              x > f.x - room &&
              x < f.x + f.w + room &&
              y > f.y - room &&
              y < f.y + f.h + room
          );
          if (!covered && data[i] + data[i + 1] + data[i + 2] > 12) {
            ctx.fillStyle = `rgb(${data[i]} ${data[i + 1]} ${data[i + 2]})`;
            ctx.beginPath();
            ctx.arc(x, (row + 0.5) * pitch, radius, 0, 7);
            ctx.fill();
          }
        }
      }
    },
    dispose() {},
  };
}
