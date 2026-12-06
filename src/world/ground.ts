// 島の地面・コートの塗装・土の断面・木の台座・机
import * as THREE from 'three';
import { clamp, fbm2, hash2, lerp, noise2, rng } from '../util/math';
import {
  ARC_R, BASELINE_Z, BASE_DEPTH, BASE_MARGIN, CORNER_X, COURT_FRONT_Z, COURT_HALF_W, DESK_Y, FT_Z, ISLAND, KEY_HALF_W,
  PAVED, SOIL_DEPTH, roundedRectSDF,
} from './layout';
import { blotches, canvas, grain, hexRGB, noiseNormalMap, plateTexture, toTexture, woodTexture } from './textures';

export const COURT_COLORS = {
  apron: '#cdbfa6',
  outer: '#4f8a72',
  inner: '#65a287',
  key: '#3d6ea6',
  line: '#f4f0e4',
};

function courtCanvas() {
  const PX = 2048 / (PAVED.x1 - PAVED.x0);
  const cw = 2048, ch = Math.round((PAVED.z1 - PAVED.z0) * PX);
  const { c, g } = canvas(cw, ch);
  const X = (x: number) => (x - PAVED.x0) * PX;
  const Z = (z: number) => (z - PAVED.z0) * PX;
  const M = (m: number) => m * PX;
  const r = rng(42);

  // コンクリートの縁
  g.fillStyle = COURT_COLORS.apron;
  g.fillRect(0, 0, cw, ch);
  blotches(g, cw, ch, 60, 0.18, 3, '#9d907c', '#e8dcc6');
  // 目地
  g.strokeStyle = 'rgba(80,70,58,0.45)';
  g.lineWidth = 2;
  for (let x = PAVED.x0 + 2.4; x < PAVED.x1; x += 2.4) {
    g.beginPath(); g.moveTo(X(x), 0); g.lineTo(X(x), ch); g.stroke();
  }
  for (let z = PAVED.z0 + 2.5; z < PAVED.z1; z += 2.5) {
    g.beginPath(); g.moveTo(0, Z(z)); g.lineTo(cw, Z(z)); g.stroke();
  }
  // ひび
  g.strokeStyle = 'rgba(60,52,44,0.5)';
  g.lineWidth = 1.5;
  for (let k = 0; k < 26; k++) {
    let x = lerp(PAVED.x0, PAVED.x1, r()), z = lerp(PAVED.z0, PAVED.z1, r());
    let a = r() * Math.PI * 2;
    g.beginPath();
    g.moveTo(X(x), Z(z));
    const n = 6 + Math.floor(r() * 10);
    for (let i = 0; i < n; i++) {
      a += (r() - 0.5) * 1.2;
      x += Math.cos(a) * 0.18;
      z += Math.sin(a) * 0.18;
      g.lineTo(X(x), Z(z));
    }
    g.stroke();
  }

  // コート本体
  const cx0 = X(-COURT_HALF_W), cx1 = X(COURT_HALF_W), cz0 = Z(BASELINE_Z), cz1 = Z(COURT_FRONT_Z);
  g.fillStyle = COURT_COLORS.outer;
  g.fillRect(cx0, cz0, cx1 - cx0, cz1 - cz0);
  // 2点ライン（弧）の内側
  const zc = Math.sqrt(ARC_R * ARC_R - CORNER_X * CORNER_X);
  const aEnd = Math.atan2(zc, CORNER_X);
  const arcPath = () => {
    g.beginPath();
    g.moveTo(X(-CORNER_X), Z(BASELINE_Z));
    g.lineTo(X(-CORNER_X), Z(zc));
    g.arc(X(0), Z(0), M(ARC_R), Math.PI - aEnd, aEnd, true);
    g.lineTo(X(CORNER_X), Z(BASELINE_Z));
  };
  arcPath();
  g.closePath();
  g.fillStyle = COURT_COLORS.inner;
  g.fill();
  // 制限区域
  g.fillStyle = COURT_COLORS.key;
  g.fillRect(X(-KEY_HALF_W), Z(BASELINE_Z), M(KEY_HALF_W * 2), Z(FT_Z) - Z(BASELINE_Z));

  // 色むら・日焼け（コートだけ）
  g.save();
  g.beginPath();
  g.rect(cx0, cz0, cx1 - cx0, cz1 - cz0);
  g.clip();
  const tmp = canvas(cw, ch);
  tmp.g.drawImage(c, 0, 0);
  blotches(tmp.g, cw, ch, 90, 0.2, 9, '#1d3b38', '#c8e0c8');
  g.drawImage(tmp.c, 0, 0);
  g.restore();

  // 太陽のマーク（色あせた塗装）
  g.save();
  g.globalAlpha = 0.5;
  g.translate(X(0), Z(8.25));
  g.fillStyle = '#f2d36b';
  g.beginPath(); g.arc(0, 0, M(0.42), 0, Math.PI * 2); g.fill();
  for (let k = 0; k < 12; k++) {
    g.rotate(Math.PI / 6);
    g.beginPath();
    g.moveTo(-M(0.07), -M(0.55));
    g.lineTo(0, -M(0.82));
    g.lineTo(M(0.07), -M(0.55));
    g.fill();
  }
  g.restore();

  // 白線
  g.strokeStyle = COURT_COLORS.line;
  g.lineWidth = M(0.055);
  g.lineCap = 'butt';
  g.strokeRect(cx0, cz0, cx1 - cx0, cz1 - cz0);
  arcPath();
  g.stroke();
  g.strokeRect(X(-KEY_HALF_W), Z(BASELINE_Z), M(KEY_HALF_W * 2), Z(FT_Z) - Z(BASELINE_Z));
  g.beginPath();
  g.arc(X(0), Z(FT_Z), M(1.8), 0, Math.PI, false);
  g.stroke();
  // ノーチャージ半円
  g.beginPath();
  g.arc(X(0), Z(0), M(1.25), 0, Math.PI, false);
  g.stroke();
  // 制限区域の目印
  for (const s of [-1, 1]) for (const z of [0.175 + 0.85, 0.175 + 1.85, 0.175 + 2.7]) {
    g.beginPath();
    g.moveTo(X(s * KEY_HALF_W), Z(BASELINE_Z + z));
    g.lineTo(X(s * (KEY_HALF_W + 0.1)), Z(BASELINE_Z + z));
    g.stroke();
  }

  // 靴のゴム跡（よく動く所に多い）
  for (let k = 0; k < 60; k++) {
    const hot = r() < 0.75;
    const x = hot ? (r() - 0.5) * 7 : lerp(-7, 7, r());
    const z = hot ? lerp(0.5, 7.5, r()) : lerp(BASELINE_Z, COURT_FRONT_Z, r());
    g.strokeStyle = `rgba(30,32,34,${0.04 + r() * 0.06})`;
    g.lineWidth = M(0.03 + r() * 0.04);
    g.beginPath();
    const a0 = r() * Math.PI * 2;
    g.arc(X(x), Z(z), M(0.15 + r() * 0.35), a0, a0 + 0.6 + r() * 1.2);
    g.stroke();
  }
  // 線のかすれ（粒で削る）
  const img = g.getImageData(0, 0, cw, ch);
  const L = hexRGB(COURT_COLORS.line);
  for (let i = 0; i < img.data.length; i += 4) {
    const p = i / 4, x = p % cw, y = (p / cw) | 0;
    const isLine = Math.abs(img.data[i] - L[0]) < 20 && Math.abs(img.data[i + 1] - L[1]) < 20 && Math.abs(img.data[i + 2] - L[2]) < 20;
    if (isLine) {
      const wear = noise2(x * 0.08, y * 0.08) * 0.7 + hash2(x, y) * 0.3;
      if (wear > 0.62) {
        const k = clamp((wear - 0.62) * 2.5, 0, 0.45);
        img.data[i] *= 1 - k * 0.5; img.data[i + 1] *= 1 - k * 0.45; img.data[i + 2] *= 1 - k * 0.4;
      }
    }
  }
  g.putImageData(img, 0, 0);
  grain(g, cw, ch, 14, 7);
  return c;
}

