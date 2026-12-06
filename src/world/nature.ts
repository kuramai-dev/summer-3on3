// 風で揺れる自然物：木（模型用スポンジのような葉の塊）、草、ひまわり
import * as THREE from 'three';
import { clamp, hash2, lerp, noise2, rng } from '../util/math';
import { onIsland, onPaved } from './ground';

/** 風の共有の値（時刻と強さ） */
export const wind = {
  uTime: { value: 0 },
  uGust: { value: 1 },
};

const WIND_GLSL = /* glsl */ `
uniform float uTime;
uniform float uGust;
vec3 windOffset(vec3 wp, vec3 origin, float bend, float kind) {
  float t = uTime;
  float ph = origin.x * 0.37 + origin.z * 0.23;
  float gust = 0.6 + 0.4 * sin(t * 0.35 + origin.x * 0.05) * uGust;
  float sx = sin(t * 1.35 + ph) + 0.45 * sin(t * 2.9 + ph * 1.7) + 0.2 * sin(t * 6.1 + ph * 3.1 + wp.y * 2.0);
  float sz = 0.6 * sin(t * 1.05 + ph * 1.3 + 1.7) + 0.25 * sin(t * 3.7 + ph * 2.3);
  // 風は左奥から右手前へ
  vec3 dir = normalize(vec3(1.0, 0.0, 0.45));
  vec3 side = vec3(-dir.z, 0.0, dir.x);
  vec3 off = (dir * (sx * 0.6 + 0.45) + side * sz * 0.5) * bend * gust;
  off.y -= abs(sx) * bend * 0.15 * kind;
  return off;
}
`;

/**
 * マテリアル（と影用のマテリアル）に風の揺れを足す。
 * mode 'clump'：塊ごとに高さに比例して揺れる。mode 'blade'：草の葉先ほど大きく揺れる。
 */
export function addWind(mat: THREE.Material, mode: 'clump' | 'blade', amp: number) {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = wind.uTime;
    shader.uniforms.uGust = wind.uGust;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\n' + WIND_GLSL)
      .replace(
        '#include <project_vertex>',
        `
        vec4 mvPosition = vec4(transformed, 1.0);
        vec3 wOrigin = vec3(0.0);
        #ifdef USE_INSTANCING
          mvPosition = instanceMatrix * mvPosition;
          wOrigin = instanceMatrix[3].xyz;
        #endif
        ${mode === 'clump'
          ? `float bend = ${amp.toFixed(4)} * clamp(mvPosition.y / 7.0, 0.0, 1.4);`
          : `float hb = clamp(position.y, 0.0, 1.0); float bend = ${amp.toFixed(4)} * hb * hb;`}
        mvPosition.xyz += windOffset(mvPosition.xyz, wOrigin, bend, ${mode === 'blade' ? '1.0' : '0.3'});
        mvPosition = modelViewMatrix * mvPosition;
        gl_Position = projectionMatrix * mvPosition;
        `,
      );
  };
  mat.customProgramCacheKey = () => `wind-${mode}-${amp}`;
  return mat;
}

function windDepth(mode: 'clump' | 'blade', amp: number) {
  const m = new THREE.MeshDepthMaterial();
  addWind(m, mode, amp);
  return m;
}

/** でこぼこの球（スポンジの塊） */
function lumpGeometry(seed: number) {
  const g = new THREE.IcosahedronGeometry(1, 2);
  const p = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = noise2(v.x * 2.1 + seed, v.y * 2.3 + v.z * 1.7) * 0.5 + noise2(v.z * 4.3 + seed, v.x * 3.9) * 0.25;
    v.multiplyScalar(0.82 + n * 0.42);
    v.y *= 0.82;
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

/** 根元から先へ細くなる幹・枝 */
function taperedTube(points: THREE.Vector3[], r0: number, r1: number, radial = 8, tubular = 16) {
  const curve = new THREE.CatmullRomCurve3(points);
  const g = new THREE.TubeGeometry(curve, tubular, 1, radial, false);
  const p = g.attributes.position as THREE.BufferAttribute;
  const c = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i <= tubular; i++) {
    const t = i / tubular;
    curve.getPointAt(t, c);
    const r = lerp(r0, r1, Math.pow(t, 0.8));
    for (let j = 0; j <= radial; j++) {
      const k = i * (radial + 1) + j;
      v.fromBufferAttribute(p, k).sub(c).multiplyScalar(r).add(c);
      p.setXYZ(k, v.x, v.y, v.z);
    }
  }
  g.computeVertexNormals();
  return { geo: g, curve };
}

