// BGM「夏の3on3」：明るく軽快なジャズ・ファンク（フュージョン寄り）。BPM 115、ヘ長調、16 ビート。
// 楽譜（MusicXML）をコードで書き、MuseScore 4（Muse Sounds）で音にする（render.ps1）。
//
// 映像との合わせ方：曲の 11 小節目の頭が、叩き込んでほぼ止まった時間が明ける瞬間にぴったり来るように、
// 再生側（src/audio/bgm.ts）で曲を始める時刻を決める。BPM と、キメの小節はそちらと同じにしておくこと。
//   1–2 小節：イントロ（軽く）          3–6：A（1on1 の駆け引き〜3P）
//   7–9：B（リバウンド〜切り返し。少し動きを増やす。9 小節目の 2 拍裏に尻もちのキメ）
//   10：溜め（前半はフィル、後半はドラムを抜いてブラスが膨らむ）
//   11：ダンクのキメ（ブラスのヒット＋シンバル）→ 11–13：祝福のグルーヴとサックスのメロディ
//   14：締めのキメ  15–16：最後の和音を伸ばす（映像のフェードアウトと一緒に消える）
import { Part, writeScore } from './mxml.mjs';

export const BPM = 115;
export const BARS = 16;
const B = (bar, pos = 0) => (bar - 1) * 16 + pos; // bar 小節目の pos（16 分）

// ---------------------------------------------------------------- 和音（実音の MIDI 番号）
const V = {
  Bbmaj9: [62, 65, 69, 72], Am7: [60, 64, 67, 71], Gm9: [58, 62, 65, 69], C9sus: [58, 62, 65, 67],
  C7b9: [58, 61, 64, 67], Dm9: [53, 57, 60, 64], Fmaj9: [57, 60, 64, 67], D7s9: [54, 60, 65, 69], C13: [58, 64, 69, 74],
};
const ROOT = { Bbmaj9: 34, Am7: 33, Gm9: 31, C9sus: 36, C7b9: 36, Dm9: 38, Fmaj9: 29, D7s9: 38, C13: 36 };
// 小節ごとの和音（前半, 後半）
const CHART = {
  1: ['Bbmaj9'], 2: ['C9sus'], 3: ['Bbmaj9'], 4: ['Am7'], 5: ['Gm9'], 6: ['C9sus', 'C7b9'],
  7: ['Dm9'], 8: ['Bbmaj9'], 9: ['Gm9'], 10: ['C9sus'], 11: ['Fmaj9'], 12: ['Bbmaj9'], 13: ['Am7', 'D7s9'], 14: ['Gm9', 'C13'], 15: ['Fmaj9'],
};
const chordAt = (bar, pos) => { const c = CHART[bar]; return c.length > 1 && pos >= 8 ? c[1] : c[0]; };

// ---------------------------------------------------------------- パート
const hh = new Part('P1', 'Drums HH', 'drum.group.set', { drums: true });      // ハイハット・ライド
const ks = new Part('P2', 'Drums', 'drum.group.set', { drums: true });         // キック・スネア・シンバル・タム
const gh = new Part('P3', 'Drums Ghost', 'drum.group.set', { drums: true });   // ゴーストノート（弱いスネア）
const bass = new Part('P4', 'Electric Bass', 'pluck.bass.electric', { transpose: 12, clef: 'F' });
const ep = new Part('P5', 'Electric Piano', 'keyboard.piano.electric');
const sax = new Part('P6', 'Tenor Saxophone', 'wind.reed.saxophone.tenor', { transpose: 14 });
const tp1 = new Part('P7', 'Trumpet 1', 'brass.trumpet', { transpose: 2 });
const tp2 = new Part('P8', 'Trumpet 2', 'brass.trumpet', { transpose: 2 });
const tbn = new Part('P9', 'Trombone', 'brass.trombone', { clef: 'F' });

const KICK = 36, SNARE = 38, STICK = 37, CHH = 42, OHH = 46, CRASH = 49, RIDE = 51, TOM_L = 45, TOM_M = 47, TOM_H = 50;