function islandCanvas() {
  const S = 1024;
  const { c, g } = canvas(S, S);
  const img = g.createImageData(S, S);
  const W = ISLAND.x1 - ISLAND.x0, H = ISLAND.z1 - ISLAND.z0;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const wx = ISLAND.x0 + (x / S) * W, wz = ISLAND.z0 + (y / S) * H;
    const n = fbm2(wx * 0.35, wz * 0.35, 4);
    const dirt = clamp((n - 0.58) * 4, 0, 1);
    const fine = hash2(x, y) * 0.12;
    // 草の緑と、乾いた土
    const gr = [lerp(84, 120, n) , lerp(122, 150, n), lerp(58, 64, n)];
    const so = [150, 124, 92];
    const i = (y * S + x) * 4;
    img.data[i] = lerp(gr[0], so[0], dirt) * (0.94 + fine);
    img.data[i + 1] = lerp(gr[1], so[1], dirt) * (0.94 + fine);
    img.data[i + 2] = lerp(gr[2], so[2], dirt) * (0.94 + fine);
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c;
}

/** 輪郭を一定間隔の点に */
function islandContour(rect = ISLAND, step = 0.18) {
  const pts: THREE.Vector2[] = [];
  const { x0, x1, z0, z1, r } = rect;
  const corners = [
    [x1 - r, z1 - r, 0],
    [x0 + r, z1 - r, Math.PI / 2],
    [x0 + r, z0 + r, Math.PI],
    [x1 - r, z0 + r, Math.PI * 1.5],
  ] as const;
  // 反時計回り（上から見て）。各角の円弧と直線をつなぐ
  const seg = (ax: number, az: number, bx: number, bz: number) => {
    const n = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / step));
    for (let i = 0; i < n; i++) pts.push(new THREE.Vector2(lerp(ax, bx, i / n), lerp(az, bz, i / n)));
  };
  for (let k = 0; k < 4; k++) {
    const [cx, cz, a0] = corners[k];
    const n = Math.max(4, Math.round((r * Math.PI) / 2 / step));
    for (let i = 0; i < n; i++) {
      const a = a0 + (i / n) * (Math.PI / 2);
      pts.push(new THREE.Vector2(cx + Math.cos(a) * r, cz + Math.sin(a) * r));
    }
    const [nx, nz, na] = corners[(k + 1) % 4];
    const ex = cx + Math.cos(a0 + Math.PI / 2) * r, ez = cz + Math.sin(a0 + Math.PI / 2) * r;
    const sx = nx + Math.cos(na) * r, sz = nz + Math.sin(na) * r;
    seg(ex, ez, sx, sz);
  }
  return pts;
}

