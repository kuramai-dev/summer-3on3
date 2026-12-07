// 効果音の合成：外部の音源を使わず、ブラウザの音の機能（Web Audio）で作る。
// 音を初めてオンにしたときに一度だけ、OfflineAudioContext で描き出して AudioBuffer にしておく。

export type SfxName =
  | 'bounce' | 'scuff' | 'step' | 'catch' | 'rim' | 'swish' | 'slam' | 'boing' | 'whoosh'
  | 'thud' | 'clap' | 'flip' | 'flap' | 'ooh';


const SR = 44100;
type Ctx = OfflineAudioContext;

/** 同じ結果になる乱数（音の作りを毎回同じにする） */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function noiseSrc(ctx: Ctx, sec: number, seed: number) {
  const n = Math.ceil(sec * ctx.sampleRate);
  const buf = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = buf.getChannelData(0);
  const r = rng(seed);
  for (let i = 0; i < n; i++) d[i] = r() * 2 - 1;
  const s = ctx.createBufferSource();
  s.buffer = buf;
  return s;
}

function filt(ctx: Ctx, type: BiquadFilterType, freq: number, q = 0.7) {
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  return f;
}

/** 立ち上がり a 秒で peak へ、その後は時定数 tau で消える音量 */
function hit(ctx: Ctx, start: number, peak: number, a: number, tau: number) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, 0);
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(peak, start + a);
  g.gain.setTargetAtTime(0, start + a, tau);
  return g;
}

/** 音程が下がる正弦波（ドン・ボン） */
function thump(ctx: Ctx, out: AudioNode, start: number, f0: number, f1: number, glide: number, peak: number, tau: number) {
  const o = ctx.createOscillator();
  o.type = 'sine';
  o.frequency.setValueAtTime(f0, start);
  o.frequency.exponentialRampToValueAtTime(f1, start + glide);
  const g = hit(ctx, start, peak, 0.002, tau);
  o.connect(g).connect(out);
  o.start(start);
}

/** ざらざらした雑音：数ミリ秒ごとに大きさが変わる粒の集まり（ゴム底が粗い地面をこする音） */
function gritSrc(ctx: Ctx, sec: number, seed: number) {
  const n = Math.ceil(sec * ctx.sampleRate);
  const buf = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = buf.getChannelData(0);
  const r = rng(seed);
  let amp = 1, next = 0;
  for (let i = 0; i < n; i++) {
    if (i >= next) {
      amp = r() < 0.3 ? 0.6 + r() * 0.8 : 0.08 + r() * 0.25;
      next = i + Math.round((0.0015 + r() * 0.004) * ctx.sampleRate);
    }
    d[i] = (r() * 2 - 1) * amp;
  }
  const s = ctx.createBufferSource();
  s.buffer = buf;
  return s;
}

/** なだらかに歪ませる：倍音が増えて、硬く・厚く聞こえる（小さなスピーカーでも低い音の存在が分かる） */
function shaper(ctx: Ctx, drive: number) {
  const sat = ctx.createWaveShaper();
  const curve = new Float32Array(1024);
  for (let i = 0; i < 1024; i++) { const x = (i / 1023) * 2 - 1; curve[i] = Math.tanh(x * drive) / Math.tanh(drive); }
  sat.curve = curve;
  return sat;
}

/** 帯域を絞った雑音の一打（カチッ・パシッ・シュッ） */
function burst(ctx: Ctx, out: AudioNode, start: number, type: BiquadFilterType, freq: number, q: number, peak: number, a: number, tau: number, seed: number, len = 0.6) {
  const s = noiseSrc(ctx, len, seed);
  const g = hit(ctx, start, peak, a, tau);
  s.connect(filt(ctx, type, freq, q)).connect(g).connect(out);
  s.start(start);
}

/** 金属の響き（リング）：倍音が整数倍にならない部分音を重ねる */
function metal(ctx: Ctx, out: AudioNode, start: number, freqs: number[], gains: number[], taus: number[]) {
  freqs.forEach((f, i) => {
    for (const det of [1, 1.0035]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f * det;
      const g = hit(ctx, start, gains[i] * 0.5, 0.002, taus[i]);
      o.connect(g).connect(out);
      o.start(start);
    }
  });
}

/** こだま：周りの建物から返ってくる音（少し遅れて、こもって、小さく）。返す口を out に、元の音はこれへつなぐ */
function withEcho(ctx: Ctx, out: AudioNode, taps: [number, number][]) {
  const dry = ctx.createGain();
  dry.connect(out);
  for (const [delay, gain] of taps) {
    const d = ctx.createDelay(1);
    d.delayTime.value = delay;
    const g = ctx.createGain();
    g.gain.value = gain;
    dry.connect(d).connect(filt(ctx, 'lowpass', 2500)).connect(g).connect(out);
  }
  return dry;
}

