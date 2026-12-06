// 紹介動画の撮影の受け取り役：ブラウザで 1 コマずつ描いた絵（JPEG）と音（WAV）を受け取って保存し、
// 最後に ffmpeg で MP4 にまとめる。
//   node scripts/record.mjs        → 127.0.0.1:5180 で待つ
//   ページを ?record で開き、__demo.recordClip() を呼ぶ（撮影が終わると、ここで MP4 を作る）
import { createServer } from 'node:http';
import { mkdirSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const OUT = 'video';
const FRAMES = join(OUT, 'frames');
const PORT = 5180;

function findFfmpeg() {
  const r = spawnSync('ffmpeg', ['-version']);
  if (r.status === 0) return 'ffmpeg';
  const base = join(process.env.LOCALAPPDATA ?? '', 'Microsoft', 'WinGet', 'Packages');
  for (const d of readdirSync(base)) {
    if (!d.toLowerCase().includes('ffmpeg')) continue;
    for (const sub of readdirSync(join(base, d))) {
      const p = join(base, d, sub, 'bin', 'ffmpeg.exe');
      if (spawnSync(p, ['-version']).status === 0) return p;
    }
  }
  throw new Error('ffmpegが見つかりません');
}

const readBody = (req) => new Promise((res, rej) => {
  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => res(Buffer.concat(chunks)));
  req.on('error', rej);
});

createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.end(); return; }
  try {
    const url = new URL(req.url ?? '/', 'http://x');
    if (url.pathname === '/start') {
      rmSync(FRAMES, { recursive: true, force: true });
      mkdirSync(FRAMES, { recursive: true });
      console.log('撮影を始めます');
      res.end('ok');
    } else if (url.pathname.startsWith('/frame/')) {
      const n = Number(url.pathname.slice(7));
      writeFileSync(join(FRAMES, `f${String(n).padStart(5, '0')}.jpg`), await readBody(req));
      if (n % 60 === 0) console.log(`${n} コマ目`);
      res.end('ok');
    } else if (url.pathname === '/test') {
      // 確かめ用の試し撮り（何コマかを並べた 1 枚）
      mkdirSync(OUT, { recursive: true });
      writeFileSync(join(OUT, 'test.jpg'), await readBody(req));
      res.end('ok');
    } else if (url.pathname === '/audio') {
      writeFileSync(join(OUT, 'audio.wav'), await readBody(req));
      console.log('音を受け取りました');
      res.end('ok');
    } else if (url.pathname === '/done') {
      const fps = Number(url.searchParams.get('fps') ?? 60);
      const name = url.searchParams.get('name') ?? 'clip';
      const out = join(OUT, `${name}.mp4`);
      console.log('MP4にまとめています…');
      const r = spawnSync(findFfmpeg(), [
        '-y', '-loglevel', 'error',
        '-framerate', String(fps), '-i', join(FRAMES, 'f%05d.jpg'),
        '-i', join(OUT, 'audio.wav'),
        '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
        '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', out,
      ], { encoding: 'utf8' });
      if (r.status !== 0) throw new Error(r.stderr || 'ffmpegに失敗しました');
      console.log(`${out} を作りました`);
      res.end(out);
    } else {
      res.statusCode = 404;
      res.end('not found');
    }
  } catch (e) {
    console.error(e);
    res.statusCode = 500;
    res.end(String(e));
  }
}).listen(PORT, '127.0.0.1', () => console.log(`撮影の受け取り役：http://127.0.0.1:${PORT}`));