/** 土の断面（層と小石） */
function soilWall(contour: THREE.Vector2[]) {
  const rows = 14;
  const pos: number[] = [], col: number[] = [], idx: number[] = [];
  const n = contour.length;
  for (let i = 0; i <= n; i++) {
    const p = contour[i % n];
    const along = i * 0.18;
    for (let j = 0; j <= rows; j++) {
      const t = j / rows; // 0 上 → 1 下
      const wob = j === 0 ? (noise2(along * 1.3, 0.5) - 0.5) * 0.05 : 0;
      const y = -t * SOIL_DEPTH + wob;
      pos.push(p.x, y, p.y);
      // 層：草の根（暗い）→ 茶色の土 → 明るい粘土
      const layer = t + (noise2(along * 0.6, t * 3) - 0.5) * 0.18;
      let c: [number, number, number];
      if (layer < 0.12) c = [70, 84, 46];
      else if (layer < 0.5) c = [112, 82, 56];
      else if (layer < 0.78) c = [138, 104, 72];
      else c = [166, 132, 96];
      const pebble = hash2(Math.floor(along * 9), Math.floor(t * 30)) > 0.9 ? 1.25 : 1;
      const k = (0.9 + hash2(i, j) * 0.15) * pebble;
      col.push(((c[0] * k) / 255) ** 2.2, ((c[1] * k) / 255) ** 2.2, ((c[2] * k) / 255) ** 2.2);
    }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < rows; j++) {
    const a = i * (rows + 1) + j, b = (i + 1) * (rows + 1) + j;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function roundedShape(rect: typeof ISLAND) {
  const pts = islandContour(rect, 0.25);
  // XZ 平面を Shape の XY として使う（Z を反転して、回転後に向きが合うようにする）
  return new THREE.Shape(pts.map((p) => new THREE.Vector2(p.x, -p.y)));
}

export function buildGround(scene: THREE.Scene) {
  const group = new THREE.Group();
  scene.add(group);

  // 島の上面（草と土）
  const islandTex = toTexture(islandCanvas());
  const shapeGeo = new THREE.ShapeGeometry(roundedShape(ISLAND), 4);
  shapeGeo.rotateX(-Math.PI / 2);
  {
    const p = shapeGeo.attributes.position as THREE.BufferAttribute;
    const uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) {
      uv[i * 2] = (p.getX(i) - ISLAND.x0) / (ISLAND.x1 - ISLAND.x0);
      uv[i * 2 + 1] = 1 - (p.getZ(i) - ISLAND.z0) / (ISLAND.z1 - ISLAND.z0);
    }
    shapeGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  }
  const island = new THREE.Mesh(shapeGeo, new THREE.MeshStandardMaterial({ map: islandTex, roughness: 0.95 }));
  island.receiveShadow = true;
  group.add(island);

  // 舗装とコート
  const courtTex = toTexture(courtCanvas());
  const pw = PAVED.x1 - PAVED.x0, pd = PAVED.z1 - PAVED.z0;
  const pavedGeo = new THREE.PlaneGeometry(pw, pd, 1, 1);
  pavedGeo.rotateX(-Math.PI / 2);
  pavedGeo.translate((PAVED.x0 + PAVED.x1) / 2, 0.025, (PAVED.z0 + PAVED.z1) / 2);
  const nrm = noiseNormalMap(256, 2.2, 64, 5);
  nrm.repeat.set(pw / 1.5, pd / 1.5);
  const paved = new THREE.Mesh(
    pavedGeo,
    new THREE.MeshStandardMaterial({ map: courtTex, roughness: 0.82, normalMap: nrm, normalScale: new THREE.Vector2(0.35, 0.35) }),
  );
  paved.receiveShadow = true;
  group.add(paved);
  // 舗装の縁石（少し高い縁）
  const curbMat = new THREE.MeshStandardMaterial({ color: 0xb9ab95, roughness: 0.9 });
  const curb = (x0: number, z0: number, x1: number, z1: number) => {
    const w = Math.max(0.12, x1 - x0), d = Math.max(0.12, z1 - z0);
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, d), curbMat);
    m.position.set((x0 + x1) / 2, 0.03, (z0 + z1) / 2);
    m.receiveShadow = true;
    m.castShadow = true;
    group.add(m);
  };
  curb(PAVED.x0 - 0.12, PAVED.z0 - 0.12, PAVED.x1 + 0.12, PAVED.z0);
  curb(PAVED.x0 - 0.12, PAVED.z1, PAVED.x1 + 0.12, PAVED.z1 + 0.12);
  curb(PAVED.x0 - 0.12, PAVED.z0, PAVED.x0, PAVED.z1);
  curb(PAVED.x1, PAVED.z0, PAVED.x1 + 0.12, PAVED.z1);

  // 土の断面
  const contour = islandContour(ISLAND, 0.18);
  const soil = new THREE.Mesh(soilWall(contour), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
  soil.receiveShadow = true;
  soil.castShadow = true;
  group.add(soil);

  // 木の台座（面取りした厚い板）
  const baseRect = { x0: ISLAND.x0 - BASE_MARGIN, x1: ISLAND.x1 + BASE_MARGIN, z0: ISLAND.z0 - BASE_MARGIN, z1: ISLAND.z1 + BASE_MARGIN, r: ISLAND.r + BASE_MARGIN };
  const baseGeo = new THREE.ExtrudeGeometry(roundedShape(baseRect), {
    depth: BASE_DEPTH - 0.24,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.12,
    bevelSegments: 3,
    curveSegments: 4,
  });
  baseGeo.rotateX(-Math.PI / 2);
  baseGeo.translate(0, -SOIL_DEPTH - BASE_DEPTH + 0.12, 0);
  const walnut = woodTexture('#6b4529', '#3e2415', 512, 9);
  walnut.repeat.set(0.08, 0.5);
  const base = new THREE.Mesh(baseGeo, new THREE.MeshStandardMaterial({ map: walnut, roughness: 0.45, color: 0xffffff }));
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // 真鍮の銘板（台座の手前）
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 0.8),
    new THREE.MeshStandardMaterial({ map: plateTexture(), metalness: 0.6, roughness: 0.35 }),
  );
  plate.position.set(0, -SOIL_DEPTH - BASE_DEPTH * 0.5, baseRect.z1 + 0.125);
  group.add(plate);

  // 机
  const oak = woodTexture('#dcc4a0', '#c9ab84', 1024, 2);
  oak.repeat.set(26, 26);
  const desk = new THREE.Mesh(
    new THREE.PlaneGeometry(260, 260),
    new THREE.MeshStandardMaterial({ map: oak, roughness: 0.55 }),
  );
  desk.rotation.x = -Math.PI / 2;
  desk.position.y = DESK_Y;
  desk.receiveShadow = true;
  group.add(desk);

  return { group, courtTex };
}