/** 板と支柱のガタつき：雑音を角ばった揺れで刻む */
function rattle(ctx: Ctx, out: AudioNode, start: number, sec: number, freq: number, q: number, rate: number, peak: number, tau: number, seed: number) {
  const s = noiseSrc(ctx, sec, seed);
  const am = ctx.createGain();
  am.gain.value = 0.5;
  const lfo = ctx.createOscillator();
  lfo.type = 'square';
  lfo.frequency.value = rate;
  const lg = ctx.createGain();
  lg.gain.value = 0.5;
  lfo.connect(lg).connect(am.gain);
  const g = hit(ctx, start, peak, 0.003, tau);
  s.connect(filt(ctx, 'bandpass', freq, q)).connect(am).connect(g).connect(out);
  s.start(0);
  lfo.start(0);
}

/** ボールがネットを抜ける「シュッ」 */
function netSwish(ctx: Ctx, out: AudioNode, seed: number) {
  const n = noiseSrc(ctx, 0.5, seed);
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0, 0);
  ng.gain.setValueAtTime(0, 0.05);
  ng.gain.linearRampToValueAtTime(0.3, 0.08);
  ng.gain.linearRampToValueAtTime(0, 0.4);
  n.connect(filt(ctx, 'highpass', 2000)).connect(filt(ctx, 'bandpass', 4500, 0.8)).connect(ng).connect(out);
  n.start(0);
}

/** ダンクの土台（歪ませすぎない作り）：叩く手の「バチン」＋ 歪ませた重い「ドン」
 *  ＋ 低めのリングと板の長い「ゴォーン」＋ 支柱のガタつき ＋ ばねの「ボヨン」＋ ネット。k はリングの響きの音程と長さの倍率 */
function slamBase(c: Ctx, o: AudioNode, k = { pitch: 1, len: 1 }) {
  // 叩く手：鋭い高めの破裂
  burst(c, o, 0, 'bandpass', 2600, 0.8, 0.9, 0.0005, 0.008, 18, 0.15);
  burst(c, o, 0, 'highpass', 4500, 0.7, 0.35, 0.0005, 0.004, 32, 0.1);
  // 重いドン：低い音を歪ませて倍音を作る
  const body = c.createGain();
  body.gain.value = 0.9;
  body.connect(shaper(c, 3.2)).connect(filt(c, 'lowpass', 1800)).connect(o);
  thump(c, body, 0, 130, 46, 0.32, 1.0, 0.2);
  thump(c, o, 0, 62, 34, 0.5, 0.7, 0.35);
  burst(c, o, 0, 'lowpass', 600, 0.7, 0.7, 0.001, 0.06, 33, 0.5);
  // 低めのリングと板の「ゴォーン」
  metal(c, o, 0.004, [196, 311, 452, 698, 1046, 1520, 2210].map((f) => f * k.pitch), [0.55, 0.6, 0.5, 0.38, 0.28, 0.18, 0.1], [0.9, 0.75, 0.6, 0.45, 0.32, 0.22, 0.15].map((t) => t * k.len));
  thump(c, o, 0.004, 148 * k.pitch, 136 * k.pitch, 0.6, 0.35, 0.5 * k.len);
  // 板と支柱のガタつき（長め）
  rattle(c, o, 0.01, 1.2, 360, 1.4, 22, 0.55, 0.28, 19);
  spring(c, o, 0.03, 104, 30, 0.35, 0.6);
  netSwish(c, o, 20);
}

/** 外れたシュートのリングの土台：金属の響き ＋ 板の「コン」 */
function rimBase(c: Ctx, o: AudioNode) {
  burst(c, o, 0, 'bandpass', 3000, 1, 0.5, 0.001, 0.006, 15, 0.1);
  metal(c, o, 0, [523, 1207, 1958, 2733, 3540], [0.5, 0.35, 0.25, 0.16, 0.1], [0.38, 0.28, 0.2, 0.15, 0.1]);
  thump(c, o, 0, 95, 70, 0.1, 0.35, 0.05);
}

/** ボールの中の空気の響き「コーン」：直径24cmの球の中の空気の共鳴（約950Hzとその上）。短く消える */
function ballPing(c: Ctx, o: AudioNode, start: number, peak: number, len = 1) {
  metal(c, o, start, [945, 1510, 2040], [peak, peak * 0.5, peak * 0.28], [0.055 * len, 0.036 * len, 0.024 * len]);
}

