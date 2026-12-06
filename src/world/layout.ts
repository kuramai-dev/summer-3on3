// 舞台の寸法（メートル）。Y が上。ゴールのリングの中心が原点の真上。
// コートは +Z（手前）へ広がり、ベースラインは奥（-Z）。

export const RIM_Y = 3.05;
export const RIM_R = 0.229;
export const RIM_TUBE = 0.017;
export const BALL_R = 0.121;

export const BASELINE_Z = -1.575;
export const COURT_HALF_W = 7.5;
export const COURT_FRONT_Z = BASELINE_Z + 11;
export const KEY_HALF_W = 2.45;
export const FT_Z = BASELINE_Z + 5.8;
export const ARC_R = 6.75;
export const CORNER_X = 6.6;
export const BOARD_Z = BASELINE_Z + 1.2; // 板の前面
export const BOARD_W = 1.8;
export const BOARD_H = 1.05;
export const BOARD_BOTTOM = 2.9;
export const POLE_Z = BASELINE_Z - 1.35;

/** 舗装（コートと周りのコンクリート） */
export const PAVED = { x0: -9.6, x1: 9.6, z0: -3.9, z1: 11.2 };
/** 島（台座の上面） */
export const ISLAND = { x0: -12.6, x1: 12.6, z0: -6.8, z1: 13.4, r: 2.6 };
export const SOIL_DEPTH = 0.75;
export const BASE_DEPTH = 1.5;
export const BASE_MARGIN = 0.45;
export const DESK_Y = -(SOIL_DEPTH + BASE_DEPTH);

export const FENCE_BACK_Z = -4.7;
export const FENCE_LEFT_X = -11.0;

/** 角の丸い長方形の内側までの距離（内側が負） */
export function roundedRectSDF(x: number, z: number, r = ISLAND) {
  const cx = (r.x0 + r.x1) / 2, cz = (r.z0 + r.z1) / 2;
  const hx = (r.x1 - r.x0) / 2 - r.r, hz = (r.z1 - r.z0) / 2 - r.r;
  const qx = Math.abs(x - cx) - hx, qz = Math.abs(z - cz) - hz;
  const ox = Math.max(qx, 0), oz = Math.max(qz, 0);
  return Math.hypot(ox, oz) + Math.min(Math.max(qx, qz), 0) - r.r;
}
