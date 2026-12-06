// 画面の隅の「？」ボタンと、「クレジットとライセンス」の画面
// 開いている間はデモを一時停止する。Esc・画面の外・× で閉じる。

/** 作品名と制作者（必要に応じて書き換えてください） */
export const WORK_TITLE = '夏の3on3 — ミニチュアジオラマ';
export const WORK_CREDIT = '企画・ディレクション：kuramai　／　実装：Claude Code（Claude Opus 5.5）';

const THREE_LICENSE = `The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.`;

const CSS = `
#help-btn {
  position: fixed; right: max(16px, env(safe-area-inset-right)); bottom: max(16px, env(safe-area-inset-bottom));
  width: 30px; height: 30px; border-radius: 50%; z-index: 20;
  border: 1px solid rgba(70, 55, 40, 0.18); background: rgba(250, 244, 232, 0.5);
  -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  color: #6f5f4e; font: 600 15px/1 Georgia, "Hiragino Mincho ProN", "Yu Mincho", serif; cursor: pointer;
  box-shadow: 0 1px 4px rgba(60, 45, 30, 0.12); opacity: 0.62; transition: opacity .2s, background .2s;
  display: grid; place-items: center; padding: 0;
}
#help-btn:hover, #help-btn:focus-visible { opacity: 1; background: rgba(250, 244, 232, 0.9); }
#help-btn:focus-visible { outline: 2px solid #c9772f; outline-offset: 2px; }
#credits {
  position: fixed; inset: 0; z-index: 30; display: none; place-items: center; padding: 16px;
  background: rgba(40, 32, 24, 0.38); -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px);
}
#credits.open { display: grid; }
#credits .panel { -webkit-user-select: text; user-select: text; }
#credits .panel {
  position: relative; width: min(600px, 100%); max-height: min(82vh, 760px); overflow: auto;
  background: #f7f0e3; color: #2f281f; border-radius: 14px; padding: 26px 26px 22px;
  box-shadow: 0 18px 50px rgba(30, 20, 10, 0.35), inset 0 0 0 1px rgba(120, 95, 60, 0.15);
  font: 14px/1.75 "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif;
}
#credits h2 { margin: 0 0 4px; font: 600 19px/1.4 Georgia, "Hiragino Mincho ProN", "Yu Mincho", serif; letter-spacing: .04em; }
#credits h3 { margin: 18px 0 4px; font-size: 13px; letter-spacing: .12em; color: #8a5a2b; }
#credits p { margin: 4px 0; }
#credits .muted { color: #6f6253; font-size: 13px; }
#credits a { color: #9a531c; }
#credits pre {
  margin: 8px 0 0; padding: 10px 12px; background: rgba(120, 95, 60, 0.08); border-radius: 8px;
  font: 11.5px/1.55 ui-monospace, "Cascadia Mono", Consolas, monospace; white-space: pre-wrap; color: #3d342a;
}
#credits .close {
  position: absolute; top: 10px; right: 12px; width: 32px; height: 32px; border: 0; border-radius: 50%;
  background: transparent; color: #6f5f4e; font-size: 22px; line-height: 1; cursor: pointer;
}
#credits .close:hover, #credits .close:focus-visible { background: rgba(120, 95, 60, 0.12); }
`;

/** button が false なら、画面の隅のボタンを作らない（操作バーの ? から開く） */
export function mountCredits(onOpen: () => void, onClose: () => void, opts: { button?: boolean } = {}) {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const btn = document.createElement('button');
  btn.id = 'help-btn';
  btn.type = 'button';
  btn.textContent = '?';
  btn.title = 'クレジットとライセンス';
  btn.setAttribute('aria-label', 'クレジットとライセンスを開く');
  btn.setAttribute('aria-haspopup', 'dialog');
  if (opts.button !== false) document.body.appendChild(btn);

  const wrap = document.createElement('div');
  wrap.id = 'credits';
  wrap.setAttribute('role', 'dialog');
  wrap.setAttribute('aria-modal', 'true');
  wrap.setAttribute('aria-labelledby', 'credits-title');
  wrap.innerHTML = `
    <div class="panel">
      <button class="close" type="button" aria-label="閉じる">×</button>
      <h2 id="credits-title">クレジットとライセンス</h2>
      <p class="muted">表示中はデモを一時停止しています。Escキーか、画面の外を押すと閉じます。</p>

      <h3>作品</h3>
      <p><strong></strong></p>
      <p class="work-credit"></p>
      <p class="muted">夏の屋外コートで行われる3on3を、机の上に置かれた小さな模型として描いた鑑賞用の技術デモです。人物・コート・建物・小物・テクスチャはすべてコードで作っています（外部の画像・写真・3Dモデル・モーション素材は使っていません）。</p>

      <h3>参考にした作品</h3>
      <p><a href="https://github.com/amirmushichge/pixel-plays" target="_blank" rel="noopener">Pixel Plays</a>（MIT License, Copyright (c) 2026 Amir Mushich）</p>
      <p class="muted">コードで小さな情景を組み立てる考え方、色・光・影・輪郭で形を読みやすくする工夫、環境の小さな動きなどを参考にしました。元の作品のコード・音楽・画像は使用していません。</p>

      <h3>使用したライブラリ</h3>
      <p><a href="https://threejs.org/" target="_blank" rel="noopener">three.js</a> r187（MIT License）</p>
      <pre></pre>

      <h3>音楽・効果音</h3>
      <p class="muted">BGMはこの作品のために作った曲です。楽譜をコードで書き、<a href="https://musescore.org/" target="_blank" rel="noopener">MuseScore Studio 4</a>のMuse Soundsで音にしました。効果音はすべてコードで合成しています（外部の音源・録音は使っていません）。フォントは閲覧環境のものを使っています。</p>
    </div>`;
  (wrap.querySelector('.panel strong') as HTMLElement).textContent = WORK_TITLE;
  (wrap.querySelector('.work-credit') as HTMLElement).textContent = WORK_CREDIT;
  // 段落の中の改行だけをつなぐ（本文は変えずに、狭い画面でも読みやすく）
  (wrap.querySelector('pre') as HTMLElement).textContent = THREE_LICENSE.split(/\n\n/).map((p) => p.replace(/\n/g, ' ')).join('\n\n');
  document.body.appendChild(wrap);

  const closeBtn = wrap.querySelector('.close') as HTMLButtonElement;
  let open = false;
  let returnFocus: HTMLElement | null = null;
  const show = () => {
    if (open) return;
    open = true;
    returnFocus = document.activeElement as HTMLElement | null;
    wrap.classList.add('open');
    onOpen();
    closeBtn.focus();
  };
  const hide = () => {
    if (!open) return;
    open = false;
    wrap.classList.remove('open');
    onClose();
    (opts.button !== false ? btn : returnFocus)?.focus?.();
  };
  btn.addEventListener('click', show);
  closeBtn.addEventListener('click', hide);
  wrap.addEventListener('click', (e) => { if (e.target === wrap) hide(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  return { show, hide, isOpen: () => open };
}
