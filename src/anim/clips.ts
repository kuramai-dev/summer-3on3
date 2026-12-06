// 特別な動作（クリップ）：ジャンプ、ジャンプシュート、ダンク、転倒、胸の突き合わせ
import * as THREE from 'three';
import { BodyFrame, Clip, HandTarget } from './actor';
import { LEFT, RIGHT, SIDE, STAND_PELVIS } from '../figure/rig';
import { BALL_R } from '../world/layout';
import { bump, clamp, easeInOut, lerp, smoothstep } from '../util/math';

const _q = new THREE.Quaternion();
const AX = new THREE.Vector3(1, 0, 0);
const AZ = new THREE.Vector3(0, 0, 1);
const UP = new THREE.Vector3(0, 1, 0);

/** 上体を前（+）や後ろ（-）へ倒す */
export function pitchChest(f: BodyFrame, a: number, pelvisShare = 0.3) {
  f.chestQ.multiply(_q.setFromAxisAngle(AX, a));
  f.pelvisQ.multiply(_q.setFromAxisAngle(AX, a * pelvisShare));
}
export function rollChest(f: BodyFrame, a: number) {
  f.chestQ.multiply(_q.setFromAxisAngle(AZ, a));
}

export interface JumpOpts {
  /** 沈み込みの始まり */
  dip: number;
  take: number;
  land: number;
  /** 着地の吸収の終わり */
  end: number;
  height: number;
  dipDepth?: number;
  absorb?: number;
  /** 空中の脚のたたみ具合 0〜1 */
  tuck?: number;
  /** 空中で上体を反らす（-）・かがむ（+） */
  arch?: number;
  armsUp?: number;
  landing?: Clip['landing'];
}

/** 両足のジャンプ（リバウンド、シュート、胸の突き合わせ） */
export function jumpClip(o: JumpOpts): Clip {
  const dipDepth = o.dipDepth ?? 0.2;
  const absorb = o.absorb ?? 0.22;
  const tuck = o.tuck ?? 0.25;
  return {
    t0: o.dip, t1: o.end, air: [o.take, o.land], landing: o.landing,
    body(t, f, a) {
      let y = 0, pitch = 0;
      const S = a.scale;
      if (t < o.take) {
        const u = (t - o.dip) / (o.take - o.dip);
        // 沈んでから一気に伸びる
        y = -dipDepth * Math.sin(Math.PI * Math.min(1, u * 1.15)) * (u < 0.87 ? 1 : 1 - (u - 0.87) / 0.13);
        pitch = 0.3 * Math.sin(Math.PI * u) * (dipDepth / 0.2);
      } else if (t < o.land) {
        const u = (t - o.take) / (o.land - o.take);
        y = 4 * o.height * u * (1 - u) + 0.06 * Math.sin(Math.PI * u);
        pitch = (o.arch ?? 0) * Math.sin(Math.PI * u);
      } else {
        const u = (t - o.land) / (o.end - o.land);
        y = -absorb * Math.sin(Math.PI * Math.min(1, u * 1.6)) * (1 - u * 0.5);
        pitch = 0.35 * Math.sin(Math.PI * Math.min(1, u * 1.6)) * (absorb / 0.22);
      }
      // 地面にいるときの高さを基準に（しゃがみ分は差し引かない）
      if (t >= o.take && t < o.land) f.pelvis.y = Math.max(f.pelvis.y, STAND_PELVIS * S) + y * S;
      else f.pelvis.y += y * S;
      pitchChest(f, pitch);
    },
    airFoot(k, t) {
      const u = clamp((t - o.take) / (o.land - o.take), 0, 1);
      const tk = tuck * Math.sin(Math.PI * u);
      return [SIDE[k] * 0.13, -0.93 + tk * 0.3, 0.05 + tk * 0.2];
    },
  };
}

