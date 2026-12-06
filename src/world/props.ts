// 周りの小物：金網、ベンチ、自動販売機、自転車、得点板、街灯、クーラーボックスなど
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { FENCE_BACK_Z, FENCE_LEFT_X } from './layout';
import { canvas, chainLinkTexture, scoreCardTexture, toTexture, vendingTexture } from './textures';

const shadowed = <T extends THREE.Object3D>(o: T) => {
  o.traverse((c) => {
    if ((c as THREE.Mesh).isMesh) {
      c.castShadow = true;
      c.receiveShadow = true;
    }
  });
  return o;
};

const mat = (color: number, roughness = 0.7, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });

function cyl(r0: number, r1: number, h: number, m: THREE.Material, seg = 10) {
  return new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), m);
}
function rbox(w: number, h: number, d: number, m: THREE.Material, r = 0.03) {
  return new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2, h / 2, d / 2)), m);
}
/** a から b へ伸びる棒 */
function rod(a: THREE.Vector3, b: THREE.Vector3, r: number, m: THREE.Material, seg = 8) {
  const len = a.distanceTo(b);
  const mesh = cyl(r, r, len, m, seg);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return mesh;
}

export function buildFence() {
  const group = new THREE.Group();
  const green = mat(0x2e5a40, 0.6, 0.3);
  const tex = chainLinkTexture();
  const meshMat = new THREE.MeshStandardMaterial({
    color: 0x3c6e4f,
    map: tex,
    alphaTest: 0.5,
    alphaToCoverage: true,
    side: THREE.DoubleSide,
    roughness: 0.55,
    metalness: 0.3,
  });
  const run = (ax: number, az: number, bx: number, bz: number, h: number) => {
    const len = Math.hypot(bx - ax, bz - az);
    const ang = Math.atan2(bz - az, bx - ax);
    const t = tex.clone();
    t.needsUpdate = true;
    t.repeat.set(len / 0.13, h / 0.13);
    const m = meshMat.clone();
    m.map = t;
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(len, h - 0.08), m);
    plane.position.set((ax + bx) / 2, h / 2 + 0.02, (az + bz) / 2);
    plane.rotation.y = -ang;
    plane.castShadow = true;
    plane.receiveShadow = true;
    group.add(plane);
    const n = Math.round(len / 2.4);
    for (let i = 0; i <= n; i++) {
      const x = ax + ((bx - ax) * i) / n, z = az + ((bz - az) * i) / n;
      const post = cyl(0.05, 0.05, h + 0.1, green);
      post.position.set(x, (h + 0.1) / 2, z);
      group.add(post);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), green);
      cap.position.set(x, h + 0.1, z);
      group.add(cap);
    }
    group.add(rod(new THREE.Vector3(ax, h, az), new THREE.Vector3(bx, h, bz), 0.035, green));
    group.add(rod(new THREE.Vector3(ax, 0.1, az), new THREE.Vector3(bx, 0.1, bz), 0.02, green));
  };
  run(FENCE_LEFT_X, FENCE_BACK_Z, 11.2, FENCE_BACK_Z, 3.6);
  run(FENCE_LEFT_X, FENCE_BACK_Z, FENCE_LEFT_X, 11.6, 2.4);
  return shadowed(group);
}

export function buildBench(x: number, z0: number, z1: number, flip = false) {
  const g = new THREE.Group();
  const wood = mat(0xb67a45, 0.65);
  const iron = mat(0x2c3238, 0.5, 0.5);
  const len = z1 - z0;
  for (let k = 0; k < 3; k++) {
    const slat = rbox(0.13, 0.04, len, wood, 0.015);
    slat.position.set(x - 0.15 + k * 0.15, 0.45, (z0 + z1) / 2);
    g.add(slat);
  }
  for (let k = 0; k < 2; k++) {
    const back = rbox(0.04, 0.12, len, wood, 0.015);
    back.position.set(x + 0.27, 0.68 + k * 0.17, (z0 + z1) / 2);
    back.rotation.z = -0.12;
    g.add(back);
  }
  for (const z of [z0 + 0.25, z1 - 0.25]) {
    const leg = rbox(0.55, 0.06, 0.06, iron, 0.02);
    leg.position.set(x + 0.02, 0.4, z);
    g.add(leg);
    g.add(rod(new THREE.Vector3(x - 0.2, 0, z), new THREE.Vector3(x - 0.2, 0.42, z), 0.03, iron));
    g.add(rod(new THREE.Vector3(x + 0.22, 0, z), new THREE.Vector3(x + 0.3, 0.95, z), 0.03, iron));
  }
  if (flip) {
    // x を中心に裏返して +X を向かせる
    g.position.x = 2 * x;
    g.scale.x = -1;
  }
  return shadowed(g);
}

