// 選手（と観客）の動き。
// 道筋・向き・構え・腕・視線・特別な動作（クリップ）から、毎フレームの姿勢を決める。
// 足は「足跡計画」で地面に固定し、体の速さと歩調を一致させて滑らせない。
import * as THREE from 'three';
import { clamp, lerp, smoothstep, wrapAngle } from '../util/math';
import { DIM, LEFT, LEG, Pose, RIGHT, SIDE, STAND_PELVIS, solveTwoBone, yawQuat } from '../figure/rig';
import { PathKey, PathTrack, ScalarKey, ScalarTrack, smoothPath } from './tracks';
import { ExprKey, faceAt } from './expressions';

export const SIM_HZ = 240;
const DT = 1 / SIM_HZ;
const G = 9.81;

export type XZ = [number, number];
export type TargetFn = (t: number) => XZ;

export interface FaceKey {
  t: number;
  /** travel：進む方向 / target：点や関数 / angle：角度 */
  mode: 'travel' | 'target' | 'angle';
  target?: XZ | TargetFn;
  angle?: number;
  /** 向きに足す角度 */
  offset?: number;
  /** 回る速さ（ばねの強さ） */
  omega?: number;
}

/** 腕の型 */
export type ArmMode =
  | 'swing' | 'ready' | 'defend' | 'defendHighL' | 'defendHighR' | 'screen' | 'boxout' | 'hips' | 'down'
  | 'celebrate' | 'flex' | 'clap' | 'callL' | 'callR' | 'catch' | 'knees' | 'rebound' | 'fan' | 'cheer' | 'headHands'
  | 'floorBack' | 'chestBump' | 'reach' | 'shrug' | 'point';

export interface ArmKey { t: number; mode: ArmMode; blend?: number }

export interface LookKey {
  t: number;
  target: THREE.Vector3 | ((t: number) => THREE.Vector3) | 'ball';
  blend?: number;
}

/** 手の目標（ワールド）。ボールを持つときなどに外から与える。 */
export interface HandTarget {
  w: number;
  wrist: THREE.Vector3;
  /** 手のひらの向き */
  palm: THREE.Vector3;
  /** 指の向き */
  fingers: THREE.Vector3;
  /** 肘の向き（なければ型の既定） */
  pole?: THREE.Vector3;
}

export interface BodyFrame {
  t: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
  ax: number;
  az: number;
  speed: number;
  yaw: number;
  crouch: number;
  width: number;
  pelvis: THREE.Vector3;
  pelvisQ: THREE.Quaternion;
  waist: THREE.Vector3;
  chestQ: THREE.Quaternion;
  forward: THREE.Vector3;
  left: THREE.Vector3;
  /** 腕振りの量（左足が前で +） */
  stride: number;
  /** 地面にいない（ジャンプ中） */
  airborne: boolean;
}

/** 全身を一時的に上書きする特別な動作 */
export interface Clip {
  t0: number;
  t1: number;
  /** 足が地面を離れる区間 */
  air?: [number, number];
  /** 片足踏み切りの足と時刻（歩調をそろえる） */
  takeoffFoot?: number;
  /** 着地のときの足の位置（体の基準：左右, 前後） */
  landing?: [XZ, XZ];
  /** 足を完全に上書き（転倒など） */
  feet?: (k: number, t: number, f: BodyFrame, out: { pos: THREE.Vector3; q: THREE.Quaternion }) => void;
  /** 空中の足（骨盤の基準。左右, 上下, 前後） */
  airFoot?: (k: number, t: number, f: BodyFrame) => [number, number, number];
  /** 体の基準枠を変える（高さ・傾き） */
  body?: (t: number, f: BodyFrame, a: Actor) => void;
  /** 腕を上書き。重みを返す */
  arms?: (k: number, t: number, f: BodyFrame, out: HandTarget) => number;
  /** 膝の向きを変える */
  kneePole?: (k: number, t: number, f: BodyFrame) => THREE.Vector3 | null;
}

interface Stance {
  t0: number;
  t1: number;
  x: number;
  z: number;
  yaw: number;
  /** 空中から着地した接地 */
  fromAir: boolean;
  /** 接地の進み具合を測る始まり（置き直しで t0 を変えた接地だけ。元の進み具合を保つ） */
  tp?: number;
}

const _v = new THREE.Vector3();
const _w = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _e = new THREE.Euler();
const AX = new THREE.Vector3(1, 0, 0);
/** 靴底の先・後ろ・横の端（足首からの距離、m。人体モデルの靴の大きさと合わせる） */
const SOLE_FWD = DIM.footFwd + 0.025;
const SOLE_BACK = DIM.footBack + 0.025;
const SOLE_HALF_W = 0.058;
const TOE_OFF_PITCH = 0.55;
/** 前の足を着く位置の、腰（道筋）からの距離の上限（m）。遠すぎると脚が届かず、腰がガクンと下がる */
const AHEAD_MAX = 0.3;
/** 骨盤を下げる量をなめらかにする事前計算の刻み */
const DROP_HZ = 60;
const _c = new THREE.Vector3();
const _start = new THREE.Vector3();

/** かかとを上げてつま先（靴底の先）を軸に回したときの足首の位置 */
function toePivot(x: number, z: number, yaw: number, pitch: number, S: number, out: THREE.Vector3) {
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  const toeX = x + fx * SOLE_FWD * S, toeZ = z + fz * SOLE_FWD * S;
  const ankleH = DIM.ankleH * S;
  const yl = ankleH * Math.cos(pitch) + SOLE_FWD * S * Math.sin(pitch);
  const zl = ankleH * Math.sin(pitch) - SOLE_FWD * S * Math.cos(pitch);
  return out.set(toeX + fx * zl, yl, toeZ + fz * zl);
}

/** 靴底のいちばん低い角が床（y=0）より下なら、足首ごと持ち上げる */
function keepSoleAboveGround(pos: THREE.Vector3, q: THREE.Quaternion, S: number) {
  let lo = Infinity;
  for (const z of [SOLE_FWD, -SOLE_BACK]) for (const x of [SOLE_HALF_W, -SOLE_HALF_W]) {
    _c.set(x * S, -DIM.ankleH * S, z * S).applyQuaternion(q);
    lo = Math.min(lo, pos.y + _c.y);
  }
  if (lo < 0) pos.y -= lo;
}
const AZ = new THREE.Vector3(0, 0, 1);

export interface ActorOptions {
  name: string;
  path: PathKey[];
  face?: FaceKey[];
  crouch?: ScalarKey[];
  width?: ScalarKey[];
  lean?: ScalarKey[];
  /** 足の前後のずらし（+ で左足が前） */
  stagger?: ScalarKey[];
  arms?: ArmKey[];
  look?: LookKey[];
  clips?: Clip[];
  scale?: number;
  /** 腕振りの大きさなど、個性 */
  energy?: number;
  /** 座るときの骨盤の高さ */
  seatY?: number;
  /** 座りの度合い（1 で座る） */
  sit?: ScalarKey[];
  /** 道筋のなめらかさ（秒。0 でそのまま） */
  smooth?: number;
  /** 表情の切り替え */
  expr?: ExprKey[];
  /**
   * この時刻から、足運びの直し（前の足を出しすぎない・走るときは腰を低く・腰の下げ方をなめらかに）を効かせる。
   * 足跡は前の一歩から順に決まるので、これより前の動きは直す前とまったく同じになる。
   */
  reachFixFrom?: number;
  /**
   * 置き直しの時刻（止まって立っている間に限る）。これより前は足運びの直しを効かせた動き、
   * 後ろは reachFixFrom から直しが効く今までの動きをそのまま使い、境目で足を一歩で置き直す。
   * 3P の場面を元のまま残しつつ、その前（冒頭のドリブル）も直すため
   */
  syncAt?: number;
}

