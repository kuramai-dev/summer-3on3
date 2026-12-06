// ハト：コートの脇でついばみ、ダンクの音に驚いて金網の上へ飛び移る。
// 状態は物語の時刻だけで決まる（どの時刻に飛んでも同じ絵）。
import * as THREE from 'three';
import { clamp, hash1, lerp, smoothstep } from '../util/math';

interface Bird {
  root: THREE.Group;
  head: THREE.Group;
  wingL: THREE.Group;
  wingR: THREE.Group;
  ground: THREE.Vector3;
  perch: THREE.Vector3;
  yaw0: number;
  phase: number;
  fly: number;
}

export class Birds {
  readonly group = new THREE.Group();
  private birds: Bird[] = [];
  private p = new THREE.Vector3();
  private q = new THREE.Vector3();

  /** flyAt：飛び立つ物語の時刻 */
  constructor(private flyAt: number) {
    const grey = new THREE.MeshStandardMaterial({ color: 0x8a8f99, roughness: 0.8 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x5b5f6b, roughness: 0.8 });
    const neck = new THREE.MeshStandardMaterial({ color: 0x5f7f78, roughness: 0.5, metalness: 0.2 });
    const beak = new THREE.MeshStandardMaterial({ color: 0x3a3330, roughness: 0.6 });
    const feet = new THREE.MeshStandardMaterial({ color: 0xc8564a, roughness: 0.6 });
    const spots: [number, number, number, number, number][] = [
      // x, z, 向き, 止まる金網の z, 種
      [-8.7, 1.2, 0.6, 0.6, 1],
      [-8.45, 1.75, -0.9, 1.3, 2],
      [-8.9, 2.3, 2.2, 2.0, 3],
      [-8.3, 2.9, 1.2, 2.7, 4],
    ];
    for (const [x, z, yaw, pz, seed] of spots) {
      const root = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), grey);
      body.scale.set(0.8, 0.75, 1.45);
      body.position.y = 0.13;
      root.add(body);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 0.14), dark);
      tail.position.set(0, 0.13, -0.17);
      tail.rotation.x = -0.25;
      root.add(tail);
      const head = new THREE.Group();
      head.position.set(0, 0.2, 0.1);
      const neckM = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), neck);
      neckM.position.set(0, -0.02, 0);
      head.add(neckM);
      const headM = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), grey);
      headM.position.set(0, 0.04, 0.03);
      head.add(headM);
      const b = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.04, 6), beak);
      b.rotation.x = Math.PI / 2;
      b.position.set(0, 0.035, 0.085);
      head.add(b);
      root.add(head);
      const wing = (side: number) => {
        const g = new THREE.Group();
        g.position.set(side * 0.06, 0.17, 0.02);
        const w = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.015, 0.13), dark);
        w.position.set(side * 0.1, 0, -0.02);
        g.add(w);
        root.add(g);
        return g;
      };
      const wingL = wing(1), wingR = wing(-1);
      for (const s of [-1, 1]) {
        const f = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.08, 4), feet);
        f.position.set(s * 0.03, 0.04, 0.01);
        root.add(f);
      }
      root.traverse((c) => { if ((c as THREE.Mesh).isMesh) c.castShadow = true; });
      this.group.add(root);
      this.birds.push({
        root, head, wingL, wingR,
        ground: new THREE.Vector3(x, 0.025, z),
        perch: new THREE.Vector3(-11.0, 2.47, pz),
        yaw0: yaw, phase: hash1(seed) * 10, fly: flyAt + hash1(seed + 7) * 0.25,
      });
    }
  }

  update(t: number) {
    for (const b of this.birds) {
      const u = clamp((t - b.fly) / 1.35, 0, 1);
      if (u <= 0) {
        // ついばむ：ときどき首を下ろし、少し向きを変える
        const peck = Math.max(0, Math.sin(t * 5.5 + b.phase)) ** 6;
        const turn = Math.sin(t * 0.7 + b.phase) * 0.6;
        b.root.position.copy(b.ground);
        b.root.position.x += Math.sin(t * 0.45 + b.phase) * 0.08;
        b.root.position.z += Math.cos(t * 0.38 + b.phase) * 0.06;
        b.root.rotation.set(peck * 0.25, b.yaw0 + turn, 0);
        b.head.position.set(0, 0.2 - peck * 0.09, 0.1 + peck * 0.05);
        b.head.rotation.set(peck * 0.9, 0, 0);
        // 翼は体に沿って畳む
        b.wingL.rotation.set(0, 1.45, -0.15);
        b.wingR.rotation.set(0, -1.45, 0.15);
        continue;
      }
      // 飛ぶ：まっすぐ上へ跳ね上がり、金網の上へ
      const e = smoothstep(0, 1, u);
      const p = this.p, q = this.q;
      const c1 = b.ground.clone().add(new THREE.Vector3(0.3, 1.6, 0));
      const c2 = b.perch.clone().add(new THREE.Vector3(0.9, 0.9, 0));
      const bez = (s: number, out: THREE.Vector3) => {
        const a = 1 - s;
        return out.set(0, 0, 0)
          .addScaledVector(b.ground, a * a * a).addScaledVector(c1, 3 * a * a * s)
          .addScaledVector(c2, 3 * a * s * s).addScaledVector(b.perch, s * s * s);
      };
      bez(e, p);
      bez(Math.min(1, e + 0.02), q);
      b.root.position.copy(p);
      const dx = q.x - p.x, dz = q.z - p.z, dy = q.y - p.y;
      const flying = u < 1;
      const yaw = flying && Math.hypot(dx, dz) > 1e-4 ? Math.atan2(dx, dz) : Math.PI / 2 + Math.sin(t * 0.8 + b.phase) * 0.3;
      const pitch = flying ? -Math.atan2(dy, Math.hypot(dx, dz) + 1e-4) * 0.6 : 0;
      b.root.rotation.set(pitch, yaw, 0);
      const flap = flying ? Math.sin(t * 34 + b.phase) * lerp(1.0, 0.5, u) : 0;
      // 飛び立ちで広げ、止まる直前に畳む
      const open = smoothstep(0, 0.06, u) * (1 - smoothstep(0.9, 1, u));
      b.wingL.rotation.set(0, 1.45 * (1 - open), flap * 0.9 * open + 0.2 * open - 0.15 * (1 - open));
      b.wingR.rotation.set(0, -1.45 * (1 - open), -flap * 0.9 * open - 0.2 * open + 0.15 * (1 - open));
      b.head.position.set(0, 0.2, 0.1);
      b.head.rotation.set(0, flying ? 0 : Math.sin(t * 1.3 + b.phase) * 0.5, 0);
    }
  }
}
