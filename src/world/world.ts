// 情景の組み立て：光、地面、ゴール、自然物、小物
import * as THREE from 'three';
import { buildGround, buildRoom } from './ground';
import { Hoop } from './hoop';
import { FENCE_BACK_Z, FENCE_LEFT_X } from './layout';
import { buildFlowers, buildGrass, buildSunflowers, buildTree, wind } from './nature';
import {
  ScoreBoard, buildBag, buildBench, buildBicycle, buildCooler, buildFence, buildStreetLight, buildVending,
} from './props';

export const BG_COLOR = 0xe9dfcc;

export interface World {
  scene: THREE.Scene;
  sun: THREE.DirectionalLight;
  hoop: Hoop;
  scoreBoard: ScoreBoard;
  update(t: number): void;
}

export function buildWorld(): World {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG_COLOR);
  scene.fog = new THREE.Fog(BG_COLOR, 70, 150);

  // 夏の太陽：カメラの右上から。人物の見える側を照らし、影は奥へ落ちる。
  const sun = new THREE.DirectionalLight(0xfff0d6, 3.6);
  sun.position.set(14, 20, 4);
  sun.target.position.set(0, 0, 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  const sc = sun.shadow.camera as THREE.OrthographicCamera;
  sc.left = -21; sc.right = 21; sc.top = 21; sc.bottom = -21;
  sc.near = 2; sc.far = 80;
  sun.shadow.bias = -0.00025;
  sun.shadow.normalBias = 0.025;
  sun.shadow.radius = 2.2;
  scene.add(sun, sun.target);
  // 空の青と、地面からの暖かい照り返し
  scene.add(new THREE.HemisphereLight(0xcfe2ff, 0xd8b98c, 1.35));

  buildGround(scene);
  buildRoom(scene);

  const hoop = new Hoop();
  scene.add(hoop.group);

  scene.add(buildFence());

  // 木：左奥の大木、右奥の中木、左手前の小さな木
  scene.add(buildTree({ x: -11.2, z: -6.0, height: 8.6, spread: 3.4, seed: 3, lean: 0.6, clumps: 220 }));
  scene.add(buildTree({ x: 11.4, z: -5.7, height: 6.8, spread: 2.6, seed: 8, lean: -0.4, clumps: 150 }));
  scene.add(buildTree({ x: -11.6, z: 11.6, height: 5.2, spread: 2.0, seed: 15, lean: 0.3, clumps: 90 }));

  // 植え込み・ベンチなどの所は草を生やさない
  const avoid = (x: number, z: number) =>
    (Math.abs(x + 9.95) < 0.55 && z > 1.2 && z < 5.8) || // ベンチ
    (Math.abs(x + 10.1) < 0.7 && Math.abs(z - 8.6) < 0.7) || // 自販機
    Math.hypot(x + 11.2, z + 6.0) < 0.9 ||
    Math.hypot(x - 11.4, z + 5.7) < 0.8;
  scene.add(buildGrass(avoid));
  scene.add(buildFlowers(avoid));

  // ひまわり：左の金網の内側
  const sf: [number, number, number][] = [];
  for (let k = 0; k < 7; k++) sf.push([FENCE_LEFT_X + 0.45 + (k % 2) * 0.3, -4.0 + k * 0.75, 1.6 + ((k * 7) % 5) * 0.12]);
  for (let k = 0; k < 4; k++) sf.push([FENCE_LEFT_X + 0.45 + (k % 2) * 0.3, 10.0 + k * 0.6, 1.5 + ((k * 3) % 4) * 0.12]);
  const sunflowers = buildSunflowers(sf);
  scene.add(sunflowers.group);

  // 奥の側（カメラから見て向こう）に、ベンチ・自販機・得点板を並べる
  scene.add(buildBench(-9.95, 1.5, 5.5, true));
  scene.add(buildVending(-10.15, 8.6, Math.PI / 2));
  scene.add(buildBicycle(-10.5, 10.6, Math.PI / 2 + 0.05));
  scene.add(buildStreetLight(-11.7, 12.4));
  scene.add(buildCooler(-10.0, 0.6, 1.2));
  scene.add(buildBag(-9.92, 0.47, 5.0, Math.PI / 2, 0xd9533b));
  scene.add(buildBag(-10.2, 0.0, 6.1, 1.3, 0x2b4f86));

  const scoreBoard = new ScoreBoard(-9.0, 6.9, Math.PI / 2);
  scene.add(scoreBoard.group);

  return {
    scene,
    sun,
    hoop,
    scoreBoard,
    update(t: number) {
      wind.uTime.value = t;
      sunflowers.update(t);
    },
  };
}