export class Actor {
  readonly name: string;
  path: PathTrack;
  face: FaceKey[];
  crouch: ScalarTrack;
  width: ScalarTrack;
  lean: ScalarTrack;
  stagger: ScalarTrack;
  sit: ScalarTrack;
  expr: ExprKey[];
  private phase: number;
  arms: ArmKey[];
  look: LookKey[];
  clips: Clip[];
  readonly scale: number;
  energy: number;
  seatY?: number;
  private yawData = new Float32Array(0);
  private simT0 = 0;
  private reachFixFrom = -Infinity;
  private syncAt: number | undefined = undefined;
  /** 足跡の計算（simGait）で、直しを効かせ始める時刻 */
  private simFixFrom = -Infinity;
  /** 検証用：つなぐ前の 2 つの足跡 */
  debugStances?: { A: Stance[][]; B: Stance[][] };
  /**
   * 置き直し（片足ずつ）：A（今までの足跡）で syncAt に着いている一歩（着いていなければ次の一歩）を選び、
   * B（直した足跡）の足はその一歩の少し前に地面を離れて、A と同じ時刻・同じ位置に着地する。
   * その一歩から後は A の足跡をそのまま使うので、動きは A と同じになる
   */
  private spliceStances(B: Stance[], A: Stance[], k: number): Stance[] {
    const ts = this.syncAt!;
    const ia = A.findIndex((s) => s.t1 > ts);
    if (ia < 0) return B.map((s) => ({ ...s }));
    const sa = A[ia];
    const out: Stance[] = [];
    // A の一歩の直前（0.25 秒以内）や後に着く B の一歩は使わない（小刻みな足踏みにならないように）
    for (const s of B) {
      if (s.t0 >= sa.t0 - 0.25) break;
      out.push({ ...s });
    }
    if (!out.length) return A.map((s) => ({ ...s }));
    const last = out[out.length - 1];
    const same = Math.hypot(last.x - sa.x, last.z - sa.z) < 0.005 && Math.abs(wrapAngle(last.yaw - sa.yaw)) < 0.02;
    if (same && last.t1 >= sa.t0) {
      // 同じ位置に着いたまま：そのまま A の一歩へつなぐ（接地の進み具合は A のまま）
      last.t1 = sa.t1;
      last.tp = sa.tp ?? sa.t0;
    } else {
      // A の一歩の 0.22 秒前までに地面を離れ、A の位置へ振り出す
      last.t1 = Math.max(last.t0 + 0.05, Math.min(last.t1, sa.t0 - 0.22));
      out.push({ ...sa });
    }
    for (let j = ia + 1; j < A.length; j++) out.push({ ...A[j] });
    void k;
    return out;
  }

  /** 骨盤を下げる量を、前後の時刻となめらかにつないだもの（DROP_HZ 刻み） */
  private dropData = new Float32Array(0);
  private stances: Stance[][] = [[], []];
  private airIntervals: [number, number][] = [];
  /** 外から与える手の目標（ボール） */
  handProvider: ((t: number, k: number, f: BodyFrame, out: HandTarget) => number) | null = null;
  /** 視線の対象「ball」の位置 */
  ballProvider: ((t: number) => THREE.Vector3) | null = null;

  constructor(o: ActorOptions) {
    this.name = o.name;
    this.path = new PathTrack(o.path);
    const sm = o.smooth ?? 0.1;
    if (sm > 0) this.path = new PathTrack(smoothPath(this.path, sm));
    this.face = (o.face ?? [{ t: 0, mode: 'travel' }]).slice().sort((a, b) => a.t - b.t);
    this.crouch = new ScalarTrack(o.crouch ?? [], 0.15);
    this.width = new ScalarTrack(o.width ?? [], 0.12);
    this.lean = new ScalarTrack(o.lean ?? [], 0);
    this.stagger = new ScalarTrack(o.stagger ?? [], 0);
    this.sit = new ScalarTrack(o.sit ?? [], 0);
    this.expr = (o.expr ?? []).slice().sort((a, b) => a.t - b.t);
    this.phase = [...o.name].reduce((a, c) => a + c.charCodeAt(0) * 0.37, 0);
    this.arms = (o.arms ?? [{ t: 0, mode: 'swing' }]).slice().sort((a, b) => a.t - b.t);
    this.look = (o.look ?? [{ t: 0, target: 'ball' }]).slice().sort((a, b) => a.t - b.t);
    this.clips = (o.clips ?? []).slice().sort((a, b) => a.t0 - b.t0);
    this.scale = o.scale ?? 1;
    this.energy = o.energy ?? 1;
    this.seatY = o.seatY;
    this.reachFixFrom = o.reachFixFrom ?? -Infinity;
    this.syncAt = o.syncAt;
  }

  // ---------------------------------------------------------------- 事前計算

  /** 足運びの直しが効いている時刻か（置き直しより前、または reachFixFrom 以降） */
  private fixOn(t: number) {
    return (this.syncAt !== undefined && t < this.syncAt) || t >= this.reachFixFrom;
  }

  /** 直しの効き具合（0〜1）。切り替わりは ramp 秒かけてなめらかに */
  private fixW(t: number, ramp: number) {
    const a = smoothstep(this.reachFixFrom, this.reachFixFrom + ramp, t);
    if (this.syncAt === undefined) return a;
    return Math.max(a, 1 - smoothstep(this.syncAt - ramp, this.syncAt, t));
  }

  /** 向きと足跡を、t0〜t1 の間で計算しておく */
  precompute(t0: number, t1: number) {
    this.simT0 = t0;
    const n = Math.ceil((t1 - t0) * SIM_HZ) + 2;
    this.yawData = new Float32Array(n);
    this.airIntervals = [];
    for (const c of this.clips) {
      if (c.feet) this.airIntervals.push([c.t0, c.t1]);
      else if (c.air) this.airIntervals.push(c.air);
    }
    this.simYaw(t0, n);
    if (this.syncAt === undefined) {
      this.simFixFrom = this.reachFixFrom;
      this.simGait(t0, n);
    } else {
      // 直しを全部に効かせた足跡（B）と、今までの足跡（A）を作り、置き直しの時刻でつなぐ
      this.simFixFrom = -Infinity;
      this.simGait(t0, n);
      const B = this.stances;
      this.simFixFrom = this.reachFixFrom;
      this.simGait(t0, n);
      const A = this.stances;
      this.stances = [this.spliceStances(B[LEFT], A[LEFT], LEFT), this.spliceStances(B[RIGHT], A[RIGHT], RIGHT)];
      this.debugStances = { A, B };
    }
    this.simDrop(t0, t1);
  }

  /**
   * 脚が届かない時刻に骨盤を下げる量を先に計算し、前後へ広げてからぼかす。
   * その場その場で下げるとＶ字にガクンと動くので、沈む前から少しずつ下げ、なめらかに戻す。
   */
  private simDrop(t0: number, t1: number) {
    const m = Math.ceil((t1 - t0) * DROP_HZ) + 2;
    const raw = new Float32Array(m);
    const pose = new Pose();
    let fr: BodyFrame | undefined;
    for (let i = 0; i < m; i++) {
      const t = t0 + i / DROP_HZ;
      fr = this.frame(t, fr);
      raw[i] = this.placeFeet(t, fr, this.clipAt(t), pose);
    }
    // 前後 0.07 秒の最大値 → 0.035 秒のガウスでぼかす（必要な量より少なくならないよう、使うときは今の量と大きい方）
    const R = 4, G = 2;
    const mx = new Float32Array(m);
    for (let i = 0; i < m; i++) {
      let v = 0;
      for (let j = Math.max(0, i - R); j <= Math.min(m - 1, i + R); j++) v = Math.max(v, raw[j]);
      mx[i] = v;
    }
    const w: number[] = [];
    let sum = 0;
    for (let k = -3 * G; k <= 3 * G; k++) { const v = Math.exp(-0.5 * (k / G) ** 2); w.push(v); sum += v; }
    this.dropData = new Float32Array(m);
    for (let i = 0; i < m; i++) {
      let v = 0;
      for (let k = -3 * G; k <= 3 * G; k++) v += mx[Math.min(m - 1, Math.max(0, i + k))] * w[k + 3 * G];
      this.dropData[i] = v / sum;
    }
  }

