// 時刻つきのキーを補間する道具
import { clamp } from '../util/math';

export interface PathKey {
  t: number;
  x: number;
  z: number;
  /** ここで止まる（速度0） */
  stop?: boolean;
  /** 速度を直接指定 */
  vx?: number;
  vz?: number;
}

/**
 * 時刻つきの点をエルミート曲線でつなぐ道筋。
 * 接線は前後の区間の速度の重み付き平均（時間間隔が不揃いでも滑らか）。
 */
export class PathTrack {
  keys: PathKey[];
  private tx: number[] = [];
  private tz: number[] = [];

  constructor(keys: PathKey[]) {
    this.keys = keys.slice().sort((a, b) => a.t - b.t);
    this.computeTangents();
  }

  private computeTangents() {
    const k = this.keys;
    const n = k.length;
    for (let i = 0; i < n; i++) {
      const c = k[i];
      if (c.stop) { this.tx[i] = 0; this.tz[i] = 0; continue; }
      if (c.vx !== undefined && c.vz !== undefined) { this.tx[i] = c.vx; this.tz[i] = c.vz; continue; }
      if (i === 0 || i === n - 1) {
        const a = k[Math.max(0, i - 1)], b = k[Math.min(n - 1, i + 1)];
        const dt = b.t - a.t;
        this.tx[i] = dt > 0 ? (b.x - a.x) / dt : 0;
        this.tz[i] = dt > 0 ? (b.z - a.z) / dt : 0;
        continue;
      }
      const a = k[i - 1], b = k[i + 1];
      const d1 = c.t - a.t, d2 = b.t - c.t;
      const v1x = (c.x - a.x) / d1, v1z = (c.z - a.z) / d1;
      const v2x = (b.x - c.x) / d2, v2z = (b.z - c.z) / d2;
      // 遅い側に寄せる（行き過ぎを防ぐ）
      let tx = (v1x * d2 + v2x * d1) / (d1 + d2);
      let tz = (v1z * d2 + v2z * d1) / (d1 + d2);
      const s1 = Math.hypot(v1x, v1z), s2 = Math.hypot(v2x, v2z), st = Math.hypot(tx, tz);
      const lim = Math.min(s1, s2) * 1.6 + 0.05;
      if (st > lim) { tx *= lim / st; tz *= lim / st; }
      // 向きが大きく変わる所（切り返し）は速度を落とす
      if (s1 > 0.01 && s2 > 0.01) {
        const cos = (v1x * v2x + v1z * v2z) / (s1 * s2);
        const k2 = clamp((cos + 0.2) / 1.2, 0.15, 1);
        tx *= k2; tz *= k2;
      }
      this.tx[i] = tx;
      this.tz[i] = tz;
    }
  }

  private seg(t: number) {
    const k = this.keys;
    if (t <= k[0].t) return -1;
    if (t >= k[k.length - 1].t) return k.length - 1;
    let lo = 0, hi = k.length - 1;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (k[m].t <= t) lo = m; else hi = m;
    }
    return lo;
  }

  /** 位置と速度を out に（[x, z, vx, vz]） */
  eval(t: number, out: number[] = [0, 0, 0, 0]) {
    const k = this.keys;
    const i = this.seg(t);
    if (i < 0) { out[0] = k[0].x; out[1] = k[0].z; out[2] = 0; out[3] = 0; return out; }
    if (i >= k.length - 1) { const e = k[k.length - 1]; out[0] = e.x; out[1] = e.z; out[2] = 0; out[3] = 0; return out; }
    const a = k[i], b = k[i + 1];
    const h = b.t - a.t;
    const s = (t - a.t) / h;
    const s2 = s * s, s3 = s2 * s;
    const h00 = 2 * s3 - 3 * s2 + 1, h10 = s3 - 2 * s2 + s, h01 = -2 * s3 + 3 * s2, h11 = s3 - s2;
    const d00 = (6 * s2 - 6 * s) / h, d10 = (3 * s2 - 4 * s + 1), d01 = (-6 * s2 + 6 * s) / h, d11 = (3 * s2 - 2 * s);
    out[0] = h00 * a.x + h10 * h * this.tx[i] + h01 * b.x + h11 * h * this.tx[i + 1];
    out[1] = h00 * a.z + h10 * h * this.tz[i] + h01 * b.z + h11 * h * this.tz[i + 1];
    out[2] = d00 * a.x + d10 * this.tx[i] + d01 * b.x + d11 * this.tx[i + 1];
    out[3] = d00 * a.z + d10 * this.tz[i] + d01 * b.z + d11 * this.tz[i + 1];
    return out;
  }

  get start() { return this.keys[0].t; }
  get end() { return this.keys[this.keys.length - 1].t; }
}

