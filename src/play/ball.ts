// ボール：持つ・ドリブル・飛ぶ・自由に転がる、をつないだタイムライン。
// ボールの位置は体の基準枠から決め、手は IK でボールに付く（手とボールが離れない）。
import * as THREE from 'three';
import { Actor, BodyFrame, HandTarget } from '../anim/actor';
import { LEFT, RIGHT, SIDE } from '../figure/rig';
import { clamp, lerp, smoothstep } from '../util/math';
import { BALL_R, RIM_R, RIM_Y } from '../world/layout';

const GRAV = new THREE.Vector3(0, -9.81, 0);
const HZ = 240;

/** 体に対するボールの置き場所（腰の基準：x 左, y 上, z 前） */
export const ANCHORS = {
  chest: [0, 0.3, 0.3],
  catch: [0, 0.32, 0.42],
  hipR: [-0.24, 0.02, 0.2],
  hipL: [0.24, 0.02, 0.2],
  chin: [0, 0.4, 0.22],
  overhead: [0, 0.82, 0.12],
  shotPocket: [-0.08, 0.32, 0.3],
  shotSet: [-0.06, 0.72, 0.16],
  fakeUp: [-0.04, 0.6, 0.26],
  low: [-0.1, -0.1, 0.35],
} as const;
export type AnchorName = keyof typeof ANCHORS;

export interface HoldKey {
  t: number;
  /** 体の基準の置き場所 */
  a?: AnchorName | [number, number, number];
  /** ワールドの点（ダンクなど） */
  w?: THREE.Vector3;
}

export type Hands = 'both' | 'L' | 'R' | 'shoot' | 'slam';

export interface HoldSeg {
  kind: 'hold';
  t0: number;
  t1: number;
  actor: string;
  keys: HoldKey[];
  hands: Hands;
  /** 離した後の手の振り抜き（パス・シュート） */
  follow?: 'pass' | 'shot' | 'none';
  /** 区間の途中で持ち方を変える */
  handsTo?: Hands;
  handsBlend?: [number, number];
}
export interface Bounce {
  rel: number;
  floor: number;
  catch: number;
  /** 受ける手 */
  hand: number;
  /** 床に着く点（体の基準：x 左, z 前） */
  fx: number;
  fz: number;
  /** 受ける高さ（m、地面から） */
  h?: number;
}
export interface DribbleSeg {
  kind: 'dribble';
  t0: number;
  t1: number;
  actor: string;
  /** 最初にボールを突く手 */
  startHand: number;
  bounces: Bounce[];
}
export interface FlightSeg {
  kind: 'flight';
  t0: number;
  t1: number;
  from?: THREE.Vector3;
  to?: THREE.Vector3;
  spin?: number;
}
export interface FreeSeg {
  kind: 'free';
  t0: number;
  t1: number;
  v0?: THREE.Vector3;
}
export type Seg = HoldSeg | DribbleSeg | FlightSeg | FreeSeg;

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _d = new THREE.Vector3();

/** a から b へ時間 T で飛ぶ放物線の初速 */
function ballisticV0(a: THREE.Vector3, b: THREE.Vector3, T: number, out: THREE.Vector3) {
  return out.subVectors(b, a).divideScalar(T).addScaledVector(GRAV, -0.5 * T);
}

function hermite(p0: THREE.Vector3, v0: THREE.Vector3, p1: THREE.Vector3, v1: THREE.Vector3, T: number, s: number, out: THREE.Vector3) {
  const s2 = s * s, s3 = s2 * s;
  const h00 = 2 * s3 - 3 * s2 + 1, h10 = s3 - 2 * s2 + s, h01 = -2 * s3 + 3 * s2, h11 = s3 - s2;
  return out.set(0, 0, 0).addScaledVector(p0, h00).addScaledVector(v0, h10 * T).addScaledVector(p1, h01).addScaledVector(v1, h11 * T);
}

/** つかんだ後、持つ位置へ寄せ終わるまでの秒数 */
const GATHER_AFTER = 0.12;

