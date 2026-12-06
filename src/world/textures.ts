// コードで描くテクスチャ（外部画像は使わない）
import * as THREE from 'three';
import { clamp, hash2, noise2, rng } from '../util/math';

/** '#rrggbb' を 0〜255 の配列に（色管理の変換をしない） */
export function hexRGB(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  return { c, g };
}

export function toTexture(c: HTMLCanvasElement, color = true, repeat = false) {
  const t = new THREE.CanvasTexture(c);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

/** 低解像度のノイズを拡大して重ねる（色むら・日焼け） */
export function blotches(g: CanvasRenderingContext2D, w: number, h: number, scale: number, alpha: number, seed: number, dark = '#000', light = '#fff') {
  const nw = Math.max(4, Math.round(w / scale)), nh = Math.max(4, Math.round(h / scale));
  const { c: nc, g: ng } = canvas(nw, nh);
  const img = ng.createImageData(nw, nh);
  for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) {
    const v = noise2(x * 0.35 + seed, y * 0.35) * 0.6 + noise2(x * 0.9 + seed * 2, y * 0.9) * 0.4;
    const i = (y * nw + x) * 4;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v * 255;
    img.data[i + 3] = 255;
  }
  ng.putImageData(img, 0, 0);
  // 暗い所と明るい所を分けて重ねる
  const { c: mask, g: mg } = canvas(w, h);
  mg.imageSmoothingEnabled = true;
  mg.imageSmoothingQuality = 'high';
  mg.drawImage(nc, 0, 0, w, h);
  const md = mg.getImageData(0, 0, w, h);
  const base = g.getImageData(0, 0, w, h);
  const D = hexRGB(dark), Lc = hexRGB(light);
  for (let i = 0; i < md.data.length; i += 4) {
    const v = md.data[i] / 255 - 0.5;
    const a = Math.abs(v) * 2 * alpha;
    const tgt = v < 0 ? D : Lc;
    base.data[i] += (tgt[0] - base.data[i]) * a;
    base.data[i + 1] += (tgt[1] - base.data[i + 1]) * a;
    base.data[i + 2] += (tgt[2] - base.data[i + 2]) * a;
  }
  g.putImageData(base, 0, 0);
}

/** 1ピクセル単位の粒（塗装・コンクリートのざらつき） */
export function grain(g: CanvasRenderingContext2D, w: number, h: number, amount: number, seed = 0) {
  const d = g.getImageData(0, 0, w, h);
  const r = rng(seed + 11);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = (r() - 0.5) * amount;
    d.data[i] = clamp(d.data[i] + v, 0, 255);
    d.data[i + 1] = clamp(d.data[i + 1] + v, 0, 255);
    d.data[i + 2] = clamp(d.data[i + 2] + v * 0.9, 0, 255);
  }
  g.putImageData(d, 0, 0);
}

/** 細かい凹凸の法線マップ（タイル可能） */
export function noiseNormalMap(size: number, strength: number, freq: number, seed: number) {
  const { c, g } = canvas(size, size);
  const h = new Float32Array(size * size);
  const r = rng(seed);
  // タイル可能な値ノイズ
  const cells = Math.max(2, Math.round(freq));
  const lattice = new Float32Array(cells * cells).map(() => r());
  const at = (x: number, y: number) => lattice[((y % cells) + cells) % cells * cells + (((x % cells) + cells) % cells)];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const fx = (x / size) * cells, fy = (y / size) * cells;
    const ix = Math.floor(fx), iy = Math.floor(fy);
    const tx = fx - ix, ty = fy - iy;
    const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    const v = (at(ix, iy) * (1 - sx) + at(ix + 1, iy) * sx) * (1 - sy) + (at(ix, iy + 1) * (1 - sx) + at(ix + 1, iy + 1) * sx) * sy;
    h[y * size + x] = v * 0.6 + r() * 0.4;
  }
  const img = g.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const hl = h[y * size + ((x - 1 + size) % size)], hr = h[y * size + ((x + 1) % size)];
    const hu = h[((y - 1 + size) % size) * size + x], hd = h[((y + 1) % size) * size + x];
    let nx = (hl - hr) * strength, ny = (hu - hd) * strength, nz = 1;
    const len = Math.hypot(nx, ny, nz);
    nx /= len; ny /= len; nz /= len;
    const i = (y * size + x) * 4;
    img.data[i] = (nx * 0.5 + 0.5) * 255;
    img.data[i + 1] = (ny * 0.5 + 0.5) * 255;
    img.data[i + 2] = (nz * 0.5 + 0.5) * 255;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return toTexture(c, false, true);
}