/** ゴムが弾ける「パシッ」：ごく短い高い音 */
function rubberSnap(c: Ctx, o: AudioNode, start: number, peak: number, seed: number) {
  burst(c, o, start, 'highpass', 3800, 0.7, peak, 0.0003, 0.0022, seed, 0.04);
  burst(c, o, start, 'bandpass', 2100, 1.1, peak * 0.8, 0.0004, 0.0035, seed + 1, 0.05);
}

/** 揺れながら消える低い音（リングのばねの「ボヨン」） */
function spring(ctx: Ctx, out: AudioNode, start: number, f: number, wob: number, peak: number, tau: number) {
  const o = ctx.createOscillator();
  o.type = 'triangle';
  o.frequency.value = f;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 8;
  const lg = ctx.createGain();
  lg.gain.setValueAtTime(wob, start);
  lg.gain.setTargetAtTime(0, start, tau);
  lfo.connect(lg).connect(o.frequency);
  const g = hit(ctx, start, peak, 0.004, tau);
  o.connect(filt(ctx, 'lowpass', 900)).connect(g).connect(out);
  o.start(start);
  lfo.start(start);
}

/** 人の声のような「ざわざわ」（母音の響きを付けた雑音） */
function voices(ctx: Ctx, out: AudioNode, sec: number, n: number, formants: number[], level: number, seed: number, swell?: (t: number) => number) {
  const r = rng(seed);
  for (let v = 0; v < n; v++) {
    const s = noiseSrc(ctx, sec, seed * 31 + v);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, 0);
    // 一人ひとりの声の大きさが、ゆっくり揺れる
    for (let t = 0; t < sec; t += 0.12 + r() * 0.25) {
      const base = swell ? swell(t) : 1;
      g.gain.linearRampToValueAtTime(level * base * (0.25 + r() * 0.75), t);
    }
    const p = ctx.createStereoPanner();
    p.pan.value = r() * 1.6 - 0.8;
    const shift = 0.85 + r() * 0.35;
    let node: AudioNode = s;
    const mix = ctx.createGain();
    mix.gain.value = 1;
    for (const f of formants) {
      const b = filt(ctx, 'bandpass', f * shift, 5);
      node.connect(b).connect(mix);
    }
    node = mix;
    node.connect(g).connect(p).connect(out);
    s.start(0);
  }
}

async function render(sec: number, channels: number, build: (ctx: Ctx, out: AudioNode) => void) {
  const ctx = new OfflineAudioContext(channels, Math.ceil(sec * SR), SR);
  const out = ctx.createGain();
  out.connect(ctx.destination);
  build(ctx, out);
  return ctx.startRendering();
}

