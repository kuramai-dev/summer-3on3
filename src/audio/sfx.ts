// 効果音と BGM を、再生に合わせて鳴らす。
// ・音の再生の許可は、押した瞬間（操作バーの音のボタン）にしか取れないので、そこで初めて準備する
// ・効果音も BGM も、同じ「音の時計」の上に予定として入れる（0.15 秒先まで先読み）。
//   映像の時刻 t の音は、音の時計の anchor + t に鳴る。だからダンクの衝撃音と BGM のキメは、狙った時刻どおりに鳴る
//   （衝撃音は叩き込んだ瞬間、BGM のキメはほぼ止まった時間が明ける瞬間。止まっている間は BGM を引っ込める）
// ・効果音だけを軽く圧縮して（小さな音も聞こえるように）、BGM はそこを通さない（ドリブルのたびに BGM が揺れないように）。
//   最後に全体の上限を付ける
// ・一時停止・時間のつまみで飛んだとき・最初へ戻ったときは、時計を合わせ直し、BGM もその位置から鳴らし直す
// ・鳴る場所が画面の左なら左から、遠ければ小さく。スローの間は出来事の音を少し低く、響きを少し長く
import * as THREE from 'three';
import { SfxName, stats, synthAll } from './synth';

export interface SfxEvent {
  /** 1 周の中の実際の時刻（秒） */
  real: number;
  name: SfxName;
  /** 音量（0〜1 くらい。種類ごとの基準に掛ける） */
  gain: number;
  /** 再生の速さ（音の高さ）。スローの中は少し低く */
  rate: number;
  /** 響きを足す量 */
  wet: number;
  /** 鳴る場所 */
  pos?: THREE.Vector3;
}

export interface SfxFrame {
  time: number;
  playing: boolean;
  /** 画面のフェード（紙の色）0〜1 */
  fade: number;
  camera: THREE.Camera;
}

export interface MusicSpec {
  /** MP3 のデータを用意する */
  load: () => Promise<ArrayBuffer>;
  /** 曲の 0 秒を置く、映像の時刻（秒） */
  startReal: number;
  /** 書き出した音の最初の音の時刻（読み込んだ音と比べて、ずれを直す） */
  firstSound: number;
  /** 効果音に対する音量 */
  gain: number;
  /** この間（映像の時刻）は BGM を level 倍に引っ込める */
  duck?: { from: number; to: number; level: number };
}

/** 種類ごとの音量の基準 */
const VOL: Record<SfxName, number> = {
  bounce: 0.55, scuff: 0.2, step: 0.16, catch: 0.4, rim: 0.85, swish: 0.5, slam: 1.15, boing: 0.45, whoosh: 0.35,
  thud: 0.6, clap: 0.6, flip: 0.45, flap: 0.4, ooh: 0.45,
};
/** 先読みする秒数 */
const AHEAD = 0.15;

/** 効果音の響き（屋外なので短め、控えめ）：減衰する雑音を左右別々に作る */
function makeVerb(ctx: BaseAudioContext) {
  const verb = ctx.createConvolver();
  const len = Math.floor(ctx.sampleRate * 1.4);
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.28)) * (i < 200 ? i / 200 : 1);
  }
  verb.buffer = ir;
  return verb;
}

