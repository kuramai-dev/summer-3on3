// 開発用サーバー：src を監視して組み立て直し、http://127.0.0.1:5173/ で配る。
import * as esbuild from 'esbuild';

const port = Number(process.env.PORT || 5173);
const ctx = await esbuild.context({
  entryPoints: ['src/main.ts'],
  bundle: true,
  format: 'iife',
  target: 'es2022',
  sourcemap: 'inline',
  outfile: 'public/app.js',
  define: { __DEV__: 'true' },
  loader: { '.mp3': 'base64' },
  logLevel: 'info',
});
await ctx.watch();
const { hosts } = await ctx.serve({ servedir: 'public', port, host: '127.0.0.1' });
console.log(`開発サーバー: http://${hosts[0]}:${port}/`);