export interface TreeOptions {
  x: number;
  z: number;
  height: number;
  spread: number;
  seed: number;
  lean?: number;
  clumps?: number;
}

const LEAF_TONES = [0x3f7a3a, 0x4f8c3e, 0x5f9c45, 0x74ad4c, 0x8cbc58, 0x3a6b3c];

export function buildTree(o: TreeOptions) {
  const group = new THREE.Group();
  const r = rng(o.seed);
  const bark = new THREE.MeshStandardMaterial({ color: 0x6a5240, roughness: 0.95 });
  const lean = o.lean ?? 0;
  const H = o.height;
  const trunkPts = [
    new THREE.Vector3(o.x, -0.1, o.z),
    new THREE.Vector3(o.x + lean * 0.3, H * 0.25, o.z + 0.05),
    new THREE.Vector3(o.x + lean * 0.7 + (r() - 0.5) * 0.3, H * 0.5, o.z + (r() - 0.5) * 0.3),
    new THREE.Vector3(o.x + lean, H * 0.68, o.z),
  ];
  const trunk = taperedTube(trunkPts, 0.36 * (H / 8), 0.16 * (H / 8), 10, 20);
  const tm = new THREE.Mesh(trunk.geo, bark);
  tm.castShadow = tm.receiveShadow = true;
  group.add(tm);
  // 根の張り出し
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + r();
    const root = taperedTube(
      [
        new THREE.Vector3(o.x, 0.5, o.z),
        new THREE.Vector3(o.x + Math.cos(a) * 0.35, 0.12, o.z + Math.sin(a) * 0.35),
        new THREE.Vector3(o.x + Math.cos(a) * 0.75, -0.05, o.z + Math.sin(a) * 0.75),
      ],
      0.16 * (H / 8), 0.04, 6, 6,
    );
    const rm = new THREE.Mesh(root.geo, bark);
    rm.castShadow = rm.receiveShadow = true;
    group.add(rm);
  }

  // 枝と、枝先の葉の塊の中心
  const tips: THREE.Vector3[] = [];
  const top = trunkPts[3];
  const nb = 8;
  for (let k = 0; k < nb; k++) {
    const a = (k / nb) * Math.PI * 2 + r() * 0.8;
    const startT = 0.55 + r() * 0.35;
    const s = trunk.curve.getPointAt(startT);
    const len = o.spread * (0.7 + r() * 0.5);
    const end = new THREE.Vector3(s.x + Math.cos(a) * len, s.y + H * (0.12 + r() * 0.22), s.z + Math.sin(a) * len * 0.85);
    const mid = s.clone().lerp(end, 0.5);
    mid.y += 0.35;
    const br = taperedTube([s, mid, end], 0.12 * (H / 8), 0.035, 6, 8);
    const bm = new THREE.Mesh(br.geo, bark);
    bm.castShadow = true;
    group.add(bm);
    tips.push(end);
  }
  tips.push(top.clone().add(new THREE.Vector3(0, H * 0.18, 0)));

  // 葉の塊
  const count = o.clumps ?? 170;
  const geo = lumpGeometry(o.seed * 0.37);
  const mat = addWind(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92 }), 'clump', 0.11);
  const inst = new THREE.InstancedMesh(geo, mat, count);
  inst.customDepthMaterial = windDepth('clump', 0.11);
  inst.castShadow = true;
  inst.receiveShadow = true;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
  const color = new THREE.Color();
  const crownC = new THREE.Vector3(top.x, H * 0.82, top.z);
  for (let i = 0; i < count; i++) {
    const tip = tips[i % tips.length];
    const u = r(), v = r(), w = r();
    const th = u * Math.PI * 2, ph = Math.acos(2 * v - 1);
    const rad = Math.cbrt(w) * o.spread * 0.4;
    p.set(Math.sin(ph) * Math.cos(th) * rad, Math.cos(ph) * rad * 0.6, Math.sin(ph) * Math.sin(th) * rad);
    p.add(tip);
    // 樹冠全体を少し丸く寄せる
    p.lerp(crownC, 0.12);
    const size = 0.32 + r() * 0.42;
    e.set(r() * 3, r() * 3, r() * 3);
    q.setFromEuler(e);
    s.set(size, size * (0.8 + r() * 0.3), size);
    m.compose(p, q, s);
    inst.setMatrixAt(i, m);
    // 上と外側ほど明るい色（日の当たる側）
    const lit = clamp((p.y - H * 0.55) / (H * 0.6) + (p.x - o.x) * -0.03 + (r() - 0.5) * 0.5, 0, 0.999);
    color.setHex(LEAF_TONES[Math.min(LEAF_TONES.length - 1, Math.floor(lit * 5))]);
    inst.setColorAt(i, color);
  }
  inst.instanceMatrix.needsUpdate = true;
  if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  group.add(inst);
  return group;
}