export class Ball {
  segs: Seg[] = [];
  actors = new Map<string, Actor>();
  private frameCache = new Map<string, BodyFrame>();
  private pos = new Float32Array(0);
  private quat = new Float32Array(0);
  private t0 = 0;
  /** 自由に動くときの床以外の当たり（ネットの減速など） */
  freeHook: ((p: THREE.Vector3, v: THREE.Vector3, dt: number) => void) | null = null;
  /**
   * この時刻以降に始まる区間だけ、持ち方の切り替えをなめらかにする（ドリブルで受けた球を体と一緒に運ぶ・
   * つかむときに胸へ寄せる・離す手と添える手をゆっくり動かす）。それより前の動きは元のまま。
   */
  fixFrom = Infinity;

  add(s: Seg) {
    this.segs.push(s);
    this.segs.sort((a, b) => a.t0 - b.t0);
    return s;
  }

  private segIndex(t: number) {
    const s = this.segs;
    let i = 0;
    for (let k = 0; k < s.length; k++) if (s[k].t0 <= t) i = k;
    return i;
  }

  private frame(name: string, t: number) {
    const a = this.actors.get(name)!;
    let f = this.frameCache.get(name);
    f = a.frame(t, f);
    this.frameCache.set(name, f);
    return f;
  }

  /** 体の基準の点をワールドへ */
  localToWorld(f: BodyFrame, l: readonly number[] | number[], out: THREE.Vector3) {
    // 腰の位置と、上体の向き（前傾の半分だけ反映）を使う
    _q.copy(f.chestQ);
    _q.slerp(_qy.setFromAxisAngle(_up, f.yaw), 0.5);
    return out.set(l[0], l[1], l[2]).applyQuaternion(_q).add(f.waist);
  }

  private holdPos(s: HoldSeg, t: number, out: THREE.Vector3) {
    // ドリブルから持つ区間へ：最後に受けた球を、受けた所から持つ位置へ寄せる（gatherPos と同じ式でつなぐ）
    const idx = this.segs.indexOf(s);
    const prev = this.segs[idx - 1];
    if (prev && prev.kind === 'dribble' && this.isGather(prev, s) && t < s.t0 + GATHER_AFTER) return this.gatherPos(prev, s, t, out);
    return this.holdKeysPos(s, t, out);
  }

  /** ドリブルの最後に受けて、そのまま同じ人が持つ（つかむ）つなぎ目か */
  private isGather(d: DribbleSeg, h: Seg): h is HoldSeg {
    return h.kind === 'hold' && h.t0 >= this.fixFrom && d.actor === h.actor && Math.abs(d.t1 - h.t0) < 1e-3;
  }

  /** 最後に受けた球を、手の位置（体について動く）から持つ位置へ寄せていく */
  private gatherPos(d: DribbleSeg, h: HoldSeg, t: number, out: THREE.Vector3) {
    const last = d.bounces[d.bounces.length - 1];
    const start = this.contactPoint(d, last.hand, t, last.h, new THREE.Vector3());
    this.holdKeysPos(h, t, out);
    return out.lerp(start, 1 - smoothstep(last.catch, h.t0 + GATHER_AFTER, t));
  }

  private holdKeysPos(s: HoldSeg, t: number, out: THREE.Vector3) {
    const f = this.frame(s.actor, t);
    const k = s.keys;
    const at = (key: HoldKey, o: THREE.Vector3) => {
      if (key.w) return o.copy(key.w);
      const a = typeof key.a === 'string' ? ANCHORS[key.a] : key.a ?? ANCHORS.chest;
      return this.localToWorld(f, a, o);
    };
    if (t <= k[0].t || k.length === 1) return at(k[0], out);
    if (t >= k[k.length - 1].t) return at(k[k.length - 1], out);
    let i = 0;
    while (i < k.length - 2 && k[i + 1].t <= t) i++;
    const u = smoothstep(k[i].t, k[i + 1].t, t);
    at(k[i], _c);
    at(k[i + 1], _d);
    return out.lerpVectors(_c, _d, u);
  }

  /** ドリブルで手に触れる点（体の基準） */
  private contactPoint(s: DribbleSeg, hand: number, t: number, h: number | undefined, out: THREE.Vector3) {
    const f = this.frame(s.actor, t);
    const sd = SIDE[hand];
    const y = h ?? Math.max(0.5, f.pelvis.y - 0.2);
    return out.set(f.x, y, f.z).addScaledVector(f.left, sd * 0.3 * (this.actors.get(s.actor)!.scale)).addScaledVector(f.forward, 0.3);
  }

