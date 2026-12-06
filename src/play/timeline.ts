// 物語の時間と実際の時間の対応（スローモーション）、出来事の一覧、なめらかなキー
import { clamp, smoothstep } from '../util/math';

export interface SpeedKey {
  /** 物語の時刻 */
  s: number;
  /** その時刻の再生速度（1 が等速） */
  speed: number;
}

export class TimeWarp {
  private realOf: Float64Array;
  private step = 1 / 600;
  readonly storyEnd: number;
  readonly realEnd: number;

  constructor(private keys: SpeedKey[], storyEnd: number) {
    this.storyEnd = storyEnd;
    const n = Math.ceil(storyEnd / this.step) + 2;
    this.realOf = new Float64Array(n);
    let r = 0;
    for (let i = 1; i < n; i++) {
      const s = (i - 0.5) * this.step;
      r += this.step / Math.max(0.05, this.speed(s));
      this.realOf[i] = r;
    }
    this.realEnd = this.realAt(storyEnd);
  }

  speed(s: number) {
    const k = this.keys;
    if (!k.length) return 1;
    if (s <= k[0].s) return k[0].speed;
    for (let i = 0; i < k.length - 1; i++) {
      if (s < k[i + 1].s) return k[i].speed + (k[i + 1].speed - k[i].speed) * smoothstep(k[i].s, k[i + 1].s, s);
    }
    return k[k.length - 1].speed;
  }

  realAt(s: number) {
    const f = clamp(s / this.step, 0, this.realOf.length - 1.001);
    const i = Math.floor(f);
    return this.realOf[i] + (this.realOf[i + 1] - this.realOf[i]) * (f - i);
  }

  storyAt(r: number) {
    // 二分探索
    const a = this.realOf;
    if (r <= 0) return 0;
    let lo = 0, hi = a.length - 1;
    if (r >= a[hi]) return hi * this.step;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (a[m] <= r) lo = m; else hi = m;
    }
    return (lo + (r - a[lo]) / (a[hi] - a[lo])) * this.step;
  }
}

export interface DemoEvent {
  /** 物語の時刻 */
  s: number;
  label: string;
  /** BGM 合わせの強さ（1：普通、2：見せ場、3：決め技） */
  weight: number;
}

/** 多次元の値を、時刻つきのキーでなめらかにつなぐ（エルミート、接線は前後の差） */
export class VecTrack {
  constructor(private keys: { t: number; v: number[] }[]) {
    this.keys.sort((a, b) => a.t - b.t);
  }
  eval(t: number, out: number[]) {
    const k = this.keys;
    const n = k[0].v.length;
    if (t <= k[0].t) { for (let j = 0; j < n; j++) out[j] = k[0].v[j]; return out; }
    if (t >= k[k.length - 1].t) { for (let j = 0; j < n; j++) out[j] = k[k.length - 1].v[j]; return out; }
    let i = 0;
    while (i < k.length - 2 && k[i + 1].t <= t) i++;
    const a = k[i], b = k[i + 1];
    const h = b.t - a.t;
    const s = (t - a.t) / h;
    const s2 = s * s, s3 = s2 * s;
    const h00 = 2 * s3 - 3 * s2 + 1, h10 = s3 - 2 * s2 + s, h01 = -2 * s3 + 3 * s2, h11 = s3 - s2;
    const tan = (idx: number, j: number) => {
      const c = k[idx];
      if (idx === 0 || idx === k.length - 1) return 0;
      const p = k[idx - 1], q = k[idx + 1];
      const d1 = c.t - p.t, d2 = q.t - c.t;
      const v1 = (c.v[j] - p.v[j]) / d1, v2 = (q.v[j] - c.v[j]) / d2;
      // 向きが変わる所は止める（行き過ぎ防止）
      if (v1 * v2 <= 0) return 0;
      return (v1 * d2 + v2 * d1) / (d1 + d2);
    };
    for (let j = 0; j < n; j++) {
      out[j] = h00 * a.v[j] + h10 * h * tan(i, j) + h01 * b.v[j] + h11 * h * tan(i + 1, j);
    }
    return out;
  }
}