/** バスケットボール：オレンジの革に黒い溝 */
export function ballTexture() {
  const W = 512, H = 256;
  const { c, g } = canvas(W, H);
  const img = g.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const lon = (x / W) * Math.PI * 2, lat = (y / H) * Math.PI - Math.PI / 2;
    const px = Math.cos(lat) * Math.cos(lon), py = Math.sin(lat), pz = Math.cos(lat) * Math.sin(lon);
    // 溝：赤道、子午線（2本）、そして2本の曲線
    const dEq = Math.abs(py);
    const dMer = Math.min(Math.abs(px), Math.abs(pz));
    const curveA = Math.abs(Math.hypot(px - 0.72, py) - 0.69);
    const curveB = Math.abs(Math.hypot(px + 0.72, py) - 0.69);
    const d = Math.min(dEq, dMer, curveA, curveB);
    const seam = d < 0.022 ? 1 : d < 0.034 ? (0.034 - d) / 0.012 : 0;
    const peb = hash2(x * 1.7, y * 2.3) * 0.12;
    const tone = 0.92 + noise2(x * 0.05, y * 0.08) * 0.12 - peb * 0.5;
    const i = (y * W + x) * 4;
    const R = 214 * tone, G = 102 * tone, B = 44 * tone;
    img.data[i] = R * (1 - seam) + 30 * seam;
    img.data[i + 1] = G * (1 - seam) + 22 * seam;
    img.data[i + 2] = B * (1 - seam) + 20 * seam;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return toTexture(c);
}

/** 金網（ひし形の格子）を透かしで */
export function chainLinkTexture() {
  const S = 128;
  const { c, g } = canvas(S, S);
  g.clearRect(0, 0, S, S);
  g.strokeStyle = '#ffffff';
  g.lineWidth = 12;
  g.lineCap = 'round';
  // 2つの斜め線でひし形
  for (const k of [-1, 0, 1]) {
    g.beginPath();
    g.moveTo(k * S, 0);
    g.lineTo(k * S + S, S);
    g.stroke();
    g.beginPath();
    g.moveTo(k * S + S, 0);
    g.lineTo(k * S, S);
    g.stroke();
  }
  const t = toTexture(c, true, true);
  t.anisotropy = 4;
  return t;
}

/** 自動販売機の前面（飲み物の見本と光る看板） */
export function vendingTexture() {
  const W = 256, H = 512;
  const { c, g } = canvas(W, H);
  g.fillStyle = '#f4f6f7';
  g.fillRect(0, 0, W, H);
  // 見本の窓
  g.fillStyle = '#dfe9ef';
  g.fillRect(18, 28, W - 36, 250);
  const colors = ['#e0473c', '#2d7fd0', '#f1c33a', '#3fae6a', '#f08a2d', '#8b5ac8', '#ffffff', '#1f2a44', '#e86aa1', '#4cc3c9'];
  const r = rng(5);
  for (let row = 0; row < 4; row++) {
    for (let k = 0; k < 6; k++) {
      const x = 28 + k * 35, y = 40 + row * 60;
      g.fillStyle = colors[Math.floor(r() * colors.length)];
      g.fillRect(x, y, 22, 40);
      g.fillStyle = 'rgba(255,255,255,0.5)';
      g.fillRect(x + 3, y + 4, 4, 30);
      // ボタン
      g.fillStyle = r() > 0.2 ? '#59c96b' : '#e64a3b';
      g.fillRect(x + 6, y + 46, 10, 5);
    }
  }
  // 看板
  const grd = g.createLinearGradient(0, 290, 0, 350);
  grd.addColorStop(0, '#2f8fe0');
  grd.addColorStop(1, '#1d63b5');
  g.fillStyle = grd;
  g.fillRect(18, 292, W - 36, 58);
  g.fillStyle = '#ffffff';
  g.font = 'bold 30px sans-serif';
  g.textAlign = 'center';
  g.fillText('つめた〜い', W / 2, 333);
  // お金の口と取り出し口
  g.fillStyle = '#c9ced2';
  g.fillRect(160, 370, 60, 60);
  g.fillStyle = '#30363c';
  g.fillRect(170, 384, 14, 26);
  g.fillRect(28, 440, W - 56, 44);
  g.fillStyle = '#4b535b';
  g.fillRect(34, 446, W - 68, 32);
  return toTexture(c);
}

/** 得点板の数字カード */
export function scoreCardTexture(text: string, bg: string, fg: string) {
  const W = 128, H = 160;
  const { c, g } = canvas(W, H);
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  g.fillStyle = 'rgba(0,0,0,0.12)';
  g.fillRect(0, H / 2 - 2, W, 4);
  g.fillStyle = fg;
  g.font = 'bold 112px "Arial Black", Arial, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, W / 2, H / 2 + 6);
  return toTexture(c);
}