  private dribbleState(s: DribbleSeg, t: number, out: THREE.Vector3, vel?: THREE.Vector3) {
    const b = s.bounces;
    const idx = this.segs.indexOf(s);
    const prev = this.segs[idx - 1], next = this.segs[idx + 1];
    const relPoint = (i: number, o: THREE.Vector3) => {
      if (i === 0 && prev && prev.kind !== 'flight') return this.posAtSeg(prev, b[0].rel, o);
      const hand = i === 0 ? s.startHand : b[i - 1].hand;
      return this.contactPoint(s, hand, b[i].rel, b[i - 1]?.h, o);
    };
    const catchPoint = (i: number, o: THREE.Vector3) => {
      if (i === b.length - 1 && next && next.kind !== 'flight' && Math.abs(next.t0 - b[i].catch) < 1e-3) return this.posAtSeg(next, b[i].catch, o);
      return this.contactPoint(s, b[i].hand, b[i].catch, b[i].h, o);
    };
    const floorPoint = (i: number, o: THREE.Vector3) => {
      const f = this.frame(s.actor, b[i].floor);
      return o.set(f.x, BALL_R, f.z).addScaledVector(f.left, b[i].fx).addScaledVector(f.forward, b[i].fz);
    };
    // どの区間か
    let i = 0;
    while (i < b.length - 1 && b[i + 1].rel <= t) i++;
    const bi = b[i];
    if (t < bi.rel) {
      // 最初の突きより前（前の区間の終わりと同じ）
      return relPoint(0, out);
    }
    if (t < bi.floor) {
      relPoint(i, _a); floorPoint(i, _b);
      const T = bi.floor - bi.rel;
      ballisticV0(_a, _b, T, _c);
      const u = t - bi.rel;
      // 直し以降：両手で持っていた球を突き出す最初の一回は、手で押しながら 0.1 秒かけて加速する
      // （止まった球が 1 コマで突きの速さになり、手が跳ねないように）
      const P = 0.1;
      if (i === 0 && s.t0 >= this.fixFrom && prev && prev.kind === 'hold' && prev.actor === s.actor && u < P && T > P + 0.02) {
        const f0 = this.frame(s.actor, bi.rel);
        const vA = new THREE.Vector3(f0.vx, 0, f0.vz);
        const pB = new THREE.Vector3().copy(_a).addScaledVector(_c, P).addScaledVector(GRAV, 0.5 * P * P);
        const vB = new THREE.Vector3().copy(_c).addScaledVector(GRAV, P);
        hermite(_a, vA, pB, vB, P, u / P, out);
        if (vel) vel.lerpVectors(vA, vB, u / P);
        return out;
      }
      out.copy(_a).addScaledVector(_c, u).addScaledVector(GRAV, 0.5 * u * u);
      if (vel) vel.copy(_c).addScaledVector(GRAV, u);
      return out;
    }
    if (t < bi.catch) {
      floorPoint(i, _a); catchPoint(i, _b);
      const T = bi.catch - bi.floor;
      ballisticV0(_a, _b, T, _c);
      const u = t - bi.floor;
      out.copy(_a).addScaledVector(_c, u).addScaledVector(GRAV, 0.5 * u * u);
      if (vel) vel.copy(_c).addScaledVector(GRAV, u);
      return out;
    }
    // 手に触れている間：受けたときの速度から、次に突くときの速度へなめらかに
    if (i === b.length - 1) {
      // 最後に受けた球は、手と一緒に体について運ぶ（受けた場所の空中に止めない）
      if (s.t0 >= this.fixFrom && !(next && next.kind !== 'flight' && Math.abs(next.t0 - bi.catch) < 1e-3)) {
        if (next && this.isGather(s, next)) return this.gatherPos(s, next, t, out);
        return this.contactPoint(s, bi.hand, t, bi.h, out);
      }
      return catchPoint(i, out);
    }
    const nb = b[i + 1];
    const p0 = catchPoint(i, new THREE.Vector3());
    const fp = floorPoint(i, new THREE.Vector3());
    const T2 = bi.catch - bi.floor;
    const v0 = ballisticV0(fp, p0, T2, new THREE.Vector3()).addScaledVector(GRAV, T2);
    const p1 = relPoint(i + 1, new THREE.Vector3());
    const fp1 = floorPoint(i + 1, new THREE.Vector3());
    const v1 = ballisticV0(p1, fp1, nb.floor - nb.rel, new THREE.Vector3());
    const Tc = nb.rel - bi.catch;
    const u = clamp((t - bi.catch) / Tc, 0, 1);
    // 速度を少し弱めて、手で吸収する感じに
    v0.multiplyScalar(0.6);
    v1.multiplyScalar(0.6);
    hermite(p0, v0, p1, v1, Tc, u, out);
    return out;
  }

