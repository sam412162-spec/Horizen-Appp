/**
 * Horizen's own form demos: a simple jointed figure posed with keyframes.
 *
 * Every angle is absolute, in degrees, measured from straight down and turning
 * towards the way the figure faces: 0 = down, 90 = forward, 180 = up, -90 = back.
 * In the front view, 90 means towards the right of the screen.
 *
 * This file has no imports, so the poses can be checked outside the app.
 */

export type Seg = [upper: number, lower: number];

export interface Pose {
  /** Pelvis to neck. 180 = upright, 90 = leaning fully forward, -90 = lying back. */
  torso: number;
  /** Head tilt from the torso line. */
  head?: number;
  /** Bend of the spine: positive rounds the back (cat), negative arches it (cow). */
  spine?: number;
  armN: Seg;
  armF: Seg;
  legN: Seg;
  legF: Seg;
  /** Absolute foot angles. Default: flat (90), or along the shin when the demo says so. */
  footN?: number;
  footF?: number;
  /** Lift off the floor, e.g. the top of a jump. */
  lift?: number;
  /** Sideways shift, for moves that travel. */
  dx?: number;
}

export type BodyPart = 'torso' | 'upperArms' | 'forearms' | 'thighs' | 'shins';

export type Prop =
  | { kind: 'barbell'; at: 'hands' | 'shoulders' | 'hips' }
  | { kind: 'dumbbells' }
  | { kind: 'band' }
  | { kind: 'bar' }
  | { kind: 'bench'; under: 'torso' | 'shoulders' };

export interface Demo {
  view: 'side' | 'front';
  frames: Pose[];
  /** Time to move from one keyframe to the next, in ms. */
  ms: number;
  /** Pause on each keyframe, in ms. A number per frame, or one for all. */
  hold?: number | number[];
  /** What stays still: the feet (default), the hands, or the hips. */
  anchor?: 'feet' | 'hands' | 'pelvis' | 'none';
  /** floor: the lowest point touches the floor. hands: the figure hangs from its hands. */
  ground?: 'floor' | 'hands';
  /** Feet point along the shin's normal (toes down in a plank) rather than lying flat. */
  feetAlongShin?: boolean;
  props?: Prop[];
  /** The body parts drawn in the accent colour: the ones doing the work. */
  work: BodyPart[];
}

export const LIMB = { torso: 44, upperArm: 25, forearm: 23, thigh: 37, shin: 35, foot: 10, head: 9.5 };
export const WIDTH = { torso: 13, arm: 7.5, leg: 9 };

type Pt = { x: number; y: number };

const rad = (d: number) => (d * Math.PI) / 180;
const dir = (deg: number): Pt => ({ x: Math.sin(rad(deg)), y: Math.cos(rad(deg)) });
const add = (p: Pt, d: Pt, k: number): Pt => ({ x: p.x + d.x * k, y: p.y + d.y * k });

export interface Line {
  a: Pt;
  b: Pt;
  width: number;
  part: BodyPart | 'foot' | 'neck';
  far: boolean;
}

export interface Figure {
  lines: Line[];
  /** The torso, drawn as a curve so the spine can bend. */
  torso: { a: Pt; c: Pt; b: Pt };
  head: Pt;
  props: PropShape[];
  /** Floor height, or null when hanging. */
  floor: number | null;
}

export type PropShape =
  | { kind: 'plate'; at: Pt; r: number }
  | { kind: 'line'; a: Pt; b: Pt; width: number }
  | { kind: 'rect'; x: number; y: number; w: number; h: number; r: number };

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function lerpSeg(a: Seg, b: Seg, t: number): Seg {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
}

