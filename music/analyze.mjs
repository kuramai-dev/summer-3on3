import { readWav } from './wavinfo.mjs';
const w = readWav('out/bgm.wav');
const bar = 240 / 115, s16 = bar / 16;
const rms = (a, b) => { let s = 0, n = 0; for (let i = Math.floor(a * w.sr); i < Math.min(w.n, Math.floor(b * w.sr)); i++) { s += w.mono[i] ** 2; n++; } return Math.sqrt(s / Math.max(1, n)); };
const peak = (a, b) => { let m = 0; for (let i = Math.floor(a * w.sr); i < Math.min(w.n, Math.floor(b * w.sr)); i++) m = Math.max(m, Math.abs(w.mono[i])); return m; };
const first = w.mono.findIndex((v) => Math.abs(v) > 0.003) / w.sr;
console.log('長さ', w.sec.toFixed(2), '秒  最初の音', first.toFixed(4), '秒  全体の最大', peak(0, w.sec).toFixed(3));
const rows = [];
for (let b = 1; b <= 16; b++) { const t = (b - 1) * bar; rows.push(`${b}:${rms(t, t + bar).toFixed(3)}`); }
console.log('小節ごとの大きさ', rows.join(' '));
// 10 小節目の後半（溜め）と 11 小節目の頭
const t10 = 9 * bar, t11 = 10 * bar;
console.log('10小節 前半', rms(t10, t10 + bar / 2).toFixed(3), ' 後半（溜め）', rms(t10 + bar / 2, t11 - 0.12).toFixed(3));
const seg = []; for (let k = -4; k <= 6; k++) { const a = t11 + k * s16; seg.push(`${k}:${peak(a, a + s16).toFixed(2)}`); }
console.log('11小節の頭の前後（16分ごとの最大）', seg.join(' '));
// 11 小節目の頭の、音の立ち上がりの時刻
let on = -1; for (let i = Math.floor((t11 - 0.1) * w.sr); i < Math.floor((t11 + 0.1) * w.sr); i++) { if (Math.abs(w.mono[i]) > 0.25 * peak(t11 - 0.02, t11 + 0.08)) { on = i / w.sr; break; } }
console.log('キメの立ち上がり', on.toFixed(4), '秒（譜面上は', t11.toFixed(4), '秒）');
