// 公開用の組み立て。2 通り作る。
// ・dist/index.html：JavaScript と BGM を 1 つの HTML に埋め込んだ版（サーバーなしでダブルクリックでも開ける）
// ・dist/web/：ファイルを分けた版（index.html・app.js・bgm.mp3）。最初に受け取るのが小さなページだけなので、
//   読み込み中の表示がすぐ出る。BGM は見始めてから裏で読む。Web に置くとき（Artifact・GitHub Pages）はこちら
import * as esbuild from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';

const common = {
  entryPoints: ['src/main.ts'],
  bundle: true,
  format: 'iife',
  target: 'es2022',
  minify: true,
  define: { __DEV__: 'false' },
  legalComments: 'none',
  logLevel: 'info',
};
const html = readFileSync('public/index.html', 'utf8');
const tag = '<script src="app.js"></script>';
if (!html.includes(tag)) throw new Error('public/index.htmlにapp.jsの読み込みが見つかりません');
const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

// 1 ファイル版：BGM の音のファイルは、文字（base64）にして JavaScript に埋め込む
const single = await esbuild.build({ ...common, write: false, loader: { '.mp3': 'base64' } });
const js = single.outputFiles[0].text.replace(/<\/script/gi, '<\/script');
const out = html.replace(tag, () => `<script>${js}</script>`);
mkdirSync('dist', { recursive: true });
writeFileSync('dist/index.html', out);
console.log(`dist/index.htmlを作りました（${kb(out.length)}）`);

// ファイルを分けた版：BGM はファイルのまま横に置き、JavaScript からはその場所（./bgm.mp3）で読む
rmSync('dist/web', { recursive: true, force: true });
const web = await esbuild.build({
  ...common, outdir: 'dist/web', entryNames: 'app', assetNames: '[name]', loader: { '.mp3': 'file' }, metafile: true,
});
writeFileSync('dist/web/index.html', html);
const sizes = Object.entries(web.metafile.outputs).map(([f, o]) => `${f.replace('dist/web/', '')} ${kb(o.bytes)}`);
console.log(`dist/web/ を作りました（index.html ${kb(html.length)}、${sizes.join('、')}）`);