// ---------------------------------------------------------------- ドラム
function hats(bar, { open = [], skip = [], eighths = false } = {}) {
  for (let i = 0; i < 16; i += eighths ? 2 : 1) {
    if (skip.includes(i)) continue;
    hh.add(B(bar, i), 1, open.includes(i) ? OHH : CHH, 80, i % 2 === 0 ? 'accent' : undefined);
  }
}
function groove(bar, kicks, snares, ghosts, { crash = false } = {}) {
  if (crash) ks.add(B(bar, 0), 2, [CRASH, KICK], 100, 'accent');
  for (const k of kicks) if (!(crash && k === 0)) ks.add(B(bar, k), 1, KICK, 100);
  for (const s of snares) ks.add(B(bar, s), 1, SNARE, 100, 'accent');
  for (const g of ghosts) gh.add(B(bar, g), 1, SNARE, 40);
}
ks.dyn(0, 'mf'); hh.dyn(0, 'mp'); gh.dyn(0, 'pp');
// イントロ：8 分のハイハット、サイドスティック
for (const bar of [1, 2]) { hats(bar, { eighths: true }); for (const k of [0, 10]) ks.add(B(bar, k), 1, KICK, 90); for (const s of [4, 12]) ks.add(B(bar, s), 1, STICK, 90); }
ks.add(B(2, 14), 1, SNARE, 90, 'accent'); ks.add(B(2, 15), 1, SNARE, 90, 'accent');
// A：16 分のハイハット、2 拍目と 4 拍目のスネア、ゴースト
for (const bar of [3, 4, 5, 6]) {
  hats(bar, { open: bar % 2 === 0 ? [14] : [] });
  groove(bar, [0, 7, 10], [4, 12], [6, 9, 15], { crash: bar === 3 });
}
// B：オープンハイハットとキックを増やして疾走感
for (const bar of [7, 8, 9]) {
  hats(bar, { open: [6, 14] });
  groove(bar, [0, 3, 7, 10, 13], [4, 12], [2, 9, 11, 15], { crash: bar === 7 });
}
// 9 小節目の 2 拍裏：尻もちのキメ（シンバル）
ks.add(B(9, 6), 1, [CRASH, KICK], 100, 'accent');
// 10 小節目：前半はスネアのフィル、後半はドラムを抜く（溜め）。最後にタムで飛び込む
hats(10, { skip: [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] });
ks.add(B(10, 0), 1, KICK, 100);
for (const p of [4, 5, 6, 7]) ks.add(B(10, p), 1, SNARE, 100, 'accent');
ks.add(B(10, 14), 1, TOM_M, 100, 'accent'); ks.add(B(10, 15), 1, TOM_L, 100, 'accent');
// 11 小節目の頭：ダンクのキメ。ここだけ一番強く（シンバルは 2 つ重ねる）、直後の 16 分 2 つは空けて響かせる。
// その後の祝福のグルーヴは f
ks.dyn(B(11), 'ff'); hh.dyn(B(11), 'ff');
ks.add(B(11, 0), 3, [CRASH, KICK, SNARE], 110, 'marcato');
hh.add(B(11, 0), 3, CRASH, 110, 'marcato');
ks.dyn(B(11, 3), 'f'); hh.dyn(B(11, 3), 'mp');
for (const bar of [11, 12, 13]) {
  hats(bar, { open: [6, 14], skip: bar === 11 ? [0, 1, 2] : [] });
  groove(bar, [0, 3, 7, 10, 13], [4, 12], bar === 11 ? [9, 11, 15] : [2, 9, 11, 15]); // シンバルはキメだけに
}
// 14 小節目：締めのキメ（1 拍目・2 拍裏・3 拍裏）、最後にスネアで飛び込む。ダンクのキメより一段弱く
ks.dyn(B(14), 'mf');
for (const p of [0, 6, 10]) ks.add(B(14, p), 2, [CRASH, KICK, SNARE], 110, 'accent');
ks.add(B(14, 14), 1, SNARE, 100, 'accent'); ks.add(B(14, 15), 1, SNARE, 100, 'accent');
ks.add(B(15, 0), 4, [CRASH, KICK], 110, 'marcato');

