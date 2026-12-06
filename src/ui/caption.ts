// 冒頭と終わりの小さな字幕（試合の状況だけを静かに伝える）
import { smoothstep } from '../util/math';

const CSS = `
.cap {
  position: fixed; left: max(22px, env(safe-area-inset-left)); top: max(18px, env(safe-area-inset-top)); z-index: 10;
  color: #3a2f24; pointer-events: none; opacity: 0; transition: none;
  text-shadow: 0 1px 0 rgba(255, 250, 240, 0.65);
}
.cap .t { font: 600 clamp(15px, 2.1vw, 22px)/1.3 Georgia, "Hiragino Mincho ProN", "Yu Mincho", serif; letter-spacing: .08em; }
.cap .s { margin-top: 4px; font: 12.5px/1.5 "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif; letter-spacing: .12em; color: #5d4f40; }
.cap .score { display: inline-flex; align-items: center; gap: 8px; margin-top: 8px; font: 600 13px/1 "Hiragino Sans", "Yu Gothic UI", system-ui, sans-serif; letter-spacing: .06em; }
.cap .chip { display: inline-block; width: 10px; height: 10px; border-radius: 2px; box-shadow: inset 0 0 0 1px rgba(60, 40, 20, .25); }
`;

export function mountCaptions(sunColor = '#c41f38') {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);
  const mk = (html: string) => {
    const d = document.createElement('div');
    d.className = 'cap';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = html;
    document.body.appendChild(d);
    return d;
  };
  const chip = (c: string, cls = '') => `<span class="chip ${cls}" style="background:${c}"></span>`;
  const open = mk(`<div class="t">夏の3on3</div><div class="s">真夏の午後、近所の公園のコート</div>
    <div class="score">${chip(sunColor, 'sun')} SUN 20 <span style="opacity:.5">—</span> 19 WAVE ${chip('#22335c')}<span style="opacity:.7;margin-left:6px">マッチポイント</span></div>`);
  const end = mk(`<div class="t">GAME</div>
    <div class="score">${chip(sunColor, 'sun')} SUN 21 <span style="opacity:.5">—</span> 19 WAVE ${chip('#22335c')}</div>`);
  return {
    /** SUN の色の四角を塗り替える */
    setSunColor(c: string) {
      for (const el of [open, end]) (el.querySelector('.chip.sun') as HTMLElement).style.background = c;
    },
    /** 眺めるモードでは隠す */
    hide() {
      open.style.opacity = '0';
      end.style.opacity = '0';
    },
    /** real：1周の中の実際の時刻、endReal：1周の長さ、gameReal：得点がめくれる時刻 */
    update(real: number, endReal: number, gameReal: number) {
      const a = smoothstep(0.7, 1.6, real) * (1 - smoothstep(4.2, 5.2, real));
      open.style.opacity = a.toFixed(3);
      const b = smoothstep(gameReal + 0.8, gameReal + 1.8, real) * (1 - smoothstep(endReal - 1.6, endReal - 0.6, real));
      end.style.opacity = b.toFixed(3);
    },
  };
}
