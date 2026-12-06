// 表情：眉・目・口の数値の組み合わせ。台本で時刻ごとに切り替え、間はなめらかに混ぜる。

export interface FaceParams {
  /** 眉の上下（-1 下げる 〜 +1 上げる） */
  brow: number;
  /** 眉の傾き（+ で眉間が下がる＝怒り・気合、- で眉間が上がる＝困り） */
  browTilt: number;
  /** 目の開き（0 閉じる 〜 1 ふつう 〜 1.3 見開く） */
  eye: number;
  /** 口の開き（0 閉じる 〜 1 大きく開ける） */
  mouth: number;
  /** 口角（-1 への字 〜 +1 笑う） */
  smile: number;
}

export type ExprName = 'neutral' | 'focus' | 'effort' | 'roar' | 'cheer' | 'smile' | 'surprise' | 'dismay';

export const EXPR: Record<ExprName, FaceParams> = {
  neutral: { brow: 0, browTilt: 0, eye: 1, mouth: 0, smile: 0 },
  // 試合中の真剣な顔
  focus: { brow: -0.35, browTilt: 0.35, eye: 0.85, mouth: 0, smile: -0.1 },
  // 踏み切り・空中：歯を食いしばる
  effort: { brow: -0.5, browTilt: 0.65, eye: 0.45, mouth: 0.3, smile: -0.25 },
  // 雄叫び
  roar: { brow: 0.25, browTilt: 0.8, eye: 0.3, mouth: 1, smile: 0 },
  // 歓声：口を開けて笑う
  cheer: { brow: 0.6, browTilt: -0.15, eye: 0.55, mouth: 0.75, smile: 0.7 },
  smile: { brow: 0.2, browTilt: -0.2, eye: 0.7, mouth: 0, smile: 0.85 },
  surprise: { brow: 1, browTilt: -0.35, eye: 1.3, mouth: 0.55, smile: 0 },
  dismay: { brow: 0.35, browTilt: -0.75, eye: 0.7, mouth: 0.08, smile: -0.75 },
};

export interface ExprKey {
  t: number;
  e: ExprName;
  /** 切り替えにかける秒数 */
  blend?: number;
}

export const neutralFace = (): FaceParams => ({ ...EXPR.neutral });

const mix = (a: FaceParams, b: FaceParams, u: number, out: FaceParams) => {
  out.brow = a.brow + (b.brow - a.brow) * u;
  out.browTilt = a.browTilt + (b.browTilt - a.browTilt) * u;
  out.eye = a.eye + (b.eye - a.eye) * u;
  out.mouth = a.mouth + (b.mouth - a.mouth) * u;
  out.smile = a.smile + (b.smile - a.smile) * u;
  return out;
};

/** 時刻 t の表情（瞬きも入れる）。phase は人ごとにずらす値 */
export function faceAt(keys: ExprKey[], t: number, phase: number, out: FaceParams) {
  if (!keys.length) Object.assign(out, EXPR.neutral);
  else {
    let i = 0;
    for (let k = 0; k < keys.length; k++) if (keys[k].t <= t) i = k;
    const cur = keys[i];
    if (t < keys[0].t || i === 0) Object.assign(out, EXPR[cur.e]);
    else {
      const blend = cur.blend ?? 0.18;
      let u = Math.min(1, Math.max(0, (t - cur.t) / blend));
      u = u * u * (3 - 2 * u);
      mix(EXPR[keys[i - 1].e], EXPR[cur.e], u, out);
    }
  }
  // 瞬き：3〜5秒ごとに 0.14 秒
  const period = 3.4 + (phase % 1.7);
  const ph = (t + phase * 1.31) % period;
  if (ph < 0.14 && out.eye > 0.45) {
    const b = Math.sin((ph / 0.14) * Math.PI);
    out.eye *= 1 - 0.9 * b;
  }
  return out;
}