export function buildVending(x: number, z: number, yaw: number) {
  const g = new THREE.Group();
  const body = rbox(1.0, 1.85, 0.75, mat(0xe9edf0, 0.45, 0.1), 0.04);
  body.position.y = 0.925;
  g.add(body);
  const front = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 1.74),
    new THREE.MeshStandardMaterial({ map: vendingTexture(), emissive: 0xffffff, emissiveIntensity: 0.0, roughness: 0.3 }),
  );
  const em = front.material as THREE.MeshStandardMaterial;
  em.emissiveMap = em.map;
  em.emissiveIntensity = 0.55;
  front.position.set(0, 0.95, 0.377);
  g.add(front);
  const roof = rbox(1.06, 0.06, 0.8, mat(0x1d5fae, 0.5), 0.02);
  roof.position.y = 1.88;
  g.add(roof);
  // 横の空き缶入れ
  const bin = cyl(0.2, 0.2, 0.7, mat(0x3a7fc4, 0.5, 0.2), 14);
  bin.position.set(0.75, 0.35, 0.1);
  g.add(bin);
  const lid = cyl(0.21, 0.21, 0.06, mat(0xe8eef2, 0.5), 14);
  lid.position.set(0.75, 0.72, 0.1);
  g.add(lid);
  g.position.set(x, 0, z);
  g.rotation.y = yaw;
  return shadowed(g);
}

export function buildBicycle(x: number, z: number, yaw: number) {
  const g = new THREE.Group();
  const frame = mat(0x4fb3a5, 0.45, 0.3);
  const tire = mat(0x1e1e22, 0.85);
  const metal = mat(0xb8bcc0, 0.3, 0.8);
  const R = 0.33;
  for (const px of [-0.52, 0.52]) {
    const w = new THREE.Mesh(new THREE.TorusGeometry(R, 0.028, 8, 30), tire);
    w.position.set(px, R, 0);
    g.add(w);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI;
      g.add(rod(new THREE.Vector3(px - Math.cos(a) * R, R - Math.sin(a) * R, 0), new THREE.Vector3(px + Math.cos(a) * R, R + Math.sin(a) * R, 0), 0.004, metal, 4));
    }
  }
  const V = (a: number, b: number) => new THREE.Vector3(a, b, 0);
  const bb = V(-0.05, R - 0.02), seat = V(-0.18, 0.86), head = V(0.42, 0.88);
  g.add(rod(V(-0.52, R), bb, 0.022, frame));
  g.add(rod(V(-0.52, R), seat, 0.02, frame));
  g.add(rod(bb, seat, 0.026, frame));
  g.add(rod(bb, head, 0.028, frame));
  g.add(rod(seat.clone().add(V(0.02, -0.06)), head.clone().add(V(0, -0.04)), 0.024, frame));
  g.add(rod(head, V(0.52, R), 0.022, frame));
  g.add(rod(head, V(0.38, 1.0), 0.018, metal));
  const bar = rod(new THREE.Vector3(0.38, 1.0, -0.26), new THREE.Vector3(0.38, 1.0, 0.26), 0.016, metal);
  g.add(bar);
  const saddle = rbox(0.22, 0.05, 0.1, mat(0x2a2522, 0.6), 0.02);
  saddle.position.set(-0.2, 0.9, 0);
  g.add(saddle);
  const basket = rbox(0.28, 0.2, 0.32, mat(0x9b8a6a, 0.9), 0.02);
  basket.position.set(0.55, 0.92, 0);
  g.add(basket);
  g.position.set(x, 0, z);
  g.rotation.set(0, yaw, 0.08);
  return shadowed(g);
}

export function buildStreetLight(x: number, z: number) {
  const g = new THREE.Group();
  const grey = mat(0x6d747a, 0.5, 0.5);
  g.add(rod(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 5.6, 0), 0.08, grey, 10));
  g.add(rod(new THREE.Vector3(0, 5.6, 0), new THREE.Vector3(0.9, 6.0, 0.4), 0.05, grey, 8));
  const lamp = rbox(0.6, 0.14, 0.3, mat(0xdfe3e6, 0.4, 0.2), 0.05);
  lamp.position.set(1.05, 5.98, 0.45);
  lamp.rotation.y = -0.4;
  g.add(lamp);
  g.position.set(x, 0, z);
  return shadowed(g);
}

export function buildCooler(x: number, z: number, yaw: number) {
  const g = new THREE.Group();
  const box = rbox(0.6, 0.38, 0.38, mat(0x2f8fd8, 0.5), 0.05);
  box.position.y = 0.19;
  g.add(box);
  const lid = rbox(0.62, 0.07, 0.4, mat(0xf2f4f5, 0.5), 0.03);
  lid.position.y = 0.4;
  g.add(lid);
  const bottle = cyl(0.04, 0.04, 0.24, mat(0x9fd7ef, 0.2), 10);
  bottle.position.set(0.15, 0.55, 0.05);
  g.add(bottle);
  const cap = cyl(0.025, 0.025, 0.04, mat(0xf06a3a, 0.4), 8);
  cap.position.set(0.15, 0.69, 0.05);
  g.add(cap);
  g.position.set(x, 0, z);
  g.rotation.y = yaw;
  return shadowed(g);
}