/** 全部の効果音を作る */
export async function synthAll(): Promise<Map<SfxName, AudioBuffer>> {
  const jobs: [SfxName, Promise<AudioBuffer>][] = [
    // ドリブル：低いドン ＋ ボールの皮の響き ＋ 短いカチッ
    ['bounce', render(0.3, 1, (c, o) => {
      thump(c, o, 0, 170, 85, 0.07, 0.9, 0.045);
      thump(c, o, 0, 560, 520, 0.05, 0.22, 0.03);
      burst(c, o, 0, 'bandpass', 2500, 1.2, 0.35, 0.001, 0.005, 11, 0.1);
    })],
    // 急な切り返しの「ザッ」：屋外のコートなので、体育館の「キュッ」ではなく、ゴム底が粗い地面をこする低めの音
    ['scuff', render(0.24, 1, (c, o) => {
      const s = gritSrc(c, 0.24, 12);
      const bp = filt(c, 'bandpass', 800, 0.8);
      bp.frequency.setValueAtTime(850, 0);
      bp.frequency.linearRampToValueAtTime(520, 0.17);
      const g = c.createGain();
      g.gain.setValueAtTime(0, 0);
      g.gain.linearRampToValueAtTime(0.7, 0.012);
      g.gain.linearRampToValueAtTime(0.45, 0.085);
      g.gain.linearRampToValueAtTime(0, 0.18);
      s.connect(bp).connect(filt(c, 'lowpass', 2200)).connect(g).connect(o);
      s.start(0);
      thump(c, o, 0, 120, 75, 0.04, 0.3, 0.02);
    })],
    // 足音：短い「トッ」
    ['step', render(0.12, 1, (c, o) => {
      burst(c, o, 0, 'bandpass', 900, 0.8, 0.4, 0.002, 0.014, 13, 0.12);
      thump(c, o, 0, 110, 70, 0.04, 0.25, 0.02);
    })],
    // パスを受ける「パシッ」
    ['catch', render(0.2, 1, (c, o) => {
      burst(c, o, 0, 'bandpass', 1800, 0.9, 0.7, 0.001, 0.013, 14, 0.2);
      thump(c, o, 0, 140, 90, 0.05, 0.4, 0.02);
    })],
    // 外れたシュートのリング：金属の響き ＋ 板の「コン」（rimBase）に、ボールが当たる「パシッ」と
    //   ボールの中の空気の「コーン」を足す。こだまは付けない（2026-12-07 に5つの案を聞き比べて決めた）
    ['rim', render(1.6, 1, (c, o) => {
      rimBase(c, o);
      rubberSnap(c, o, 0, 0.3, 54);
      ballPing(c, o, 0.0005, 0.35);
    })],
    // ネットの「シュパッ」
    ['swish', render(0.5, 1, (c, o) => {
      const s = noiseSrc(c, 0.5, 16);
      const bp = filt(c, 'bandpass', 3500, 0.7);
      bp.frequency.setValueAtTime(3200, 0);
      bp.frequency.linearRampToValueAtTime(6000, 0.25);
      const g = c.createGain();
      g.gain.setValueAtTime(0, 0);
      g.gain.linearRampToValueAtTime(0.55, 0.025);
      g.gain.linearRampToValueAtTime(0.32, 0.12);
      g.gain.linearRampToValueAtTime(0, 0.42);
      s.connect(filt(c, 'highpass', 1800)).connect(bp).connect(g).connect(o);
      s.start(0);
      burst(c, o, 0.01, 'bandpass', 5000, 1.5, 0.25, 0.001, 0.01, 17, 0.1);
    })],
    // ダンク：実物を誇張して、叩き込む瞬間を厚く大きく。
    //   土台の音（slamBase）＋ 手とボールの「バァン」＋ 厚い低い「ドン」。リングの響きは少し低く、短いこだま
    ['slam', render(3.2, 1, (c, o) => {
      const d = withEcho(c, o, [[0.11, 0.2]]);
      slamBase(c, d, { pitch: 0.9, len: 1.1 });
      burst(c, d, 0, 'bandpass', 1300, 0.8, 0.7, 0.0005, 0.05, 46, 0.3);
      thump(c, d, 0, 260, 120, 0.08, 0.7, 0.09);
      thump(c, d, 0.002, 95, 50, 0.25, 0.8, 0.25);
    })],
    // 手を離したときのリングの「ビヨン」
    ['boing', render(1.4, 1, (c, o) => {
      spring(c, o, 0, 140, 45, 0.45, 0.38);
      metal(c, o, 0, [480, 1150], [0.18, 0.1], [0.25, 0.18]);
    })],
    // 振り下ろしの「ブン」（だんだん高く強く）
    ['whoosh', render(0.8, 1, (c, o) => {
      const s = noiseSrc(c, 0.8, 21);
      const bp = filt(c, 'bandpass', 250, 1.2);
      bp.frequency.setValueAtTime(250, 0);
      bp.frequency.exponentialRampToValueAtTime(1400, 0.6);
      const g = c.createGain();
      g.gain.setValueAtTime(0, 0);
      g.gain.linearRampToValueAtTime(0.55, 0.5);
      g.gain.linearRampToValueAtTime(0, 0.68);
      s.connect(bp).connect(g).connect(o);
      s.start(0);
    })],
    // 着地・尻もち・胸の突き合わせの「ドスン」
    ['thud', render(0.4, 1, (c, o) => {
      thump(c, o, 0, 85, 45, 0.15, 0.9, 0.08);
      burst(c, o, 0, 'lowpass', 300, 0.7, 0.35, 0.002, 0.03, 22, 0.2);
    })],
    // ハイタッチの「パン」
    ['clap', render(0.25, 1, (c, o) => {
      for (const [t, p] of [[0, 0.6], [0.004, 0.9], [0.009, 0.5]] as const) burst(c, o, t, 'bandpass', 1400, 1.1, p, 0.0005, 0.012, 23 + t * 1000, 0.15);
      burst(c, o, 0.01, 'lowpass', 2000, 0.7, 0.15, 0.002, 0.05, 24, 0.25);
    })],
    // 得点板のカードがめくれる「パタン」
    ['flip', render(0.3, 1, (c, o) => {
      burst(c, o, 0, 'bandpass', 2500, 1, 0.3, 0.001, 0.006, 25, 0.08);
      burst(c, o, 0.09, 'lowpass', 1800, 0.7, 0.55, 0.001, 0.015, 26, 0.15);
      thump(c, o, 0.09, 180, 120, 0.04, 0.4, 0.02);
    })],
    // ハトが飛び立つ羽音（何羽か、少しずつずらして）
    ['flap', render(1.8, 2, (c, o) => {
      const r = rng(27);
      for (let b = 0; b < 5; b++) {
        const t0 = b * 0.07 + r() * 0.05;
        const p = c.createStereoPanner();
        p.pan.value = r() * 1.4 - 0.7;
        p.connect(o);
        const beats = 9 + Math.floor(r() * 5);
        for (let k = 0; k < beats; k++) {
          const t = t0 + k * (0.085 + r() * 0.02);
          const amp = 0.4 * (1 - k / beats) * (0.7 + r() * 0.3);
          burst(c, p, t, 'bandpass', 650 + r() * 300, 0.8, amp, 0.004, 0.014, 100 + b * 20 + k, 0.08);
        }
      }
    })],
    // 観客の「おおー」（驚き）
    ['ooh', render(1.8, 2, (c, o) => {
      voices(c, o, 1.8, 10, [480, 860], 0.45, 28, (t) => Math.min(1, t / 0.35) * Math.max(0, 1 - (t - 0.5) / 1.2));
    })],
  ];
  const out = new Map<SfxName, AudioBuffer>();
  for (const [name, p] of jobs) out.set(name, normalize(await p, false));
  return out;
}