/** 島の草（舗装の外）。数万本の葉を1回で描く。 */
export function buildGrass(avoid: (x: number, z: number) => boolean) {
  const blade = new THREE.BufferGeometry();
  // 2段の細い三角形（y は 0〜1 の正規化された高さ）
  const verts = [-0.5, 0, 0, 0.5, 0, 0, -0.32, 0.5, 0.03, 0.32, 0.5, 0.03, 0, 1, 0.08];
  blade.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  blade.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0.3, 1, 0, 0.3, 1, 0, 0.4, 1, 0, 0.4, 1, 0, 0.6, 1], 3));
  blade.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]);
  const mat = addWind(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, side: THREE.DoubleSide }), 'blade', 0.16);
  const r = rng(77);
  const list: { x: number; z: number; h: number; w: number; a: number; c: number }[] = [];
  const step = 0.085;
  for (let x = -13; x <= 13; x += step) for (let z = -7.2; z <= 13.8; z += step) {
    const jx = x + (r() - 0.5) * step * 1.6, jz = z + (r() - 0.5) * step * 1.6;
    if (!onIsland(jx, jz, 0.05)) continue;
    if (onPaved(jx, jz, 0.08)) continue;
    if (avoid(jx, jz)) continue;
    const dens = noise2(jx * 0.6, jz * 0.6);
    if (r() > 0.35 + dens * 0.65) continue;
    const tall = noise2(jx * 0.3 + 5, jz * 0.3);
    list.push({ x: jx, z: jz, h: 0.12 + tall * 0.3 + r() * 0.12, w: 0.035 + r() * 0.03, a: r() * Math.PI, c: r() });
  }
  const inst = new THREE.InstancedMesh(blade, mat, list.length);
  inst.receiveShadow = true;
  inst.castShadow = false;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3();
  const e = new THREE.Euler();
  const col = new THREE.Color();
  const greens = [0x4e8a39, 0x5d9a3f, 0x6faa47, 0x86b850, 0xa4bf5a, 0xbdb465];
  list.forEach((b, i) => {
    p.set(b.x, 0, b.z);
    e.set((hash2(b.x, b.z) - 0.5) * 0.4, b.a, (hash2(b.z, b.x) - 0.5) * 0.4);
    q.setFromEuler(e);
    s.set(b.w, b.h, b.w);
    m.compose(p, q, s);
    inst.setMatrixAt(i, m);
    const k = Math.min(greens.length - 1, Math.floor(b.c * b.c * greens.length + noise2(b.x * 0.4, b.z * 0.4) * 1.5));
    col.setHex(greens[k]);
    inst.setColorAt(i, col);
  });
  inst.instanceMatrix.needsUpdate = true;
  return inst;
}

