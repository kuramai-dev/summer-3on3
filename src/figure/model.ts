// フィギュアの見た目：部位ごとのメッシュを、姿勢に合わせて直接置く（可動フィギュアの作り）
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { JerseySpec, jerseyTexture } from '../world/textures';
import { DIM, LEFT, Pose, RIGHT, SIDE, boneMatrix } from './rig';

export type HairStyle = 'short' | 'afro' | 'buzz' | 'bun' | 'cap' | 'long' | 'twists';

export interface Look {
  skin: number;
  hair: number;
  hairStyle: HairStyle;
  /** ユニフォーム（null なら T シャツ） */
  jersey?: JerseySpec;
  /** 靴の差し色 */
  shoeAccent?: number;
  shirt: number;
  shorts: number;
  shortsTrim: number;
  socks: number;
  shoes: number;
  sole: number;
  headband?: number;
  wristband?: number;
  /** リストバンドを着ける腕（既定は左） */
  wristbandSide?: 'left' | 'right';
  /** 膝のサポーター（片膝）の色と、上下の縁の色 */
  kneeSleeve?: number;
  kneeSleeveTrim?: number;
  /** サポーターを着ける脚（既定は左） */
  kneeSleeveSide?: 'left' | 'right';
  /** 右腕の長いスリーブ */
  sleeve?: number;
  /** 長ズボン */
  longPants?: boolean;
  /** T シャツ（袖あり） */
  tee?: boolean;
  /** 体の幅（1 が標準） */
  build?: number;
  capColor?: number;
}

function capsule(len: number, r0: number, r1: number, radial = 12) {
  const pts: THREE.Vector2[] = [];
  const n = 5;
  for (let i = 0; i <= n; i++) {
    const a = -Math.PI / 2 + (i / n) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(1e-4, Math.cos(a) * r0), Math.sin(a) * r0));
  }
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(1e-4, Math.cos(a) * r1), len + Math.sin(a) * r1));
  }
  return new THREE.LatheGeometry(pts, radial);
}

/** 途中の太さを指定できる筒（ふくらはぎ・二の腕のふくらみ）。rs は [長さの割合, 半径] */
function profiled(len: number, rs: [number, number][], radial = 12) {
  const pts: THREE.Vector2[] = [];
  const r0 = rs[0][1], r1 = rs[rs.length - 1][1];
  const n = 4;
  for (let i = 0; i <= n; i++) {
    const a = -Math.PI / 2 + (i / n) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(1e-4, Math.cos(a) * r0), Math.sin(a) * r0));
  }
  for (const [t, r] of rs.slice(1, -1)) pts.push(new THREE.Vector2(r, t * len));
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.max(1e-4, Math.cos(a) * r1), len + Math.sin(a) * r1));
  }
  return new THREE.LatheGeometry(pts, radial);
}

/** 切り口の開いた筒（ソックス・短パンの裾） */
function tube(y0: number, y1: number, r0: number, r1: number, radial = 14) {
  const g = new THREE.CylinderGeometry(r1, r0, y1 - y0, radial, 1, false);
  g.translate(0, (y0 + y1) / 2, 0);
  return g;
}

function lathe(profile: [number, number][], radial: number, zScale: number) {
  const g = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), radial);
  g.rotateY(Math.PI);
  g.scale(1, 1, zScale);
  g.computeVertexNormals();
  return g;
}

/**
 * 細かく編んだ髪（ツイスト）：頭を覆う短い房を、だんだん小さくなる 3 つの玉を
 * 互い違いにずらして重ねて作る（2 本をより合わせた形）。全部を 1 つの形にまとめて軽くする。
 */