  /** 跳ぶ直前ほど 0 に近づく重み（踏み切りの 0.1 秒前から）。着地の後は足が浮かないよう、すぐ下げる */
  private airFade(t: number) {
    let w = 1;
    for (const [a] of this.airIntervals) if (t < a) w = Math.min(w, smoothstep(0, 0.1, a - t));
    return w;
  }

  private smoothDropAt(t: number) {
    const n = this.dropData.length;
    if (n < 2) return 0;
    const f = (t - this.simT0) * DROP_HZ;
    if (f <= 0 || f >= n - 1) return 0;
    const i = Math.floor(f);
    return lerp(this.dropData[i], this.dropData[i + 1], f - i);
  }

  private desiredYaw(t: number, x: number, z: number, vx: number, vz: number, prev: number) {
    let key = this.face[0];
    for (const k of this.face) if (k.t <= t) key = k; else break;
    let yaw = prev;
    if (key.mode === 'travel') {
      if (vx * vx + vz * vz > 0.16) yaw = Math.atan2(vx, vz);
    } else if (key.mode === 'angle') {
      yaw = key.angle ?? 0;
    } else if (key.target) {
      const p = typeof key.target === 'function' ? key.target(t) : key.target;
      const dx = p[0] - x, dz = p[1] - z;
      if (dx * dx + dz * dz > 0.01) yaw = Math.atan2(dx, dz);
    }
    return { base: yaw, yaw: yaw + (key.offset ?? 0), omega: key.omega ?? 11 };
  }

  private simYaw(t0: number, n: number) {
    const pv = [0, 0, 0, 0];
    this.path.eval(t0, pv);
    let d = this.desiredYaw(t0, pv[0], pv[1], pv[2], pv[3], 0);
    let yaw = d.yaw, vel = 0;
    for (let i = 0; i < n; i++) {
      const t = t0 + i * DT;
      this.path.eval(t, pv);
      d = this.desiredYaw(t, pv[0], pv[1], pv[2], pv[3], d.base);
      const des = d.yaw;
      // 臨界減衰で目標の角度へ（角度の差は -π..π）
      const err = wrapAngle(des - yaw);
      const w = d.omega;
      const acc = w * w * err - 2 * w * vel;
      vel += acc * DT;
      vel = clamp(vel, -13, 13);
      yaw += vel * DT;
      this.yawData[i] = yaw;
    }
  }

  yawAt(t: number) {
    const f = clamp((t - this.simT0) * SIM_HZ, 0, this.yawData.length - 1.001);
    const i = Math.floor(f);
    return lerp(this.yawData[i], this.yawData[i + 1], f - i);
  }

  private inAir(t: number) {
    for (const [a, b] of this.airIntervals) if (t >= a && t < b) return true;
    return false;
  }
  private clipAt(t: number) {
    let found: Clip | null = null;
    for (const c of this.clips) if (t >= c.t0 && t < c.t1) found = c;
    return found;
  }

  /** 加速度（道筋の速度の差分） */
  private accel(t: number, out: number[]) {
    const a = this.path.eval(t - 0.04, [0, 0, 0, 0]);
    const b = this.path.eval(t + 0.04, [0, 0, 0, 0]);
    out[0] = (b[2] - a[2]) / 0.08;
    out[1] = (b[3] - a[3]) / 0.08;
    return out;
  }

  /** 足幅：前へ走るときは構えの幅を自動で狭める（横移動のときは保つ） */
  widthAt(t: number, pv?: number[]) {
    const v = pv ?? this.path.eval(t, [0, 0, 0, 0]);
    const speed = Math.hypot(v[2], v[3]);
    const yaw = this.yawAt(t);
    const lat = speed > 0.05 ? Math.abs((v[2] * Math.cos(yaw) - v[3] * Math.sin(yaw)) / speed) : 0;
    const w = this.width.eval(t);
    const run = smoothstep(1.3, 3.0, speed) * (1 - smoothstep(0.5, 0.85, lat));
    return lerp(w, Math.min(w, 0.11), run) * this.scale;
  }

  /** 接地点の予測：体の真下・左右に幅・加速と逆に少しずらす（切り返しの踏ん張り） */
  private plantAt(k: number, t: number, out: number[]) {
    const pv = this.path.eval(t, [0, 0, 0, 0]);
    const yaw = this.yawAt(t);
    const w = this.widthAt(t, pv);
    const lx = Math.cos(yaw), lz = -Math.sin(yaw);
    const acc = this.accel(t, [0, 0]);
    const ox = clamp(-acc[0] * 0.028, -0.2, 0.2), oz = clamp(-acc[1] * 0.028, -0.2, 0.2);
    const st = this.stagger.eval(t) * SIDE[k] * this.scale + this.sit.eval(t) * 0.44 * this.scale;
    out[0] = pv[0] + lx * SIDE[k] * w + ox + Math.sin(yaw) * st;
    out[1] = pv[1] + lz * SIDE[k] * w + oz + Math.cos(yaw) * st;
    out[2] = yaw + SIDE[k] * 0.12;
    return out;
  }

