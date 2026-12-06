// 人体の寸法・姿勢の入れ物・IK
import * as THREE from 'three';
import { FaceParams, neutralFace } from '../anim/expressions';

/** 体の寸法（m）。頭・手・靴は少し大きめにしてフィギュアらしく。 */
export const DIM = {
  ankleH: 0.085,
  shin: 0.47,
  thigh: 0.46,
  hipW: 0.095,
  hipDown: 0.05,
  waistUp: 0.1,
  torso: 0.47,
  shoulderY: 0.40,
  shoulderW: 0.205,
  neck: 0.085,
  headR: 0.128,
  upperArm: 0.30,
  foreArm: 0.275,
  hand: 0.1,
  footFwd: 0.2,
  footBack: 0.065,
};
export const LEG = DIM.thigh + DIM.shin;
/** まっすぐ立ったときの骨盤の高さ */
export const STAND_PELVIS = DIM.ankleH + LEG * 0.985 + DIM.hipDown;

export const LEFT = 0;
export const RIGHT = 1;
/** 左は体の +X、右は -X */
export const SIDE = [1, -1] as const;

const V = () => new THREE.Vector3();
const Q = () => new THREE.Quaternion();

export class Pose {
  pelvis = V();
  pelvisQ = Q();
  waist = V();
  chestQ = Q();
  neck = V();
  head = V();
  headQ = Q();
  shoulder = [V(), V()];
  elbow = [V(), V()];
  wrist = [V(), V()];
  handQ = [Q(), Q()];
  hip = [V(), V()];
  knee = [V(), V()];
  ankle = [V(), V()];
  footQ = [Q(), Q()];
  /** 体の前方向（水平） */
  forward = V();
  /** 表情 */
  face: FaceParams = neutralFace();
}

const _d = new THREE.Vector3();
const _n = new THREE.Vector3();

/**
 * 2関節の IK。root から target へ、長さ l1, l2。pole の方向へ中間の関節を曲げる。
 * 届かないときは伸び切った位置で止める。mid と end に結果。
 */
export function solveTwoBone(
  root: THREE.Vector3, target: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3,
  mid: THREE.Vector3, end: THREE.Vector3,
) {
  _d.subVectors(target, root);
  let dist = _d.length();
  if (dist < 1e-5) { _d.set(0, -1, 0); dist = 1e-5; } else _d.divideScalar(dist);
  const maxR = (l1 + l2) * 0.9995;
  const minR = Math.abs(l1 - l2) + 0.01;
  const d = Math.min(maxR, Math.max(minR, dist));
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  _n.copy(pole).addScaledVector(_d, -pole.dot(_d));
  if (_n.lengthSq() < 1e-8) {
    _n.set(0, 0, 1).addScaledVector(_d, -_d.z);
    if (_n.lengthSq() < 1e-8) _n.set(1, 0, 0);
  }
  _n.normalize();
  mid.copy(root).addScaledVector(_d, a).addScaledVector(_n, h);
  end.copy(root).addScaledVector(_d, d);
  return dist <= maxR;
}

const _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3();
/** y 軸を a→b に向け、z 軸を ref に近づけた行列 */
export function boneMatrix(m: THREE.Matrix4, a: THREE.Vector3, b: THREE.Vector3, ref: THREE.Vector3) {
  _y.subVectors(b, a);
  const len = _y.length();
  if (len < 1e-6) _y.set(0, 1, 0); else _y.divideScalar(len);
  _z.copy(ref).addScaledVector(_y, -ref.dot(_y));
  if (_z.lengthSq() < 1e-8) {
    _z.set(0, 0, 1).addScaledVector(_y, -_y.z);
    if (_z.lengthSq() < 1e-8) _z.set(1, 0, 0);
  }
  _z.normalize();
  _x.crossVectors(_y, _z);
  m.makeBasis(_x, _y, _z);
  m.setPosition(a);
  return m;
}

/** 前方向 fwd（z）と上方向 up（y）から回転 */
export function quatFromForwardUp(q: THREE.Quaternion, fwd: THREE.Vector3, up: THREE.Vector3) {
  _z.copy(fwd).normalize();
  _y.copy(up).addScaledVector(_z, -up.dot(_z));
  if (_y.lengthSq() < 1e-8) _y.set(0, 1, 0);
  _y.normalize();
  _x.crossVectors(_y, _z);
  const m = _m.makeBasis(_x, _y, _z);
  return q.setFromRotationMatrix(m);
}
const _m = new THREE.Matrix4();

export function yawQuat(q: THREE.Quaternion, yaw: number) {
  return q.setFromAxisAngle(_up, yaw);
}
const _up = new THREE.Vector3(0, 1, 0);