// ---------------------------------------------------------------- ベース
bass.dyn(0, 'mf');
const bassA = (bar, busy) => {
  for (const [pos, off, dur, art] of busy
    ? [[0, 0, 2, 'accent'], [2, 0, 1], [3, 12, 1, 'accent'], [4, 0, 1], [6, 12, 1, 'accent'], [7, 0, 1], [8, 7, 1], [9, 0, 1], [10, 12, 1, 'accent'], [12, 0, 1], [13, 10, 1], [14, 12, 1, 'accent']]
    : [[0, 0, 2, 'accent'], [3, 0, 1, 'staccato'], [4, 12, 1, 'accent'], [6, 0, 1], [7, 7, 1], [8, 0, 2], [10, 10, 1], [11, 12, 1, 'accent'], [12, 0, 1], [14, 12, 1]]) {
    bass.add(B(bar, pos), dur, ROOT[chordAt(bar, pos)] + off, 90, art);
  }
  // 次の和音へ半音で近づく
  const next = CHART[bar + 1];
  if (next) bass.add(B(bar, 15), 1, ROOT[next[0]] + (ROOT[next[0]] > ROOT[chordAt(bar, 15)] ? -1 : 1), 85);
};
for (const [pos, off, dur] of [[0, 0, 6], [6, 0, 2], [8, 7, 4], [12, 12, 2], [14, 0, 2]]) { bass.add(B(1, pos), dur, ROOT.Bbmaj9 + off, 85); bass.add(B(2, pos), dur, ROOT.C9sus + off, 85); }
for (const bar of [3, 4, 5, 6]) bassA(bar, false);
for (const bar of [7, 8, 9]) bassA(bar, true);
for (const [pos, off, dur, art] of [[0, 0, 2, 'accent'], [3, 0, 1], [4, 12, 1, 'accent'], [6, 0, 2]]) bass.add(B(10, pos), dur, ROOT.C9sus + off, 90, art);
bass.add(B(10, 14), 1, 36, 90, 'accent'); bass.add(B(10, 15), 1, 28, 90, 'accent');
bass.add(B(11, 0), 3, 29, 100, 'marcato');
for (const [pos, off, dur, art] of [[4, 12, 1, 'accent'], [6, 0, 1], [7, 0, 1], [8, 0, 2], [10, 10, 1], [11, 12, 1, 'accent'], [12, 0, 1], [14, 12, 1, 'accent']]) bass.add(B(11, pos), dur, 29 + off, 90, art);
bass.add(B(11, 15), 1, 33, 85);
for (const bar of [12, 13]) bassA(bar, true);
for (const [pos, note, dur] of [[0, 31, 2], [6, 31, 2], [10, 36, 4], [14, 36, 1], [15, 28, 1]]) bass.add(B(14, pos), dur, note, 100, 'accent');
bass.add(B(15, 0), 16, 29, 95, 'marcato');
bass.add(B(16, 0), 8, 29, 95);

// ---------------------------------------------------------------- エレピ（歯切れよく刻む。和音は次の小節を 4 拍裏で先取り）
ep.dyn(0, 'mp');
const comp = (bar, pattern) => {
  for (const [pos, dur, art] of pattern) {
    // 4 拍裏（14）は次の小節の和音を先取り
    const name = pos >= 14 && CHART[bar + 1] ? CHART[bar + 1][0] : chordAt(bar, pos);
    ep.add(B(bar, pos), dur, V[name], 75, art);
  }
};
comp(1, [[0, 6], [6, 2, 'staccato'], [10, 4], [14, 2]]);
comp(2, [[3, 3], [6, 2, 'staccato'], [10, 4], [14, 2]]);
for (const bar of [3, 4, 5, 6]) comp(bar, [[3, 1, 'staccato'], [6, 2, 'staccato'], [10, 1, 'staccato'], [12, 2, 'staccato'], [14, 2]]);
for (const bar of [7, 8, 9]) comp(bar, [[3, 1, 'staccato'], [6, 1, 'staccato'], [8, 1, 'staccato'], [10, 1, 'staccato'], [12, 2, 'staccato'], [14, 2]]);
comp(10, [[3, 1, 'staccato'], [6, 2, 'staccato']]);
ep.add(B(11, 0), 2, V.Fmaj9, 90, 'marcato');
comp(11, [[3, 1, 'staccato'], [6, 2, 'staccato'], [10, 1, 'staccato'], [12, 2, 'staccato'], [14, 2]]);
for (const bar of [12, 13]) comp(bar, [[3, 1, 'staccato'], [6, 1, 'staccato'], [8, 1, 'staccato'], [10, 1, 'staccato'], [12, 2, 'staccato'], [14, 2]]);
ep.add(B(14, 0), 2, V.Gm9, 90, 'accent'); ep.add(B(14, 6), 2, V.Gm9, 90, 'accent'); ep.add(B(14, 10), 4, V.C13, 90, 'accent');
ep.add(B(15, 0), 16, V.Fmaj9, 80); ep.add(B(16, 0), 8, V.Fmaj9, 80);

