// 小さな数学の道具箱。すべて決定的（同じ入力なら同じ出力）。

export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const invLerp = (a: number, b: number, v: number) => clamp((v - a) / (b - a), 0, 1);
export const smoothstep = (a: number, b: number, v: number) => {
  const t = invLerp(a, b, v);
  return t * t * (3 - 2 * t);
};
export const smootherstep = (t: number) => {
  t = clamp(t, 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
};
export const easeInOut = (t: number) => {
  t = clamp(t, 0, 1);
  return t * t * (3 - 2 * t);
};
export const easeOut = (t: number) => {
  t = clamp(t, 0, 1);
  return 1 - (1 - t) * (1 - t);
};
export const easeIn = (t: number) => {
  t = clamp(t, 0, 1);
  return t * t;
};
export const easeOutCubic = (t: number) => {
  t = clamp(t, 0, 1);
  return 1 - Math.pow(1 - t, 3);
};
export const easeInCubic = (t: number) => {
  t = clamp(t, 0, 1);
  return t * t * t;
};
/** 0→1→0 の山（区間外は0） */
export const bump = (t: number) => (t <= 0 || t >= 1 ? 0 : Math.sin(Math.PI * t));
/** 区間 [a, b] の中での 0→1 の進み具合 */
export const span = (t: number, a: number, b: number) => clamp((t - a) / (b - a), 0, 1);
/** 区間 [a,b] で 0→1、[c,d] で 1→0 の台形 */
export const window4 = (t: number, a: number, b: number, c: number, d: number) =>
  t <= a || t >= d ? 0 : t < b ? easeInOut((t - a) / (b - a)) : t <= c ? 1 : easeInOut((d - t) / (d - c));

export const TAU = Math.PI * 2;
export const DEG = Math.PI / 180;

/** 角度を -π..π に */
export const wrapAngle = (a: number) => {
  a = (a + Math.PI) % TAU;
  if (a < 0) a += TAU;
  return a - Math.PI;
};
export const lerpAngle = (a: number, b: number, t: number) => a + wrapAngle(b - a) * t;

export function hash1(n: number) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}
export function hash2(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
export function noise2(x: number, y: number) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const fx = x - ix, fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
  return lerp(lerp(a, b, ux), lerp(c, d, ux), uy);
}
export function fbm2(x: number, y: number, oct = 4) {
  let v = 0, amp = 0.5, f = 1, sum = 0;
  for (let i = 0; i < oct; i++) {
    v += noise2(x * f, y * f) * amp;
    sum += amp;
    amp *= 0.5;
    f *= 2.03;
  }
  return v / sum;
}

/** 種つきの乱数（mulberry32） */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 臨界減衰ばね（決定的なステップ用） */
export function springStep(x: number, v: number, target: number, omega: number, dt: number): [number, number] {
  const f = 1 + 2 * dt * omega;
  const oo = omega * omega;
  const hoo = dt * oo;
  const hhoo = dt * hoo;
  const det = 1 / (f + hhoo);
  const nx = (f * x + dt * v + hhoo * target) * det;
  const nv = (v + hoo * (target - x)) * det;
  return [nx, nv];
}