  private flightEnds(s: FlightSeg, a: THREE.Vector3, b: THREE.Vector3) {
    const idx = this.segs.indexOf(s);
    if (s.from) a.copy(s.from); else this.posAtSeg(this.segs[idx - 1], s.t0, a);
    if (s.to) b.copy(s.to); else this.posAtSeg(this.segs[idx + 1], s.t1, b);
  }

  /** 区間 s での位置（事前計算の前に使う、解析的な値） */
  posAtSeg(s: Seg, t: number, out: THREE.Vector3): THREE.Vector3 {
    switch (s.kind) {
      case 'hold': return this.holdPos(s, t, out);
      case 'dribble': return this.dribbleState(s, t, out);
      case 'flight': {
        const a = new THREE.Vector3(), b = new THREE.Vector3(), v = new THREE.Vector3();
        this.flightEnds(s, a, b);
        const T = s.t1 - s.t0;
        ballisticV0(a, b, T, v);
        const u = clamp(t - s.t0, 0, T);
        return out.copy(a).addScaledVector(v, u).addScaledVector(GRAV, 0.5 * u * u);
      }
      case 'free': {
        // 事前計算の結果を使う（無ければ開始点）
        return this.sampleRaw(t, out);
      }
    }
  }

  // ---------------------------------------------------------------- 事前計算

  precompute(t0: number, t1: number) {
    this.t0 = t0;
    const n = Math.ceil((t1 - t0) * HZ) + 2;
    this.pos = new Float32Array(n * 3);
    this.quat = new Float32Array(n * 4);
    const p = new THREE.Vector3(), prevP = new THREE.Vector3(), v = new THREE.Vector3();
    const q = new THREE.Quaternion();
    const dq = new THREE.Quaternion();
    const axis = new THREE.Vector3();
    let free: { p: THREE.Vector3; v: THREE.Vector3 } | null = null;
    let holdYaw: number | null = null;
    for (let i = 0; i < n; i++) {
      const t = t0 + i / HZ;
      const s = this.segs[this.segIndex(t)];
      if (s.kind === 'free') {
        if (!free) {
          const vInit = s.v0 ? s.v0.clone() : v.clone();
          free = { p: prevP.clone(), v: vInit };
        }
        const dt = 1 / HZ;
        free.v.addScaledVector(GRAV, dt);
        free.p.addScaledVector(free.v, dt);
        this.freeHook?.(free.p, free.v, dt);
        if (free.p.y < BALL_R) {
          free.p.y = BALL_R;
          if (free.v.y < -0.6) {
            free.v.y = -free.v.y * 0.72;
            free.v.x *= 0.86; free.v.z *= 0.86;
          } else {
            free.v.y = 0;
            const sp = Math.hypot(free.v.x, free.v.z);
            const k = Math.max(0, sp - 0.55 * dt) / (sp || 1);
            free.v.x *= k; free.v.z *= k;
          }
        }
        // 金網と縁石
        if (free.p.z < -4.55 && free.v.z < 0) { free.p.z = -4.55; free.v.z *= -0.4; }
        if (Math.abs(free.p.x) > 10.6) { free.p.x = Math.sign(free.p.x) * 10.6; free.v.x *= -0.4; }
        p.copy(free.p);
      } else {
        free = null;
        this.posAtSeg(s, t, p);
      }
      if (i > 0) v.subVectors(p, prevP).multiplyScalar(HZ);
      // 回転：持っている間は体と一緒に回り、それ以外は進む向きに転がる
      if (s.kind === 'hold') {
        const f = this.frame(s.actor, t);
        if (holdYaw !== null) {
          dq.setFromAxisAngle(_up, f.yaw - holdYaw);
          q.premultiply(dq);
        }
        holdYaw = f.yaw;
      } else {
        holdYaw = null;
        const sp = Math.hypot(v.x, v.z);
        if (sp > 0.05) {
          axis.set(v.z, 0, -v.x).normalize();
          let w = sp / BALL_R;
          if (s.kind === 'flight') w = s.spin ?? 9;
          if (s.kind === 'dribble') w = Math.min(w, 14);
          dq.setFromAxisAngle(axis, w / HZ);
          q.premultiply(dq);
        }
      }
      q.normalize();
      this.pos[i * 3] = p.x; this.pos[i * 3 + 1] = p.y; this.pos[i * 3 + 2] = p.z;
      this.quat[i * 4] = q.x; this.quat[i * 4 + 1] = q.y; this.quat[i * 4 + 2] = q.z; this.quat[i * 4 + 3] = q.w;
      prevP.copy(p);
    }
  }