export function buildBag(x: number, y: number, z: number, yaw: number, color: number) {
  const g = new THREE.Group();
  const bag = rbox(0.62, 0.3, 0.32, mat(color, 0.8), 0.12);
  bag.position.y = 0.15;
  g.add(bag);
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.018, 6, 16, Math.PI), mat(0x222222, 0.8));
  strap.position.y = 0.3;
  g.add(strap);
  g.position.set(x, y, z);
  g.rotation.y = yaw;
  return shadowed(g);
}

/** 得点板：めくれる数字カード */
export class ScoreBoard {
  readonly group = new THREE.Group();
  private flipper: THREE.Group;
  /** SUN（左）のカード：[めくる前の 20、下の 21] */
  private sunCards: { mat: THREE.MeshStandardMaterial; text: string }[] = [];
  private cardCache = new Map<string, THREE.Texture>();

  /** SUN のカードの色を変える（チームの色の組を切り替えたとき） */
  setSunColors(bg: string, fg: string) {
    for (const c of this.sunCards) c.mat.map = this.cardTexture(c.text, bg, fg);
  }

  private cardTexture(text: string, bg: string, fg: string) {
    const key = `${text}|${bg}|${fg}`;
    let t = this.cardCache.get(key);
    if (!t) { t = scoreCardTexture(text, bg, fg); this.cardCache.set(key, t); }
    return t;
  }

  constructor(x: number, z: number, yaw: number, sun: [string, string] = ['#c41f38', '#f6f1e6']) {
    const g = this.group;
    const tableTop = rbox(1.3, 0.05, 0.6, mat(0xe8e1d2, 0.6), 0.02);
    tableTop.position.y = 0.72;
    g.add(tableTop);
    const leg = mat(0x8a8f94, 0.4, 0.6);
    for (const sx of [-0.58, 0.58]) for (const sz of [-0.24, 0.24]) {
      const l = cyl(0.02, 0.02, 0.72, leg, 6);
      l.position.set(sx, 0.36, sz);
      g.add(l);
    }
    // 2つのめくり台
    const stand = mat(0x3a3f45, 0.5, 0.3);
    const cardGeo = new THREE.PlaneGeometry(0.4, 0.5);
    const mkCard = (text: string, bg: string, fg: string, isSun: boolean) => {
      const m = new THREE.MeshStandardMaterial({ map: this.cardTexture(text, bg, fg), roughness: 0.6, side: THREE.DoubleSide });
      if (isSun) this.sunCards.push({ mat: m, text });
      return new THREE.Mesh(cardGeo, m);
    };
    const sets: [number, string, string, string, string][] = [
      [-0.3, '20', '21', sun[0], sun[1]],
      [0.3, '19', '19', '#22335c', '#f4f0e4'],
    ];
    let flipper: THREE.Group | null = null;
    for (const [sx, now, next, bg, fg] of sets) {
      const a = rbox(0.46, 0.6, 0.06, stand, 0.02);
      a.position.set(sx, 1.05, -0.06);
      a.rotation.x = -0.18;
      g.add(a);
      const under = mkCard(next, bg, fg, sx < 0);
      under.position.set(sx, 1.06, -0.02);
      under.rotation.x = -0.18;
      g.add(under);
      // 上のカード：上端を軸にめくる
      const hinge = new THREE.Group();
      hinge.position.set(sx, 1.06 + 0.25 * Math.cos(0.18), -0.02 + 0.25 * Math.sin(0.18) + 0.005);
      hinge.rotation.x = -0.18;
      const top = mkCard(now, bg, fg, sx < 0);
      top.position.set(0, -0.25, 0.006);
      hinge.add(top);
      g.add(hinge);
      if (now !== next) flipper = hinge;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.006, 6, 12), leg);
      ring.position.copy(hinge.position);
      ring.rotation.y = Math.PI / 2;
      g.add(ring);
    }
    this.flipper = flipper!;
    g.position.set(x, 0, z);
    g.rotation.y = yaw;
    shadowed(g);
  }

  /** 0 → 1 でカードがめくれる */
  setFlip(t: number) {
    // 上の輪を越えて、裏側へ垂れ下がるまで回す
    const e = t * t * (3 - 2 * t);
    this.flipper.rotation.x = -0.18 - (Math.PI * 2 - 0.42) * e;
  }
}

/** うちわ（夏の小物）。原点が持ち手 */
export function buildUchiwa() {
  const g = new THREE.Group();
  const { c, g: ctx } = canvas(128, 128);
  ctx.fillStyle = '#e9f2f6';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#2f7fc4';
  ctx.lineWidth = 7;
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    for (let x = 0; x <= 128; x += 4) ctx.lineTo(x, 78 + k * 16 + Math.sin(x * 0.12) * 5);
    ctx.stroke();
  }
  ctx.fillStyle = '#e2483a';
  ctx.beginPath();
  ctx.arc(64, 44, 20, 0, Math.PI * 2);
  ctx.fill();
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.12, 24), new THREE.MeshStandardMaterial({ map: toTexture(c), roughness: 0.7, side: THREE.DoubleSide }));
  face.position.y = 0.2;
  g.add(face);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.01, 0.12, 6), mat(0xc49a62, 0.6));
  handle.position.y = 0.04;
  g.add(handle);
  return g;
}
