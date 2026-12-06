// ゴール：支柱・アーム・ボード・リング・ネット
import * as THREE from 'three';
import { BOARD_BOTTOM, BOARD_H, BOARD_W, BOARD_Z, POLE_Z, RIM_R, RIM_TUBE, RIM_Y } from './layout';
import { canvas, toTexture } from './textures';

export const NET_AROUND = 12;
export const NET_ROWS = 6;
export const NET_LEN = 0.44;

/** ネットの結び目の静止位置（行 r, 周 k） */
export function netRest(r: number, k: number, out = new THREE.Vector3()) {
  const t = r / NET_ROWS;
  const ang = ((k + (r % 2) * 0.5) / NET_AROUND) * Math.PI * 2;
  const rad = RIM_R * 0.97 * (1 - t) + 0.135 * t - Math.sin(t * Math.PI) * 0.012;
  return out.set(Math.cos(ang) * rad, RIM_Y - t * NET_LEN, Math.sin(ang) * rad);
}
export const netIndex = (r: number, k: number) => r * NET_AROUND + (((k % NET_AROUND) + NET_AROUND) % NET_AROUND);

/** 糸のつながり（結び目の番号の組） */
export function netLinks() {
  const links: [number, number][] = [];
  for (let r = 0; r < NET_ROWS; r++) {
    for (let k = 0; k < NET_AROUND; k++) {
      const a = netIndex(r, k);
      if (r % 2 === 0) {
        links.push([a, netIndex(r + 1, k)], [a, netIndex(r + 1, k - 1)]);
      } else {
        links.push([a, netIndex(r + 1, k)], [a, netIndex(r + 1, k + 1)]);
      }
    }
  }
  return links;
}

function boardTexture() {
  const W = 512, H = Math.round((512 * BOARD_H) / BOARD_W);
  const { c, g } = canvas(W, H);
  g.fillStyle = '#f6f4ee';
  g.fillRect(0, 0, W, H);
  const px = W / BOARD_W;
  g.strokeStyle = '#1e2126';
  g.lineWidth = 0.05 * px;
  g.strokeRect(0.025 * px, 0.025 * px, W - 0.05 * px, H - 0.05 * px);
  // リングの上の四角（下端がリングの高さ）
  const rw = 0.59 * px, rh = 0.45 * px;
  const bottom = H - (RIM_Y - BOARD_BOTTOM) * px;
  g.lineWidth = 0.05 * px;
  g.strokeRect(W / 2 - rw / 2, bottom - rh, rw, rh);
  // かすかな汚れ
  g.fillStyle = 'rgba(120,110,90,0.08)';
  for (let k = 0; k < 30; k++) {
    g.beginPath();
    g.arc(W / 2 + (Math.random() - 0.5) * 90, bottom - 60 + (Math.random() - 0.5) * 50, 4 + Math.random() * 10, 0, Math.PI * 2);
    g.fill();
  }
  return toTexture(c);
}

export class Hoop {
  readonly group = new THREE.Group();
  /** ボードとリングをまとめて揺らす */
  readonly boardPivot = new THREE.Group();
  /** リングのしなり（ボードの前面を軸に回る） */
  readonly rimPivot = new THREE.Group();
  readonly net: THREE.InstancedMesh;
  readonly links = netLinks();
  readonly nodes: Float32Array;
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private up = new THREE.Vector3(0, 1, 0);
  private a = new THREE.Vector3();
  private b = new THREE.Vector3();
  private d = new THREE.Vector3();
  private s = new THREE.Vector3();