  private sampleRaw(t: number, out: THREE.Vector3) {
    const n = this.pos.length / 3;
    if (n < 2) return out.set(0, 1, 0);
    const f = clamp((t - this.t0) * HZ, 0, n - 1.001);
    const i = Math.floor(f), u = f - i;
    const d = this.pos;
    return out.set(lerp(d[i * 3], d[i * 3 + 3], u), lerp(d[i * 3 + 1], d[i * 3 + 4], u), lerp(d[i * 3 + 2], d[i * 3 + 5], u));
  }

  /** 描画用の位置 */
  positionAt(t: number, out = new THREE.Vector3()) {
    return this.sampleRaw(t, out);
  }
  quaternionAt(t: number, out = new THREE.Quaternion()) {
    const n = this.quat.length / 4;
    const f = clamp((t - this.t0) * HZ, 0, n - 1.001);
    const i = Math.round(f);
    const d = this.quat;
    return out.set(d[i * 4], d[i * 4 + 1], d[i * 4 + 2], d[i * 4 + 3]);
  }

  /** 効果音用：床に当たった時刻・位置・当たる速さ（事前計算の後に使う） */
  floorContacts() {
    const out: { t: number; x: number; z: number; v: number }[] = [];
    const p = this.pos, n = p.length / 3;
    for (let i = 2; i < n - 1; i++) {
      const y = p[i * 3 + 1];
      if (y > BALL_R + 0.025) continue;
      const y1 = p[(i - 1) * 3 + 1], y2 = p[(i + 1) * 3 + 1], y0 = p[(i - 2) * 3 + 1];
      if (!(y1 > y + 1e-5 && y2 > y + 1e-5)) continue;
      const v = ((y0 - y) * HZ) / 2;
      if (v < 0.5) continue;
      out.push({ t: this.t0 + i / HZ, x: p[i * 3], z: p[i * 3 + 2], v });
    }
    return out;
  }

  /** 効果音用：飛んできた球を受けた時刻（パス・リバウンドを持つ瞬間） */
  catches() {
    const out: number[] = [];
    for (let i = 1; i < this.segs.length; i++) {
      const s = this.segs[i], prev = this.segs[i - 1];
      if ((s.kind === 'hold' || s.kind === 'dribble') && (prev.kind === 'flight' || prev.kind === 'free')) out.push(s.t0);
    }
    return out;
  }

  /** 持ち主（いなければ null） */
  ownerAt(t: number): string | null {
    const s = this.segs[this.segIndex(t)];
    return s.kind === 'hold' || s.kind === 'dribble' ? s.actor : null;
  }

  // ---------------------------------------------------------------- 手の目標