/** 小さな野の花（白と黄色の点） */
export function buildFlowers(avoid: (x: number, z: number) => boolean) {
  const r = rng(91);
  const geo = new THREE.IcosahedronGeometry(0.035, 0);
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 });
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < 900 && pts.length < 260; i++) {
    const x = lerp(-12.8, 12.8, r()), z = lerp(-7, 13.6, r());
    if (!onIsland(x, z, 0.15) || onPaved(x, z, 0.2) || avoid(x, z)) continue;
    if (noise2(x * 0.5 + 9, z * 0.5) < 0.45) continue;
    pts.push(new THREE.Vector3(x, 0.12 + r() * 0.12, z));
  }
  const inst = new THREE.InstancedMesh(geo, mat, pts.length);
  const m = new THREE.Matrix4();
  const col = new THREE.Color();
  pts.forEach((p, i) => {
    m.makeTranslation(p.x, p.y, p.z);
    inst.setMatrixAt(i, m);
    col.setHex(r() > 0.4 ? 0xfaf6e8 : 0xf2cf3e);
    inst.setColorAt(i, col);
  });
  return inst;
}

export interface Sunflower {
  head: THREE.Group;
  phase: number;
  baseTilt: number;
}

/** ひまわりの列。頭は CPU で揺らす（数が少ないので）。 */
export function buildSunflowers(positions: [number, number, number][]) {
  const group = new THREE.Group();
  const flowers: Sunflower[] = [];
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x4f7d32, roughness: 0.8 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x5b8f38, roughness: 0.75, side: THREE.DoubleSide });
  const petalMat = new THREE.MeshStandardMaterial({ color: 0xf5c21b, roughness: 0.6 });
  const centerMat = new THREE.MeshStandardMaterial({ color: 0x4a2e17, roughness: 0.95 });
  const petalGeo = new THREE.SphereGeometry(1, 8, 6);
  petalGeo.scale(0.055, 0.15, 0.018);
  petalGeo.translate(0, 0.21, 0.01);
  const leafGeo = new THREE.SphereGeometry(1, 10, 6);
  leafGeo.scale(0.14, 0.02, 0.24);
  leafGeo.translate(0, 0, 0.22);
  const r = rng(13);
  for (const [x, z, h] of positions) {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, h, 6), stemMat);
    stem.position.set(x, h / 2, z);
    stem.castShadow = true;
    group.add(stem);
    for (let k = 0; k < 4; k++) {
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.position.set(x, h * (0.3 + k * 0.15), z);
      leaf.rotation.set(-0.5, k * 2.2 + r(), 0);
      leaf.castShadow = true;
      group.add(leaf);
    }
    const head = new THREE.Group();
    head.position.set(x, h, z);
    const face = new THREE.Group();
    // 花は手前右（観る人の方）を向く
    face.rotation.set(-0.35, Math.atan2(0.4, 0.9) + (r() - 0.5) * 0.6, 0);
    head.add(face);
    const center = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.07, 18), centerMat);
    center.rotation.x = Math.PI / 2;
    center.castShadow = true;
    face.add(center);
    const n = 16;
    for (let k = 0; k < n; k++) {
      const p = new THREE.Mesh(petalGeo, petalMat);
      p.rotation.set(k % 2 ? 0.15 : -0.1, 0, (k / n) * Math.PI * 2);
      p.castShadow = true;
      face.add(p);
    }
    group.add(head);
    flowers.push({ head, phase: r() * 6, baseTilt: 0 });
  }
  const update = (t: number) => {
    for (const f of flowers) {
      const s = Math.sin(t * 1.3 + f.phase) * 0.07 + Math.sin(t * 2.7 + f.phase * 2) * 0.03;
      f.head.rotation.set(s * 0.5, 0, -s);
    }
  };
  return { group, update };
}