  private simGait(t0: number, n: number) {
    const st: Stance[][] = [[], []];
    // 途中で frame() を呼ぶので、作りかけの表を先に渡しておく
    this.stances = st;
    const pv = [0, 0, 0, 0];
    const tmp = [0, 0, 0];
    // 最初は両足で立つ
    for (const k of [LEFT, RIGHT]) {
      this.plantAt(k, t0, tmp);
      st[k].push({ t0: -1e9, t1: Infinity, x: tmp[0], z: tmp[1], yaw: tmp[2], fromAir: false });
    }
    let phase = 0.05; // 左の接地の始まり付近（両足接地）
    const offs = [0, 0.5];
    let wasAir = false;
    const planted = (k: number) => st[k][st[k].length - 1].t1 === Infinity;
    for (let i = 1; i < n; i++) {
      const t = t0 + i * DT;
      const air = this.inAir(t);
      if (air) {
        for (const k of [LEFT, RIGHT]) if (planted(k)) st[k][st[k].length - 1].t1 = t;
        wasAir = true;
        continue;
      }
      if (wasAir) {
        // 着地：両足を置く
        wasAir = false;
        const clip = this.clips.find((c) => (c.feet ? Math.abs(c.t1 - t) < 0.02 : c.air && Math.abs(c.air[1] - t) < 0.02));
        for (const k of [LEFT, RIGHT]) {
          if (clip?.feet) {
            const o = { pos: new THREE.Vector3(), q: new THREE.Quaternion() };
            const f = this.frame(t - 0.001);
            clip.feet(k, t - 0.001, f, o);
            _e.setFromQuaternion(o.q, 'YXZ');
            st[k].push({ t0: t, t1: Infinity, x: o.pos.x, z: o.pos.z, yaw: _e.y, fromAir: true });
          } else if (clip?.landing) {
            this.path.eval(t, pv);
            const yaw = this.yawAt(t);
            const [s, fwd] = clip.landing[k];
            st[k].push({
              t0: t, t1: Infinity,
              x: pv[0] + Math.cos(yaw) * s + Math.sin(yaw) * fwd,
              z: pv[1] - Math.sin(yaw) * s + Math.cos(yaw) * fwd,
              yaw: yaw + SIDE[k] * 0.12, fromAir: true,
            });
          } else {
            this.plantAt(k, t, tmp);
            st[k].push({ t0: t, t1: Infinity, x: tmp[0], z: tmp[1], yaw: tmp[2], fromAir: true });
          }
        }
        phase = 0.05;
        continue;
      }
      this.path.eval(t, pv);
      const speed = Math.hypot(pv[2], pv[3]);
      const yaw = this.yawAt(t);
      const lat = speed > 0.05 ? Math.abs((pv[2] * Math.cos(yaw) - pv[3] * Math.sin(yaw)) / speed) : 0;
      const w = this.widthAt(t, pv);
      let stride = clamp(0.95 + 0.4 * speed, 1.0, 3.3) * this.scale;
      // 横移動では足が交差しないように歩幅を制限
      const latMax = Math.max(0.5, 2 * (2 * w - 0.16));
      stride = lerp(stride, Math.min(stride, latMax), smoothstep(0.4, 0.85, lat));
      let f = speed > 0.18 ? speed / stride : 0;
      // 着いている時間の割合：歩きは 6 割、走りは 4 割弱。直し以降は、走り出す速さ（秒速 2m 前後）で走りの足運びへ移る
      const duty = t >= this.simFixFrom
        ? lerp(0.62, 0.36, smoothstep(1.4, 3.2, speed))
        : lerp(0.62, 0.36, smoothstep(1.6, 5.5, speed));
      // 止まっているとき：足が理想の位置からずれたら直しに踏む
      if (f === 0) {
        let need = false;
        for (const k of [LEFT, RIGHT]) {
          if (!planted(k)) { need = true; continue; }
          const s = st[k][st[k].length - 1];
          const lx = Math.cos(yaw), lz = -Math.sin(yaw);
          const sg = this.stagger.eval(t) * SIDE[k] * this.scale + this.sit.eval(t) * 0.44 * this.scale;
          const dx = s.x - (pv[0] + lx * SIDE[k] * w + Math.sin(yaw) * sg), dz = s.z - (pv[1] + lz * SIDE[k] * w + Math.cos(yaw) * sg);
          if (Math.hypot(dx, dz) > 0.2 * this.scale) need = true;
          if (Math.abs(wrapAngle(s.yaw - SIDE[k] * 0.12 - yaw)) > 0.65) need = true;
        }
        if (need) f = 1.7;
      }
      // 接地した足が体から離れすぎたら、歩調を速めて早く離す（取り残されて大股開きにならないように）
      for (const k of [LEFT, RIGHT]) {
        if (!planted(k)) continue;
        const s = st[k][st[k].length - 1];
        const lx = Math.cos(yaw), lz = -Math.sin(yaw);
        const d = Math.hypot(s.x - (pv[0] + lx * SIDE[k] * w), s.z - (pv[1] + lz * SIDE[k] * w));
        const lim = 0.48 * this.scale;
        if (d > lim) f = Math.max(f, 2.0 + (d - lim) * 8);
      }
      // 片足踏み切り：踏み切りの足の接地が、ちょうど踏み切りの時刻に終わるよう歩調を合わせる
      for (const c of this.clips) {
        if (c.takeoffFoot === undefined || !c.air) continue;
        const ta = c.air[0];
        if (t < ta - 0.85 || t >= ta) continue;
        // 直し以降：踏み切りの直前は合わせ込まない（残り時間で割ると歩調が極端に速くなり、一瞬だけの偽の一歩ができる）
        if (t >= this.simFixFrom && ta - t < 0.06) continue;
        const k = c.takeoffFoot;
        const cur = (phase + offs[k]) % 1;
        let need = duty - cur;
        if (need < 0) need += 1;
        const nat = Math.max(f, 1.2);
        let best = need, bestErr = Infinity;
        for (let m = 0; m < 4; m++) {
          const cand = need + m;
          const err = Math.abs(cand / (ta - t) - nat);
          if (err < bestErr) { bestErr = err; best = cand; }
        }
        f = best / (ta - t);
        if (t >= this.simFixFrom) f = Math.min(f, 3.5);
      }
      const nphase = phase + f * DT;
      for (const k of [LEFT, RIGHT]) {
        const a = phase + offs[k], b = nphase + offs[k];
        const crossLift = Math.floor(a - duty) !== Math.floor(b - duty);
        const crossLand = Math.floor(a) !== Math.floor(b);
        if (crossLift && planted(k)) st[k][st[k].length - 1].t1 = t;
        if (crossLand && !planted(k)) {
          // 接地の真ん中で腰が足の上に来る位置へ。ただし速いときは前へ出しすぎない
          const half = f > 0 ? (duty / f) * 0.5 : 0.15;
          // 直しは、効き始めの時刻より後に地面を離れた足から（その前に振り出した足の行き先は変えない）
          const liftT = st[k][st[k].length - 1].t1;
          const cap = liftT >= this.simFixFrom ? (AHEAD_MAX * this.scale) / Math.max(0.1, speed) : Infinity;
          this.plantAt(k, t + Math.min(0.3, half, cap), tmp);
          st[k].push({ t0: t, t1: Infinity, x: tmp[0], z: tmp[1], yaw: tmp[2], fromAir: false });
        }
      }
      phase = nphase;
    }
    this.stances = st;
  }

  // ---------------------------------------------------------------- 足

  private findStance(k: number, t: number) {
    const list = this.stances[k];
    let lo = 0, hi = list.length - 1;
    // t0 <= t の最後
    if (t < list[0].t0) return 0;
    while (lo < hi) {
      const m = (lo + hi + 1) >> 1;
      if (list[m].t0 <= t) lo = m; else hi = m - 1;
    }
    return lo;
  }

  /** 足首の位置と足の回転（クリップの上書きを除く） */
  gaitFoot(k: number, t: number, f: BodyFrame, pos: THREE.Vector3, q: THREE.Quaternion) {
    const list = this.stances[k];
    const i = this.findStance(k, t);
    const s = list[i];
    const S = this.scale;
    const ankleH = DIM.ankleH * S;
    if (t < s.t1) {
      // 接地中。離れる直前はかかとを上げる（靴底の先を軸に回すので、先は床に沈まない）
      let pitch = 0;
      if (s.t1 !== Infinity) {
        const lift = clamp((t - (s.t1 - 0.11)) / 0.11, 0, 1);
        pitch = lift * lift * TOE_OFF_PITCH;
      }
      toePivot(s.x, s.z, s.yaw, pitch, S, pos);
      yawQuat(q, s.yaw);
      q.multiply(_q2.setFromAxisAngle(AX, pitch));
      return;
    }
    // 振り出し中
    const nxt = list[i + 1];
    const t1 = nxt ? nxt.t0 : s.t1 + 0.3;
    const u = clamp((t - s.t1) / Math.max(0.05, t1 - s.t1), 0, 1);
    // 振り出しは、かかとを上げ切った接地の最後の姿勢から始める（切り替わりで足首が飛ばないように）
    const start = toePivot(s.x, s.z, s.yaw, TOE_OFF_PITCH, S, _start);
    const ax = start.x, az = start.z, ay = start.y;
    const bx = nxt ? nxt.x : s.x, bz = nxt ? nxt.z : s.z;
    const airborne = this.inAir((s.t1 + t1) / 2) || this.inAir(t);
    const e = u * u * (3 - 2 * u);
    const dur = Math.max(0.05, t1 - s.t1);
    const v = Math.hypot(bx - ax, bz - az) / dur;
    const H = clamp(0.045 + 0.042 * v, 0.045, 0.3) * S;
    const yawA = s.yaw, yawB = nxt ? nxt.yaw : s.yaw;
    const yaw = yawA + wrapAngle(yawB - yawA) * e;
    if (airborne) {
      // 空中：踏み切りの位置 → 体の下（クリップ指定） → 着地の位置
      const c = this.clips.find((c) => c.air && t >= c.air[0] - 0.3 && t <= c.air[1] + 0.05) ?? null;
      const local = c?.airFoot ? c.airFoot(k, t, f) : [SIDE[k] * 0.12, -(LEG * 0.9) * S, 0.06];
      _v.set(local[0], local[1], local[2]).applyQuaternion(f.pelvisQ).add(f.pelvis);
      _v.y = Math.max(_v.y, ankleH);
      const ta = c?.air ? c.air[0] : s.t1, tl = c?.air ? c.air[1] : t1;
      const wa = smoothstep(s.t1, Math.max(s.t1 + 0.12, ta + 0.08), t);
      const wl = smoothstep(tl - 0.16, tl, t);
      pos.set(lerp(ax, _v.x, wa), lerp(ay, _v.y, wa), lerp(az, _v.z, wa));
      pos.set(lerp(pos.x, bx, wl), lerp(pos.y, ankleH, wl), lerp(pos.z, bz, wl));
      const pitch = lerp(TOE_OFF_PITCH, 0.15, wa) * (1 - wl);
      yawQuat(q, lerp(yaw, f.yaw + SIDE[k] * 0.1, wa * (1 - wl)));
      q.multiply(_q2.setFromAxisAngle(AX, pitch));
      return;
    }
    // 速いときはかかとが後ろへ跳ね上がる
    const peak = Math.pow(u, lerp(1, 0.65, clamp((v - 2) / 4, 0, 1)));
    const h = H * Math.sin(Math.PI * peak);
    pos.set(lerp(ax, bx, e), lerp(ay, ankleH, smoothstep(0, 0.5, u)) + h, lerp(az, bz, e));
    const pitch = lerp(TOE_OFF_PITCH, -0.12 * (1 - clamp(v / 4, 0, 1)), smoothstep(0, 0.85, u));
    yawQuat(q, yaw);
    q.multiply(_q2.setFromAxisAngle(AX, pitch));
  }