function twistsGeometry(R: number) {
  const parts: THREE.BufferGeometry[] = [];
  const bead = new THREE.SphereGeometry(1, 6, 4);
  const tilt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -0.35);
  const center = new THREE.Vector3(0, R * 0.03, -R * 0.05);
  const N = 110, maxPolar = Math.PI * 0.52;
  const m = new THREE.Matrix4(), dir = new THREE.Vector3(), root = new THREE.Vector3();
  const side = new THREE.Vector3(), d = new THREE.Vector3(), pos = new THREE.Vector3();
  const hash = (i: number) => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < N; i++) {
    // 頭頂を中心に、ひまわりの種の並び（黄金角）で均等に散らす
    const polar = maxPolar * Math.sqrt((i + 0.5) / N);
    const az = i * 2.39996;
    dir.set(Math.sin(polar) * Math.cos(az), Math.cos(polar), Math.sin(polar) * Math.sin(az)).applyQuaternion(tilt);
    root.set(dir.x * 0.95, dir.y, dir.z).multiplyScalar(R * 1.06).add(center);
    // 額の前には垂らさない
    if (root.z > R * 0.5 && root.y < R * 0.5) continue;
    // 外向きに生え、重さで垂れる（頭頂は少し立ち、横・後ろほど下を向く）
    d.copy(dir).addScaledVector(new THREE.Vector3(0, -1, 0), 0.3 + 0.55 * (1 - dir.y)).normalize();
    side.set(0, 1, 0).cross(d);
    if (side.lengthSq() < 1e-4) side.set(1, 0, 0);
    side.normalize();
    const len = 0.8 + 0.4 * hash(i);
    for (let k = 0; k < 3; k++) {
      const r = R * (0.088 - 0.012 * k);
      pos.copy(root).addScaledVector(d, R * (0.02 + 0.078 * k) * len).addScaledVector(side, (k % 2 ? 1 : -1) * R * 0.013);
      m.makeScale(r, r * 1.15, r).setPosition(pos);
      parts.push(bead.clone().applyMatrix4(m));
    }
  }
  const g = mergeGeometries(parts)!;
  for (const p of parts) p.dispose();
  bead.dispose();
  return g;
}

const _s = new THREE.Vector3(1, 1, 1);
const _ref = new THREE.Vector3();
const _tmp = new THREE.Vector3();

/** ユニフォームの絵は同じ柄なら使い回す（色の組を切り替えて戻したときも作り直さない） */
const jerseyCache = new Map<string, THREE.Texture>();
function jerseyMap(j: JerseySpec) {
  const key = JSON.stringify(j);
  let t = jerseyCache.get(key);
  if (!t) { t = jerseyTexture(j); jerseyCache.set(key, t); }
  return t;
}
/** 白い靴のひもは灰色、それ以外は白 */
const laceColor = (shoes: number) => (shoes === 0xf4f2ec ? 0xc9ccd2 : 0xf4f2ec);
/** 靴底のいちばん下（地面に着くゴム）：中底の色を暗い色へ半分寄せる */
const outsoleColor = (sole: number) => new THREE.Color(sole).lerp(new THREE.Color(0x3a3632), 0.5);

/** 色の組（チームの色）で変わる所 */
export type KitParts = Pick<Look, 'jersey' | 'shorts' | 'shortsTrim' | 'socks' | 'shoes' | 'sole' | 'shoeAccent' | 'headband' | 'wristband' | 'kneeSleeve' | 'kneeSleeveTrim'>;

export class FigureModel {
  readonly group = new THREE.Group();
  private pelvisM: THREE.Object3D;
  private torsoM: THREE.Object3D;
  private neckM: THREE.Object3D;
  private headM: THREE.Object3D;
  private upperM: THREE.Object3D[] = [];
  private foreM: THREE.Object3D[] = [];
  private handM: THREE.Object3D[] = [];
  private thighM: THREE.Object3D[] = [];
  private shinM: THREE.Object3D[] = [];
  private footM: THREE.Object3D[] = [];
  // 顔の部品（表情で動かす）
  private eyes: THREE.Mesh[] = [];
  private brows: THREE.Mesh[] = [];
  private jaw!: THREE.Mesh;
  private mouth!: THREE.Mesh;
  private teeth!: THREE.Mesh;
  private lip!: THREE.Mesh;
  private R = 0.128;
  readonly scale: number;
  /** 色の組で塗り替える材質 */
  private kit: Record<'shirt' | 'shorts' | 'trim' | 'socks' | 'shoes' | 'sole' | 'lace', THREE.MeshStandardMaterial>
    & Partial<Record<'outsole' | 'accent' | 'headband' | 'wristband' | 'knee' | 'kneeTrim', THREE.MeshStandardMaterial>>;

