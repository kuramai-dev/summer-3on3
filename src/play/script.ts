// 台本：試合再開からダンクと余韻まで。
// 時刻はすべて「物語の時間」（秒）。スローモーションは TimeWarp で実際の時間へ写す。
//
// 流れ（攻撃＝SUN（黄。looks.ts の SUN_KIT）、守備＝紺 WAVE、20 対 19 で SUN のマッチポイント）
//  0.0  守備 #3 からのバウンドパスでチェック（試合再開）
//  3.0  エース #7 のドリブル：ゆっくり高く → 股下2回 → ため → クロスオーバー → 切り返し → ステップバック
//       その裏でビッグ #23 がウイング #11 のためにスクリーン、#9 は引っかかる
//  8.25 エースのノールックパス → ウイング
//  9.2  ウイングのシュートフェイクで #9 が跳ぶ → 1ドリブルでずらしてジャンプシュート → リングに弾かれる
// 12.25 ビッグがオフェンスリバウンド → 13.25 エースへ戻す
// 14.75 ビッグがスクリーン → エースはためて使うふり → 股下で逆へ切り返し（スクリーン拒否）→ #3 は尻もち
// 16.85 片足で踏み切り、スローモーション → 17.32 トマホークダンク、リングにぶら下がる
// 18.1  着地、雄叫び → 胸の突き合わせ、ハイタッチ、観客が沸き、得点板が 21 にめくれる
import * as THREE from 'three';
import { Actor, ActorOptions, ArmKey, Clip, FaceKey, LookKey, XZ } from '../anim/actor';
import { PathKey, PathTrack, ScalarKey } from '../anim/tracks';
import { dunkClip, fallClip, jumpClip, pitchChest } from '../anim/clips';
import { Ball, Bounce } from './ball';
import { Cast } from './cast';
import { CROWD_LOOKS, LOOKS } from './looks';
import { DemoEvent, SpeedKey } from './timeline';
import { ExprKey } from '../anim/expressions';
import { CamKey } from './director';
import { LEFT, RIGHT } from '../figure/rig';
import { Look } from '../figure/model';
import { BALL_R, BOARD_Z, RIM_R, RIM_Y } from '../world/layout';

export const BASKET: XZ = [0, 0];

export const P = (t: number, x: number, z: number, stop = false): PathKey => ({ t, x, z, stop });
const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/**
 * 足運びの直し（actor.ts の reachFixFrom）を効かせ始める物語の時刻。
 * 3P のシュートがリングに当たった直後。3P の場面（ノールックパス → シュートフェイク → 3P シュート）は、元の動きのまま残す。
 */
const REACH_FIX_FROM = 11.55;
/**
 * 冒頭のドリブルの場面も直すための「置き直し」の時刻（物語の時刻）。止まって立っている間に、
 * 足を今までの足跡の位置へ一歩で置き直し、そこから後は今までの動きをそのまま使う。
 * ウイング・#9・#34・ビッグは 3P の場面の前に置き直すので、3P の場面は元のまま。
 * エースと #3 は 3P の場面の間も動いているので、その後のリバウンドの間に置き直す（3P の場面では後ろで少し変わる）。
 */
const SYNC_AT: Record<string, number> = { wing: 7.7, d3: 8.3, d2: 8.3, big: 8.6, ace: 12.5, d1: 14.05 };

/** 時刻 t の人の位置 */
export function at(path: PathTrack, t: number): XZ {
  const v = path.eval(t, [0, 0, 0, 0]);
  return [v[0], v[1]];
}

/** 守備の位置：相手とゴールの間、相手から gap の距離。lag 秒遅れて反応する。 */
export function guardKeys(man: PathTrack, t0: number, t1: number, o: { gap: number; lag: number; dt?: number; side?: number }) {
  const keys: PathKey[] = [];
  const dt = o.dt ?? 0.1;
  for (let t = t0; t <= t1 + 1e-6; t += dt) {
    const [mx, mz] = at(man, t - o.lag);
    let dx = BASKET[0] - mx, dz = BASKET[1] + 0.4 - mz;
    const d = Math.hypot(dx, dz) || 1;
    dx /= d; dz /= d;
    keys.push({ t, x: mx + dx * o.gap + (o.side ?? 0) * -dz, z: mz + dz * o.gap + (o.side ?? 0) * dx });
  }
  return keys;
}

/** 一定の周期のドリブル */
export function pound(t0: number, n: number, period: number, hand: number, fx: number, fz: number, h?: number): Bounce[] {
  const out: Bounce[] = [];
  for (let i = 0; i < n; i++) {
    const r = t0 + i * period;
    out.push({ rel: r, floor: r + period * 0.36, catch: r + period * 0.7, hand, fx, fz, h });
  }
  return out;
}

export interface Show {
  cast: Cast;
  ball: Ball;
  events: DemoEvent[];
  speed: SpeedKey[];
  storyStart: number;
  storyEnd: number;
  marks: Record<string, number>;
  /** ダンクの後のリング・ボードの揺れ（物語の時刻 → 角度） */
  rimBend(t: number): number;
  boardShake(t: number): [number, number];
  scoreFlip(t: number): number;
  /** 観客の盛り上がり 0〜1 */
  excitement(t: number): number;
  cam: CamKey[];
}

interface Role {
  name: string;
  look: Look;
  scale: number;
  path: PathKey[];
  face?: FaceKey[];
  crouch?: ScalarKey[];
  width?: ScalarKey[];
  lean?: ScalarKey[];
  stagger?: ScalarKey[];
  sit?: ScalarKey[];
  seatY?: number;
  arms?: ArmKey[];
  look_?: LookKey[];
  clips?: Clip[];
  energy?: number;
  /** 表情 */
  expr?: ExprKey[];
  /** 置き直しの時刻（actor.ts の syncAt。止まって立っている間） */
  syncAt?: number;
}

const tgt = (track: () => PathTrack) => (t: number) => at(track(), t);