// ---------------------------------------------------------------- テナーサックス（合いの手とメロディ。ヘ長調のペンタトニック中心）
sax.dyn(0, 'mf');
const line = (bar, notes) => { for (const [pos, pitch, dur, art] of notes) sax.add(B(bar, pos), dur, pitch, 90, art); };
line(2, [[10, 65, 1], [11, 67, 1], [12, 69, 2], [14, 72, 2, 'accent']]);
line(4, [[8, 74, 2, 'accent'], [10, 72, 1], [11, 69, 1], [12, 67, 2], [14, 65, 2]]);
line(6, [[8, 72, 1], [9, 74, 1], [10, 77, 2, 'accent'], [12, 74, 1], [13, 72, 1], [14, 69, 2]]);
line(8, [[10, 67, 1], [11, 69, 1], [12, 72, 2], [14, 74, 2, 'accent']]);
// 11–13 小節：祝福のメロディ
sax.dyn(B(11, 4), 'f');
line(11, [[4, 69, 2], [6, 72, 2], [8, 74, 4, 'accent'], [12, 72, 2], [14, 69, 2]]);
line(12, [[0, 67, 6], [6, 65, 2], [8, 67, 2], [10, 69, 2], [12, 72, 4, 'accent']]);
line(13, [[0, 74, 4], [4, 72, 2], [6, 69, 2], [8, 65, 2], [10, 62, 2], [12, 60, 4]]);

// ---------------------------------------------------------------- ブラス（キメだけ。トランペット 2 本＋トロンボーン＋サックス）
const brass = (at, dur, [t1, t2, sx, tb], art, withSax = true) => {
  tp1.add(at, dur, t1, 100, art); tp2.add(at, dur, t2, 100, art); tbn.add(at, dur, tb, 100, art);
  if (withSax) sax.add(at, dur, sx, 100, art);
};
for (const p of [tp1, tp2, tbn]) p.dyn(B(9, 6), 'f');
// 9 小節目：尻もちのキメ（Gm9）
brass(B(9, 6), 2, [74, 69, 65, 58], 'accent');
// 10 小節目の後半：ブラスが膨らむ（C9sus）→ 11 小節目の頭でヒット（Fmaj9）
for (const p of [tp1, tp2, tbn, sax]) { p.dyn(B(10, 8), 'p'); p.wedge(B(10, 8), 'crescendo'); p.wedge(B(10, 15), 'stop'); p.dyn(B(11, 0), 'fff'); }
brass(B(10, 8), 7, [77, 74, 70, 67]);
brass(B(11, 0), 3, [79, 76, 72, 69], 'marcato');
// 祝福の合いの手（サックスはメロディなので入れない）
for (const p of [tp1, tp2, tbn]) p.dyn(B(12, 0), 'mf');
brass(B(12, 14), 2, [74, 69, 0, 65], 'accent', false);
brass(B(13, 14), 2, [74, 69, 0, 62], 'accent', false);
// 14 小節目：締めのキメ（Gm9, Gm9, C13）→ 15 小節目：最後の和音（Fmaj9）を伸ばす
for (const p of [tp1, tp2, tbn, sax]) p.dyn(B(14, 0), 'mf');
brass(B(14, 0), 2, [74, 69, 65, 58], 'accent');
brass(B(14, 6), 2, [74, 69, 65, 58], 'accent');
brass(B(14, 10), 4, [74, 69, 64, 58], 'marcato');
for (const p of [tp1, tp2, tbn, sax]) p.dyn(B(15, 0), 'mf');
brass(B(15, 0), 16, [76, 72, 69, 65]);
brass(B(16, 0), 8, [76, 72, 69, 65]);

writeScore('out/bgm.musicxml', { title: 'Summer 3on3', bpm: BPM, bars: BARS, parts: [hh, ks, gh, bass, ep, sax, tp1, tp2, tbn] });
console.log('out/bgm.musicxml を作りました');