/** 島の上か（草などの配置用） */
export function onIsland(x: number, z: number, margin = 0) {
  return roundedRectSDF(x, z) < -margin;
}
export function onPaved(x: number, z: number, margin = 0) {
  return x > PAVED.x0 - margin && x < PAVED.x1 + margin && z > PAVED.z0 - margin && z < PAVED.z1 + margin;
}

/** 机の奥の、夏の部屋の壁と明るい窓（遠くでぼける背景） */
export function buildRoom(scene: THREE.Scene) {
  const W = 2048, H = 512;
  const { c, g } = canvas(W, H);
  // 壁：上は少し影、下は机の照り返しで明るい
  const wall = g.createLinearGradient(0, 0, 0, H);
  wall.addColorStop(0, '#d9cdb8');
  wall.addColorStop(0.7, '#ece2cf');
  wall.addColorStop(1, '#f2e9d8');
  g.fillStyle = wall;
  g.fillRect(0, 0, W, H);
  // 窓（いくつか）：空の青と、外の木の緑、白い枠と薄いカーテン
  const win = (cx: number, w: number) => {
    const x0 = cx - w / 2, y0 = 150, h = 250;
    const sky = g.createLinearGradient(0, y0, 0, y0 + h);
    sky.addColorStop(0, '#7fb6e6');
    sky.addColorStop(0.55, '#c6e2f5');
    sky.addColorStop(1, '#eef6f3');
    g.fillStyle = sky;
    g.fillRect(x0, y0, w, h);
    // 入道雲
    g.fillStyle = 'rgba(255,255,255,0.9)';
    for (let k = 0; k < 6; k++) {
      g.beginPath();
      g.arc(x0 + w * (0.2 + k * 0.12), y0 + h * 0.5 - Math.sin(k * 1.3) * 18, 26 + (k % 3) * 10, 0, Math.PI * 2);
      g.fill();
    }
    // 外の木
    g.fillStyle = '#6f9e4f';
    for (let k = 0; k < 9; k++) {
      g.beginPath();
      g.arc(x0 + (k / 8) * w, y0 + h - 18 + Math.sin(k * 2.1) * 10, 34 + (k % 3) * 8, 0, Math.PI * 2);
      g.fill();
    }
    g.strokeStyle = '#faf6ee';
    g.lineWidth = 14;
    g.strokeRect(x0, y0, w, h);
    g.lineWidth = 9;
    g.beginPath(); g.moveTo(cx, y0); g.lineTo(cx, y0 + h); g.stroke();
    g.fillStyle = 'rgba(255,255,255,0.55)';
    g.fillRect(x0 - 30, y0 - 10, 60, h + 30);
  };
  win(W * 0.5, 380);
  win(W * 0.5 - 520, 300);
  win(W * 0.5 + 520, 300);
  const tex = toTexture(c);
  const R = 85, HT = 26;
  // カメラが主に見る向き（-x 寄り、θ≈1.65π）を中心に、壁を半周より少し広く置く
  const geo = new THREE.CylinderGeometry(R, R, HT, 64, 1, true, Math.PI * 1.1, Math.PI * 1.1);
  const mat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false });
  const room = new THREE.Mesh(geo, mat);
  room.position.set(0, DESK_Y + HT / 2 - 0.5, 2);
  scene.add(room);
  return room;
}
