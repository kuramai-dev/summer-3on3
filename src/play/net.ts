// ネットの揺れ：結び目を粒として、糸の長さを保ちながら計算する（ベルレ法）。
// ボールが通ると押し広げられ、引き下げられて、跳ね返る。全時間を事前に計算しておく。
import * as THREE from 'three';
import { BALL_R, BOARD_Z, RIM_Y } from '../world/layout';
import { NET_AROUND, NET_ROWS, netIndex, netLinks, netRest } from '../world/hoop';
import { clamp } from '../util/math';

const HZ = 240;

export class NetSim {
  private data = new Float32Array(0);
  private t0 = 0;
  readonly count = (NET_ROWS + 1) * NET_AROUND;

  precompute(
    t0: number, t1: number,
    ballAt: (t: number, out: THREE.Vector3) => THREE.Vector3,
    rimMatrix: (t: number, out: THREE.Matrix4) => THREE.Matrix4,
  ) {
    this.t0 = t0;
    const n = Math.ceil((t1 - t0) * HZ) + 2;
    const N = this.count;
    this.data = new Float32Array(n * N * 3);
    const pos = new Float32Array(N * 3), prev = new Float32Array(N * 3), local = new Float32Array(N * 3);
    const v = new THREE.Vector3();
    for (let r = 0; r <= NET_ROWS; r++) for (let k = 0; k < NET_AROUND; k++) {
      netRest(r, k, v);
      const i = netIndex(r, k) * 3;
      pos[i] = prev[i] = v.x; pos[i + 1] = prev[i + 1] = v.y; pos[i + 2] = prev[i + 2] = v.z;
      // リングの軸（ボードの前面）からの相対位置
      local[i] = v.x; local[i + 1] = v.y - RIM_Y; local[i + 2] = v.z - BOARD_Z;
    }
    const links = netLinks();
    const rest = links.map(([a, b]) => Math.hypot(pos[a * 3] - pos[b * 3], pos[a * 3 + 1] - pos[b * 3 + 1], pos[a * 3 + 2] - pos[b * 3 + 2]));
    // 同じ段の隣どうしは、縮むのは自由・広がりすぎない
    const rings: [number, number, number][] = [];
    for (let r = 1; r <= NET_ROWS; r++) for (let k = 0; k < NET_AROUND; k++) {
      const a = netIndex(r, k), b = netIndex(r, k + 1);
      rings.push([a, b, Math.hypot(pos[a * 3] - pos[b * 3], pos[a * 3 + 2] - pos[b * 3 + 2]) * 1.6]);
    }
    const dt = 1 / HZ;
    const g = -9.81 * dt * dt;
    const m = new THREE.Matrix4();
    const ball = new THREE.Vector3(), ballPrev = new THREE.Vector3();
    ballAt(t0, ballPrev);
    for (let s = 0; s < n; s++) {
      const t = t0 + s * dt;
      ballAt(t, ball);
      const bvx = ball.x - ballPrev.x, bvy = ball.y - ballPrev.y, bvz = ball.z - ballPrev.z;
      rimMatrix(t, m);
      const e = m.elements;
      // 動かす
      for (let i = NET_AROUND; i < N; i++) {
        const j = i * 3;
        const x = pos[j], y = pos[j + 1], z = pos[j + 2];
        const damp = 0.986;
        const wind = Math.sin(t * 1.7 + i * 0.3) * 2e-7;
        pos[j] += (x - prev[j]) * damp + wind;
        pos[j + 1] += (y - prev[j + 1]) * damp + g;
        pos[j + 2] += (z - prev[j + 2]) * damp + wind * 0.5;
        prev[j] = x; prev[j + 1] = y; prev[j + 2] = z;
      }
      // 上の段はリングに固定（しなりに付いていく）
      for (let k = 0; k < NET_AROUND; k++) {
        const j = netIndex(0, k) * 3;
        const lx = local[j], ly = local[j + 1], lz = local[j + 2];
        pos[j] = e[0] * lx + e[4] * ly + e[8] * lz + e[12];
        pos[j + 1] = e[1] * lx + e[5] * ly + e[9] * lz + e[13];
        pos[j + 2] = e[2] * lx + e[6] * ly + e[10] * lz + e[14];
        prev[j] = pos[j]; prev[j + 1] = pos[j + 1]; prev[j + 2] = pos[j + 2];
      }
      const near = Math.hypot(ball.x, ball.z) < 0.6 && ball.y > RIM_Y - 0.9 && ball.y < RIM_Y + 0.3;
      for (let it = 0; it < 8; it++) {
        // 糸の長さ（伸びは少しだけ許す）
        for (let l = 0; l < links.length; l++) {
          const [a, b] = links[l];
          const ja = a * 3, jb = b * 3;
          const dx = pos[jb] - pos[ja], dy = pos[jb + 1] - pos[ja + 1], dz = pos[jb + 2] - pos[ja + 2];
          const d = Math.hypot(dx, dy, dz) || 1e-6;
          const r0 = rest[l];
          let diff = 0;
          if (d > r0 * 1.1) diff = (d - r0 * 1.1) / d;
          else if (d < r0 * 0.6) diff = (d - r0 * 0.6) / d;
          if (!diff) continue;
          const wa = a < NET_AROUND ? 0 : 0.5, wb = b < NET_AROUND ? 0 : 0.5;
          const sum = wa + wb || 1;
          pos[ja] += dx * diff * (wa / sum); pos[ja + 1] += dy * diff * (wa / sum); pos[ja + 2] += dz * diff * (wa / sum);
          pos[jb] -= dx * diff * (wb / sum); pos[jb + 1] -= dy * diff * (wb / sum); pos[jb + 2] -= dz * diff * (wb / sum);
        }
        for (const [a, b, maxD] of rings) {
          const ja = a * 3, jb = b * 3;
          const dx = pos[jb] - pos[ja], dz = pos[jb + 2] - pos[ja + 2];
          const d = Math.hypot(dx, dz) || 1e-6;
          if (d <= maxD) continue;
          const diff = (d - maxD) / d * 0.5;
          pos[ja] += dx * diff; pos[ja + 2] += dz * diff;
          pos[jb] -= dx * diff; pos[jb + 2] -= dz * diff;
        }
        // ボールに押される（少し引きずられる）
        if (near) {
          const R = BALL_R + 0.012;
          for (let i = NET_AROUND; i < N; i++) {
            const j = i * 3;
            const dx = pos[j] - ball.x, dy = pos[j + 1] - ball.y, dz = pos[j + 2] - ball.z;
            const d = Math.hypot(dx, dy, dz);
            if (d >= R || d < 1e-6) continue;
            const k = (R - d) / d;
            pos[j] += dx * k; pos[j + 1] += dy * k; pos[j + 2] += dz * k;
            if (it === 0) {
              // 摩擦：ボールの動きに少し連れていかれる
              const f = 0.6;
              pos[j] += bvx * f; pos[j + 1] += bvy * f; pos[j + 2] += bvz * f;
            }
          }
        }
      }
      this.data.set(pos, s * N * 3);
      ballPrev.copy(ball);
    }
  }

  /** 時刻 t の結び目の位置を out へ */
  sample(t: number, out: Float32Array) {
    const N = this.count * 3;
    const n = this.data.length / N;
    if (n < 2) return;
    const f = clamp((t - this.t0) * HZ, 0, n - 1.001);
    const i = Math.floor(f), u = f - i;
    const a = i * N, b = (i + 1) * N;
    for (let k = 0; k < N; k++) out[k] = this.data[a + k] * (1 - u) + this.data[b + k] * u;
  }
}