  /** 選手 name の手 k の目標を out に入れ、重みを返す */
  handTarget(name: string, k: number, t: number, f: BodyFrame, out: HandTarget): number {
    const idx = this.segIndex(t);
    const s = this.segs[idx];
    const next = this.segs[idx + 1];
    const prev = this.segs[idx - 1];
    // 次に受け取る区間が近いなら、手をボールの来る所で待たせる
    if (next && (next.kind === 'hold' || next.kind === 'dribble') && next.actor === name && !((s.kind === 'hold' || s.kind === 'dribble') && s.actor === name)) {
      const lead = next.t0 - t;
      if (lead < 0.38) {
        const w = smoothstep(0.38, 0.05, lead);
        this.posAtSeg(next, next.t0, _a);
        const hw = next.kind === 'hold' ? this.holdHands(next, k, _a, f, out) : this.dribbleWaitHand(next, k, _a, f, out);
        return hw * w;
      }
    }
    if ((s.kind === 'hold' || s.kind === 'dribble') && s.actor === name) {
      let w: number;
      if (s.kind === 'hold') {
        this.positionAt(t, _a);
        w = this.holdHands(s, k, _a, f, out, t);
      } else w = this.dribbleHand(s, k, t, f, out);
      // 同じ人の持ち方の切り替え（両手で持つ ⇔ ドリブル）：離す手は切り替えの後に、添える手は前に、0.18 秒かけて
      const X = 0.18;
      if (w === 0 && prev && prev.kind === 'hold' && prev.actor === name && s.t0 >= this.fixFrom && t - s.t0 < X) {
        this.positionAt(t, _a);
        const wp = this.holdHands(prev, k, _a, f, out, t);
        return wp * (1 - smoothstep(0, X, t - s.t0));
      }
      // 持っていた手がそのままドリブルの手になるとき：手の当て方（横から → 上から）を 0.18 秒かけて変える
      if (w > 0 && s.kind === 'dribble' && prev && prev.kind === 'hold' && prev.actor === name && s.t0 >= this.fixFrom && t - s.t0 < X) {
        const tmp = this._tmpHT2;
        this.positionAt(t, _b);
        const wp = this.holdHands(prev, k, _b, f, tmp, t);
        if (wp > 0) {
          const u = smoothstep(0, X, t - s.t0);
          out.wrist.lerpVectors(tmp.wrist, out.wrist, u);
          out.palm.lerpVectors(tmp.palm, out.palm, u).normalize();
          out.fingers.lerpVectors(tmp.fingers, out.fingers, u).normalize();
          return lerp(wp, w, u);
        }
      }
      // ドリブルしていた手がそのまま持つ手になるとき：手の当て方（上から → 横から）を 0.18 秒かけて変える
      if (w > 0 && s.kind === 'hold' && prev && prev.kind === 'dribble' && this.isGather(prev, s) && t - s.t0 < X) {
        const tmp = this._tmpHT2;
        const wp = this.dribbleHand(prev, k, t, f, tmp);
        if (wp > 0) {
          const u = smoothstep(0, X, t - s.t0);
          out.wrist.lerpVectors(tmp.wrist, out.wrist, u);
          out.palm.lerpVectors(tmp.palm, out.palm, u).normalize();
          out.fingers.lerpVectors(tmp.fingers, out.fingers, u).normalize();
          return lerp(wp, w, u);
        }
      }
      if (w === 0 && next && next.kind === 'hold' && next.actor === name && next.t0 >= this.fixFrom && next.t0 - t < X) {
        this.positionAt(t, _a);
        const wn = this.holdHands(next, k, _a, f, out, t);
        return wn * smoothstep(X, 0, next.t0 - t);
      }
      return w;
    }
    // 放した直後の振り抜き
    if (prev && prev.kind === 'hold' && prev.actor === name && s.kind === 'flight') {
      const since = t - s.t0;
      const dur = prev.follow === 'shot' ? 0.75 : 0.32;
      if (since < dur && prev.follow !== 'none') {
        this.positionAt(s.t0, _a);
        const w0 = this.holdHands(prev, k, _a, this.frame(name, s.t0), out);
        if (w0 <= 0) return 0;
        // 投げた方向へ手を伸ばす
        this.positionAt(s.t0 + 0.05, _b);
        _c.subVectors(_b, _a).normalize();
        const ext = prev.follow === 'shot' ? 0.12 : 0.28;
        out.wrist.addScaledVector(_c, ext * smoothstep(0, 0.12, since));
        if (prev.follow === 'shot' && (k === RIGHT || prev.hands !== 'shoot')) {
          // 手首を返す（グースネック）
          out.palm.set(0, -1, 0).addScaledVector(f.forward, 0.6).normalize();
          out.fingers.copy(f.forward).addScaledVector(_up, -0.8).normalize();
        }
        return w0 * (1 - smoothstep(dur * 0.55, dur, since));
      }
    }
    return 0;
  }