/** Blend two poses. t runs 0 → 1. */
export function blend(a: Pose, b: Pose, t: number): Pose {
  return {
    torso: lerp(a.torso, b.torso, t),
    head: lerp(a.head ?? 0, b.head ?? 0, t),
    spine: lerp(a.spine ?? 0, b.spine ?? 0, t),
    armN: lerpSeg(a.armN, b.armN, t),
    armF: lerpSeg(a.armF, b.armF, t),
    legN: lerpSeg(a.legN, b.legN, t),
    legF: lerpSeg(a.legF, b.legF, t),
    footN: a.footN === undefined && b.footN === undefined ? undefined : lerp(a.footN ?? 90, b.footN ?? 90, t),
    footF: a.footF === undefined && b.footF === undefined ? undefined : lerp(a.footF ?? 90, b.footF ?? 90, t),
    lift: lerp(a.lift ?? 0, b.lift ?? 0, t),
    dx: lerp(a.dx ?? 0, b.dx ?? 0, t),
  };
}

/** Joint positions for a pose, before it is placed on the floor. */
function joints(demo: Demo, p: Pose) {
  const front = demo.view === 'front';
  const pelvis = { x: 0, y: 0 };
  const td = dir(p.torso);
  // Towards the figure's front, square to the torso. In the front view: towards screen right.
  const perp = { x: -Math.cos(rad(p.torso)), y: Math.sin(rad(p.torso)) };
  const neck = add(pelvis, td, LIMB.torso);
  const shoulderMid = add(pelvis, td, LIMB.torso - 4);
  const sN = front ? add(shoulderMid, perp, 12) : shoulderMid;
  const sF = front ? add(shoulderMid, perp, -12) : shoulderMid;
  const hipN = front ? add(pelvis, perp, 7) : pelvis;
  const hipF = front ? add(pelvis, perp, -7) : pelvis;
  const head = add(neck, dir(p.torso + (p.head ?? 0)), 13);

  const arm = (s: Pt, seg: Seg) => {
    const e = add(s, dir(seg[0]), LIMB.upperArm);
    return { s, e, h: add(e, dir(seg[1]), LIMB.forearm) };
  };
  const leg = (hip: Pt, seg: Seg, foot: number | undefined) => {
    const k = add(hip, dir(seg[0]), LIMB.thigh);
    const a = add(k, dir(seg[1]), LIMB.shin);
    const fa = foot ?? (demo.feetAlongShin ? seg[1] + 90 : front ? 0 : 90);
    const toe = front ? add(a, { x: 0, y: 1 }, 3) : add(a, dir(fa), LIMB.foot);
    return { hip, k, a, toe };
  };
  return {
    pelvis,
    neck,
    head,
    td,
    perp,
    armN: arm(sN, p.armN),
    armF: arm(sF, p.armF),
    legN: leg(hipN, p.legN, p.footN),
    legF: leg(hipF, p.legF, p.footF),
  };
}

type Joints = ReturnType<typeof joints>;

function shift(j: Joints, dx: number, dy: number): Joints {
  const m = (p: Pt) => ({ x: p.x + dx, y: p.y + dy });
  return {
    ...j,
    pelvis: m(j.pelvis),
    neck: m(j.neck),
    head: m(j.head),
    armN: { s: m(j.armN.s), e: m(j.armN.e), h: m(j.armN.h) },
    armF: { s: m(j.armF.s), e: m(j.armF.e), h: m(j.armF.h) },
    legN: { hip: m(j.legN.hip), k: m(j.legN.k), a: m(j.legN.a), toe: m(j.legN.toe) },
    legF: { hip: m(j.legF.hip), k: m(j.legF.k), a: m(j.legF.a), toe: m(j.legF.toe) },
  };
}

/** Places the figure: on the floor (y = 0) or hanging from a bar (hands at y = 0). */
function place(demo: Demo, p: Pose, j: Joints): Joints {
  let dy: number;
  if (demo.ground === 'hands') {
    dy = -(j.armN.h.y + j.armF.h.y) / 2;
  } else {
    const contacts: [Pt, number][] = [
      [j.pelvis, WIDTH.torso / 2],
      [j.neck, WIDTH.torso / 2],
      [j.head, LIMB.head],
      [j.armN.e, WIDTH.arm / 2],
      [j.armN.h, WIDTH.arm / 2],
      [j.armF.e, WIDTH.arm / 2],
      [j.armF.h, WIDTH.arm / 2],
      [j.legN.k, WIDTH.leg / 2],
      [j.legN.a, WIDTH.leg / 2],
      [j.legN.toe, 2.5],
      [j.legF.k, WIDTH.leg / 2],
      [j.legF.a, WIDTH.leg / 2],
      [j.legF.toe, 2.5],
    ];
    if (demo.props?.some((x) => x.kind === 'barbell' && x.at === 'hands')) {
      contacts.push([j.armN.h, 13]);
    }
    dy = -Math.max(...contacts.map(([pt, r]) => pt.y + r));
    dy -= p.lift ?? 0;
  }
  let dx = p.dx ?? 0;
  const anchor = demo.anchor ?? 'feet';
  if (anchor === 'feet') dx -= (j.legN.a.x + j.legF.a.x) / 2;
  else if (anchor === 'hands') dx -= (j.armN.h.x + j.armF.h.x) / 2;
  else if (anchor === 'pelvis') dx -= j.pelvis.x;
  return shift(j, dx, dy);
}