/** 転倒（足がもつれて尻もち）→ 立ち上がる */
export function fallClip(o: { start: number; sit: number; rise: number; up: number; dir: number }): Clip {
  // dir：倒れる向き（体の基準で +1 なら左へ流れる）
  return {
    t0: o.start, t1: o.up,
    body(t, f) {
      const down = smoothstep(o.start, o.sit, t) * (1 - smoothstep(o.rise, o.up, t));
      // ぐらつき：最初に横へ流れる
      const wob = bump((t - o.start) / (o.sit - o.start)) * (1 - smoothstep(o.rise, o.up, t));
      f.pelvis.y = lerp(f.pelvis.y, 0.2, easeInOut(down));
      f.pelvis.addScaledVector(f.forward, -0.25 * down);
      f.pelvis.addScaledVector(f.left, o.dir * 0.25 * wob);
      pitchChest(f, -0.55 * down + 0.15 * wob, 0.5);
      rollChest(f, -o.dir * 0.35 * wob);
    },
    feet(k, t, f, out) {
      const down = easeInOut(smoothstep(o.start, o.sit, t)) * (1 - easeInOut(smoothstep(o.rise, o.up, t)));
      const s = SIDE[k];
      // 立った位置から、前へ投げ出した足へ
      const stand = new THREE.Vector3(f.x, 0.085, f.z).addScaledVector(f.left, s * 0.25);
      const sit = new THREE.Vector3(f.x, 0.09, f.z).addScaledVector(f.forward, 0.55 + (k === LEFT ? 0.1 : -0.05)).addScaledVector(f.left, s * 0.22);
      // もつれ：内側へ交差しかける
      const tangle = bump((t - o.start) / (o.sit - o.start));
      out.pos.lerpVectors(stand, sit, down).addScaledVector(f.left, -s * 0.18 * tangle);
      out.pos.y += 0.08 * tangle * (k === RIGHT ? 1 : 0.3);
      const yaw = f.yaw + s * 0.25;
      out.q.setFromAxisAngle(UP, yaw).multiply(_q.setFromAxisAngle(AX, -0.6 * down));
    },
    kneePole(k, t, f) {
      return new THREE.Vector3().copy(f.forward).add(new THREE.Vector3(0, 0.6, 0)).addScaledVector(f.left, SIDE[k] * 0.3);
    },
    arms(k, t, f, out) {
      const down = smoothstep(o.start + 0.15, o.sit, t) * (1 - smoothstep(o.rise, o.rise + 0.35, t));
      if (down <= 0) return 0;
      const s = SIDE[k];
      out.wrist.set(f.pelvis.x, 0.08, f.pelvis.z).addScaledVector(f.forward, -0.3).addScaledVector(f.left, s * 0.3);
      out.palm.set(0, -1, 0);
      out.fingers.copy(f.forward).multiplyScalar(-1);
      out.pole = (out.pole ?? new THREE.Vector3()).copy(f.forward).multiplyScalar(-1).addScaledVector(f.left, s);
      return down;
    },
  };
}

export interface DunkOpts {
  gather: number;
  take: number;
  apex: number;
  slam: number;
  release: number;
  land: number;
  end: number;
  /** リングを握る点 */
  grip: THREE.Vector3;
  /** 時刻ごとのリングを握る点（リングのしなりに合わせて動く）。なければ grip のまま */
  gripAt?: (t: number) => THREE.Vector3;
  /** 叩き込む瞬間のボールの位置（右手をそこからリングへ持ち替える） */
  slamBall?: THREE.Vector3;
  height: number;
}

/** リングにぶら下がるときの、握る点から腰までの高さ（腕が握る点に届く長さ） */
const HANG_BELOW = 1.0;

