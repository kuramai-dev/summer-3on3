// 効果音を鳴らす時刻の一覧を、台本・ボール・足跡から作る（すべて決まった動きなので、先に全部わかる）
import * as THREE from 'three';
import type { Show } from '../play/script';
import type { TimeWarp } from '../play/timeline';
import { RIM_Y } from '../world/layout';
import type { SfxEvent } from './sfx';
import type { SfxName } from './synth';

const PLAYERS = ['ace', 'big', 'wing', 'd1', 'd2', 'd3'];

/** 同じ結果になる 0〜1 の値（音の高さ・鳴らすかどうかのばらつき） */
const hash = (a: number, b = 0) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export function buildSfxEvents(show: Show, warp: TimeWarp, storyStart: number): SfxEvent[] {
  const M = show.marks;
  const out: SfxEvent[] = [];
  const add = (s: number, name: SfxName, gain: number, pos?: THREE.Vector3, vary = 0.04) => {
    if (s < storyStart || s > show.storyEnd) return;
    const u = s - storyStart;
    const speed = warp.speed(u);
    // スローの中は少し低く、響きを長く
    const rate = (1 - 0.22 * (1 - Math.min(1, speed))) * (1 + (hash(s, gain) * 2 - 1) * vary);
    // 効果音の響きは控えめに（輪郭をはっきり）。スローの中だけ少し長く
    out.push({ real: warp.realAt(u), name, gain, rate, wet: 0.04 + 0.28 * (1 - Math.min(1, speed)), pos });
  };
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

  // ボールが床に当たる（ドリブル・バウンドパス・転がる前の弾み）
  for (const c of show.ball.floorContacts()) add(c.t, 'bounce', Math.min(1, Math.max(0.2, c.v / 5.5)), V(c.x, 0.1, c.z));
  // パス・リバウンドを受ける
  for (const t of show.ball.catches()) add(t, 'catch', 0.9, show.ball.positionAt(t, new THREE.Vector3()));

  // 足音と、急な切り返しのシューズの「ザッ」（屋外なので低いこすれ音）、跳んだ後の着地
  for (const name of PLAYERS) {
    const m = show.cast.byName.get(name);
    if (!m) continue;
    const a = m.actor;
    let lastScuff = -9, lastThud = -9;
    for (const f of a.footfalls(storyStart, show.storyEnd)) {
      const p0 = a.path.eval(f.t - 0.05, [0, 0, 0, 0]), p1 = a.path.eval(f.t + 0.05, [0, 0, 0, 0]);
      const speed = Math.hypot(p1[2] + p0[2], p1[3] + p0[3]) / 2;
      const acc = Math.hypot(p1[2] - p0[2], p1[3] - p0[3]) / 0.1;
      const pos = V(f.x, 0.05, f.z);
      if (f.fromAir) {
        // 両足の着地は 1 回の「ドスン」に（ダンクの着地は下で別に大きく鳴らす）
        if (f.t - lastThud > 0.12 && !(name === 'ace' && Math.abs(f.t - M.land) < 0.15)) add(f.t, 'thud', 0.55, pos);
        lastThud = f.t;
        continue;
      }
      if (speed > 0.7) add(f.t, 'step', Math.min(0.7, Math.max(0.18, speed / 5)), pos, 0.08);
      if (acc > 7 && speed > 0.5 && f.t - lastScuff > 0.35 && hash(f.t, f.k + 7) < 0.8) {
        add(f.t, 'scuff', Math.min(1, Math.max(0.35, (acc - 7) / 8)), pos, 0.1);
        lastScuff = f.t;
      }
    }
  }

  const at = (name: string, t: number) => show.cast.byName.get(name)!.actor.centerAt(t);
  const RIM = V(0, RIM_Y, 0.15);
  // 外れたシュート：リングの音と、観客の「あー」
  add(M.rimHit, 'rim', 1, RIM);
  add(M.rimHit + 0.12, 'ooh', 0.4, undefined, 0);
  // 股下の切り返しで #3 が尻もち：観客の「おおー」と、尻もちの「ドスン」
  add(M.fall, 'ooh', 0.75, undefined, 0);
  add(M.fall + 0.5, 'thud', 0.65, at('d1', M.fall + 0.5));
  // ダンク：振り下ろしの「ブン」→ 叩き込みの衝撃 → 手を離すとリングの「ビヨン」→ 着地
  add(M.slam - 0.14, 'whoosh', 0.9, at('ace', M.slam - 0.14), 0);
  add(M.slam, 'slam', 1, RIM, 0);
  add(M.slam + 0.05, 'flap', 0.8, V(-11, 2.6, 3), 0);
  add(M.release, 'boing', 0.9, RIM, 0);
  add(M.land, 'thud', 1, at('ace', M.land));
  // 得点板・胸の突き合わせ・ハイタッチ
  add(M.flip, 'flip', 1, V(-9, 1.1, 6.9));
  add(M.bump + 0.08, 'thud', 0.7, at('ace', M.bump));
  add(M.five, 'clap', 1, at('ace', M.five));
  return out;
}