export interface ScalarKey { t: number; v: number }

/** 値のキーを smoothstep でつなぐ（各キーで傾き0）。 */
export class ScalarTrack {
  keys: ScalarKey[];
  constructor(keys: ScalarKey[], readonly fallback = 0) {
    this.keys = keys.slice().sort((a, b) => a.t - b.t);
  }
  eval(t: number) {
    const k = this.keys;
    if (!k.length) return this.fallback;
    if (t <= k[0].t) return k[0].v;
    if (t >= k[k.length - 1].t) return k[k.length - 1].v;
    let lo = 0, hi = k.length - 1;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (k[m].t <= t) lo = m; else hi = m;
    }
    const a = k[lo], b = k[hi];
    let s = (t - a.t) / (b.t - a.t);
    s = s * s * (3 - 2 * s);
    return a.v + (b.v - a.v) * s;
  }
}

/** 一定間隔で記録した値（事前計算の結果を時刻で引く） */
export class Sampled {
  constructor(readonly t0: number, readonly dt: number, readonly data: Float32Array, readonly stride: number) {}
  get count() { return this.data.length / this.stride; }
  /** 線形補間した値を out に */
  eval(t: number, out: number[]) {
    const n = this.count;
    let f = (t - this.t0) / this.dt;
    f = clamp(f, 0, n - 1);
    const i = Math.min(n - 2, Math.floor(f));
    const u = f - i;
    const s = this.stride, d = this.data;
    for (let k = 0; k < s; k++) out[k] = d[i * s + k] * (1 - u) + d[(i + 1) * s + k] * u;
    return out;
  }
}

/**
 * 道筋を時刻を保ったままなめらかにする（ガウスのぼかし。前後対称なので遅れない）。
 * 急な止まり・切り返しの加速度を、人が出せる範囲に近づける。
 */
export function smoothPath(src: PathTrack, sigma: number, step = 0.02): PathKey[] {
  const t0 = src.start, t1 = src.end;
  const n = Math.max(2, Math.ceil((t1 - t0) / step) + 1);
  const xs = new Float64Array(n), zs = new Float64Array(n);
  const tmp = [0, 0, 0, 0];
  for (let i = 0; i < n; i++) {
    src.eval(t0 + i * step, tmp);
    xs[i] = tmp[0];
    zs[i] = tmp[1];
  }
  const r = Math.ceil((sigma * 3) / step);
  const w: number[] = [];
  let sum = 0;
  for (let k = -r; k <= r; k++) {
    const v = Math.exp(-0.5 * ((k * step) / sigma) ** 2);
    w.push(v);
    sum += v;
  }
  const sx = new Float64Array(n), sz = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    let ax = 0, az = 0;
    for (let k = -r; k <= r; k++) {
      const j = Math.min(n - 1, Math.max(0, i + k));
      ax += xs[j] * w[k + r];
      az += zs[j] * w[k + r];
    }
    sx[i] = ax / sum;
    sz[i] = az / sum;
  }
  const keys: PathKey[] = [];
  const every = Math.max(1, Math.round(0.04 / step));
  for (let i = 0; i < n; i += every) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
    const vx = (sx[b] - sx[a]) / ((b - a) * step || 1);
    const vz = (sz[b] - sz[a]) / ((b - a) * step || 1);
    keys.push({ t: t0 + i * step, x: sx[i], z: sz[i], vx, vz });
  }
  const last = n - 1;
  if (keys[keys.length - 1].t < t0 + last * step - 1e-6) keys.push({ t: t0 + last * step, x: sx[last], z: sz[last], vx: 0, vz: 0 });
  return keys;
}