/** 片足踏み切りのトマホークダンク（右手）とリングへのぶら下がり */
export function dunkClip(o: DunkOpts): Clip {
  const g = 9.81;
  const T = o.apex - o.take;
  const v0 = g * T;
  return {
    t0: o.gather, t1: o.end, air: [o.take, o.land], takeoffFoot: LEFT,
    landing: [[0.2, 0.05], [-0.2, -0.05]],
    body(t, f) {
      // つま先立ちで踏み切るので、立っているときより少し高い所から跳ぶ（叩き込む瞬間に腕がボールへ届く高さ）
      const base = STAND_PELVIS + 0.07;
      if (t < o.take) {
        // 踏み切り前の最後の2歩：低く沈んでから伸び上がる
        const u = (t - o.gather) / (o.take - o.gather);
        f.pelvis.y -= 0.16 * Math.sin(Math.PI * Math.min(1, u * 1.1));
        // 踏み切りの直前は、空中の放物線を時間をさかのぼって延ばした線へなめらかに寄せる
        // （踏み切りの瞬間に腰の高さと上向きの速さがつながり、跳ねない）
        const w = smoothstep(o.take - 0.16, o.take, t);
        if (w > 0) f.pelvis.y = lerp(f.pelvis.y, base + v0 * (t - o.take), w);
        pitchChest(f, 0.18 * Math.sin(Math.PI * u) - 0.12 * smoothstep(0.75, 1, u));
        return;
      }
      if (t < o.slam + 0.01) {
        const u = t - o.take;
        f.pelvis.y = base + v0 * u - 0.5 * g * u * u;
        // 空中で反って（ボールを頭の後ろへ）、叩き込む瞬間に体を丸める
        const arch = smoothstep(o.take, o.apex - 0.08, t) * (1 - smoothstep(o.apex - 0.05, o.slam, t));
        const crunch = smoothstep(o.apex - 0.03, o.slam, t);
        pitchChest(f, -0.42 * arch + 0.32 * crunch, 0.45);
        rollChest(f, 0.12 * arch);
        return;
      }
      if (t < o.release) {
        // リングにぶら下がる：手の下で体が少し振れる
        const u = (t - o.slam) / (o.release - o.slam);
        // リングと一緒に体も沈み、弾む
        const hang = (o.gripAt ? o.gripAt(t) : o.grip).y - HANG_BELOW;
        const ySlam = base + v0 * (o.slam - o.take) - 0.5 * g * (o.slam - o.take) ** 2;
        f.pelvis.y = lerp(ySlam, hang, smoothstep(0, 0.35, u)) + Math.sin(u * Math.PI * 2) * 0.03 * (1 - u);
        pitchChest(f, 0.32 * (1 - smoothstep(0, 0.6, u)) - 0.1 * Math.sin(u * Math.PI * 1.5), 0.6);
        return;
      }
      if (t < o.land) {
        const u = t - o.release;
        const hang = (o.gripAt ? o.gripAt(o.release) : o.grip).y - HANG_BELOW;
        f.pelvis.y = hang - 0.5 * g * u * u;
        pitchChest(f, 0.08);
        return;
      }
      const u = (t - o.land) / (o.end - o.land);
      f.pelvis.y -= 0.3 * Math.sin(Math.PI * Math.min(1, u * 1.5)) * (1 - u * 0.4);
      pitchChest(f, 0.4 * Math.sin(Math.PI * Math.min(1, u * 1.5)));
    },
    airFoot(k, t) {
      const R = k === RIGHT;
      // 跳び上がり：右膝を高く引き上げ、左脚（踏み切り脚）は後ろへ流れる
      const fl = smoothstep(o.take, o.take + 0.12, t);
      const p = R ? [-0.13, lerp(-0.93, -0.5, fl), lerp(0.05, 0.42, fl)] : [0.13, lerp(-0.93, -0.88, fl), lerp(0.05, -0.32, fl)];
      // 叩き込む瞬間：両膝を曲げて足を後ろへ畳み、体を丸めて叩きつける
      const tuck = R ? [-0.14, -0.6, -0.26] : [0.14, -0.66, -0.36];
      const wt = smoothstep(o.slam - 0.09, o.slam - 0.01, t);
      // ぶら下がり：膝を曲げた脚が、勢いで前へ振れてから戻る
      const sw = t > o.slam ? Math.sin(Math.min(1, (t - o.slam) / 0.42) * Math.PI) * Math.exp(-(t - o.slam) * 1.5) : 0;
      const hang = R ? [-0.13, -0.74, 0.1 + 0.2 * sw] : [0.13, -0.77, 0.02 + 0.16 * sw];
      const wh = smoothstep(o.slam + 0.03, o.slam + 0.16, t);
      // 手を離したら、着地に向けて脚を伸ばす
      const land = [R ? -0.13 : 0.13, -0.88, 0.06];
      const wl = smoothstep(o.release - 0.02, o.release + 0.14, t);
      return p.map((v, i) => lerp(lerp(lerp(v, tuck[i], wt), hang[i], wh), land[i], wl)) as [number, number, number];
    },
    kneePole(k, t, f) {
      return new THREE.Vector3().copy(f.forward).addScaledVector(UP, 0.2).addScaledVector(f.left, SIDE[k] * 0.15);
    },
    arms(k, t, f, out: HandTarget) {
      if (k === LEFT) {
        // 左手は前上へ伸ばして体を導く
        const w = smoothstep(o.take - 0.1, o.take + 0.12, t) * (1 - smoothstep(o.slam, o.slam + 0.25, t));
        if (w <= 0) return 0;
        out.wrist.copy(f.waist).addScaledVector(f.forward, 0.45).addScaledVector(UP, 0.95).addScaledVector(f.left, 0.25);
        out.palm.copy(f.forward);
        out.fingers.copy(UP).addScaledVector(f.forward, 0.4).normalize();
        out.pole = (out.pole ?? new THREE.Vector3()).copy(f.left).addScaledVector(UP, -0.4);
        return w;
      }
      // 右手：叩き込んだボールの所から、そのままリングを握る（持ち替えの境目で手が下がらないように）。
      // 叩き込むまではボールの手（持ち方 'shoot'）が上書きするので、ここは叩き込む少し前から重み 1
      const w = smoothstep(o.slam - 0.03, o.slam - 0.002, t) * (1 - smoothstep(o.release, o.release + 0.08, t));
      if (w <= 0) return 0;
      out.wrist.copy(o.gripAt ? o.gripAt(t) : o.grip).add(new THREE.Vector3(0, 0.05, 0)).addScaledVector(f.forward, -0.06);
      out.palm.set(0, -1, 0).addScaledVector(f.forward, 0.3).normalize();
      out.fingers.copy(f.forward).addScaledVector(UP, -0.4).normalize();
      if (o.slamBall) {
        // 叩き込んだときの手（ボールの後ろ下）から、0.04 秒でリングへ
        const u = smoothstep(o.slam, o.slam + 0.04, t);
        if (u < 1) {
          const R = BALL_R + 0.028;
          const from = new THREE.Vector3().copy(o.slamBall).addScaledVector(f.forward, -R * 0.95).addScaledVector(UP, -R * 0.55).addScaledVector(f.left, -0.02);
          out.wrist.lerpVectors(from, out.wrist, u);
          const palm0 = new THREE.Vector3().copy(f.forward).addScaledVector(UP, 0.5).normalize();
          const fing0 = new THREE.Vector3().copy(UP).addScaledVector(f.forward, 0.3).normalize();
          out.palm.lerpVectors(palm0, out.palm, u).normalize();
          out.fingers.lerpVectors(fing0, out.fingers, u).normalize();
        }
      }
      out.pole = (out.pole ?? new THREE.Vector3()).copy(f.left).multiplyScalar(-0.6).addScaledVector(f.forward, -0.6);
      return w;
    },
  };
}