  private gaitPlanted(k: number, t: number) {
    const s = this.stances[k][this.findStance(k, t)];
    return t >= s.t0 && t < s.t1;
  }

  /** 接地の進み具合（0〜1、接地していなければ -1） */
  private _fa = [0, 0];
  private _fb = [0, 0];
  /** 足の水平位置（振り出し中は前の接地点から次の接地点へ。途切れない） */
  private footXZ(k: number, t: number, out: number[]) {
    const list = this.stances[k];
    const i = this.findStance(k, t);
    const s = list[i];
    const nxt = list[i + 1];
    if (t < s.t1 || !nxt) { out[0] = s.x; out[1] = s.z; return out; }
    const u = clamp((t - s.t1) / Math.max(0.05, nxt.t0 - s.t1), 0, 1);
    const e = u * u * (3 - 2 * u);
    out[0] = lerp(s.x, nxt.x, e);
    out[1] = lerp(s.z, nxt.z, e);
    return out;
  }

  /** 走りで両足が浮いている間の進み具合（0〜1）。どちらかが着いていれば -1 */
  private flightProgress(t: number) {
    let lift = -Infinity, land = Infinity;
    for (const k of [LEFT, RIGHT]) {
      const list = this.stances[k];
      const i = this.findStance(k, t);
      const s = list[i];
      if (t >= s.t0 && t < s.t1) return -1;
      lift = Math.max(lift, s.t1);
      const nx = list[i + 1];
      land = Math.min(land, nx ? nx.t0 : Infinity);
    }
    if (!Number.isFinite(lift) || !Number.isFinite(land) || land <= lift) return -1;
    return clamp((t - lift) / (land - lift), 0, 1);
  }

  private stanceProgress(k: number, t: number) {
    const s = this.stances[k][this.findStance(k, t)];
    if (!(t >= s.t0 && t < s.t1)) return -1;
    if (s.t1 === Infinity) return -2;
    const t0 = s.tp ?? s.t0;
    return (t - t0) / (s.t1 - t0);
  }

  // ---------------------------------------------------------------- 体の基準枠

  private _pv = [0, 0, 0, 0];
  private _acc = [0, 0];

  /** 手足を除く体の位置と向き（ボールの基準にも使う） */
  frame(t: number, out?: BodyFrame): BodyFrame {
    const f: BodyFrame = out ?? {
      t, x: 0, z: 0, vx: 0, vz: 0, ax: 0, az: 0, speed: 0, yaw: 0, crouch: 0, width: 0,
      pelvis: new THREE.Vector3(), pelvisQ: new THREE.Quaternion(), waist: new THREE.Vector3(),
      chestQ: new THREE.Quaternion(), forward: new THREE.Vector3(), left: new THREE.Vector3(), stride: 0, airborne: false,
    };
    const S = this.scale;
    f.t = t;
    const pv = this.path.eval(t, this._pv);
    f.x = pv[0]; f.z = pv[1]; f.vx = pv[2]; f.vz = pv[3];
    this.accel(t, this._acc);
    f.ax = this._acc[0]; f.az = this._acc[1];
    f.speed = Math.hypot(f.vx, f.vz);
    f.yaw = this.yawAt(t);
    f.crouch = this.crouch.eval(t);
    f.width = this.width.eval(t);
    f.forward.set(Math.sin(f.yaw), 0, Math.cos(f.yaw));
    f.left.set(Math.cos(f.yaw), 0, -Math.sin(f.yaw));
    f.airborne = this.inAir(t);

    // 足の前後差（腕振り・腰のひねり）
    const pl = this.stanceProgress(LEFT, t), pr = this.stanceProgress(RIGHT, t);
    const sL = this.stances[LEFT][this.findStance(LEFT, t)], sR = this.stances[RIGHT][this.findStance(RIGHT, t)];
    let strideRaw = ((sL.x - sR.x) * f.forward.x + (sL.z - sR.z) * f.forward.z);
    // 直し以降：振り出し中の足も途中の位置で測る（着地の瞬間に値が飛んで、胸のひねり・腕振り・頭が跳ねないように）
    const wS = this.fixW(t, 0.3);
    if (wS > 0) {
      const a = this.footXZ(LEFT, t, this._fa), b = this.footXZ(RIGHT, t, this._fb);
      strideRaw = lerp(strideRaw, (a[0] - b[0]) * f.forward.x + (a[1] - b[1]) * f.forward.z, wS);
    }
    // 振り出し中の足の位置は使わず、接地点の差で近似し、速さで重みをつける
    const run = smoothstep(0.3, 2.5, f.speed);
    f.stride = clamp(strideRaw / Math.max(0.4, 0.35 + f.speed * 0.25), -1, 1) * run;

    // 上下動：走りは接地の真ん中で沈み、宙に浮く間は上がる。歩きは接地の真ん中で高い。
    let bob = 0;
    const walk = 1 - smoothstep(1.6, 2.8, f.speed);
    const runAmp = 0.045 * smoothstep(2, 5, f.speed);
    const wa = 0.022 * smoothstep(0.3, 1.2, f.speed) * walk;
    for (const p of [pl, pr]) {
      if (p >= 0) {
        bob -= runAmp * Math.sin(Math.PI * p);
        bob += wa * Math.sin(Math.PI * p) - wa * 0.5;
      }
    }
    if (pl < 0 && pr < 0 && !f.airborne) bob += runAmp * 0.6;
    // 直し以降：足が離れる・着く瞬間に段差が出ない形（接地の始めと終わりで 0 になる山、宙の間も山形）
    const wFix = this.fixW(t, 0.3);
    if (wFix > 0) {
      let bob2 = -wa * 0.5;
      for (const p of [pl, pr]) {
        if (p >= 0) {
          const sn = Math.sin(Math.PI * p);
          bob2 += -runAmp * sn + wa * sn * sn;
        }
      }
      if (pl < 0 && pr < 0 && !f.airborne) {
        const q = this.flightProgress(t);
        bob2 += runAmp * 0.6 * (q >= 0 ? Math.sin(Math.PI * q) : 1);
      }
      bob = lerp(bob, bob2, wFix);
    }

    const lean = this.lean.eval(t);
    const crouch = f.crouch * lerp(1, 0.55, smoothstep(2.2, 4.5, f.speed));
    f.width = this.widthAt(t, pv) / S;
    // 走るときは膝を少し曲げて腰を低く（脚が前後へ届く範囲が広がる）
    const runLower = 0.06 * smoothstep(1.8, 3.6, f.speed) * this.fixW(t, 0.3);
    let pelvisY = STAND_PELVIS * S - crouch * 0.4 * S + bob * S - runLower * S;
    if (this.seatY !== undefined) pelvisY = lerp(pelvisY, this.seatY, this.sit.eval(t));
    // 呼吸と小さな重心の揺れ（止まっている人も生きて見えるように）
    const still = 1 - smoothstep(0.2, 1.0, f.speed);
    pelvisY += Math.sin(t * 2.2 + this.phase) * 0.006 * S;
    // 前後の加速による傾き、曲がるときの内傾
    const aF = f.ax * f.forward.x + f.az * f.forward.z;
    const aL = f.ax * f.left.x + f.az * f.left.z;
    const pitch = clamp(0.05 + crouch * 0.72 + f.speed * 0.04 + (aF / G) * 0.55 + lean, -0.6, 1.3);
    const roll = clamp((aL / G) * 0.6, -0.35, 0.35);
    const twist = -f.stride * 0.22 * this.energy;
    f.pelvis.set(f.x, pelvisY, f.z);
    f.pelvis.addScaledVector(f.left, Math.sin(t * 0.9 + this.phase) * 0.018 * still * S);
    // しゃがむと腰が後ろへ
    f.pelvis.addScaledVector(f.forward, -crouch * 0.2 * S);
    yawQuat(f.pelvisQ, f.yaw + twist);
    f.pelvisQ.multiply(_q.setFromAxisAngle(AX, pitch * 0.45)).multiply(_q2.setFromAxisAngle(AZ, -roll * 0.5));
    yawQuat(f.chestQ, f.yaw - twist * 0.9);
    f.chestQ.multiply(_q.setFromAxisAngle(AX, pitch)).multiply(_q2.setFromAxisAngle(AZ, -roll));

    const c = this.clipAt(t);
    if (c?.body) c.body(t, f, this);

    f.waist.set(0, DIM.waistUp * S, 0).applyQuaternion(f.pelvisQ).add(f.pelvis);
    return f;
  }

