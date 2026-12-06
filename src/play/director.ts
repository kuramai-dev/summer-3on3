// カメラと画面の演出：覗き込む人の視線のように、ゆっくり寄って、見せ場で回り込む
import * as THREE from 'three';
import { PostParams } from '../render/pipeline';
import { clamp, lerp, smoothstep } from '../util/math';
import { TimeWarp, VecTrack } from './timeline';

export interface CamKey {
  /** 物語の時刻 */
  s: number;
  target: [number, number, number];
  az: number;
  el: number;
  dist: number;
  fov?: number;
  /** ピントの帯の半分の高さ */
  band?: number;
}

/** 演出の基準の画面の縦横比（横長 16:9） */
export const BASE_ASPECT = 16 / 9;
const MAX_HALF_FOV = (27 * Math.PI) / 180;

/**
 * 縦長の画面でも、横に見える幅が 16:9 のときと同じになるように合わせる。
 * 画角を広げ（上限あり）、足りない分はカメラを引く。帯の幅は、絵の中の同じ範囲を保つよう縮める。
 */
export function fitAspect(fovDeg: number, aspect: number) {
  const k = Math.max(1, BASE_ASPECT / Math.max(0.2, aspect));
  const half = (fovDeg * Math.PI) / 360;
  const want = Math.tan(half) * k;
  const capped = Math.min(want, Math.tan(Math.max(half, MAX_HALF_FOV)));
  return {
    fov: (Math.atan(capped) * 360) / Math.PI,
    distMul: want / capped,
    bandMul: 1 / k,
  };
}

export class Director {
  private track: VecTrack;
  private v = new Array(9).fill(0);
  private tmp = new THREE.Vector3();
  /** 最後に計算した注目点（眺めるモードへ切り替えるときに使う） */
  readonly target = new THREE.Vector3();

  constructor(keys: CamKey[], private warp: TimeWarp, private storyStart: number, private realEnd: number, private slamReal: number) {
    this.track = new VecTrack(
      keys.map((k) => ({
        t: warp.realAt(k.s - storyStart),
        v: [k.target[0], k.target[1], k.target[2], k.az, k.el, k.dist, k.fov ?? 30, k.band ?? 0.13, 0],
      })),
    );
  }

  /** real：実際の時刻。focus：ピントを合わせたい点。aspect：画面の縦横比 */
  apply(real: number, camera: THREE.PerspectiveCamera, post: PostParams, focus: THREE.Vector3, aspect: number) {
    const v = this.track.eval(real, this.v);
    const [tx, ty, tz, azD, elD, distBase, fovBase, bandBase] = v;
    const fit = fitAspect(fovBase, aspect);
    const dist = distBase * fit.distMul;
    // 手持ちのような、ごくわずかな揺れ（覗き込む人の呼吸）
    const br = Math.sin(real * 0.7) * 0.25 + Math.sin(real * 1.13) * 0.15;
    let az = (azD + br * 0.6) * (Math.PI / 180);
    let el = (elD + Math.sin(real * 0.53) * 0.3) * (Math.PI / 180);
    // ダンクの瞬間：机の上の模型をトンと叩いたような、縦の「ドン」（一度沈んで、小さく弾んで戻る）
    const u = real - this.slamReal;
    const thump = u > 0 ? -Math.exp(-u * 9) * Math.sin(u * 44) * 0.011 * dist : 0;
    this.target.set(tx, ty, tz);
    camera.position.set(
      tx + Math.sin(az) * Math.cos(el) * dist,
      ty + thump + Math.sin(el) * dist,
      tz + Math.cos(az) * Math.cos(el) * dist,
    );
    camera.lookAt(tx, ty + thump, tz);
    if (Math.abs(camera.fov - fit.fov) > 1e-3) {
      camera.fov = fit.fov;
      camera.updateProjectionMatrix();
    }
    camera.updateMatrixWorld();

    // ピント：カメラの注目点とボールの間に合わせる（中央から離れすぎない）
    this.tmp.set(tx, ty, tz).lerp(focus, 0.5).project(camera);
    const span = 0.2 * fit.bandMul;
    const fy = clamp(this.tmp.y * 0.5 + 0.5, 0.5 - span, 0.5 + span);
    post.focusY = lerp(0.5, fy, 0.75);
    post.focusHalf = bandBase * fit.bandMul;
    post.focusSoft = lerp(0.22, 0.32, smoothstep(8, 30, distBase)) * lerp(1, fit.bandMul, 0.6);
    post.blur = 1;

    // 閃光と、最初と最後の紙色へのフェード
    post.flash = u > 0 ? 0.24 * Math.exp(-u * 9) : 0;
    const fadeIn = 1 - smoothstep(0, 1.1, real);
    const fadeOut = smoothstep(this.realEnd - 1.2, this.realEnd - 0.05, real);
    post.fade = Math.max(fadeIn, fadeOut);
    return dist;
  }
}