function propShapes(demo: Demo, j: Joints): PropShape[] {
  const out: PropShape[] = [];
  for (const prop of demo.props ?? []) {
    if (prop.kind === 'barbell') {
      let at: Pt;
      if (prop.at === 'hands') at = { x: (j.armN.h.x + j.armF.h.x) / 2, y: (j.armN.h.y + j.armF.h.y) / 2 };
      else if (prop.at === 'shoulders') at = add(add(j.pelvis, j.td, LIMB.torso - 6), j.perp, -7);
      else at = add(j.pelvis, j.perp, 12);
      out.push({ kind: 'plate', at, r: 13 });
    } else if (prop.kind === 'dumbbells') {
      for (const a of [j.armF, j.armN]) {
        const f = { x: a.h.x - a.e.x, y: a.h.y - a.e.y };
        const len = Math.hypot(f.x, f.y) || 1;
        const n = { x: -f.y / len, y: f.x / len };
        out.push({ kind: 'line', a: add(a.h, n, -7), b: add(a.h, n, 7), width: 7 });
      }
    } else if (prop.kind === 'band') {
      out.push({ kind: 'line', a: j.armF.h, b: j.armN.h, width: 2.5 });
    } else if (prop.kind === 'bar') {
      const y = (j.armN.h.y + j.armF.h.y) / 2 - 2;
      const x = (j.armN.h.x + j.armF.h.x) / 2;
      out.push({ kind: 'line', a: { x: x - 30, y }, b: { x: x + 30, y }, width: 4 });
    } else if (prop.kind === 'bench') {
      const pts = prop.under === 'torso' ? [j.pelvis, j.neck] : [j.neck];
      const top = Math.max(...pts.map((p) => p.y)) + WIDTH.torso / 2;
      const x0 = Math.min(...pts.map((p) => p.x)) - (prop.under === 'torso' ? 8 : 14);
      const x1 = Math.max(...pts.map((p) => p.x)) + (prop.under === 'torso' ? 6 : 10);
      out.push({ kind: 'rect', x: x0, y: top, w: x1 - x0, h: 6, r: 2 });
      const legH = -top - 6;
      if (legH > 0) {
        out.push({ kind: 'rect', x: x0 + 5, y: top + 6, w: 4, h: legH, r: 1 });
        out.push({ kind: 'rect', x: x1 - 9, y: top + 6, w: 4, h: legH, r: 1 });
      }
    }
  }
  return out;
}