  // ---------------------------------------------------------------- 姿勢の解決

  private armModeTarget(mode: ArmMode, k: number, t: number, f: BodyFrame, pose: Pose, out: HandTarget) {
    const s = SIDE[k];
    const S = this.scale;
    const sh = _w.set(s * DIM.shoulderW, DIM.shoulderY, -0.01).multiplyScalar(S);
    let x = 0, y = 0, z = 0;
    let pole: [number, number, number] = [s * 0.6, -0.3, -0.8];
    let palm: [number, number, number] = [-s, 0, 0];
    const E = this.energy;
    const jig = (a: number, ph: number) => Math.sin(t * 5.3 * E + ph + k * 2.1) * a;
    switch (mode) {
      case 'swing': {
        const run = smoothstep(0.4, 3.5, f.speed);
        const a = -s * f.stride * lerp(0.35, 0.72, run) * E + 0.06;
        const bend = lerp(0.3, 1.35, run);
        const u = DIM.upperArm * S, l = DIM.foreArm * S;
        x = sh.x + s * 0.06; y = sh.y - Math.cos(a) * u - Math.cos(a + bend) * l; z = sh.z + Math.sin(a) * u + Math.sin(a + bend) * l;
        pole = [s * 0.25, -0.2, -1];
        palm = [-s, 0, 0];
        break;
      }
      case 'down': x = s * 0.24; y = -0.12; z = 0.04; pole = [s * 0.3, 0, -1]; break;
      case 'ready': x = s * 0.2; y = 0.24 + jig(0.02, 0); z = 0.32; pole = [s * 1, -0.6, -0.2]; palm = [0, 0, 1]; break;
      case 'catch': x = s * 0.13; y = 0.3; z = 0.5; pole = [s * 1, -0.8, 0]; palm = [-s * 0.4, 0, 1]; break;
      case 'defend': x = s * 0.56; y = 0.18 + jig(0.05, 0); z = 0.22 + jig(0.04, 1); pole = [s * 0.4, -1, -0.3]; palm = [0, 0, 1]; break;
      case 'defendHighL':
      case 'defendHighR': {
        const high = (mode === 'defendHighL') === (k === LEFT);
        if (high) { x = s * 0.3; y = 0.72 + jig(0.04, 0); z = 0.28; pole = [s * 1, -0.3, 0]; palm = [0, 0, 1]; }
        else { x = s * 0.5; y = 0.08 + jig(0.05, 2); z = 0.3; pole = [s * 0.4, -1, -0.2]; palm = [0, -0.3, 1]; }
        break;
      }
      case 'screen': x = -s * 0.07; y = 0.12; z = 0.2; pole = [s * 1, -0.5, 0]; palm = [0, 0, -1]; break;
      case 'boxout': x = s * 0.55; y = 0.34; z = 0.0; pole = [s * 0.5, -1, -0.4]; palm = [0, 0, -1]; break;
      case 'rebound': x = s * 0.2; y = 0.95; z = 0.25; pole = [s * 1, 0, 0]; palm = [-s, 0, 0.3]; break;
      case 'reach': x = s * 0.15; y = 0.98; z = 0.2; pole = [s * 1, -0.2, -0.2]; palm = [0, 0, 1]; break;
      case 'hips': x = s * 0.17; y = 0.0; z = 0.05; pole = [s * 1, 0, -0.6]; palm = [-s, 0, 0]; break;
      case 'celebrate': x = s * 0.45; y = 0.88 + jig(0.04, 0); z = 0.08; pole = [s * 1, -0.3, 0]; palm = [-s * 0.3, 0, 1]; break;
      case 'cheer': {
        const b = Math.sin(t * 9 + k * 1.3) * 0.5 + 0.5;
        x = s * lerp(0.3, 0.42, b); y = lerp(0.62, 0.95, b); z = 0.15; pole = [s * 1, -0.2, 0]; palm = [-s * 0.3, 0, 1];
        break;
      }
      case 'flex': x = s * 0.48; y = 0.42; z = 0.1; pole = [s * 1, -1, 0]; palm = [-s, 0, 0.3]; break;
      case 'shrug': x = s * 0.35; y = 0.05; z = 0.25; pole = [s * 1, -1, 0]; palm = [0, 1, 0.2]; break;
      case 'headHands': x = s * 0.15; y = 0.8; z = 0.06; pole = [s * 1, 0.4, 0.2]; palm = [-s, -0.6, 0]; break;
      case 'clap': {
        const b = Math.max(0, Math.sin(t * 13 + this.name.length));
        x = s * lerp(0.02, 0.18, 1 - b); y = 0.3; z = 0.34; pole = [s * 1, -1, 0]; palm = [-s, 0, 0];
        break;
      }
      case 'callL':
      case 'callR': {
        const up = (mode === 'callL') === (k === LEFT);
        if (up) { x = s * 0.28; y = 0.88; z = 0.2; pole = [s * 1, -0.3, 0]; palm = [0, 0, 1]; }
        else { x = s * 0.25; y = -0.1; z = 0.08; pole = [s * 0.3, 0, -1]; }
        break;
      }
      case 'point': {
        if (k === RIGHT) { x = s * 0.25; y = 0.5; z = 0.6; pole = [s * 1, -0.5, 0]; palm = [-s, -0.4, 0]; }
        else { x = s * 0.25; y = -0.1; z = 0.08; pole = [s * 0.3, 0, -1]; }
        break;
      }
      case 'fan': {
        const b = Math.sin(t * 7 + this.name.length * 0.7);
        if (k === RIGHT) { x = s * 0.1 + b * 0.04; y = 0.42; z = 0.32; pole = [s * 1, -1, 0]; palm = [0, 0, -1]; }
        else { x = s * 0.2; y = -0.08; z = 0.2; pole = [s * 0.4, -0.5, -0.5]; }
        break;
      }
      case 'knees': {
        // 膝の少し上に手をつく
        const kn = pose.knee[k];
        _v.copy(kn).addScaledVector(f.forward, 0.02).add(_w.set(0, 0.06, 0));
        out.wrist.copy(_v);
        out.palm.set(0, -1, 0);
        out.fingers.copy(f.forward);
        out.pole = new THREE.Vector3().copy(f.left).multiplyScalar(s).add(_w.set(0, 0.3, 0));
        return;
      }
      case 'floorBack': {
        // 尻もち：手を後ろの床につく
        _v.set(f.pelvis.x, 0.05 * S, f.pelvis.z).addScaledVector(f.forward, -0.28 * S).addScaledVector(f.left, s * 0.32 * S);
        out.wrist.copy(_v).add(_w.set(0, 0.06, 0));
        out.palm.set(0, -1, 0);
        out.fingers.copy(f.forward).multiplyScalar(-1);
        out.pole = new THREE.Vector3().copy(f.forward).multiplyScalar(-1).addScaledVector(f.left, s);
        return;
      }
      case 'chestBump': x = s * 0.38; y = 0.2; z = -0.38; pole = [s * 0.6, -0.4, -1]; palm = [0, 0, -1]; break;
    }
    _v.set(x * S, y * S, z * S).applyQuaternion(f.chestQ).add(f.waist);
    out.wrist.copy(_v);
    out.palm.set(palm[0], palm[1], palm[2]).applyQuaternion(f.chestQ).normalize();
    out.fingers.set(0, 0, 0);
    out.pole = (out.pole ?? new THREE.Vector3()).set(pole[0], pole[1], pole[2]).applyQuaternion(f.chestQ);
  }