/** 台座の真鍮の銘板 */
export function plateTexture() {
  const W = 512, H = 128;
  const { c, g } = canvas(W, H);
  const grd = g.createLinearGradient(0, 0, 0, H);
  grd.addColorStop(0, '#e8c77a');
  grd.addColorStop(0.5, '#b88d3e');
  grd.addColorStop(1, '#8a652a');
  g.fillStyle = grd;
  g.fillRect(0, 0, W, H);
  g.strokeStyle = 'rgba(60,40,10,0.6)';
  g.lineWidth = 4;
  g.strokeRect(8, 8, W - 16, H - 16);
  g.fillStyle = '#3d2a10';
  g.textAlign = 'center';
  g.font = 'bold 44px Georgia, serif';
  g.fillText('SUMMER 3on3', W / 2, 62);
  g.font = '22px Georgia, serif';
  g.fillText('neighborhood court  ·  scale 1:120', W / 2, 98);
  return toTexture(c);
}

/** ユニフォームの胴（胸のチーム名、前後の番号と縁取り、脇のライン）。u は胴の周囲、v は高さ。 */
export interface JerseySpec {
  base: string;
  trim: string;
  number: string;
  numColor: string;
  /** 番号の縁取りの色 */
  outline?: string;
  /** 胸のチーム名 */
  team?: string;
}
export function jerseyTexture(j: JerseySpec) {
  const W = 512, H = 256;
  const { c, g } = canvas(W, H);
  g.fillStyle = j.base;
  g.fillRect(0, 0, W, H);
  // 布の織り目のような、ごく薄い縦じま
  g.fillStyle = 'rgba(0,0,0,0.035)';
  for (let x = 0; x < W; x += 6) g.fillRect(x, 0, 3, H);
  // 裾と襟ぐりの縁
  g.fillStyle = j.trim;
  g.fillRect(0, H - 18, W, 18);
  g.fillRect(0, 0, W, 13);
  // 脇のライン（太い線の内側に細い地の色）
  for (const x of [W * 0.25, W * 0.75]) {
    g.fillStyle = j.trim;
    g.fillRect(x - 13, 0, 26, H);
    g.fillStyle = j.base;
    g.fillRect(x - 3, 0, 6, H);
  }
  const draw = (text: string, x: number, y: number, size: number, outline: number) => {
    g.font = `900 ${size}px "Arial Black", "Arial", sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    if (j.outline && outline > 0) {
      g.lineJoin = 'round';
      g.lineWidth = outline;
      g.strokeStyle = j.outline;
      g.strokeText(text, x, y);
    }
    g.fillStyle = j.numColor;
    g.fillText(text, x, y);
  };
  // 前：胸にチーム名、その下に番号（u=0.5）
  if (j.team) draw(j.team, W * 0.5, H * 0.3, 30, 6);
  draw(j.number, W * 0.5, H * 0.58, 84, 10);
  // 後ろ：大きな番号（u=0 と 1 の境目）
  draw(j.number, 0, H * 0.5, 118, 12);
  draw(j.number, W, H * 0.5, 118, 12);
  // 袖ぐり（両脇 u=0.25・0.75 の上）：縁取りを描いてから内側を抜く。
  // 上の平らな辺が肩紐の外側の縁（肩の傾斜の途中）、下の丸い所が脇の下
  for (const cx of [W * 0.25, W * 0.75]) {
    g.beginPath();
    g.ellipse(cx, 58, 40, 84, 0, 0, Math.PI);
    g.closePath();
    g.lineWidth = 12;
    g.lineJoin = 'round';
    g.strokeStyle = j.trim;
    g.stroke();
    g.globalCompositeOperation = 'destination-out';
    g.fill();
    g.globalCompositeOperation = 'source-over';
  }
  return toTexture(c);
}

/** 机の木目 */
export function woodTexture(light: string, dark: string, size = 1024, seed = 3) {
  const { c, g } = canvas(size, size);
  const img = g.createImageData(size, size);
  const L = hexRGB(light).map((v) => v / 255), D = hexRGB(dark).map((v) => v / 255);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const n = noise2(x * 0.004 + seed, y * 0.03) * 6;
    const ring = Math.sin((y * 0.06 + n) * 2.2) * 0.5 + 0.5;
    const fine = hash2(x * 0.3, y) * 0.15;
    const t = clamp(ring * 0.55 + noise2(x * 0.01, y * 0.2) * 0.35 + fine, 0, 1);
    const i = (y * size + x) * 4;
    img.data[i] = (L[0] + (D[0] - L[0]) * t) * 255;
    img.data[i + 1] = (L[1] + (D[1] - L[1]) * t) * 255;
    img.data[i + 2] = (L[2] + (D[2] - L[2]) * t) * 255;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return toTexture(c, true, true);
}