  /** 持つときの手（持ち方の切り替えを混ぜる） */
  private holdHands(s: HoldSeg, k: number, ball: THREE.Vector3, f: BodyFrame, out: HandTarget, t?: number) {
    const w0 = this.handsConfig(s.hands, k, ball, f, out);
    if (!s.handsTo || !s.handsBlend) return w0;
    const u = smoothstep(s.handsBlend[0], s.handsBlend[1], t ?? f.t);
    if (u <= 0) return w0;
    const tmp = this._tmpHT;
    const w1 = this.handsConfig(s.handsTo, k, ball, f, tmp);
    if (w0 === 0) { out.wrist.copy(tmp.wrist); out.palm.copy(tmp.palm); out.fingers.copy(tmp.fingers); if (tmp.pole) out.pole = (out.pole ?? new THREE.Vector3()).copy(tmp.pole); return w1 * u; }
    if (w1 === 0) return w0 * (1 - u);
    out.wrist.lerp(tmp.wrist, u);
    out.palm.lerp(tmp.palm, u).normalize();
    out.fingers.lerp(tmp.fingers, u).normalize();
    if (out.pole && tmp.pole) out.pole.lerp(tmp.pole, u);
    return 1;
  }
  private _tmpHT2: HandTarget = { w: 0, wrist: new THREE.Vector3(), palm: new THREE.Vector3(), fingers: new THREE.Vector3(), pole: new THREE.Vector3() };
  private _tmpHT: HandTarget = { w: 0, wrist: new THREE.Vector3(), palm: new THREE.Vector3(), fingers: new THREE.Vector3(), pole: new THREE.Vector3() };

  private handsConfig(hands: Hands, k: number, ball: THREE.Vector3, f: BodyFrame, out: HandTarget) {
    const sd = SIDE[k];
    const R = BALL_R + 0.028;
    if (hands === 'L' && k !== LEFT) return 0;
    if ((hands === 'R' || hands === 'slam') && k !== RIGHT) return 0;
    if (hands === 'slam') {
      // 上から押し込む
      out.wrist.copy(ball).addScaledVector(f.forward, -R * 0.55).addScaledVector(_up, R * 0.8);
      out.palm.set(0, -1, 0).addScaledVector(f.forward, 0.6).normalize();
      out.fingers.copy(f.forward).addScaledVector(_up, -0.35).normalize();
      out.pole = (out.pole ?? new THREE.Vector3()).copy(f.left).multiplyScalar(-0.7).addScaledVector(_up, -0.3).addScaledVector(f.forward, -0.5);
      return 1;
    }
    if (hands === 'shoot' && k === RIGHT) {
      // 右手はボールの後ろ下
      out.wrist.copy(ball).addScaledVector(f.forward, -R * 0.95).addScaledVector(_up, -R * 0.55).addScaledVector(f.left, -0.02);
      out.palm.copy(f.forward).addScaledVector(_up, 0.5).normalize();
      out.fingers.copy(_up).addScaledVector(f.forward, 0.3).normalize();
      out.pole = (out.pole ?? new THREE.Vector3()).copy(f.left).multiplyScalar(-0.5).addScaledVector(_up, -1).addScaledVector(f.forward, 0.2);
      return 1;
    }
    if (hands === 'L' || hands === 'R') {
      // 片手：ボールの外側の上
      out.wrist.copy(ball).addScaledVector(f.left, sd * R * 0.75).addScaledVector(_up, R * 0.55).addScaledVector(f.forward, -0.05);
      out.palm.copy(f.left).multiplyScalar(-sd).addScaledVector(_up, -0.6).normalize();
      out.fingers.copy(f.forward).addScaledVector(_up, -0.3).normalize();
      out.pole = (out.pole ?? new THREE.Vector3()).copy(f.left).multiplyScalar(sd).addScaledVector(f.forward, -0.8).addScaledVector(_up, -0.3);
      return 1;
    }
    // 両手：左右から挟む
    out.wrist.copy(ball).addScaledVector(f.left, sd * R).addScaledVector(f.forward, -0.06).addScaledVector(_up, -0.02);
    out.palm.copy(f.left).multiplyScalar(-sd);
    out.fingers.copy(f.forward).addScaledVector(_up, 0.5).normalize();
    out.pole = (out.pole ?? new THREE.Vector3()).copy(f.left).multiplyScalar(sd).addScaledVector(_up, -1).addScaledVector(f.forward, -0.3);
    return 1;
  }