  constructor() {
    const g = this.group;
    const steel = new THREE.MeshStandardMaterial({ color: 0x34495c, roughness: 0.5, metalness: 0.35 });
    const pad = new THREE.MeshStandardMaterial({ color: 0x1f3d6b, roughness: 0.8 });
    const shadow = (o: THREE.Mesh) => { o.castShadow = true; o.receiveShadow = true; return o; };

    // 支柱
    const poleH = 4.15;
    const pole = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.2, poleH, 0.2), steel));
    pole.position.set(0, poleH / 2, POLE_Z);
    g.add(pole);
    const padM = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.9, 0.42), pad));
    padM.position.set(0, 0.95, POLE_Z);
    g.add(padM);
    const foot = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.7), steel));
    foot.position.set(0, 0.04, POLE_Z);
    g.add(foot);
    // アーム（上下2本と斜めの補強）
    const armLen = BOARD_Z - POLE_Z - 0.12;
    for (const y of [3.2, 3.85]) {
      const arm = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, armLen), steel));
      arm.position.set(0, y, POLE_Z + armLen / 2 + 0.05);
      g.add(arm);
    }
    const brace = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, Math.hypot(armLen, 0.65)), steel));
    brace.position.set(0, (3.2 + 3.85) / 2, POLE_Z + armLen / 2 + 0.05);
    brace.rotation.x = Math.atan2(0.65, armLen);
    g.add(brace);

    // ボード（アームの先を軸に揺れる）
    this.boardPivot.position.set(0, 3.5, BOARD_Z - 0.1);
    g.add(this.boardPivot);
    const boardMat = new THREE.MeshStandardMaterial({ map: boardTexture(), roughness: 0.35 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xe9e6df, roughness: 0.5 });
    const board = shadow(
      new THREE.Mesh(new THREE.BoxGeometry(BOARD_W, BOARD_H, 0.06), [edgeMat, edgeMat, edgeMat, edgeMat, boardMat, edgeMat]),
    );
    board.position.set(0, BOARD_BOTTOM + BOARD_H / 2 - 3.5, 0.07);
    this.boardPivot.add(board);
    const frame = shadow(new THREE.Mesh(new THREE.BoxGeometry(BOARD_W * 0.7, 0.5, 0.08), steel));
    frame.position.set(0, board.position.y, 0.0);
    this.boardPivot.add(frame);

    // リング
    this.rimPivot.position.set(0, RIM_Y - 3.5, 0.1);
    this.boardPivot.add(this.rimPivot);
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xe0522c, roughness: 0.35, metalness: 0.4 });
    const rim = shadow(new THREE.Mesh(new THREE.TorusGeometry(RIM_R + RIM_TUBE, RIM_TUBE, 10, 48), rimMat));
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, 0, -BOARD_Z);
    this.rimPivot.add(rim);
    const bracket = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, -BOARD_Z - RIM_R), rimMat));
    bracket.position.set(0, -0.01, (-BOARD_Z - RIM_R) / 2);
    this.rimPivot.add(bracket);
    const plateM = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 0.03), rimMat));
    plateM.position.set(0, -0.07, 0.0);
    this.rimPivot.add(plateM);
    // ネットを掛ける小さな鉤
    for (let k = 0; k < NET_AROUND; k++) {
      const a = (k / NET_AROUND) * Math.PI * 2;
      const hook = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.03, 0.012), rimMat);
      hook.position.set(Math.cos(a) * (RIM_R + 0.002), -0.025, Math.sin(a) * (RIM_R + 0.002) - BOARD_Z);
      this.rimPivot.add(hook);
    }

    // ネット（糸1本を細い筒1つで）
    const netGeo = new THREE.CylinderGeometry(1, 1, 1, 5, 1, true);
    const netMat = new THREE.MeshStandardMaterial({ color: 0xf8f6ef, roughness: 0.9 });
    this.net = new THREE.InstancedMesh(netGeo, netMat, this.links.length);
    this.net.castShadow = true;
    this.net.frustumCulled = false;
    g.add(this.net);
    this.nodes = new Float32Array((NET_ROWS + 1) * NET_AROUND * 3);
    const v = new THREE.Vector3();
    for (let r = 0; r <= NET_ROWS; r++) for (let k = 0; k < NET_AROUND; k++) {
      netRest(r, k, v);
      const i = netIndex(r, k) * 3;
      this.nodes[i] = v.x; this.nodes[i + 1] = v.y; this.nodes[i + 2] = v.z;
    }
    this.updateNet();
  }

  /** nodes（ワールド座標）からネットの糸を置き直す */
  updateNet() {
    const n = this.nodes;
    for (let i = 0; i < this.links.length; i++) {
      const [ia, ib] = this.links[i];
      this.a.set(n[ia * 3], n[ia * 3 + 1], n[ia * 3 + 2]);
      this.b.set(n[ib * 3], n[ib * 3 + 1], n[ib * 3 + 2]);
      this.d.subVectors(this.b, this.a);
      const len = this.d.length();
      this.d.divideScalar(len || 1);
      this.q.setFromUnitVectors(this.up, this.d);
      this.s.set(0.0075, len + 0.008, 0.0075);
      this.a.add(this.b).multiplyScalar(0.5);
      this.m.compose(this.a, this.q, this.s);
      this.net.setMatrixAt(i, this.m);
    }
    this.net.instanceMatrix.needsUpdate = true;
  }

  /** ボードの揺れとリングのしなり（ラジアン） */
  setMotion(boardTilt: number, boardSway: number, rimBend: number) {
    this.boardPivot.rotation.set(boardTilt, 0, boardSway);
    this.rimPivot.rotation.set(rimBend, 0, 0);
  }

  /** リングの輪の上の点（しなりを反映したワールド座標） */
  rimWorldMatrix(out: THREE.Matrix4) {
    this.rimPivot.updateWorldMatrix(true, false);
    return out.copy(this.rimPivot.matrixWorld);
  }
}
