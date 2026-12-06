// 検証用：基本の動き（走る・止まる・切り返す・スライド・ジャンプ）
import { Actor, Clip } from '../anim/actor';
import { Cast } from '../play/cast';
import { LOOKS } from '../play/looks';
import { smoothstep } from '../util/math';

export function jumpClip(tDip: number, tTake: number, tLand: number, tEnd: number, height: number): Clip {
  return {
    t0: tDip, t1: tEnd, air: [tTake, tLand],
    body(t, f) {
      let y = 0;
      if (t < tTake) {
        const u = (t - tDip) / (tTake - tDip);
        y = -Math.sin(Math.PI * Math.min(1, u * 1.25)) * 0.22 + (u > 0.8 ? (u - 0.8) * 0.4 : 0);
      } else if (t < tLand) {
        const u = (t - tTake) / (tLand - tTake);
        y = 4 * height * u * (1 - u) + 0.05;
      } else {
        const u = (t - tLand) / (tEnd - tLand);
        y = -Math.sin(Math.PI * Math.min(1, u * 1.4)) * 0.25 * (1 - u);
      }
      f.pelvis.y += y;
      if (t < tTake || t > tLand) f.crouch = Math.max(f.crouch, -y * 2);
    },
    airFoot(k) {
      return [k === 0 ? 0.12 : -0.12, -0.92, 0.08];
    },
  };
}

export function buildLocomotionTest(cast: Cast) {
  // 1：走る → 止まる → 向きを変えて走る
  cast.add(new Actor({
    name: 'ace',
    path: [
      { t: 0, x: -5, z: 6, stop: true },
      { t: 1.0, x: -5, z: 6, stop: true },
      { t: 2.2, x: -1, z: 4 },
      { t: 3.2, x: 2.5, z: 4.6 },
      { t: 4.0, x: 3.6, z: 6.4, stop: true },
      { t: 5.0, x: 3.6, z: 6.4, stop: true },
      { t: 6.4, x: -2, z: 7.5 },
      { t: 7.4, x: -5, z: 6, stop: true },
      { t: 10, x: -5, z: 6, stop: true },
    ],
    face: [{ t: 0, mode: 'travel' }],
    crouch: [{ t: 0, v: 0.12 }],
    arms: [{ t: 0, mode: 'swing' }],
  }), LOOKS.ace.look);
  // 2：守備のスライド（左右）
  cast.add(new Actor({
    name: 'd1',
    path: [
      { t: 0, x: 0, z: 2.5, stop: true },
      { t: 1.0, x: 0, z: 2.5, stop: true },
      { t: 1.8, x: 2.2, z: 2.5, stop: true },
      { t: 2.3, x: 2.2, z: 2.5, stop: true },
      { t: 3.2, x: -1.5, z: 2.5, stop: true },
      { t: 3.7, x: -1.5, z: 2.5, stop: true },
      { t: 4.4, x: 0.5, z: 2.0, stop: true },
      { t: 10, x: 0.5, z: 2.0, stop: true },
    ],
    face: [{ t: 0, mode: 'angle', angle: 0 }],
    crouch: [{ t: 0, v: 0.55 }],
    width: [{ t: 0, v: 0.27 }],
    arms: [{ t: 0, mode: 'defend' }],
    scale: LOOKS.d1.scale,
  }), LOOKS.d1.look);
  // 3：歩く
  cast.add(new Actor({
    name: 'wing',
    path: [
      { t: 0, x: 5, z: 1 },
      { t: 4, x: 5, z: 6 },
      { t: 8, x: 1, z: 8 },
      { t: 10, x: 1, z: 8, stop: true },
    ],
    crouch: [{ t: 0, v: 0.05 }],
    arms: [{ t: 0, mode: 'swing' }],
    scale: LOOKS.wing.scale,
  }), LOOKS.wing.look);
  // 4：その場でジャンプ
  cast.add(new Actor({
    name: 'big',
    path: [{ t: 0, x: -2.5, z: 1.2, stop: true }, { t: 10, x: -2.5, z: 1.2, stop: true }],
    face: [{ t: 0, mode: 'angle', angle: 0.6 }],
    crouch: [{ t: 0, v: 0.2 }],
    arms: [{ t: 0, mode: 'down' }, { t: 1.5, mode: 'rebound' }, { t: 3.2, mode: 'down' }],
    clips: [jumpClip(1.6, 2.0, 2.72, 3.2, 0.7)],
    scale: LOOKS.big.scale,
  }), LOOKS.big.look);
  void smoothstep;
  return 10;
}