  private onTop(ball: THREE.Vector3, k: number, f: BodyFrame, out: HandTarget) {
    const sd = SIDE[k];
    out.wrist.copy(ball).addScaledVector(_up, BALL_R + 0.03).addScaledVector(f.left, sd * 0.045).addScaledVector(f.forward, -0.055);
    out.palm.set(0, -1, 0);
    out.fingers.copy(f.forward).addScaledVector(f.left, -sd * 0.3).addScaledVector(_up, -0.25).normalize();
    out.pole = (out.pole ?? new THREE.Vector3()).copy(f.left).multiplyScalar(sd).addScaledVector(f.forward, -0.9).addScaledVector(_up, -0.2);
  }

  private dribbleWaitHand(s: DribbleSeg, k: number, ball: THREE.Vector3, f: BodyFrame, out: HandTarget) {
    if (k !== s.startHand) return 0;
    this.onTop(ball, k, f, out);
    return 1;
  }

  private dribbleHand(s: DribbleSeg, k: number, t: number, f: BodyFrame, out: HandTarget) {
    const b = s.bounces;
    let i = 0;
    while (i < b.length - 1 && b[i + 1].rel <= t) i++;
    const bi = b[i];
    const relHand = i === 0 ? s.startHand : b[i - 1].hand;
    const catchHand = bi.hand;
    if (t < bi.rel) {
      if (k !== s.startHand) return 0;
      this.positionAt(t, _a);
      this.onTop(_a, k, f, out);
      return 1;
    }
    if (t >= bi.catch) {
      // 触れている
      if (k !== catchHand) return 0;
      this.positionAt(t, _a);
      this.onTop(_a, k, f, out);
      return 1;
    }
    // ボールが床へ行って戻る間
    const u = (t - bi.rel) / (bi.catch - bi.rel);
    if (k === relHand) {
      this.positionAt(bi.rel, _a);
      this.onTop(_a, k, this.frameAtRel(s, bi.rel), out);
      const start = out.wrist.clone();
      if (k === catchHand) {
        this.positionAt(bi.catch, _b);
        const tmp: HandTarget = { w: 1, wrist: new THREE.Vector3(), palm: new THREE.Vector3(), fingers: new THREE.Vector3(), pole: new THREE.Vector3() };
        this.onTop(_b, k, f, tmp);
        // 押し下げて、戻ってくるボールを迎えに上がる
        const low = 0.14 * Math.sin(Math.PI * Math.min(1, u * 1.6));
        out.wrist.lerpVectors(start, tmp.wrist, smoothstep(0.2, 0.95, u));
        out.wrist.y -= low;
        out.wrist.y += 0.04 * smoothstep(0.6, 1, u);
        return 1;
      }
      // 反対の手へ渡した：押し出した後に力を抜く
      out.wrist.copy(start).addScaledVector(f.left, -SIDE[k] * 0.12 * smoothstep(0, 0.4, u));
      out.wrist.y -= 0.12 * smoothstep(0, 0.35, u);
      return 1 - smoothstep(0.35, 1, u);
    }
    if (k === catchHand) {
      this.positionAt(bi.catch, _b);
      this.onTop(_b, k, f, out);
      out.wrist.y += 0.05 * (1 - smoothstep(0.7, 1, u));
      return smoothstep(0.05, 0.75, u);
    }
    return 0;
  }

  private frameAtRel(s: DribbleSeg, t: number) {
    return this.frame(s.actor, t);
  }
}

const _q = new THREE.Quaternion();
const _qy = new THREE.Quaternion();
const _up = new THREE.Vector3(0, 1, 0);

/** リングの中心（ネットの中を通るときの目安） */
export const RIM_CENTER = new THREE.Vector3(0, RIM_Y, 0);
export { RIM_R };