/** 16 ビットの WAV にする */
function toWav(buf: AudioBuffer) {
  const ch = buf.numberOfChannels, n = buf.length, sr = buf.sampleRate;
  const out = new DataView(new ArrayBuffer(44 + n * ch * 2));
  const str = (o: number, t: string) => { for (let i = 0; i < t.length; i++) out.setUint8(o + i, t.charCodeAt(i)); };
  str(0, 'RIFF'); out.setUint32(4, 36 + n * ch * 2, true); str(8, 'WAVE');
  str(12, 'fmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, ch, true);
  out.setUint32(24, sr, true); out.setUint32(28, sr * ch * 2, true); out.setUint16(32, ch * 2, true); out.setUint16(34, 16, true);
  str(36, 'data'); out.setUint32(40, n * ch * 2, true);
  const data = Array.from({ length: ch }, (_, c) => buf.getChannelData(c));
  let o = 44;
  for (let i = 0; i < n; i++) {
    for (let c = 0; c < ch; c++) {
      const v = Math.max(-1, Math.min(1, data[c][i]));
      out.setInt16(o, v < 0 ? v * 0x8000 : v * 0x7fff, true);
      o += 2;
    }
  }
  return new Blob([out.buffer], { type: 'audio/wav' });
}

export class Sfx {
  private ctx: AudioContext | null = null;
  private buffers: Map<SfxName, AudioBuffer> | null = null;
  private master!: GainNode;
  private fx!: GainNode;
  private musicBus!: GainNode;
  private musicDuck!: GainNode;
  private verb!: ConvolverNode;
  private on = false;
  private running = false;
  private last = -1;
  private _v = new THREE.Vector3();
  /** 音の時計で、映像の時刻 0 に当たる時刻（null は合わせ直しが必要） */
  private anchor: number | null = null;
  /** 次に予定に入れる出来事 */
  private next = 0;
  private musicBuf: AudioBuffer | null = null;
  /** 読み込んだ音の、書き出した音に対する遅れ（秒） */
  private musicDelay = 0;
  private musicSrc: AudioBufferSourceNode | null = null;
  /** この時計の合わせ方で、もう BGM を鳴らし始めたか */
  private musicStarted = false;
  /** 準備ができたら解決する（確認用の画面で使う） */
  ready: Promise<void> | null = null;

  constructor(private events: SfxEvent[], private music?: MusicSpec) {
    this.events.sort((a, b) => a.real - b.real);
  }

  get enabled() { return this.on; }
  get eventList() { return this.events; }

  /** 音のオン／オフ。必ず押した操作の中から呼ぶ */
  setEnabled(on: boolean) {
    this.on = on;
    if (on) {
      if (!this.ctx) this.init();
      void this.ctx!.resume();
      this.running = true;
      this.anchor = null;
    } else if (this.ctx) {
      this.stopMusic();
      void this.ctx.suspend();
      this.running = false;
    }
  }

  private init() {
    // iPhone のマナーモードでも、押して鳴らした音は聞こえるように
    try {
      const nav = navigator as Navigator & { audioSession?: { type: string } };
      if (nav.audioSession) nav.audioSession.type = 'playback';
    } catch { /* 対応していない環境 */ }
    const ctx = new AudioContext({ latencyHint: 'interactive' });
    this.ctx = ctx;
    // 全体の上限（割れないように）
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -3;
    lim.knee.value = 0;
    lim.ratio.value = 20;
    lim.attack.value = 0.002;
    lim.release.value = 0.12;
    lim.connect(ctx.destination);
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(lim);
    // 効果音のまとまり：強い音を少し抑えて、小さな音も聞こえるように
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 3;
    comp.attack.value = 0.004;
    comp.release.value = 0.2;
    comp.connect(this.master);
    this.fx = ctx.createGain();
    this.fx.connect(comp);
    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = this.music?.gain ?? 1;
    this.musicDuck = ctx.createGain();
    this.musicBus.connect(this.musicDuck).connect(this.master);
    this.verb = makeVerb(ctx);
    const vg = ctx.createGain();
    vg.gain.value = 0.5;
    this.verb.connect(vg).connect(comp);
    const jobs: Promise<unknown>[] = [synthAll().then((b) => { this.buffers = b; })];
    // BGM が読めなくても、効果音は鳴らす
    if (this.music) jobs.push(this.loadMusic(ctx, this.music).catch((e) => console.warn(e)));
    this.ready = Promise.all(jobs).then(() => undefined);
  }

  private async loadMusic(ctx: AudioContext, m: MusicSpec) {
    const data = await m.load();
    // 音にする処理は元のデータを使えなくするので、写しを渡す
    const buf = await ctx.decodeAudioData(data.slice(0));
    // 環境によって、MP3 の頭に無音が付くことがある：最初の音の時刻を比べて直す
    const d = buf.getChannelData(0);
    let first = 0;
    while (first < d.length && Math.abs(d[first]) < 0.003) first++;
    this.musicDelay = Math.max(0, Math.min(0.1, first / buf.sampleRate - m.firstSound));
    this.musicBuf = buf;
  }

  /** 毎コマ呼ぶ */
  update(f: SfxFrame) {
    const prev = this.last;
    this.last = f.time;
    const ctx = this.ctx;
    if (!this.on || !ctx || !this.buffers) return;
    // 止めている間は、音も止める
    if (f.playing !== this.running) {
      this.running = f.playing;
      if (f.playing) void ctx.resume(); else { this.stopMusic(); this.anchor = null; void ctx.suspend(); }
    }
    if (!f.playing) return;
    const now = ctx.currentTime;
    this.master.gain.setTargetAtTime(0.85 * (1 - f.fade), now, 0.05);
    // 音が耳に届くまでの遅れを見込んで、映像と合わせる
    const lat = ctx.outputLatency || ctx.baseLatency || 0;
    const want = now - lat - f.time;
    const jumped = prev < 0 || f.time < prev - 1e-6 || f.time - prev > 0.3;
    if (this.anchor === null || jumped || Math.abs(this.anchor - want) > 0.05) {
      // 時計を合わせ直す（BGM も鳴らし直す）
      this.anchor = want;
      this.stopMusic();
      this.musicStarted = false;
      this.scheduleDuck(now);
      const ev = this.events;
      let lo = 0, hi = ev.length;
      while (lo < hi) { const m = (lo + hi) >> 1; if (ev[m].real <= f.time) lo = m + 1; else hi = m; }
      this.next = lo;
    }
    // 先読みして、効果音を予定に入れる
    const ev = this.events;
    while (this.next < ev.length && ev[this.next].real <= f.time + AHEAD) {
      const e = ev[this.next++];
      this.play(e, f.camera, Math.max(now, this.anchor + e.real));
    }
    this.updateMusic(now);
  }

  private updateMusic(now: number) {
    const m = this.music, buf = this.musicBuf, ctx = this.ctx;
    if (!m || !buf || !ctx || this.musicStarted || this.anchor === null) return;
    const startAt = this.anchor + m.startReal; // 曲の 0 秒が鳴る、音の時計の時刻
    const pos = now - startAt;
    if (pos < -AHEAD) return; // まだ先
    this.musicStarted = true;
    if (pos > buf.duration - this.musicDelay - 0.05) return; // 曲はもう終わっている
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(this.musicBus);
    if (pos < 0) src.start(startAt, this.musicDelay);
    else src.start(now, pos + this.musicDelay);
    this.musicSrc = src;
  }

  /** 叩き込んでほぼ止まっている間、BGM を引っ込める（時計を合わせ直すたびに予定し直す） */
  private scheduleDuck(now: number) {
    const g = this.musicDuck.gain, d = this.music?.duck;
    g.cancelScheduledValues(0);
    g.setValueAtTime(1, now);
    if (!d || this.anchor === null) return;
    const a = this.anchor + d.from, b = this.anchor + d.to;
    if (a < now) return;
    g.setValueAtTime(1, a);
    g.linearRampToValueAtTime(d.level, a + 0.015);
    g.setValueAtTime(d.level, b - 0.01);
    g.linearRampToValueAtTime(1, b);
  }

  private stopMusic() {
    if (!this.musicSrc) return;
    try { this.musicSrc.stop(); } catch { /* もう止まっている */ }
    this.musicSrc.disconnect();
    this.musicSrc = null;
  }

  /** 1 つ鳴らす（when：音の時計の時刻。省略で今） */
  play(e: SfxEvent, camera?: THREE.Camera, when?: number) {
    if (this.ctx) this.playOn(this.ctx, this.fx, this.verb, e, camera, when);
  }

  private playOn(ctx: BaseAudioContext, fx: AudioNode, verb: AudioNode, e: SfxEvent, camera?: THREE.Camera, when?: number) {
    const buf = this.buffers?.get(e.name);
    if (!buf) return;
    let gain = VOL[e.name] * e.gain;
    let pan = 0;
    if (e.pos && camera) {
      const dist = camera.position.distanceTo(e.pos);
      gain *= Math.min(1.35, Math.max(0.5, 7 / Math.max(0.1, dist)));
      this._v.copy(e.pos).project(camera);
      pan = Math.max(-0.85, Math.min(0.85, this._v.x * 0.8));
      if (this._v.z > 1) pan = 0;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = e.rate;
    const g = ctx.createGain();
    g.gain.value = gain;
    const p = ctx.createStereoPanner();
    p.pan.value = pan;
    src.connect(g).connect(p).connect(fx);
    if (e.wet > 0) {
      const w = ctx.createGain();
      w.gain.value = e.wet;
      p.connect(w).connect(verb);
    }
    src.start(when ?? ctx.currentTime);
  }

  /** 紹介動画の音を書き出す（WAV）。segs：映像の時刻 v0 から、実際の時刻 r0〜r1 を流す区切り。
   *  区切りの間（時間を止めている所）は、鳴り始めた音の余韻だけが残る。camAt：その時刻のカメラ（左右と遠さ） */
  async renderClip(segs: { v0: number; r0: number; r1: number }[], length: number, camAt: (real: number) => THREE.Camera,
    riser?: { end: number; len: number }) {
    if (!this.ctx) this.init();
    await this.ready;
    const SR = 48000;
    const ctx = new OfflineAudioContext(2, Math.ceil(length * SR), SR);
    // 鳴らすときと同じつなぎ方：効果音だけ軽く圧縮 → 全体の音量 → 上限
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.12;
    lim.connect(ctx.destination);
    const master = ctx.createGain();
    // 最初と最後は、映像のふわっとした出入りに合わせる
    master.gain.setValueAtTime(0, 0);
    master.gain.linearRampToValueAtTime(0.85, 0.5);
    master.gain.setValueAtTime(0.85, Math.max(0.5, length - 0.9));
    master.gain.linearRampToValueAtTime(0, length);
    master.connect(lim);
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 3; comp.attack.value = 0.004; comp.release.value = 0.2;
    comp.connect(master);
    const fx = ctx.createGain();
    fx.connect(comp);
    const verb = makeVerb(ctx);
    const vg = ctx.createGain();
    vg.gain.value = 0.5;
    verb.connect(vg).connect(comp);
    const musicBus = ctx.createGain();
    musicBus.gain.value = this.music?.gain ?? 1;
    const duck = ctx.createGain();
    musicBus.connect(duck).connect(master);
    const m = this.music, mb = this.musicBuf, d = m?.duck;
    for (const sg of segs) {
      const vEnd = sg.v0 + (sg.r1 - sg.r0);
      for (const e of this.events) {
        if (e.real < sg.r0 || e.real >= sg.r1) continue;
        this.playOn(ctx, fx, verb, e, camAt(e.real), sg.v0 + (e.real - sg.r0));
      }
      if (!m || !mb) continue;
      // BGM：区切りごとに、その位置から鳴らす（つなぎ目はごく短く出入りさせて、プツッと鳴らないように）
      const off = sg.r0 - m.startReal + this.musicDelay;
      if (off < 0 || off > mb.duration) continue;
      const src = ctx.createBufferSource();
      src.buffer = mb;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, sg.v0);
      g.gain.linearRampToValueAtTime(1, sg.v0 + 0.01);
      g.gain.setValueAtTime(1, Math.max(sg.v0 + 0.01, vEnd - 0.03));
      g.gain.linearRampToValueAtTime(0, vEnd);
      src.connect(g).connect(musicBus);
      src.start(sg.v0, off);
      src.stop(vEnd + 0.01);
      // 叩き込んでほぼ止まっている間は、BGM を引っ込める（鳴らすときと同じ）
      if (d && d.to > sg.r0 && d.from < sg.r1) {
        const va = sg.v0 + Math.max(0, d.from - sg.r0), vb = sg.v0 + (Math.min(d.to, sg.r1) - sg.r0);
        if (d.from >= sg.r0) { duck.gain.setValueAtTime(1, va); duck.gain.linearRampToValueAtTime(d.level, va + 0.015); }
        else duck.gain.setValueAtTime(d.level, va);
        if (d.to <= sg.r1) { duck.gain.setValueAtTime(d.level, Math.max(va, vb - 0.01)); duck.gain.linearRampToValueAtTime(1, vb); }
      }
    }
    // 止めた時間が明ける直前に、逆再生のシンバルのような「ふぁぁぁっ」と高まる音（明けのキメへ吸い込まれる）
    if (riser) {
      const t0 = Math.max(0, riser.end - riser.len), t1 = riser.end;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0);
      env.gain.exponentialRampToValueAtTime(0.5, t1 - 0.015);
      env.gain.linearRampToValueAtTime(0, t1 + 0.005);
      env.connect(master);
      const n = Math.ceil((t1 - t0 + 0.1) * SR);
      const nb = ctx.createBuffer(2, n, SR);
      for (let c = 0; c < 2; c++) { const dd = nb.getChannelData(c); for (let i = 0; i < n; i++) dd[i] = Math.random() * 2 - 1; }
      const noise = ctx.createBufferSource();
      noise.buffer = nb;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(1200, t0);
      hp.frequency.exponentialRampToValueAtTime(4500, t1);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(3500, t0);
      lp.frequency.exponentialRampToValueAtTime(14000, t1);
      const ng = ctx.createGain();
      ng.gain.value = 0.55;
      noise.connect(hp).connect(lp).connect(ng).connect(env);
      noise.start(t0);
      // シンバルらしいきらめき（整数倍にならない高い音を、少しずつ揺らして）
      for (const [f, gv] of [[3170, 0.05], [4290, 0.045], [5260, 0.04], [6910, 0.03], [8130, 0.025]] as const) {
        const o = ctx.createOscillator();
        o.frequency.value = f;
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 5 + (f % 7);
        const lg = ctx.createGain();
        lg.gain.value = f * 0.004;
        lfo.connect(lg).connect(o.frequency);
        const og = ctx.createGain();
        og.gain.value = gv;
        o.connect(og).connect(env);
        o.start(t0);
        lfo.start(t0);
        o.stop(t1 + 0.02);
        lfo.stop(t1 + 0.02);
      }
    }
    return toWav(await ctx.startRendering());
  }

  /** 検証用：音ごとの長さ・大きさと、BGM の状態 */
  stats() {
    const out: Record<string, unknown> = {};
    // vol：鳴らすときの音量の基準、heard：それをかけた聞こえの大きさ（dB）
    this.buffers?.forEach((b, k) => { const st = stats(b); out[k] = { ...st, vol: VOL[k], heard: +(st.loud + 20 * Math.log10(VOL[k])).toFixed(1) }; });
    if (this.musicBuf) out.bgm = { ...stats(this.musicBuf), delay: +this.musicDelay.toFixed(4) };
    return out;
  }
}