/** 音の大きさの基準をそろえる（一発ものは最大値 0.9、繰り返しの環境音は平均の大きさ 0.12） */
function normalize(buf: AudioBuffer, loop: boolean) {
  let peak = 0, sum = 0, n = 0;
  for (let c = 0; c < buf.numberOfChannels; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < d.length; i++) {
      const v = Math.abs(d[i]);
      if (v > peak) peak = v;
      sum += d[i] * d[i];
      n++;
    }
  }
  const rms = Math.sqrt(sum / Math.max(1, n));
  // 繰り返しの環境音は平均の大きさでそろえる（ただし一番大きい所が割れないように上限）
  const k = loop ? Math.min(rms > 1e-6 ? 0.12 / rms : 1, peak > 1e-6 ? 0.95 / peak : 1) : (peak > 1e-6 ? 0.9 / peak : 1);
  for (let c = 0; c < buf.numberOfChannels; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < d.length; i++) d[i] = Math.max(-1, Math.min(1, d[i] * k));
  }
  return buf;
}

/** 検証用：音ごとの長さ・最大値・平均の大きさ */
export function stats(buf: AudioBuffer) {
  let peak = 0, sum = 0, n = 0;
  for (let c = 0; c < buf.numberOfChannels; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < d.length; i++) { const v = Math.abs(d[i]); if (v > peak) peak = v; sum += d[i] * d[i]; n++; }
  }
  return { sec: +(buf.duration).toFixed(2), peak: +peak.toFixed(3), rms: +Math.sqrt(sum / n).toFixed(4), loud: +loud50(buf).toFixed(1) };
}

/** 検証用：耳の感じ方に近い大きさ（BS.1770 の K 特性をかけ、50ms ごとの一番大きい所。dB）。
 *  一瞬の音どうしの聞こえの大きさを比べるのに使う */
function loud50(buf: AudioBuffer) {
  const d = buf.getChannelData(0);
  const y = new Float32Array(d.length);
  // 高い音を少し持ち上げる段 → ごく低い音を落とす段（48kHz の係数をそのまま使う近似）
  const st = [
    { b: [1.53512485958697, -2.69169618940638, 1.19839281085285], a: [-1.69065929318241, 0.73248077421585] },
    { b: [1, -2, 1], a: [-1.99004745483398, 0.99007225036621] },
  ];
  y.set(d);
  for (const { b, a } of st) {
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let i = 0; i < y.length; i++) {
      const x = y[i];
      const v = b[0] * x + b[1] * x1 + b[2] * x2 - a[0] * y1 - a[1] * y2;
      x2 = x1; x1 = x; y2 = y1; y1 = v;
      y[i] = v;
    }
  }
  const w = Math.round(0.05 * buf.sampleRate), step = Math.round(0.005 * buf.sampleRate);
  let best = 1e-12;
  for (let s0 = 0; s0 + w <= y.length; s0 += step) {
    let e = 0;
    for (let i = s0; i < s0 + w; i++) e += y[i] * y[i];
    best = Math.max(best, e / w);
  }
  return -0.691 + 10 * Math.log10(best);
}
