// WAV を読んで、指定の刻みごとの最大値を出す（強弱の確認用）
import fs from 'node:fs';
export function readWav(file) {
  const b = fs.readFileSync(file);
  let p = 12, fmt = null, data = null;
  while (p < b.length) {
    const id = b.toString('ascii', p, p + 4), size = b.readUInt32LE(p + 4);
    if (id === 'fmt ') fmt = { ch: b.readUInt16LE(p + 10), sr: b.readUInt32LE(p + 12), bits: b.readUInt16LE(p + 22), format: b.readUInt16LE(p + 8) };
    if (id === 'data') data = b.subarray(p + 8, p + 8 + size);
    p += 8 + size + (size & 1);
  }
  const n = data.length / (fmt.bits / 8) / fmt.ch;
  const mono = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let c = 0; c < fmt.ch; c++) {
      const o = (i * fmt.ch + c) * (fmt.bits / 8);
      s += fmt.format === 3 ? data.readFloatLE(o) : fmt.bits === 16 ? data.readInt16LE(o) / 32768 : data.readInt32LE(o) / 2147483648;
    }
    mono[i] = s / fmt.ch;
  }
  return { ...fmt, n, mono, sec: n / fmt.sr };
}
if (process.argv[2]) {
  const w = readWav(process.argv[2]);
  const step = Number(process.argv[3] || 0.13043);
  const first = w.mono.findIndex((v) => Math.abs(v) > 0.01);
  const peaks = [];
  for (let t = 0; t < Math.min(w.sec, Number(process.argv[4] || 4.2)); t += step) {
    let m = 0;
    for (let i = Math.floor(t * w.sr); i < Math.min(w.n, Math.floor((t + step) * w.sr)); i++) m = Math.max(m, Math.abs(w.mono[i]));
    peaks.push(+m.toFixed(3));
  }
  console.log(JSON.stringify({ sr: w.sr, ch: w.ch, bits: w.bits, sec: +w.sec.toFixed(2), firstSoundSec: +(first / w.sr).toFixed(4), peaks }));
}