/** The figure for one pose. */
export function solve(demo: Demo, pose: Pose): Figure {
  const j = place(demo, pose, joints(demo, pose));
  const front = demo.view === 'front';
  const lines: Line[] = [];
  const limb = (a: Pt, b: Pt, width: number, part: Line['part'], far: boolean) =>
    lines.push({ a, b, width, part, far: far && !front });
  // Far side first so the near side draws on top.
  limb(j.legF.a, j.legF.toe, 5, 'foot', true);
  limb(j.legF.k, j.legF.a, WIDTH.leg, 'shins', true);
  limb(j.legF.hip, j.legF.k, WIDTH.leg, 'thighs', true);
  limb(j.armF.e, j.armF.h, WIDTH.arm, 'forearms', true);
  limb(j.armF.s, j.armF.e, WIDTH.arm, 'upperArms', true);
  const near: Line[] = [];
  const nearLimb = (a: Pt, b: Pt, width: number, part: Line['part']) => near.push({ a, b, width, part, far: false });
  nearLimb(j.legN.a, j.legN.toe, 5, 'foot');
  nearLimb(j.legN.k, j.legN.a, WIDTH.leg, 'shins');
  nearLimb(j.legN.hip, j.legN.k, WIDTH.leg, 'thighs');
  nearLimb(j.armN.s, j.armN.e, WIDTH.arm, 'upperArms');
  nearLimb(j.armN.e, j.armN.h, WIDTH.arm, 'forearms');

  const headBase = add(j.neck, { x: j.head.x - j.neck.x, y: j.head.y - j.neck.y }, 0.25);
  lines.push({ a: j.neck, b: headBase, width: 6, part: 'neck', far: false });

  const mid = { x: (j.pelvis.x + j.neck.x) / 2, y: (j.pelvis.y + j.neck.y) / 2 };
  const c = add(mid, j.perp, -(pose.spine ?? 0));
  return {
    lines: [...lines, ...near],
    torso: { a: j.pelvis, c, b: j.neck },
    head: j.head,
    props: propShapes(demo, j),
    floor: demo.ground === 'hands' ? null : 0,
  };
}

const ease = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;

/** Total loop length in ms. */
export function loopMs(demo: Demo) {
  const n = demo.frames.length;
  let total = 0;
  for (let i = 0; i < n; i++) total += holdAt(demo, i) + (n > 1 ? demo.ms : 0);
  return Math.max(total, 1);
}

function holdAt(demo: Demo, i: number) {
  const h = demo.hold ?? 0;
  return typeof h === 'number' ? h : (h[i] ?? 0);
}

/** The pose at a moment in the loop. Frames play in order and wrap to the first. */
export function poseAt(demo: Demo, ms: number): Pose {
  const n = demo.frames.length;
  if (n === 1) return demo.frames[0];
  let t = ms % loopMs(demo);
  for (let i = 0; i < n; i++) {
    const hold = holdAt(demo, i);
    if (t < hold) return demo.frames[i];
    t -= hold;
    if (t < demo.ms) return blend(demo.frames[i], demo.frames[(i + 1) % n], ease(t / demo.ms));
    t -= demo.ms;
  }
  return demo.frames[0];
}

/** A view box that fits every moment of the loop, so the camera never moves. */
export function viewBox(demo: Demo, aspect = 4 / 3) {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  const total = loopMs(demo);
  for (let ms = 0; ms < total; ms += 40) {
    const f = solve(demo, poseAt(demo, ms));
    const pts: [Pt, number][] = [];
    for (const l of f.lines) pts.push([l.a, l.width / 2], [l.b, l.width / 2]);
    pts.push([f.head, LIMB.head], [f.torso.a, WIDTH.torso / 2], [f.torso.b, WIDTH.torso / 2]);
    for (const s of f.props) {
      if (s.kind === 'plate') pts.push([s.at, s.r]);
      else if (s.kind === 'line') pts.push([s.a, s.width], [s.b, s.width]);
      else pts.push([{ x: s.x, y: s.y }, 0], [{ x: s.x + s.w, y: s.y + s.h }, 0]);
    }
    for (const [p, r] of pts) {
      x0 = Math.min(x0, p.x - r);
      y0 = Math.min(y0, p.y - r);
      x1 = Math.max(x1, p.x + r);
      y1 = Math.max(y1, p.y + r);
    }
  }
  if (demo.ground !== 'hands') y1 = Math.max(y1, 0);
  const pad = 12;
  x0 -= pad;
  x1 += pad;
  y0 -= pad;
  y1 += demo.ground === 'hands' ? pad : 8;
  let w = x1 - x0;
  let h = y1 - y0;
  if (w / h < aspect) {
    const nw = h * aspect;
    x0 -= (nw - w) / 2;
    w = nw;
  } else {
    const nh = w / aspect;
    y0 -= nh - h; // grow upwards so the floor stays at the bottom
    h = nh;
  }
  return { x: x0, y: y0, w, h };
}