  private armTarget(k: number, t: number, f: BodyFrame, pose: Pose, out: HandTarget) {
    // 型の切り替えを混ぜる
    let i = -1;
    for (let j = 0; j < this.arms.length; j++) if (this.arms[j].t <= t) i = j;
    const cur = this.arms[Math.max(0, i)];
    const blend = cur.blend ?? 0.25;
    const w = i <= 0 ? 1 : smoothstep(cur.t, cur.t + blend, t);
    this.armModeTarget(cur.mode, k, t, f, pose, out);
    if (w < 1 && i > 0) {
      const tmp: HandTarget = { w: 1, wrist: new THREE.Vector3(), palm: new THREE.Vector3(), fingers: new THREE.Vector3(), pole: new THREE.Vector3() };
      this.armModeTarget(this.arms[i - 1].mode, k, t, f, pose, tmp);
      out.wrist.lerpVectors(tmp.wrist, out.wrist, w);
      out.palm.lerpVectors(tmp.palm, out.palm, w).normalize();
      if (out.pole && tmp.pole) out.pole.lerpVectors(tmp.pole, out.pole, w);
    }
  }

  /** 前の見る相手（prev）と今の見る相手（cur）。戻り値は今の相手の重み（切り替えの途中なら 1 未満） */
  private lookParts(t: number, prev: THREE.Vector3, cur: THREE.Vector3) {
    let i = -1;
    for (let j = 0; j < this.look.length; j++) if (this.look[j].t <= t) i = j;
    const get = (k: LookKey, o: THREE.Vector3) => {
      if (k.target === 'ball') return this.ballProvider ? o.copy(this.ballProvider(t)) : o.set(0, 3, 0);
      if (typeof k.target === 'function') return o.copy(k.target(t));
      return o.copy(k.target);
    };
    const c = this.look[Math.max(0, i)];
    get(c, cur);
    if (i <= 0) return 1;
    const w = smoothstep(c.t, c.t + (c.blend ?? 0.3), t);
    if (w < 1) get(this.look[i - 1], prev);
    return w;
  }

  private lookTarget(t: number, out: THREE.Vector3) {
    let i = -1;
    for (let j = 0; j < this.look.length; j++) if (this.look[j].t <= t) i = j;
    const get = (k: LookKey, o: THREE.Vector3) => {
      if (k.target === 'ball') return this.ballProvider ? o.copy(this.ballProvider(t)) : o.set(0, 3, 0);
      if (typeof k.target === 'function') return o.copy(k.target(t));
      return o.copy(k.target);
    };
    const cur = this.look[Math.max(0, i)];
    get(cur, out);
    if (i > 0) {
      const w = smoothstep(cur.t, cur.t + (cur.blend ?? 0.3), t);
      if (w < 1) {
        const prev = get(this.look[i - 1], new THREE.Vector3());
        out.lerpVectors(prev, out, w);
      }
    }
    return out;
  }

  private _ht: HandTarget = { w: 0, wrist: new THREE.Vector3(), palm: new THREE.Vector3(), fingers: new THREE.Vector3(), pole: new THREE.Vector3() };
  private _hb: HandTarget = { w: 0, wrist: new THREE.Vector3(), palm: new THREE.Vector3(), fingers: new THREE.Vector3(), pole: new THREE.Vector3() };
  private _f?: BodyFrame;
  private _ha = [0, 0];
  private _hb2 = [0, 0];

  /** 時刻 t の全身の姿勢 */
  /**
   * 足首を置き（pose.ankle・footQ・hip）、脚が届かないときに骨盤を下げる量を返す（空中は 0）。
   * 下げるのは、地面に着いている足のため。振り出し中の足は fitSwingFeet で体へ引き寄せる
   */
  private placeFeet(t: number, f: BodyFrame, clip: Clip | null, pose: Pose) {
    const S = this.scale;
    for (const k of [LEFT, RIGHT]) {
      if (clip?.feet) {
        clip.feet(k, t, f, { pos: pose.ankle[k], q: pose.footQ[k] });
      } else {
        this.gaitFoot(k, t, f, pose.ankle[k], pose.footQ[k]);
      }
      keepSoleAboveGround(pose.ankle[k], pose.footQ[k], S);
      pose.hip[k].set(SIDE[k] * DIM.hipW * S, -DIM.hipDown * S, 0).applyQuaternion(f.pelvisQ).add(f.pelvis);
    }
    if (f.airborne) return 0;
    const reach = LEG * S * 0.995;
    let drop = 0;
    for (const k of [LEFT, RIGHT]) {
      if (!clip?.feet && this.fixOn(t) && !this.gaitPlanted(k, t)) continue;
      const d = pose.hip[k].distanceTo(pose.ankle[k]);
      if (d > reach) {
        const h = pose.hip[k].y - pose.ankle[k].y;
        const horiz = Math.hypot(pose.hip[k].x - pose.ankle[k].x, pose.hip[k].z - pose.ankle[k].z);
        const maxH = Math.sqrt(Math.max(0, reach * reach - horiz * horiz));
        drop = Math.max(drop, h - maxH);
      }
    }
    return Math.min(drop, 0.25 * S);
  }