  constructor(look: Look, scale = 1) {
    this.scale = scale;
    const S = scale;
    const b = look.build ?? 1;
    const std = (color: number, roughness = 0.6) => new THREE.MeshStandardMaterial({ color, roughness });
    const skin = std(look.skin, 0.55);
    const hair = std(look.hair, 0.85);
    const shirt = look.jersey
      // 袖ぐりは絵の透明な所で抜く（縁はなめらかに）
      ? new THREE.MeshStandardMaterial({ map: jerseyMap(look.jersey), roughness: 0.62, alphaTest: 0.5, alphaToCoverage: true })
      : std(look.shirt, 0.75);
    const sleeveMat = std(look.tee ? look.shirt : look.sleeve ?? look.skin, look.tee ? 0.75 : 0.55);
    const shorts = std(look.shorts, 0.6);
    const trim = std(look.shortsTrim, 0.6);
    const socks = std(look.socks, 0.8);
    const shoes = std(look.shoes, 0.45);
    const sole = std(look.sole, 0.6);
    const lace = std(laceColor(look.shoes), 0.7);
    const outsole = new THREE.MeshStandardMaterial({ color: outsoleColor(look.sole), roughness: 0.8 });
    const accent = look.shoeAccent !== undefined ? std(look.shoeAccent, 0.5) : undefined;
    const headband = look.headband !== undefined ? std(look.headband, 0.7) : undefined;
    const wristband = look.wristband !== undefined ? std(look.wristband, 0.8) : undefined;
    const knee = look.kneeSleeve !== undefined ? std(look.kneeSleeve, 0.75) : undefined;
    const kneeTrim = knee ? std(look.kneeSleeveTrim ?? look.kneeSleeve!, 0.7) : undefined;
    this.kit = { shirt, shorts, trim, socks, shoes, sole, lace, outsole, accent, headband, wristband, knee, kneeTrim };
    const dark = std(0x1b1512, 0.4);

    const part = (...meshes: THREE.Mesh[]) => {
      const o = new THREE.Group();
      o.matrixAutoUpdate = false;
      for (const m of meshes) {
        m.castShadow = true;
        m.receiveShadow = true;
        o.add(m);
      }
      this.group.add(o);
      return o;
    };
    const M = (g: THREE.BufferGeometry, m: THREE.Material) => new THREE.Mesh(g, m);

    // 骨盤：短パン
    const shortsGeo = lathe([[0.0001, -0.2], [0.15, -0.2], [0.17, -0.12], [0.168, 0.0], [0.155, 0.09], [0.15, 0.13], [0.0001, 0.13]].map(([r, y]) => [r * S * b, y * S]) as [number, number][], 18, 0.74);
    const band = M(tube(0.1 * S, 0.135 * S, 0.152 * S * b, 0.15 * S * b, 18), trim);
    band.scale.z = 0.76;
    this.pelvisM = part(M(shortsGeo, look.longPants ? shorts : shorts), band);

    // 胴：ランニングシャツ（背番号）
    const torsoProfile: [number, number][] = look.tee
      ? [[0.0001, 0], [0.15, 0], [0.155, 0.1], [0.17, 0.25], [0.19, 0.35], [0.2, 0.41], [0.15, 0.46], [0.06, 0.48], [0.0001, 0.48]]
      : [[0.0001, 0], [0.148, 0], [0.152, 0.1], [0.168, 0.24], [0.188, 0.34], [0.192, 0.4], [0.14, 0.455], [0.06, 0.475], [0.0001, 0.475]];
    const torsoGeo = lathe(torsoProfile.map(([r, y]) => [r * S * b, y * S]) as [number, number][], 20, 0.66);
    const torsoMeshes = [M(torsoGeo, shirt)];
    if (look.jersey) {
      // ユニフォームの内側の体（上半分だけ）。袖ぐりから肌が見え、肩の筋肉とつながって見える
      const inner = torsoProfile.filter(([, y]) => y >= 0.2).map(([r, y]) => [r * 0.965 * S * b, Math.min(y, 0.468) * S]) as [number, number][];
      torsoMeshes.push(M(lathe(inner, 20, 0.66), skin));
    }
    this.torsoM = part(...torsoMeshes);

    // 首
    const neckGeo = capsule(DIM.neck * 1.3 * S, 0.052 * S, 0.048 * S, 10);
    this.neckM = part(M(neckGeo, skin));

    // 頭
    const headMeshes: THREE.Mesh[] = [];
    const faceMeshes: THREE.Mesh[] = [];
    const R = DIM.headR * S;
    this.R = R;
    const headGeo = new THREE.SphereGeometry(R, 20, 16);
    headGeo.scale(0.93, 1.06, 1.0);
    headMeshes.push(M(headGeo, skin));
    // 顎
    const jaw = M(new THREE.SphereGeometry(R * 0.72, 14, 10), skin);
    jaw.position.set(0, -R * 0.38, R * 0.18);
    headMeshes.push(jaw);
    this.jaw = jaw;
    const nose = M(new THREE.SphereGeometry(R * 0.14, 8, 6), skin);
    nose.position.set(0, -R * 0.1, R * 0.98);
    headMeshes.push(nose);
    for (const sx of [-1, 1]) {
      const ear = M(new THREE.SphereGeometry(R * 0.2, 8, 6), skin);
      ear.position.set(sx * R * 0.93, -R * 0.05, -R * 0.05);
      ear.scale.set(0.6, 1, 1);
      headMeshes.push(ear);
      const eye = M(new THREE.SphereGeometry(R * 0.085, 8, 6), dark);
      eye.position.set(sx * R * 0.34, R * 0.08, R * 0.9);
      eye.scale.set(1, 1.3, 0.6);
      faceMeshes.push(eye);
      this.eyes[sx > 0 ? LEFT : RIGHT] = eye;
      // 眉（髪の色）。顔の丸みに沿って少し外へ向ける
      const brow = M(new RoundedBoxGeometry(R * 0.3, R * 0.075, R * 0.07, 2, R * 0.03), hair);
      brow.position.set(sx * R * 0.33, R * 0.34, R * 0.875);
      brow.rotation.set(0, sx * 0.32, 0);
      faceMeshes.push(brow);
      this.brows[sx > 0 ? LEFT : RIGHT] = brow;
    }
    // 口：開くと縦に伸びる暗い楕円。閉じて笑う・への字のときは弧の線
    const mouthMat = std(0x3b1714, 0.6);
    this.mouth = M(new THREE.SphereGeometry(1, 14, 10), mouthMat);
    this.teeth = M(new THREE.BoxGeometry(1, 1, 1), std(0xf3efe6, 0.5));
    this.lip = M(new THREE.TorusGeometry(R * 0.11, R * 0.024, 6, 14, Math.PI * 0.75), mouthMat);
    faceMeshes.push(this.mouth, this.teeth, this.lip);
    // 頬の赤み：目の下・外側に、肌の色を少し赤へ寄せた薄い楕円を顔の丸みに沿わせて貼る
    const blushMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(look.skin).lerp(new THREE.Color(0xe8665a), 0.32), roughness: 0.6 });
    for (const sx of [-1, 1]) {
      const p = new THREE.Vector3(sx * 0.5, -0.15, 0);
      p.z = Math.sqrt(1 - (p.x / 0.93) ** 2 - (p.y / 1.06) ** 2);
      const n = new THREE.Vector3(p.x / 0.93 ** 2, p.y / 1.06 ** 2, p.z).normalize();
      const blush = M(new THREE.SphereGeometry(R * 0.15, 12, 8), blushMat);
      blush.scale.set(1, 0.62, 0.22);
      blush.position.copy(p).multiplyScalar(R * 0.985);
      blush.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
      faceMeshes.push(blush);
    }
    // 髪
    const hairCap = (r: number, theta: number, y = 0, z = 0, sy = 1) => {
      const g = new THREE.SphereGeometry(r, 20, 12, 0, Math.PI * 2, 0, theta);
      g.scale(0.95, sy, 1.0);
      const m = M(g, hair);
      m.position.set(0, y, z);
      m.rotation.x = -0.35;
      return m;
    };
    switch (look.hairStyle) {
      case 'short': {
        headMeshes.push(hairCap(R * 1.06, Math.PI * 0.5, R * 0.05, -R * 0.06, 1.05));
        // 前髪：額の生え際に小さな房を並べる
        for (let k = 0; k < 5; k++) {
          const u = (k - 2) / 2;
          const tuft = M(new THREE.SphereGeometry(R * 0.24, 8, 6), hair);
          tuft.scale.set(1, 0.7, 0.75);
          tuft.position.set(u * R * 0.5, R * (0.5 - Math.abs(u) * 0.06), R * (0.74 - Math.abs(u) * 0.12));
          tuft.rotation.set(-0.5, 0, -u * 0.4);
          headMeshes.push(tuft);
        }
        break;
      }
      case 'buzz': headMeshes.push(hairCap(R * 1.075, Math.PI * 0.48, R * 0.0, -R * 0.03)); break;
      case 'afro': {
        const g = new THREE.IcosahedronGeometry(R, 2);
        const p = g.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) {
          _tmp.fromBufferAttribute(p, i);
          const k = 1 + Math.sin(_tmp.x * 90) * Math.sin(_tmp.y * 80) * Math.sin(_tmp.z * 85) * 0.05;
          _tmp.multiplyScalar(k);
          p.setXYZ(i, _tmp.x, _tmp.y, _tmp.z);
        }
        g.scale(1.3, 1.15, 1.15);
        g.computeVertexNormals();
        const m = M(g, hair);
        m.position.set(0, R * 0.45, -R * 0.35);
        headMeshes.push(m);
        break;
      }
      case 'twists': {
        // 生え際は眉より上（前で約 0.4R）
        headMeshes.push(hairCap(R * 1.06, Math.PI * 0.5, R * 0.03, -R * 0.05));
        headMeshes.push(M(twistsGeometry(R), hair));
        break;
      }
      case 'bun': {
        headMeshes.push(hairCap(R * 1.08, Math.PI * 0.58, R * 0.03, -R * 0.07));
        const bun = M(new THREE.SphereGeometry(R * 0.45, 12, 10), hair);
        bun.position.set(0, R * 0.95, -R * 0.45);
        headMeshes.push(bun);
        break;
      }
      case 'long': {
        headMeshes.push(hairCap(R * 1.09, Math.PI * 0.6, R * 0.03, -R * 0.08));
        const back = M(new THREE.SphereGeometry(R * 0.95, 14, 10), hair);
        back.scale.set(1.05, 1.35, 0.55);
        back.position.set(0, -R * 0.35, -R * 0.62);
        headMeshes.push(back);
        break;
      }
      case 'cap': {
        headMeshes.push(hairCap(R * 1.08, Math.PI * 0.5, R * 0.02, -R * 0.06));
        const cm = std(look.capColor ?? 0xd94a3a, 0.7);
        const crown = M(new THREE.SphereGeometry(R * 1.1, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), cm);
        crown.position.set(0, R * 0.12, -R * 0.02);
        headMeshes.push(crown);
        const brim = M(new THREE.CylinderGeometry(R * 0.7, R * 0.7, R * 0.08, 14, 1, false, -Math.PI / 2, Math.PI), cm);
        brim.scale.set(1, 1, 1.2);
        brim.position.set(0, R * 0.15, R * 0.75);
        headMeshes.push(brim);
        break;
      }
    }
    if (look.headband) {
      const hb = M(new THREE.TorusGeometry(R * 0.9, R * 0.1, 6, 28), headband!);
      hb.rotation.x = Math.PI / 2 - 0.06;
      hb.position.set(0, R * 0.5, -R * 0.02);
      hb.scale.set(1.0, 1.02, 1.4);
      headMeshes.push(hb);
    }
    this.headM = part(...headMeshes);
    // 顔の小さな部品は影を落とさない（軽くするため）
    for (const m of faceMeshes) {
      m.castShadow = false;
      m.receiveShadow = true;
      this.headM.add(m);
    }

    // 腕
    for (const s of [LEFT, RIGHT]) {
      const upper = M(profiled(DIM.upperArm * S, [[0, 0.054 * S * b], [0.4, 0.058 * S * b], [0.8, 0.047 * S * b], [1, 0.044 * S * b]]), s === RIGHT && look.sleeve ? sleeveMat : skin);
      // 肩の筋肉（三角筋）：関節の上を丸く覆い、腕に沿って細くなって二の腕へ溶け込むしずく形。
      // 腕と一緒に回るので、腕を上げてもすき間が出ない。少しだけ外へずらしてふくらみを出す
      const deltProfile: [number, number][] = [[0.0001, -0.05], [0.034, -0.044], [0.055, -0.024], [0.065, 0.008], [0.066, 0.045], [0.061, 0.09], [0.054, 0.13], [0.046, 0.158]];
      const deltGeo = new THREE.LatheGeometry(deltProfile.map(([r, y]) => new THREE.Vector2(r * S * b, y * S)), 14);
      deltGeo.translate(-SIDE[s] * 0.006 * S * b, 0, 0);
      const delt = M(deltGeo, (s === RIGHT && look.sleeve) || look.tee ? sleeveMat : skin);
      const meshes = [upper, delt];
      if (look.tee) {
        const sl = M(tube(-0.02 * S, 0.14 * S, 0.068 * S * b, 0.062 * S * b), sleeveMat);
        meshes.push(sl);
      }
      this.upperM[s] = part(...meshes);
      const fore = M(profiled(DIM.foreArm * S, [[0, 0.045 * S * b], [0.25, 0.049 * S * b], [0.7, 0.038 * S * b], [1, 0.034 * S * b]]), s === RIGHT && look.sleeve ? sleeveMat : skin);
      const fm = [fore];
      if (wristband && s === (look.wristbandSide === 'right' ? RIGHT : LEFT)) {
        fm.push(M(tube(DIM.foreArm * S * 0.78, DIM.foreArm * S * 0.97, 0.041 * S, 0.038 * S), wristband));
      }
      this.foreM[s] = part(...fm);
      // 手（指をそろえたミトン型）
      const hand = M(new RoundedBoxGeometry(0.075 * S, DIM.hand * S, 0.035 * S, 2, 0.016 * S), skin);
      hand.position.y = DIM.hand * S * 0.48;
      const thumb = M(capsule(0.045 * S, 0.014 * S, 0.012 * S, 6), skin);
      thumb.position.set((s === LEFT ? 1 : -1) * 0.03 * S, 0.02 * S, 0.012 * S);
      thumb.rotation.z = (s === LEFT ? -1 : 1) * 0.7;
      this.handM[s] = part(hand, thumb);
    }

    // 脚
    for (const s of [LEFT, RIGHT]) {
      const thigh = M(capsule(DIM.thigh * S, 0.078 * S * b, 0.06 * S * b), look.longPants ? shorts : skin);
      const tm = [thigh];
      // 短パンの裾（ゆったり）
      const legLen = look.longPants ? DIM.thigh * 1.02 : DIM.thigh * 0.74;
      tm.push(M(tube(-0.04 * S, legLen * S, 0.115 * S * b, 0.108 * S * b, 14), shorts));
      if (!look.longPants) tm.push(M(tube(legLen * S - 0.025 * S, legLen * S, 0.111 * S * b, 0.109 * S * b, 14), trim));
      if (!look.longPants && look.shortsTrim !== look.shorts) {
        // 脇の縦ライン（外側。骨の向きの都合で、左脚は -x が外）
        const stripe = M(new THREE.BoxGeometry(0.024 * S, legLen * S * 0.95, 0.014 * S), trim);
        stripe.position.set(-SIDE[s] * 0.112 * S * b, (legLen * S) / 2 - 0.03 * S, 0);
        tm.push(stripe);
      }
      // 膝のサポーター：太ももの下・すねの上の 2 本の筒と、膝の皿を覆う丸。
      // 脚より少し太くして「上に着けた物」と分かるように、上下の端に細い色の縁
      const kneeHere = knee && s === (look.kneeSleeveSide === 'right' ? RIGHT : LEFT);
      const legR = (t: number) => (0.078 + (0.06 - 0.078) * t) * S * b;
      if (kneeHere) {
        const L = DIM.thigh * S, k0 = 0.84, d = 0.007 * S * b;
        tm.push(M(tube(L * k0, L, legR(k0) + d, legR(1) + d, 16), knee));
        tm.push(M(tube(L * k0, L * (k0 + 0.035), legR(k0) + d + 0.002 * S, legR(k0 + 0.035) + d + 0.002 * S, 16), kneeTrim!));
      }
      this.thighM[s] = part(...tm);
      const shin = M(profiled(DIM.shin * S, [[0, 0.06 * S * b], [0.2, 0.069 * S * b], [0.45, 0.056 * S * b], [0.75, 0.045 * S * b], [1, 0.042 * S * b]]), look.longPants ? shorts : skin);
      const sm = [shin];
      if (look.longPants) sm.push(M(tube(0, DIM.shin * S, 0.07 * S, 0.06 * S), shorts));
      else sm.push(M(tube(DIM.shin * S * 0.6, DIM.shin * S * 1.0, 0.052 * S, 0.047 * S), socks));
      if (kneeHere) {
        const L = DIM.shin * S, d = 0.007 * S * b, k1 = 0.24;
        sm.push(M(tube(0, L * k1, 0.06 * S * b + d, 0.0685 * S * b + d, 16), knee));
        sm.push(M(tube(L * (k1 - 0.03), L * k1, 0.068 * S * b + d + 0.002 * S, 0.0685 * S * b + d + 0.002 * S, 16), kneeTrim!));
        // 膝を曲げても継ぎ目が見えないように、膝の関節を丸で覆う
        sm.push(M(new THREE.SphereGeometry(0.06 * S * b + d, 16, 12), knee));
      }
      this.shinM[s] = part(...sm);
      // 靴（足首が原点、前が +Z）
      const upperShoe = M(new RoundedBoxGeometry(0.105 * S, 0.085 * S, (DIM.footFwd + DIM.footBack + 0.03) * S, 2, 0.035 * S), shoes);
      upperShoe.position.set(0, -0.03 * S, ((DIM.footFwd - DIM.footBack) / 2) * S);
      // 靴底：厚い中底（クッション）と、いちばん下の暗いゴム。底の高さ（地面の位置）は変えない
      const soleM = M(new RoundedBoxGeometry(0.119 * S, 0.037 * S, (DIM.footFwd + DIM.footBack + 0.05) * S, 2, 0.015 * S), sole);
      soleM.position.set(0, -DIM.ankleH * S + 0.0265 * S, ((DIM.footFwd - DIM.footBack) / 2) * S);
      const collar = M(tube(-0.02 * S, 0.075 * S, 0.062 * S, 0.057 * S), shoes);
      const outM = M(new RoundedBoxGeometry(0.117 * S, 0.014 * S, (DIM.footFwd + DIM.footBack + 0.048) * S, 2, 0.006 * S), outsole);
      outM.position.set(0, -DIM.ankleH * S + 0.007 * S, ((DIM.footFwd - DIM.footBack) / 2) * S);
      const fm2 = [upperShoe, soleM, collar, outM];
      const mid = ((DIM.footFwd - DIM.footBack) / 2) * S;
      // 靴ひも（甲の上の白い帯）
      const laceM = M(new RoundedBoxGeometry(0.048 * S, 0.012 * S, 0.11 * S, 1, 0.005 * S), lace);
      laceM.position.set(0, 0.012 * S, mid + 0.04 * S);
      laceM.rotation.x = 0.28;
      fm2.push(laceM);
      if (accent) {
        // 横の差し色（斜めの帯。どこかの商標に似せない、ただの帯）
        for (const sx of [-1, 1]) {
          // 厚い靴底の上、甲の横に収まる大きさと傾き（上の角が丸い所から浮かないように）
          const band2 = M(new THREE.BoxGeometry(0.006 * S, 0.024 * S, 0.12 * S), accent);
          band2.position.set(sx * 0.051 * S, -0.02 * S, mid - 0.01 * S);
          band2.rotation.x = -0.15;
          fm2.push(band2);
        }
      }
      this.footM[s] = part(...fm2);
      // 小さな部品は影を落とさない
      for (const m of fm2.slice(3)) m.castShadow = false;
    }
  }

  /**
   * 色の組を塗り替える（ユニフォームの絵・短パン・靴など）。
   * 形は変えないので、作ったときに無かった部品（ヘアバンドなど）は増えない。
   */
  setKit(k: KitParts) {
    const m = this.kit;
    if (k.jersey && m.shirt.map) m.shirt.map = jerseyMap(k.jersey);
    const set = (mat: THREE.MeshStandardMaterial | undefined, c: number | undefined) => { if (mat && c !== undefined) mat.color.setHex(c); };
    set(m.shorts, k.shorts);
    set(m.trim, k.shortsTrim);
    set(m.socks, k.socks);
    set(m.shoes, k.shoes);
    set(m.sole, k.sole);
    if (k.sole !== undefined) m.outsole?.color.copy(outsoleColor(k.sole));
    if (k.shoes !== undefined) set(m.lace, laceColor(k.shoes));
    set(m.accent, k.shoeAccent);
    set(m.headband, k.headband);
    set(m.wristband, k.wristband);
    set(m.knee, k.kneeSleeve);
    set(m.kneeTrim, k.kneeSleeveTrim ?? k.kneeSleeve);
  }

  /** 表情を顔の部品へ */
  private applyFace(p: Pose) {
    const f = p.face, R = this.R;
    for (const s of [LEFT, RIGHT]) {
      const e = Math.min(1.4, Math.max(0.08, f.eye));
      this.eyes[s].scale.set(1 + 0.12 * Math.max(0, e - 1), 1.3 * e, 0.6);
      this.brows[s].position.y = (0.34 + 0.07 * f.brow) * R;
      this.brows[s].rotation.z = SIDE[s] * f.browTilt * 0.45;
    }
    const m = Math.min(1, Math.max(0, f.mouth));
    // 口を開けると顎が下がる
    this.jaw.position.y = (-0.38 - 0.09 * m) * R;
    const my = (-0.46 - 0.06 * m) * R;
    const sx = R * (0.12 + 0.13 * m + 0.04 * Math.max(0, f.smile) * m);
    const sy = R * (0.02 + 0.26 * m);
    this.mouth.scale.set(sx, sy, R * 0.05);
    this.mouth.position.set(0, my, R * (0.865 + 0.012 * m));
    const arc = m < 0.2 && Math.abs(f.smile) > 0.15;
    this.mouth.visible = !arc;
    this.lip.visible = arc;
    if (arc) {
      const k = Math.min(1, Math.abs(f.smile));
      const sy2 = 0.35 + 0.65 * k;
      this.lip.scale.set(1, sy2, 1);
      // 弧の真ん中が下（笑う）か上（への字）に来るように回す
      this.lip.rotation.set(0, 0, f.smile > 0 ? -Math.PI * 0.875 : Math.PI * 0.125);
      this.lip.position.set(0, my + Math.sign(f.smile) * 0.1 * R * sy2, R * 0.885);
    }
    this.teeth.visible = m > 0.35;
    if (this.teeth.visible) {
      this.teeth.scale.set(sx * 1.3, Math.min(0.05 * R, sy * 0.3), 0.02 * R);
      this.teeth.position.set(0, my + sy * 0.62, R * (0.908 + 0.012 * m));
    }
  }

  /** 手に小物を持たせる（手の向き：y が指、z が手のひら） */
  attach(k: number, obj: THREE.Object3D) {
    obj.traverse((c) => { if ((c as THREE.Mesh).isMesh) { c.castShadow = true; c.receiveShadow = true; } });
    this.handM[k].add(obj);
  }

  /** 姿勢を当てはめる */
  apply(p: Pose) {
    const place = (o: THREE.Object3D, pos: THREE.Vector3, q: THREE.Quaternion) => {
      o.matrix.compose(pos, q, _s);
      o.matrixWorldNeedsUpdate = true;
    };
    const bone = (o: THREE.Object3D, a: THREE.Vector3, b: THREE.Vector3, ref: THREE.Vector3) => {
      boneMatrix(o.matrix, a, b, ref);
      o.matrixWorldNeedsUpdate = true;
    };
    place(this.pelvisM, p.pelvis, p.pelvisQ);
    place(this.torsoM, p.waist, p.chestQ);
    bone(this.neckM, p.neck, p.head, _ref.set(0, 0, 1).applyQuaternion(p.headQ));
    place(this.headM, p.head, p.headQ);
    this.applyFace(p);
    for (const s of [LEFT, RIGHT]) {
      _ref.copy(p.forward);
      bone(this.upperM[s], p.shoulder[s], p.elbow[s], _ref);
      bone(this.foreM[s], p.elbow[s], p.wrist[s], _ref);
      place(this.handM[s], p.wrist[s], p.handQ[s]);
      _ref.set(0, 0, 1).applyQuaternion(p.footQ[s]);
      bone(this.thighM[s], p.hip[s], p.knee[s], _ref);
      bone(this.shinM[s], p.knee[s], p.ankle[s], _ref);
      place(this.footM[s], p.ankle[s], p.footQ[s]);
    }
  }
}