export function buildShow(): Show {
  const cast = new Cast();
  const ball = new Ball();
  ball.fixFrom = REACH_FIX_FROM;
  const events: DemoEvent[] = [];
  const ev = (s: number, label: string, weight = 1) => events.push({ s, label, weight });
  const roles: Role[] = [];
  const tracks = new Map<string, PathTrack>();
  const track = (name: string) => () => tracks.get(name)!;
  const role = (r: Omit<Role, 'look' | 'scale'> & { name: keyof typeof LOOKS }) => {
    const lk = LOOKS[r.name];
    const full: Role = { ...r, look: lk.look, scale: lk.scale };
    roles.push(full);
    tracks.set(r.name, new PathTrack(r.path));
    return full;
  };

  // ===================================================================== 時刻の目印
  const M = {
    check: 1.6,
    dribble: 3.0,
    noLook: 8.25,
    wingCatch: 8.67,
    shotFake: 9.2,
    shotRelease: 10.45,
    rimHit: 11.5,
    rebound: 12.25,
    outlet: 13.25,
    aceCatch2: 13.7,
    screen: 14.75,
    hesi: 15.05,
    cross: 15.28,
    fall: 15.45,
    gather: 16.45,
    take: 16.85,
    apex: 17.27,
    slam: 17.32,
    /** 叩き込んでほぼ止まった時間が明ける瞬間（BGM のキメがここに来る） */
    resume: 17.3255,
    release: 17.7,
    land: 18.12,
    bump: 19.35,
    five: 20.05,
    flip: 19.25,
  };
  const GRIP = V3(-0.03, RIM_Y + 0.01, RIM_R + 0.005);
  /** 叩き込む瞬間のボールの位置 */
  const SLAM_BALL = V3(-0.04, RIM_Y + 0.12, 0.03);

  // ===================================================================== エース #7
  const ace = role({
    name: 'ace',
    expr: [{ t: -3, e: 'neutral' }, { t: 1.4, e: 'focus' }, { t: 8.6, e: 'neutral' }, { t: 13.4, e: 'focus' }, { t: 16.45, e: 'effort', blend: 0.15 }, { t: 17.3, e: 'roar', blend: 0.06 }, { t: 18.95, e: 'cheer', blend: 0.25 }, { t: 20.9, e: 'smile', blend: 0.4 }],
    path: [
      P(-3, 0.3, 8.75, true),
      P(1.9, 0.3, 8.75, true),
      P(2.3, 0.28, 8.6, true),
      P(2.9, 0.25, 8.45, true),
      // 品定め：高いドリブルで左右に揺れる（緩）
      P(3.6, 0.5, 8.38),
      P(4.25, 0.12, 8.32),
      P(4.75, 0.35, 8.25, true),
      // 股下2回（急）
      P(5.35, 0.25, 8.3),
      P(5.9, 0.35, 8.2, true),
      // ため（ヘジテーション）
      P(6.4, 0.38, 8.1, true),
      // クロスオーバーで左へ
      P(6.82, -0.55, 7.8),
      P(6.98, -0.66, 7.74, true),
      // 切り返して右へ突進
      P(7.58, 1.0, 7.05),
      P(7.8, 1.32, 6.95, true),
      // ステップバック
      P(8.1, 1.85, 7.7, true),
      P(8.6, 1.85, 7.7, true),
      // パスの後はトップの左へ戻る
      P(9.4, 1.2, 7.8),
      P(10.8, -0.9, 7.8),
      P(11.6, -1.5, 7.75, true),
      P(13.2, -1.55, 7.7, true),
      P(13.7, -1.6, 7.6, true),
      // 最後のプレー：左のスクリーンへためて → 股下で右へ切り返し → レーンの真ん中を一直線
      P(14.4, -1.6, 7.55, true),
      P(14.85, -1.85, 7.5),
      P(15.18, -2.05, 7.45, true),
      P(15.48, -1.6, 6.85),
      P(15.85, -1.15, 5.3),
      P(16.2, -0.85, 3.85),
      P(16.5, -0.6, 2.78),
      P(16.7, -0.38, 2.16),
      P(M.take, -0.24, 1.72),
      P(M.slam, -0.08, 0.6),
      P(M.release, -0.06, 0.52),
      P(M.land, -0.12, 0.85, true),
      P(18.5, -0.15, 0.95, true),
      // 雄叫び → 胸の突き合わせ → ハイタッチ
      P(19.05, -0.4, 1.95, true),
      P(19.7, -0.4, 1.98, true),
      P(20.05, -0.3, 2.05, true),
      P(21.0, -0.35, 2.1, true),
      P(23.0, 0.0, 3.2),
      P(24.5, 0.3, 3.8, true),
      P(40, 0.3, 3.8, true),
    ],
    face: [
      { t: -3, mode: 'target', target: [0.3, 0] },
      { t: 8.5, mode: 'travel' },
      { t: 11.3, mode: 'target', target: [-1.0, 1.4] },
      { t: 13.4, mode: 'target', target: [-0.6, 2.0] },
      { t: 13.9, mode: 'target', target: [0, 0] },
      { t: 15.5, mode: 'travel', omega: 14 },
      { t: 16.55, mode: 'target', target: [0, 0], omega: 14 },
      { t: 18.2, mode: 'target', target: [4, 3] },
      { t: 18.9, mode: 'target', target: tgt(track('big')) },
      { t: 19.75, mode: 'target', target: tgt(track('wing')) },
      { t: 20.6, mode: 'target', target: [-9, 4] },
      { t: 22.0, mode: 'travel' },
      { t: 24.4, mode: 'target', target: [-9, 4] },
    ],
    crouch: [
      { t: 0, v: 0.08 }, { t: 2.2, v: 0.1 }, { t: 2.7, v: 0.35 }, { t: 3.2, v: 0.3 }, { t: 4.6, v: 0.38 },
      { t: 5.9, v: 0.36 }, { t: 6.25, v: 0.14 }, { t: 6.45, v: 0.16 }, { t: 6.7, v: 0.5 }, { t: 7.5, v: 0.48 },
      { t: 7.85, v: 0.42 }, { t: 8.1, v: 0.3 }, { t: 8.6, v: 0.15 }, { t: 11.5, v: 0.12 }, { t: 13.5, v: 0.25 },
      { t: 13.9, v: 0.38 }, { t: 14.9, v: 0.36 }, { t: 15.1, v: 0.2 }, { t: 15.3, v: 0.5 }, { t: 15.9, v: 0.42 },
      { t: 16.4, v: 0.35 }, { t: 18.2, v: 0.2 }, { t: 18.7, v: 0.05 }, { t: 21, v: 0.03 },
    ],
    width: [{ t: 0, v: 0.13 }, { t: 2.6, v: 0.2 }, { t: 6.6, v: 0.22 }, { t: 8.6, v: 0.14 }, { t: 13.8, v: 0.2 }, { t: 18.3, v: 0.17 }, { t: 21, v: 0.13 }],
    stagger: [
      { t: 0, v: 0 }, { t: 4.4, v: 0 }, { t: 4.62, v: 0.2 }, { t: 5.2, v: 0.2 }, { t: 5.3, v: -0.2 }, { t: 5.85, v: -0.2 }, { t: 6.1, v: 0 },
      { t: 13.95, v: 0 }, { t: 14.05, v: -0.3 }, { t: 14.3, v: 0 }, { t: 15.0, v: 0 }, { t: 15.12, v: 0.24 }, { t: 15.38, v: 0.24 }, { t: 15.5, v: 0 },
    ],
    lean: [
      { t: 0, v: 0 }, { t: 6.2, v: 0 }, { t: 6.35, v: -0.25 }, { t: 6.5, v: -0.2 }, { t: 6.62, v: 0.12 },
      { t: 14.9, v: 0.05 }, { t: 15.12, v: -0.18 }, { t: 15.3, v: 0.2 }, { t: 16.3, v: 0.1 },
      { t: 18.2, v: 0 }, { t: 18.35, v: -0.35 }, { t: 18.9, v: -0.25 }, { t: 19.2, v: 0 },
    ],
    arms: [
      { t: 0, mode: 'down' }, { t: 1.4, mode: 'ready' }, { t: 8.5, mode: 'swing' }, { t: 11.4, mode: 'callL' }, { t: 12.9, mode: 'ready' },
      { t: 16.3, mode: 'swing' }, { t: 18.15, mode: 'flex', blend: 0.2 }, { t: 18.95, mode: 'chestBump', blend: 0.2 },
      { t: 19.55, mode: 'celebrate', blend: 0.25 }, { t: 19.85, mode: 'callR', blend: 0.15 }, { t: 20.25, mode: 'celebrate' },
      { t: 21.4, mode: 'swing' }, { t: 24.4, mode: 'hips' },
    ],
    look_: [
      { t: 0, target: V3(0.2, 1.6, 7.3) },
      { t: 1.5, target: 'ball' },
      { t: 2.3, target: V3(0, 1.4, 5.5) },
      { t: 7.85, target: V3(-4.5, 1.4, 4.2), blend: 0.2 },
      { t: 8.75, target: 'ball' },
      { t: 14.0, target: V3(-1.4, 1.5, 4.0) },
      { t: 15.6, target: V3(0, 3.0, 0), blend: 0.2 },
      { t: 18.15, target: V3(4.6, 4.2, 2.5), blend: 0.2 },
      { t: 18.9, target: (t) => cast.byName.get('big')!.actor.centerAt(t).add(V3(0, 0.4, 0)) },
      { t: 19.75, target: (t) => cast.byName.get('wing')!.actor.centerAt(t).add(V3(0, 0.4, 0)) },
      { t: 20.6, target: V3(-9.5, 1.2, 3.5) },
      { t: 22.2, target: 'ball' },
    ],
    clips: [
      dunkClip({ gather: M.gather, take: M.take, apex: M.apex, slam: M.slam, release: M.release, land: M.land, end: 18.55, grip: GRIP, gripAt: (t) => gripAt(t), slamBall: SLAM_BALL, height: 0.86 }),
      jumpClip({ dip: 19.0, take: 19.18, land: 19.6, end: 19.9, height: 0.32, arch: -0.35, tuck: 0.4 }),
    ],
    energy: 1.1,
  });

  // ===================================================================== 守備 #3（エース担当）
  const aceT = tracks.get('ace')!;
  const d1Path: PathKey[] = [P(-3, 0.22, 7.45, true), P(2.2, 0.22, 7.45, true)];
  d1Path.push(...guardKeys(aceT, 2.4, 9.0, { gap: 1.15, lag: 0.2 }));
  d1Path.push(...guardKeys(aceT, 9.3, 11.6, { gap: 1.5, lag: 0.35, dt: 0.25 }));
  d1Path.push(P(12.6, -1.5, 6.55), P(13.6, -1.6, 6.5, true));
  // 最後のプレー：スクリーンの上を越えようとして、逆を突かれて尻もち
  d1Path.push(P(14.4, -1.6, 6.45, true), P(14.9, -1.8, 6.4), P(15.3, -2.0, 6.42), P(15.5, -1.98, 6.4, true), P(19.0, -1.98, 6.4, true), P(20.0, -1.95, 6.35, true), P(22.5, -4.6, 5.6), P(24.6, -7.3, 4.8, true), P(40, -7.3, 4.8, true));
  role({
    name: 'd1',
    expr: [{ t: -3, e: 'neutral' }, { t: 2.0, e: 'focus' }, { t: 15.42, e: 'surprise', blend: 0.08 }, { t: 16.3, e: 'dismay', blend: 0.4 }, { t: 20.5, e: 'neutral', blend: 0.6 }],
    path: d1Path,
    face: [
      { t: -3, mode: 'target', target: tgt(track('ace')) },
      { t: 15.42, mode: 'angle', angle: 0.25, omega: 6 },
      { t: 19.6, mode: 'target', target: [0, 0.5] },
      { t: 21.0, mode: 'travel' },
      { t: 24.7, mode: 'target', target: [0, 3] },
    ],
    crouch: [{ t: 0, v: 0.1 }, { t: 2.0, v: 0.12 }, { t: 2.6, v: 0.52 }, { t: 6.3, v: 0.45 }, { t: 6.6, v: 0.55 }, { t: 8.6, v: 0.3 }, { t: 11.6, v: 0.4 }, { t: 13.7, v: 0.52 }, { t: 15.2, v: 0.4 }, { t: 20, v: 0.05 }],
    width: [{ t: 0, v: 0.12 }, { t: 2.3, v: 0.26 }, { t: 8.8, v: 0.16 }, { t: 13.7, v: 0.26 }, { t: 15.3, v: 0.2 }, { t: 20, v: 0.13 }],
    arms: [
      { t: 0, mode: 'down' }, { t: 2.0, mode: 'defend' }, { t: 8.0, mode: 'defendHighR', blend: 0.15 }, { t: 8.6, mode: 'swing' }, { t: 11.6, mode: 'defend' },
      { t: 19.4, mode: 'down' }, { t: 20.1, mode: 'hips' }, { t: 21.0, mode: 'swing' }, { t: 24, mode: 'hips' },
    ],
    look_: [{ t: 0, target: 'ball' }, { t: 19.8, target: V3(-3.5, 0.2, 3.5) }, { t: 21.0, target: 'ball' }],
    clips: [fallClip({ start: 15.42, sit: 15.95, rise: 19.0, up: 19.9, dir: -1 })],
  });

  // ===================================================================== ビッグ #23
  role({
    name: 'big',
    expr: [{ t: -3, e: 'neutral' }, { t: 3.6, e: 'focus' }, { t: 11.8, e: 'effort', blend: 0.1 }, { t: 12.7, e: 'focus' }, { t: 17.45, e: 'cheer', blend: 0.12 }, { t: 19.05, e: 'roar', blend: 0.1 }, { t: 19.6, e: 'cheer' }, { t: 21.0, e: 'smile', blend: 0.4 }],
    path: [
      P(-3, -2.1, 1.9, true), P(3.6, -2.1, 1.9, true),
      // 右へ渡ってウイングのためにスクリーン
      P(4.4, -0.6, 2.35), P(5.2, 2.9, 2.62), P(5.55, 4.0, 2.75, true), P(6.9, 4.0, 2.75, true),
      // スクリーンの後、ゴール下へ
      P(7.5, 3.0, 1.6), P(8.2, 2.3, 1.1, true), P(10.4, 2.3, 1.05, true),
      // シュートが上がったら回り込んでリバウンドへ
      P(11.0, 1.2, 2.2), P(11.75, -0.45, 2.45, true), P(12.25, -0.6, 2.42, true), P(12.7, -0.6, 2.42, true), P(13.3, -0.7, 2.5, true),
      // 最後のプレーのスクリーン
      P(14.0, -1.6, 4.6), P(14.75, -2.62, 6.3, true), P(15.5, -2.62, 6.3, true),
      // 転がってゴールへ
      P(16.0, -2.75, 5.4), P(16.6, -2.6, 4.1), P(17.3, -2.3, 3.4, true),
      // 祝福へ
      P(18.3, -2.2, 3.4, true), P(19.0, -0.35, 2.75, true), P(19.7, -0.35, 2.75, true), P(20.1, -0.15, 2.85, true),
      P(21.6, 0.45, 2.6, true), P(23.4, 1.2, 3.6), P(24.6, 1.45, 4.25, true), P(40, 1.45, 4.25, true),
    ],
    face: [
      { t: -3, mode: 'target', target: [0, 6] },
      { t: 3.6, mode: 'travel' },
      { t: 5.5, mode: 'target', target: [4.6, 1.2] },
      { t: 6.9, mode: 'travel' },
      { t: 8.1, mode: 'target', target: [4.3, 5.0] },
      { t: 10.5, mode: 'travel' },
      { t: 11.7, mode: 'target', target: [0, 0.2] },
      { t: 12.65, mode: 'target', target: tgt(track('ace')), omega: 8 },
      { t: 13.4, mode: 'travel' },
      { t: 14.7, mode: 'target', target: tgt(track('d1')) },
      { t: 15.6, mode: 'travel' },
      { t: 17.2, mode: 'target', target: [0, 0] },
      { t: 18.3, mode: 'target', target: tgt(track('ace')) },
      { t: 20.2, mode: 'target', target: [-9, 4] },
      { t: 22.3, mode: 'travel' },
      { t: 24.4, mode: 'target', target: [-9, 4] },
    ],
    crouch: [
      { t: 0, v: 0.25 }, { t: 3.6, v: 0.12 }, { t: 5.4, v: 0.3 }, { t: 6.9, v: 0.2 }, { t: 8.2, v: 0.3 }, { t: 10.5, v: 0.25 },
      { t: 11.6, v: 0.45 }, { t: 12.8, v: 0.4 }, { t: 13.3, v: 0.2 }, { t: 14.7, v: 0.3 }, { t: 15.6, v: 0.15 }, { t: 18, v: 0.1 }, { t: 21, v: 0.05 },
    ],
    width: [{ t: 0, v: 0.2 }, { t: 3.6, v: 0.14 }, { t: 5.4, v: 0.3 }, { t: 6.9, v: 0.15 }, { t: 11.6, v: 0.3 }, { t: 13.3, v: 0.16 }, { t: 14.7, v: 0.3 }, { t: 15.6, v: 0.15 }],
    arms: [
      { t: 0, mode: 'down' }, { t: 3.6, mode: 'swing' }, { t: 5.3, mode: 'screen' }, { t: 6.9, mode: 'swing' }, { t: 8.3, mode: 'callR' },
      { t: 10.5, mode: 'boxout' }, { t: 11.75, mode: 'rebound', blend: 0.2 }, { t: 13.4, mode: 'swing' }, { t: 14.6, mode: 'screen' },
      { t: 15.6, mode: 'swing' }, { t: 16.9, mode: 'callL' }, { t: 17.5, mode: 'celebrate', blend: 0.2 }, { t: 18.3, mode: 'swing' },
      { t: 18.95, mode: 'chestBump', blend: 0.2 }, { t: 19.6, mode: 'flex', blend: 0.2 }, { t: 20.5, mode: 'clap' }, { t: 21.6, mode: 'swing' }, { t: 24.4, mode: 'down' },
    ],
    look_: [
      { t: 0, target: 'ball' }, { t: 5.4, target: (t) => cast.byName.get('d3')!.actor.centerAt(t) }, { t: 7.0, target: 'ball' },
      { t: 18.3, target: (t) => cast.byName.get('ace')!.actor.centerAt(t).add(V3(0, 0.3, 0)) }, { t: 20.3, target: V3(-9.5, 1.2, 3.5) }, { t: 22.3, target: 'ball' },
    ],
    clips: [
      jumpClip({ dip: 11.75, take: 11.95, land: 12.6, end: 12.95, height: 0.62, tuck: 0.35 }),
      jumpClip({ dip: 19.0, take: 19.18, land: 19.6, end: 19.9, height: 0.3, arch: -0.35, tuck: 0.4 }),
    ],
  });

  // ===================================================================== 守備 #34（ビッグ担当）
  role({
    name: 'd2',
    expr: [{ t: -3, e: 'focus' }, { t: 12.0, e: 'effort', blend: 0.1 }, { t: 12.7, e: 'focus' }, { t: 17.4, e: 'surprise', blend: 0.1 }, { t: 17.75, e: 'dismay', blend: 0.3 }, { t: 21.0, e: 'neutral', blend: 0.6 }],
    path: [
      P(-3, -1.5, 1.05, true), P(3.8, -1.5, 1.05, true),
      P(4.6, -0.2, 1.4), P(5.5, 1.9, 1.85, true), P(6.9, 2.0, 1.8, true), P(7.7, 1.6, 0.85, true), P(10.6, 1.55, 0.7, true),
      // リバウンドに出遅れる
      P(11.7, 0.1, 1.25, true), P(12.7, -0.15, 1.3, true),
      // スクリーンに付いていき、高い位置で見せる（ショー）
      P(13.6, -0.15, 1.35, true), P(14.4, -1.5, 3.6), P(14.95, -2.05, 4.25, true), P(15.6, -2.1, 4.2, true),
      // 戻ろうとするが間に合わない
      P(16.2, -1.75, 3.6), P(17.2, -1.8, 2.3, true), P(19.5, -1.8, 2.3, true), P(21.5, -2.8, 3.2), P(23.8, -6.9, 3.6, true), P(40, -6.9, 3.6, true),
    ],
    face: [
      { t: -3, mode: 'target', target: tgt(track('big')) },
      { t: 10.6, mode: 'target', target: [0, 0.5] },
      { t: 12.0, mode: 'target', target: tgt(track('big')) },
      { t: 15.6, mode: 'target', target: tgt(track('ace')) },
      { t: 17.6, mode: 'target', target: [0, 0] },
      { t: 21.0, mode: 'travel' },
      { t: 23.9, mode: 'target', target: [0, 3] },
    ],
    crouch: [{ t: 0, v: 0.35 }, { t: 3.8, v: 0.2 }, { t: 5.5, v: 0.4 }, { t: 11.6, v: 0.35 }, { t: 13.5, v: 0.25 }, { t: 14.6, v: 0.45 }, { t: 15.6, v: 0.3 }, { t: 17.6, v: 0.08 }, { t: 21, v: 0.05 }],
    width: [{ t: 0, v: 0.22 }, { t: 3.8, v: 0.14 }, { t: 5.5, v: 0.24 }, { t: 14.6, v: 0.3 }, { t: 15.6, v: 0.15 }],
    arms: [
      { t: 0, mode: 'defend' }, { t: 3.8, mode: 'swing' }, { t: 5.5, mode: 'defend' }, { t: 11.85, mode: 'rebound', blend: 0.2 }, { t: 12.7, mode: 'defend' },
      { t: 14.5, mode: 'boxout' }, { t: 15.7, mode: 'swing' }, { t: 17.0, mode: 'reach', blend: 0.15 }, { t: 17.55, mode: 'headHands', blend: 0.3 },
      { t: 19.6, mode: 'hips' }, { t: 21.0, mode: 'swing' }, { t: 23.4, mode: 'hips' },
    ],
    look_: [{ t: 0, target: 'ball' }, { t: 17.9, target: V3(0, 3.6, -0.5) }, { t: 19.6, target: V3(-1.8, 0.4, 3.0) }, { t: 21, target: 'ball' }],
    clips: [jumpClip({ dip: 11.9, take: 12.06, land: 12.62, end: 12.95, height: 0.45 })],
  });

  // ===================================================================== ウイング #11
  role({
    name: 'wing',
    expr: [{ t: -3, e: 'neutral' }, { t: 3.6, e: 'focus' }, { t: 10.0, e: 'effort', blend: 0.12 }, { t: 10.8, e: 'focus' }, { t: 11.55, e: 'dismay', blend: 0.15 }, { t: 12.35, e: 'focus', blend: 0.2 }, { t: 17.4, e: 'cheer', blend: 0.12 }, { t: 21.2, e: 'smile', blend: 0.4 }],
    path: [
      P(-3, 5.6, 4.0, true), P(3.6, 5.6, 4.0, true),
      // 守備を下へ連れていってから、スクリーンを使って外へ
      P(5.1, 5.3, 1.75), P(5.32, 5.25, 1.68, true),
      P(5.82, 4.95, 3.3), P(6.35, 5.15, 4.7), P(6.8, 5.5, 5.3, true), P(8.67, 5.5, 5.3, true),
      // シュートフェイク → 1ドリブルで横へずらす → ジャンプシュート
      P(9.34, 5.5, 5.3, true), P(9.92, 5.75, 6.0, true), P(10.15, 5.75, 6.0, true), P(10.75, 5.78, 5.95, true), P(11.8, 5.78, 5.9, true),
      // 右のコーナーへ
      P(12.8, 6.1, 2.6), P(13.5, 6.55, 1.25, true), P(14.6, 6.5, 1.3, true), P(15.4, 5.6, 4.2), P(15.8, 5.4, 4.8, true), P(18.4, 5.4, 4.8, true),
      // 祝福へ駆けつける
      P(19.4, 2.2, 2.6), P(20.0, 0.65, 2.0, true), P(21.5, 0.7, 2.05, true), P(23.4, 1.9, 2.5), P(24.6, 2.35, 2.95, true), P(40, 2.35, 2.95, true),
    ],
    face: [
      { t: -3, mode: 'target', target: [0, 0] },
      { t: 3.6, mode: 'travel' },
      { t: 6.7, mode: 'target', target: tgt(track('ace')) },
      { t: 8.6, mode: 'target', target: [0, 0] },
      { t: 12.0, mode: 'travel' },
      { t: 13.4, mode: 'target', target: tgt(track('ace')) },
      { t: 19.1, mode: 'travel', omega: 14 },
      { t: 19.9, mode: 'target', target: tgt(track('ace')) },
      { t: 20.6, mode: 'target', target: [-9, 4] },
      { t: 22.3, mode: 'travel' },
      { t: 24.4, mode: 'target', target: [-9, 4] },
    ],
    crouch: [
      { t: 0, v: 0.05 }, { t: 3.6, v: 0.1 }, { t: 5.2, v: 0.35 }, { t: 6.8, v: 0.2 }, { t: 8.7, v: 0.38 }, { t: 9.15, v: 0.36 },
      { t: 9.28, v: 0.15 }, { t: 9.45, v: 0.4 }, { t: 10.0, v: 0.35 }, { t: 11.2, v: 0.1 }, { t: 13.5, v: 0.25 }, { t: 19, v: 0.1 }, { t: 21, v: 0.05 },
    ],
    width: [{ t: 0, v: 0.12 }, { t: 8.7, v: 0.2 }, { t: 11.2, v: 0.15 }],
    arms: [
      { t: 0, mode: 'hips' }, { t: 3.6, mode: 'swing' }, { t: 6.8, mode: 'ready' }, { t: 7.3, mode: 'callR' }, { t: 8.2, mode: 'catch', blend: 0.15 },
      { t: 8.9, mode: 'ready' }, { t: 11.3, mode: 'swing' }, { t: 13.5, mode: 'ready' }, { t: 15.7, mode: 'callR' }, { t: 17.4, mode: 'celebrate' },
      { t: 18.6, mode: 'swing' }, { t: 19.75, mode: 'callL', blend: 0.15 }, { t: 20.25, mode: 'cheer' }, { t: 21.4, mode: 'swing' }, { t: 24.4, mode: 'hips' },
    ],
    look_: [{ t: 0, target: 'ball' }, { t: 9.5, target: V3(0, 3.05, 0) }, { t: 11.6, target: 'ball' }, { t: 19.7, target: (t) => cast.byName.get('ace')!.actor.centerAt(t).add(V3(0, 0.4, 0)) }, { t: 20.6, target: V3(-9.5, 1.2, 3.5) }, { t: 22.3, target: 'ball' }],
    clips: [jumpClip({ dip: 9.95, take: 10.18, land: 10.72, end: 11.0, height: 0.36, dipDepth: 0.18 })],
  });

  // ===================================================================== 守備 #9（ウイング担当）
  role({
    name: 'd3',
    expr: [{ t: -3, e: 'focus' }, { t: 9.2, e: 'effort', blend: 0.08 }, { t: 9.9, e: 'surprise', blend: 0.1 }, { t: 10.25, e: 'focus', blend: 0.2 }, { t: 16.9, e: 'effort', blend: 0.1 }, { t: 17.6, e: 'dismay', blend: 0.3 }, { t: 21.5, e: 'neutral', blend: 0.6 }],
    path: [
      P(-3, 4.75, 3.3, true), P(3.7, 4.75, 3.3, true),
      P(5.1, 4.5, 1.8), P(5.35, 4.45, 1.78, true),
      // ウイングを追うが、ビッグのスクリーンにぶつかる
      P(5.75, 4.5, 2.25), P(6.05, 4.45, 2.28, true), P(6.45, 3.5, 2.0), P(6.85, 3.2, 3.2), P(7.35, 4.4, 3.6), P(7.75, 4.85, 3.9, true), P(8.67, 4.9, 3.95, true),
      // クローズアウト → シュートフェイクに跳ぶ
      P(9.15, 5.3, 4.45, true), P(9.3, 5.31, 4.47, true), P(9.85, 5.35, 4.75, true), P(10.3, 5.5, 5.15, true), P(10.6, 5.5, 5.1, true),
      // 右コーナーへ戻る
      P(12.8, 5.4, 2.3), P(13.6, 5.75, 1.15, true), P(14.7, 5.7, 1.3, true), P(15.15, 5.2, 2.9), P(15.45, 4.7, 3.3),
      // ヘルプでゴール下へ
      P(16.4, 1.6, 0.55), P(16.85, 0.62, -0.42, true), P(17.6, 0.6, -0.45, true), P(19.0, 0.8, -0.2, true), P(21.0, 0.6, 0.4, true),
      P(22.4, -2.6, 1.6), P(24.2, -6.4, 2.4, true), P(40, -6.4, 2.4, true),
    ],
    face: [
      { t: -3, mode: 'target', target: tgt(track('wing')) },
      { t: 15.7, mode: 'travel', omega: 14 },
      { t: 16.5, mode: 'target', target: tgt(track('ace')), omega: 14 },
      { t: 17.8, mode: 'target', target: [-2, 3] },
      { t: 21.0, mode: 'travel' },
      { t: 24.3, mode: 'target', target: [0, 3] },
    ],
    crouch: [{ t: 0, v: 0.35 }, { t: 3.7, v: 0.25 }, { t: 5.3, v: 0.42 }, { t: 8.7, v: 0.3 }, { t: 9.1, v: 0.45 }, { t: 10.6, v: 0.3 }, { t: 13.6, v: 0.45 }, { t: 15.6, v: 0.2 }, { t: 16.7, v: 0.35 }, { t: 18.0, v: 0.25 }, { t: 21, v: 0.08 }],
    width: [{ t: 0, v: 0.22 }, { t: 3.7, v: 0.16 }, { t: 5.3, v: 0.24 }, { t: 9.1, v: 0.24 }, { t: 15.6, v: 0.16 }, { t: 16.7, v: 0.24 }, { t: 18, v: 0.2 }, { t: 21, v: 0.14 }],
    arms: [
      { t: 0, mode: 'defend' }, { t: 3.7, mode: 'swing' }, { t: 5.3, mode: 'defend' }, { t: 5.75, mode: 'shrug', blend: 0.1 }, { t: 6.3, mode: 'swing' },
      { t: 7.7, mode: 'defend' }, { t: 8.8, mode: 'swing' }, { t: 9.1, mode: 'defendHighL', blend: 0.12 }, { t: 9.25, mode: 'reach', blend: 0.1 },
      { t: 9.9, mode: 'swing' }, { t: 10.2, mode: 'defendHighL' }, { t: 10.8, mode: 'swing' }, { t: 13.6, mode: 'defend' }, { t: 15.6, mode: 'swing' },
      { t: 16.7, mode: 'defend' }, { t: 16.88, mode: 'reach', blend: 0.1 }, { t: 17.6, mode: 'down' }, { t: 18.2, mode: 'knees', blend: 0.4 },
      { t: 21.0, mode: 'swing' }, { t: 23.4, mode: 'hips' },
    ],
    look_: [{ t: 0, target: 'ball' }, { t: 18.2, target: V3(0.9, 0, 1.6) }, { t: 21, target: 'ball' }],
    clips: [
      // シュートフェイクに跳んでしまう
      jumpClip({ dip: 9.15, take: 9.3, land: 9.85, end: 10.1, height: 0.5, dipDepth: 0.15, arch: 0.1 }),
      // 遅れたブロック
      jumpClip({ dip: 16.85, take: 17.0, land: 17.58, end: 17.9, height: 0.55, dipDepth: 0.16 }),
      // 落胆：膝に手をついてかがむ
      { t0: 18.1, t1: 21.0, body(t, f) { const w = Math.min(1, (t - 18.1) / 0.5) * (1 - Math.max(0, (t - 20.5) / 0.5)); pitchChest(f, 0.55 * w, 0.4); f.pelvis.y -= 0.12 * w; } },
    ],
  });

  // ===================================================================== ボール
  ball.add({ kind: 'hold', t0: -4, t1: M.check, actor: 'd1', keys: [{ t: 0, a: 'chest' }, { t: 1.3, a: 'chest' }, { t: 1.55, a: 'catch' }], hands: 'both', follow: 'pass' });
  ev(M.check, 'チェック（試合再開）：守備からのバウンドパス', 1);
  ball.add({ kind: 'flight', t0: M.check, t1: 1.86, to: V3(0.27, BALL_R, 8.05), spin: 6 });
  ball.add({ kind: 'flight', t0: 1.86, t1: 2.15, from: V3(0.27, BALL_R, 8.05), spin: 6 });
  ball.add({ kind: 'hold', t0: 2.15, t1: 3.0, actor: 'ace', keys: [{ t: 2.15, a: 'catch' }, { t: 2.45, a: 'chest' }, { t: 2.85, a: 'hipR' }], hands: 'both' });
  ball.add({
    kind: 'dribble', t0: 3.0, t1: 7.98, actor: 'ace', startHand: RIGHT,
    bounces: [
      ...pound(3.0, 3, 0.6, RIGHT, -0.34, 0.38, 0.95),
      { rel: 4.8, floor: 4.94, catch: 5.12, hand: LEFT, fx: 0.0, fz: 0.02, h: 0.72 },
      { rel: 5.36, floor: 5.49, catch: 5.66, hand: RIGHT, fx: 0.0, fz: 0.02, h: 0.72 },
      { rel: 5.84, floor: 6.02, catch: 6.22, hand: RIGHT, fx: -0.34, fz: 0.36, h: 0.95 },
      { rel: 6.5, floor: 6.6, catch: 6.74, hand: LEFT, fx: 0.0, fz: 0.42, h: 0.62 },
      { rel: 6.92, floor: 7.02, catch: 7.16, hand: RIGHT, fx: 0.05, fz: 0.42, h: 0.62 },
      { rel: 7.24, floor: 7.38, catch: 7.54, hand: RIGHT, fx: -0.32, fz: 0.55, h: 0.68 },
      { rel: 7.66, floor: 7.8, catch: 7.98, hand: RIGHT, fx: -0.2, fz: 0.3, h: 0.8 },
    ],
  });
  ev(3.0, 'エースのドリブル開始（ゆっくり高く）', 1);
  ev(4.8, '股下ドリブル（右→左）', 1);
  ev(5.36, '股下ドリブル（左→右）', 1);
  ev(6.3, 'ため（ヘジテーション）', 1);
  ev(6.5, 'クロスオーバー（右→左）', 2);
  ev(6.92, '切り返し（左→右）で突進', 2);
  ev(5.75, 'ビッグのスクリーンに#9がぶつかる', 1);
  ev(7.66, 'ステップバック', 2);
  ball.add({ kind: 'hold', t0: 7.98, t1: M.noLook, actor: 'ace', keys: [{ t: 7.98, a: 'chest' }], hands: 'both', follow: 'pass' });
  ev(M.noLook, 'ノールックパス（エース→ウイング）', 2);
  ball.add({ kind: 'flight', t0: M.noLook, t1: M.wingCatch, spin: 7 });
  ball.add({
    kind: 'hold', t0: M.wingCatch, t1: 9.45, actor: 'wing', hands: 'both',
    keys: [{ t: M.wingCatch, a: 'catch' }, { t: 8.95, a: 'hipR' }, { t: 9.12, a: 'hipR' }, { t: 9.27, a: 'fakeUp' }, { t: 9.42, a: 'hipR' }],
  });
  ev(M.shotFake, 'シュートフェイク（#9が跳んでしまう）', 2);
  ball.add({ kind: 'dribble', t0: 9.45, t1: 9.95, actor: 'wing', startHand: RIGHT, bounces: [{ rel: 9.45, floor: 9.64, catch: 9.95, hand: RIGHT, fx: -0.36, fz: 0.15, h: 0.8 }] });
  ball.add({
    kind: 'hold', t0: 9.95, t1: M.shotRelease, actor: 'wing', hands: 'both', handsTo: 'shoot', handsBlend: [10.05, 10.25], follow: 'shot',
    keys: [{ t: 9.95, a: 'chest' }, { t: 10.12, a: 'shotPocket' }, { t: 10.32, a: 'shotSet' }, { t: 10.45, a: [-0.05, 1.0, 0.24] }],
  });
  ev(M.shotRelease, 'ジャンプシュート', 2);
  // シュート：リングの奥に当たって左へ跳ねる
  const shotDir = new THREE.Vector2(-5.75, -6.0).normalize();
  const hitPt = V3(shotDir.x * (RIM_R + 0.03), RIM_Y + 0.11, shotDir.y * (RIM_R + 0.03));
  ball.add({ kind: 'flight', t0: M.shotRelease, t1: M.rimHit, to: hitPt, spin: 14 });
  ev(M.rimHit, 'リングに弾かれる（外れ）', 2);
  ball.add({ kind: 'flight', t0: M.rimHit, t1: M.rebound, from: hitPt, spin: 10 });
  ball.add({
    kind: 'hold', t0: M.rebound, t1: M.outlet, actor: 'big', hands: 'both', follow: 'pass',
    keys: [{ t: M.rebound, a: 'overhead' }, { t: 12.7, a: 'chin' }, { t: 13.0, a: 'chin' }, { t: 13.2, a: 'overhead' }],
  });
  ev(M.rebound, 'オフェンスリバウンド（ビッグ）', 2);
  ev(M.outlet, '戻しのパス（ビッグ→エース）', 1);
  ball.add({ kind: 'flight', t0: M.outlet, t1: M.aceCatch2, spin: 5 });
  ball.add({ kind: 'hold', t0: M.aceCatch2, t1: 14.4, actor: 'ace', hands: 'both', keys: [{ t: M.aceCatch2, a: 'catch' }, { t: 13.95, a: 'hipL' }] });
  ball.add({
    kind: 'dribble', t0: 14.4, t1: M.gather, actor: 'ace', startHand: LEFT,
    bounces: [
      { rel: 14.4, floor: 14.57, catch: 14.76, hand: LEFT, fx: 0.3, fz: 0.4, h: 0.74 },
      // ため：スクリーンの方へ強く突く
      { rel: 14.86, floor: 15.0, catch: 15.16, hand: LEFT, fx: 0.4, fz: 0.42, h: 0.72 },
      // 股下で右手へ（逆へ切り返す）
      { rel: 15.22, floor: 15.33, catch: 15.47, hand: RIGHT, fx: 0.0, fz: 0.08, h: 0.64 },
      // 右手で一気にゴールへ
      { rel: 15.56, floor: 15.72, catch: 15.9, hand: RIGHT, fx: -0.3, fz: 0.8, h: 0.74 },
      { rel: 15.98, floor: 16.15, catch: 16.32, hand: RIGHT, fx: -0.32, fz: 0.85, h: 0.76 },
    ],
  });
  ev(M.screen, 'ビッグのスクリーン（最後のプレー）', 1);
  ev(M.hesi, 'ため：スクリーンを使うふり', 1);
  ev(M.cross, '股下で逆へ切り返し（スクリーン拒否）', 3);
  ev(M.fall, '#3が足をもつれさせて尻もち', 2);
  ev(15.6, 'ゴールへドライブ', 2);
  // ダンク：両手で持つ → 右手で頭の後ろへ → リングへ叩き込む
  ball.add({
    kind: 'hold', t0: M.gather, t1: M.slam, actor: 'ace', hands: 'both', handsTo: 'shoot', handsBlend: [16.88, 17.02], follow: 'none',
    keys: [
      { t: M.gather, a: 'chest' },
      { t: 16.8, a: [0, 0.45, 0.25] },
      { t: 17.05, a: [-0.12, 0.98, -0.12] },
      { t: 17.2, a: [-0.12, 1.12, -0.22] },
      { t: 17.27, a: [-0.08, 1.2, 0.18] },
      { t: M.slam, w: SLAM_BALL },
    ],
  });
  ev(M.gather, 'ボールを持って最後の2歩', 2);
  ev(M.take, '片足で踏み切り（スローモーション開始）', 3);
  ev(M.slam, 'トマホークダンク成功（リングを通過）', 3);
  ball.add({ kind: 'free', t0: M.slam, t1: 60, v0: V3(-0.35, -4.6, -0.3) });
  ev(M.release, 'リングから手を離す', 1);
  ev(M.land, '着地・雄叫び', 2);
  ev(M.bump, '空中で胸をぶつけ合う', 2);
  ev(M.flip, '得点板が21にめくれる（試合終了）', 2);
  ev(M.five, 'ハイタッチ', 1);

  // ===================================================================== 観客
  const crowd: Role[] = [];
  const spect = (i: number, r: Omit<Role, 'look' | 'scale' | 'name'>) => {
    const c = CROWD_LOOKS[i];
    const full: Role = { ...r, name: `crowd${i}`, look: c.look, scale: c.scale };
    crowd.push(full);
    return full;
  };
  const ex = { t1: 15.5, t2: 17.45, t3: 21.5 };
  // ベンチに座る3人（ダンクで立ち上がる）
  const benchX = -9.95;
  spect(0, {
    expr: [{ t: -3, e: 'smile' }, { t: 15.45, e: 'surprise', blend: 0.1 }, { t: 16.4, e: 'smile', blend: 0.4 }, { t: 17.45, e: 'cheer', blend: 0.1 }, { t: 21.5, e: 'smile', blend: 0.5 }],
    path: [P(-3, benchX, 2.1, true), P(40, benchX, 2.1, true)], seatY: 0.53,
    sit: [{ t: 0, v: 1 }, { t: 17.45, v: 1 }, { t: 17.75, v: 0 }, { t: 22.5, v: 0 }, { t: 23.2, v: 1 }],
    face: [{ t: -3, mode: 'target', target: (t) => [ball.positionAt(t).x, ball.positionAt(t).z], omega: 3 }],
    arms: [{ t: 0, mode: 'fan' }, { t: 15.5, mode: 'headHands', blend: 0.15 }, { t: 16.4, mode: 'fan' }, { t: 17.5, mode: 'cheer', blend: 0.15 }, { t: 21.5, mode: 'clap' }, { t: 23.2, mode: 'fan' }],
    look_: [{ t: 0, target: 'ball' }],
  });
  spect(1, {
    expr: [{ t: -3, e: 'neutral' }, { t: 15.45, e: 'surprise', blend: 0.1 }, { t: 16.4, e: 'neutral', blend: 0.4 }, { t: 17.4, e: 'cheer', blend: 0.1 }, { t: 21.5, e: 'smile', blend: 0.5 }],
    path: [P(-3, benchX, 3.2, true), P(40, benchX, 3.2, true)], seatY: 0.53,
    sit: [{ t: 0, v: 1 }, { t: 17.4, v: 1 }, { t: 17.65, v: 0 }, { t: 22.8, v: 0 }, { t: 23.5, v: 1 }],
    face: [{ t: -3, mode: 'target', target: (t) => [ball.positionAt(t).x, ball.positionAt(t).z], omega: 3 }],
    arms: [{ t: 0, mode: 'knees' }, { t: 15.5, mode: 'point', blend: 0.15 }, { t: 16.4, mode: 'knees' }, { t: 17.45, mode: 'celebrate', blend: 0.15 }, { t: 18.4, mode: 'cheer' }, { t: 21.5, mode: 'clap' }, { t: 23.5, mode: 'knees' }],
    look_: [{ t: 0, target: 'ball' }],
    clips: [jumpClip({ dip: 17.75, take: 17.9, land: 18.25, end: 18.45, height: 0.25 }), jumpClip({ dip: 18.5, take: 18.62, land: 18.95, end: 19.15, height: 0.22 })],
  });
  spect(2, {
    expr: [{ t: -3, e: 'smile' }, { t: 15.5, e: 'surprise', blend: 0.1 }, { t: 16.5, e: 'smile', blend: 0.4 }, { t: 17.5, e: 'cheer', blend: 0.1 }, { t: 21.5, e: 'smile', blend: 0.5 }],
    path: [P(-3, benchX, 4.3, true), P(40, benchX, 4.3, true)], seatY: 0.53,
    sit: [{ t: 0, v: 1 }, { t: 17.5, v: 1 }, { t: 17.85, v: 0 }, { t: 23.0, v: 0 }, { t: 23.7, v: 1 }],
    face: [{ t: -3, mode: 'target', target: (t) => [ball.positionAt(t).x, ball.positionAt(t).z], omega: 3 }],
    arms: [{ t: 0, mode: 'down' }, { t: 15.5, mode: 'headHands', blend: 0.12 }, { t: 16.5, mode: 'down' }, { t: 17.55, mode: 'clap' }, { t: 21.5, mode: 'clap' }, { t: 23.7, mode: 'down' }],
    look_: [{ t: 0, target: 'ball' }],
  });
  // 自販機のそばで立って見ている人
  spect(5, {
    expr: [{ t: -3, e: 'neutral' }, { t: 15.5, e: 'surprise', blend: 0.1 }, { t: 16.5, e: 'neutral', blend: 0.4 }, { t: 17.5, e: 'cheer', blend: 0.1 }, { t: 22.0, e: 'smile', blend: 0.5 }],
    path: [P(-3, -9.25, 9.6, true), P(17.5, -9.25, 9.6, true), P(18.2, -8.8, 9.0, true), P(40, -8.8, 9.0, true)],
    face: [{ t: -3, mode: 'target', target: (t) => [ball.positionAt(t).x, ball.positionAt(t).z], omega: 2.5 }],
    crouch: [{ t: 0, v: 0.02 }],
    arms: [{ t: 0, mode: 'hips' }, { t: 15.5, mode: 'headHands', blend: 0.15 }, { t: 16.5, mode: 'hips' }, { t: 17.5, mode: 'celebrate', blend: 0.15 }, { t: 19.5, mode: 'clap' }, { t: 22.5, mode: 'hips' }],
    look_: [{ t: 0, target: 'ball' }],
    clips: [jumpClip({ dip: 17.6, take: 17.75, land: 18.1, end: 18.3, height: 0.3 })],
  });
  // 得点係の子ども：ダンクで跳ね、得点板をめくる
  spect(4, {
    expr: [{ t: -3, e: 'smile' }, { t: 15.5, e: 'surprise', blend: 0.1 }, { t: 16.4, e: 'neutral', blend: 0.4 }, { t: 17.45, e: 'cheer', blend: 0.1 }, { t: 18.75, e: 'smile', blend: 0.3 }, { t: 19.85, e: 'cheer', blend: 0.15 }, { t: 21.5, e: 'smile', blend: 0.5 }],
    path: [P(-3, -8.85, 7.85, true), P(18.7, -8.85, 7.85, true), P(19.0, -8.95, 7.72, true), P(19.8, -8.95, 7.72, true), P(20.2, -8.85, 7.85, true), P(40, -8.85, 7.85, true)],
    face: [
      { t: -3, mode: 'target', target: (t) => [ball.positionAt(t).x, ball.positionAt(t).z], omega: 4 },
      { t: 18.75, mode: 'target', target: [-9.0, 7.2], omega: 8 },
      { t: 19.85, mode: 'target', target: (t) => [ball.positionAt(t).x, ball.positionAt(t).z], omega: 4 },
    ],
    crouch: [{ t: 0, v: 0.03 }],
    arms: [{ t: 0, mode: 'down' }, { t: 15.5, mode: 'headHands', blend: 0.12 }, { t: 16.4, mode: 'down' }, { t: 17.45, mode: 'cheer', blend: 0.12 }, { t: 18.75, mode: 'down' }, { t: 19.85, mode: 'cheer' }, { t: 21.5, mode: 'down' }],
    look_: [{ t: 0, target: 'ball' }, { t: 18.8, target: V3(-9.05, 0.9, 6.9) }, { t: 19.9, target: 'ball' }],
    clips: [
      jumpClip({ dip: 17.5, take: 17.62, land: 17.95, end: 18.1, height: 0.25 }),
      jumpClip({ dip: 18.1, take: 18.2, land: 18.5, end: 18.65, height: 0.22 }),
      // めくる：右手を伸ばして上から下へ
      {
        t0: M.flip - 0.35, t1: M.flip + 0.45,
        arms(k, t, f, out) {
          if (k !== RIGHT) return 0;
          const u = Math.min(1, Math.max(0, (t - (M.flip - 0.05)) / 0.35));
          const w = Math.min(1, (t - (M.flip - 0.35)) / 0.25) * (1 - Math.max(0, (t - (M.flip + 0.25)) / 0.2));
          out.wrist.set(-8.98, 1.3 - u * 0.32, 7.3 + u * 0.05);
          out.palm.set(1, -0.2, 0).normalize();
          out.fingers.set(0, 1, 0);
          out.pole = (out.pole ?? new THREE.Vector3()).set(0, -1, 0.5);
          return Math.max(0, w);
        },
      },
    ],
  });

  // ===================================================================== 組み立て
  for (const r of [...roles, ...crowd]) {
    const opts: ActorOptions = {
      name: r.name, path: r.path, face: r.face, crouch: r.crouch, width: r.width, lean: r.lean, stagger: r.stagger,
      arms: r.arms, look: r.look_, clips: r.clips, scale: r.scale, energy: r.energy, seatY: r.seatY, sit: r.sit, expr: r.expr,
      // 足運びの直しは、3P のシュートがリングに当たった後から（3P の場面までの動きは元のまま残す）
      reachFixFrom: REACH_FIX_FROM,
      syncAt: SYNC_AT[r.name],
    };
    const actor = new Actor(opts);
    cast.add(actor, r.look);
    ball.actors.set(r.name, actor);
    if (!r.name.startsWith('crowd')) actor.handProvider = (t, k, f, out) => ball.handTarget(r.name, k, t, f, out);
    actor.ballProvider = (t) => ball.positionAt(t, new THREE.Vector3());
  }

  // ===================================================================== リング・ボード・観客の反応
  const rimBend = (t: number) => {
    let a = 0;
    // 外れたシュート：小さく跳ねる
    if (t > M.rimHit) a += -0.03 * Math.exp(-(t - M.rimHit) * 7) * Math.sin((t - M.rimHit) * 38);
    // ダンク：叩き込んだ瞬間にグッと沈み（約 14 度）、揺れながらぶら下がりの重み（8.6 度）に落ち着く。
    // 手を離すと、上へ跳ね返ってからビヨンビヨンと戻る
    if (t > M.slam) a += t < M.release ? hangBend(t) : hangBend(M.release) * (1 - springStep(t - M.release, 0.14, 36));
    return a;
  };
  /** 減衰振動の単位ステップ応答（0 から 1 へ、行き過ぎてから落ち着く）。zeta：減衰の強さ、wd：揺れの速さ（rad/s） */
  function springStep(u: number, zeta: number, wd: number) {
    const r = Math.sqrt(1 - zeta * zeta);
    const wn = wd / r;
    return 1 - Math.exp(-zeta * wn * u) * (Math.cos(wd * u) + (zeta / r) * Math.sin(wd * u));
  }
  /** ぶら下がっている間のリングの沈み */
  function hangBend(t: number) {
    return 0.15 * springStep(t - M.slam, 0.12, 120);
  }
  // リングを握る点：リングのしなりと板の揺れに合わせて動く（手がリングから浮かないように）
  const RIM_PIVOT = V3(0, RIM_Y, BOARD_Z);
  const BOARD_PIVOT = V3(0, 3.5, BOARD_Z - 0.1);
  const X_AXIS = V3(1, 0, 0);
  const gripEuler = new THREE.Euler();
  const gripAt = (t: number) => {
    const p = GRIP.clone().sub(RIM_PIVOT).applyAxisAngle(X_AXIS, rimBend(t)).add(RIM_PIVOT);
    const [tilt, sway] = boardShake(t);
    return p.sub(BOARD_PIVOT).applyEuler(gripEuler.set(tilt, 0, sway)).add(BOARD_PIVOT);
  };
  const boardShake = (t: number): [number, number] => {
    let tilt = 0, sway = 0;
    const k = (t0: number, amp: number) => {
      if (t < t0) return;
      const u = t - t0;
      const e = amp * Math.exp(-u * 4.2);
      tilt += e * Math.sin(u * 29);
      sway += e * 0.6 * Math.sin(u * 23 + 1.1);
    };
    k(M.rimHit, 0.004);
    k(M.slam, 0.026);
    k(M.release, 0.012);
    return [tilt, sway];
  };
  const scoreFlip = (t: number) => Math.min(1, Math.max(0, (t - M.flip) / 0.55));
  const excitement = (t: number) => {
    if (t < ex.t1) return 0;
    if (t < ex.t2) return 0.35;
    if (t < ex.t3) return 1;
    return Math.max(0, 1 - (t - ex.t3) / 2);
  };

  // スローモーション：踏み切りからリングを通過するまで
  const speed: SpeedKey[] = [
    { s: 0, speed: 1 },
    { s: 15.25, speed: 1 },
    { s: 15.36, speed: 0.55 },
    { s: 15.6, speed: 0.55 },
    { s: 15.8, speed: 1 },
    { s: 16.7, speed: 1 },
    // ダンクの緩急：上昇と振りかぶりはスロー → 振り下ろしは実際の速さ近くまで一気に → 叩き込んだ瞬間に
    // ほんの一瞬（約 0.12 秒）ほとんど止まる → リングの沈みとぶら下がりの余韻はまたスロー
    { s: 16.92, speed: 0.26 },
    { s: 17.18, speed: 0.26 },
    { s: 17.25, speed: 0.95 },
    { s: M.slam - 0.004, speed: 0.95 },
    { s: M.slam - 0.0005, speed: 0.05 },
    { s: M.resume, speed: 0.05 },
    { s: M.slam + 0.015, speed: 0.3 },
    { s: 17.5, speed: 0.3 },
    { s: 17.85, speed: 1 },
    { s: 18.12, speed: 1 },
    { s: 18.3, speed: 0.6 },
    { s: 18.75, speed: 0.6 },
    { s: 18.95, speed: 1 },
  ];

  // ===================================================================== カメラ
  const cam: CamKey[] = [
    { s: -2.8, target: [0.4, 0.4, 3.2], az: 122, el: 41, dist: 35, band: 0.2 },
    { s: -0.6, target: [0.5, 0.6, 4.2], az: 116, el: 35, dist: 27, band: 0.17 },
    { s: 1.4, target: [0.5, 0.85, 6.6], az: 109, el: 27, dist: 15.5, band: 0.14 },
    { s: 3.2, target: [0.3, 0.95, 8.0], az: 108, el: 19, dist: 8.6, band: 0.15 },
    { s: 5.6, target: [0.3, 0.92, 7.9], az: 106, el: 18, dist: 8.0, band: 0.15 },
    { s: 7.0, target: [0.5, 0.95, 7.5], az: 106, el: 19, dist: 8.8, band: 0.15 },
    { s: 7.7, target: [2.0, 0.95, 6.0], az: 106, el: 25, dist: 14, band: 0.13 },
    { s: 8.9, target: [3.6, 1.1, 4.6], az: 110, el: 25, dist: 14.5, band: 0.13 },
    { s: 10.4, target: [2.9, 1.5, 2.7], az: 112, el: 25, dist: 15.5, band: 0.14 },
    { s: 12.2, target: [0.2, 1.4, 2.4], az: 110, el: 26, dist: 14.5, band: 0.13 },
    { s: 13.4, target: [-1.2, 1.0, 5.4], az: 118, el: 26, dist: 13.5, band: 0.13 },
    { s: 14.3, target: [-1.9, 1.0, 7.0], az: 136, el: 20, dist: 9.6, band: 0.14 },
    { s: 15.2, target: [-1.9, 0.95, 6.7], az: 128, el: 17, dist: 8.2, band: 0.15 },
    { s: 15.7, target: [-1.4, 1.0, 5.8], az: 122, el: 17, dist: 8.8, band: 0.15 },
    { s: 16.25, target: [-0.9, 1.25, 3.6], az: 112, el: 17, dist: 9.6, band: 0.15 },
    { s: 16.85, target: [-0.35, 1.9, 1.45], az: 92, el: 13, dist: 9.0, band: 0.22 },
    // 振り下ろしの間に下がりながら回り込み、止まった瞬間に少し見上げる角度でグッと寄る。その後は少し引く
    { s: 17.18, target: [-0.12, 2.15, 0.62], az: 92, el: 10, dist: 7.6, band: 0.24 },
    { s: M.slam - 0.004, target: [-0.1, 2.4, 0.5], az: 95, el: 5, dist: 6.6, band: 0.24 },
    { s: M.resume, target: [-0.06, 2.55, 0.42], az: 99, el: -1, dist: 5.2, band: 0.26 },
    { s: 17.45, target: [-0.08, 2.3, 0.5], az: 97, el: 4, dist: 6.0, band: 0.24 },
    { s: 17.75, target: [-0.1, 1.95, 0.65], az: 92, el: 12, dist: 8.0, band: 0.22 },
    { s: 18.05, target: [-0.12, 1.45, 0.85], az: 84, el: 9, dist: 6.0, band: 0.2 },
    { s: 18.45, target: [-0.14, 1.52, 0.92], az: 74, el: 5, dist: 3.3, band: 0.24 },
    { s: 18.85, target: [-0.2, 1.48, 1.1], az: 78, el: 7, dist: 4.2, band: 0.22 },
    { s: 19.3, target: [-0.35, 1.45, 2.1], az: 92, el: 13, dist: 8.6, band: 0.16 },
    { s: 20.2, target: [-0.3, 1.2, 1.9], az: 104, el: 25, dist: 12.5, band: 0.13 },
    { s: 22.2, target: [0.0, 0.8, 3.0], az: 112, el: 32, dist: 22, band: 0.16 },
    { s: 25.0, target: [0.4, 0.4, 3.2], az: 120, el: 40, dist: 34, band: 0.2 },
    { s: 26.0, target: [0.4, 0.4, 3.2], az: 122, el: 41, dist: 35, band: 0.2 },
  ];

  events.sort((a, b) => a.s - b.s);
  return {
    cast, ball, events, speed, storyStart: -2.8, storyEnd: 26.0, marks: M,
    rimBend, boardShake, scoreFlip, excitement, cam,
  };
}