  /** 振り出し中の足が脚の長さより遠いときは、膝を畳んで体へ引き寄せる（腰を下げずに） */
  private fitSwingFeet(t: number, clip: Clip | null, pose: Pose) {
    if (clip?.feet || !this.fixOn(t)) return;
    const S = this.scale;
    const reach = LEG * S * 0.99;
    for (const k of [LEFT, RIGHT]) {
      if (this.gaitPlanted(k, t)) continue;
      const d = pose.hip[k].distanceTo(pose.ankle[k]);
      if (d > reach) {
        pose.ankle[k].sub(pose.hip[k]).multiplyScalar(reach / d).add(pose.hip[k]);
        keepSoleAboveGround(pose.ankle[k], pose.footQ[k], S);
      }
    }
  }

  solve(t: number, pose: Pose): Pose {
    const S = this.scale;
    const f = this.frame(t, this._f);
    this._f = f;
    const clip = this.clipAt(t);
    pose.forward.copy(f.forward);
    faceAt(this.expr, t, this.phase, pose.face);
    pose.pelvis.copy(f.pelvis);
    pose.pelvisQ.copy(f.pelvisQ);
    pose.waist.copy(f.waist);
    pose.chestQ.copy(f.chestQ);

    // 足と、届かない足のために骨盤を下げる量（前後となめらかにつないだ量と、今必要な量の大きい方）
    let drop = this.placeFeet(t, f, clip, pose);
    if (!f.airborne) {
      const w = this.fixW(t, 0.2);
      drop = Math.min(0.25 * S, drop + w * Math.max(0, this.smoothDropAt(t) - drop));
      // 跳ぶ直前・着地の直後は、下げる量を 0 へなめらかに寄せる（空中では下げないので、境目で跳ねないように）
      if (this.fixOn(t)) drop *= this.airFade(t);
    }
    if (drop > 0) {
      pose.pelvis.y -= drop;
      pose.waist.y -= drop;
      for (const k of [LEFT, RIGHT]) pose.hip[k].y -= drop;
    }
    this.fitSwingFeet(t, clip, pose);
    for (const k of [LEFT, RIGHT]) {
      const footFwd = _v.set(0, 0, 1).applyQuaternion(pose.footQ[k]);
      footFwd.y = 0;
      const pole = clip?.kneePole?.(k, t, f) ?? _w.copy(footFwd).normalize().addScaledVector(f.forward, 0.6).addScaledVector(f.left, SIDE[k] * 0.12);
      solveTwoBone(pose.hip[k], pose.ankle[k], DIM.thigh * S, DIM.shin * S, pole, pose.knee[k], pose.ankle[k]);
    }

    // 首と頭
    pose.neck.set(0, (DIM.torso - 0.03) * S, -0.01 * S).applyQuaternion(pose.chestQ).add(pose.waist);
    _e.setFromQuaternion(pose.chestQ, 'YXZ');
    const chestYaw = _e.y;
    const fixed = this.fixOn(t);
    /** 見る相手への首の向き（胸に対する左右、上下） */
    const headAngles = (look: THREE.Vector3, out: number[]) => {
      const dx = look.x - pose.neck.x, dy = look.y - (pose.neck.y + 0.15 * S), dz = look.z - pose.neck.z;
      const raw = wrapAngle(Math.atan2(dx, dz) - chestYaw);
      let rel = clamp(raw, -1.35, 1.35);
      // 直し以降：見たい物が背中側へ回ったら、首を少しずつ正面へ戻す（真後ろを横切った瞬間に左右が入れ替わって跳ねないように）
      if (fixed) rel *= 1 - smoothstep(2.3, Math.PI, Math.abs(raw));
      out[0] = rel;
      out[1] = clamp(-Math.atan2(dy, Math.hypot(dx, dz)), -0.6, 0.75);
      return out;
    };
    const ha = this._ha;
    if (fixed) {
      // 直し以降：見る相手を切り替えるときは、相手の位置ではなく首の角度を混ぜる（間の点が頭の近くを通ると首が急に回るため）
      const w = this.lookParts(t, _w, _v);
      headAngles(_v, ha);
      if (w < 1) {
        const hb = headAngles(_w, this._hb2);
        ha[0] = lerp(hb[0], ha[0], w);
        ha[1] = lerp(hb[1], ha[1], w);
      }
    } else headAngles(this.lookTarget(t, _v), ha);
    const hy = chestYaw + ha[0];
    const hp = ha[1];
    _e.set(hp, hy, 0, 'YXZ');
    pose.headQ.setFromEuler(_e);
    pose.head.set(0, (DIM.neck + DIM.headR * 0.95) * S, 0.012 * S).applyQuaternion(pose.headQ).add(pose.neck);

    // 腕
    for (const k of [LEFT, RIGHT]) {
      pose.shoulder[k].set(SIDE[k] * DIM.shoulderW * S, DIM.shoulderY * S, -0.01 * S).applyQuaternion(pose.chestQ).add(pose.waist);
      const tgt = this._ht;
      tgt.fingers.set(0, 0, 0);
      this.armTarget(k, t, f, pose, tgt);
      let wb = 0;
      if (clip?.arms) {
        wb = clip.arms(k, t, f, this._hb);
        if (wb > 0) {
          tgt.wrist.lerp(this._hb.wrist, wb);
          tgt.palm.lerp(this._hb.palm, wb).normalize();
          tgt.fingers.lerp(this._hb.fingers, wb);
          if (this._hb.pole && tgt.pole) tgt.pole.lerp(this._hb.pole, wb);
        }
      }
      if (this.handProvider) {
        const w = this.handProvider(t, k, f, this._hb);
        if (w > 0) {
          tgt.wrist.lerp(this._hb.wrist, w);
          tgt.palm.lerp(this._hb.palm, w).normalize();
          if (w > 0.5 || tgt.fingers.lengthSq() < 1e-6) tgt.fingers.copy(this._hb.fingers);
          if (this._hb.pole && tgt.pole) tgt.pole.lerp(this._hb.pole, w);
        }
      }
      solveTwoBone(pose.shoulder[k], tgt.wrist, DIM.upperArm * S, DIM.foreArm * S, tgt.pole ?? _w.set(0, -1, -1), pose.elbow[k], pose.wrist[k]);
      // 手の向き：指は前腕の延長（指定があればそちらへ）、手のひらは palm へ
      const fore = _w.subVectors(pose.wrist[k], pose.elbow[k]).normalize();
      const fing = tgt.fingers.lengthSq() > 1e-6 ? _v.copy(tgt.fingers).normalize().lerp(fore, 0.35).normalize() : _v.copy(fore);
      const palm = tgt.palm;
      // y = 指, z = 手のひら
      const zAxis = palm.clone().addScaledVector(fing, -palm.dot(fing));
      if (zAxis.lengthSq() < 1e-6) zAxis.set(0, 0, 1);
      zAxis.normalize();
      const xAxis = new THREE.Vector3().crossVectors(fing, zAxis);
      const m = new THREE.Matrix4().makeBasis(xAxis, fing, zAxis);
      pose.handQ[k].setFromRotationMatrix(m);
    }
    return pose;
  }

  /** 効果音用：足が地面に着いた時刻・位置（fromAir は跳んだ後の着地） */
  footfalls(t0: number, t1: number) {
    const out: { t: number; k: number; x: number; z: number; fromAir: boolean }[] = [];
    for (const k of [LEFT, RIGHT]) {
      for (const s of this.stances[k]) if (s.t0 >= t0 && s.t0 < t1) out.push({ t: s.t0, k, x: s.x, z: s.z, fromAir: s.fromAir });
    }
    return out.sort((a, b) => a.t - b.t);
  }

  /** 体の中心（重なり確認や視線の対象） */
  centerAt(t: number, out = new THREE.Vector3()) {
    const pv = this.path.eval(t, [0, 0, 0, 0]);
    return out.set(pv[0], 1.3 * this.scale, pv[1]);
  }
  rootAt(t: number): XZ {
    const pv = this.path.eval(t, [0, 0, 0, 0]);
    return [pv[0], pv[1]];
  }
}
