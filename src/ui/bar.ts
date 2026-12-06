// 画面下の操作バー：動画プレーヤーのように、触ると現れて、しばらくすると隠れる。
// 再生／一時停止、時間のつまみ（見せ場の目印つき）、鑑賞／眺める、ぼかし、視点を戻す、音（予定）、チームの色、？

export type ViewMode = 'watch' | 'explore';

export interface BarEvent {
  real: number;
  label: string;
  weight: number;
}

export interface BarHost {
  duration: number;
  events: BarEvent[];
  getTime(): number;
  isPaused(): boolean;
  setPaused(p: boolean): void;
  seek(real: number): void;
  getMode(): ViewMode;
  setMode(m: ViewMode): void;
  getBlur(): boolean;
  setBlur(on: boolean): void;
  resetView(): void;
  /** 主人公チームの今の色（名前と色） */
  getKit(): { label: string; color: string; next: string };
  /** 次の色の組へ */
  nextKit(): void;
  /** 効果音があるか・鳴っているか・オンオフ（押した操作の中から呼ぶ） */
  hasSound: boolean;
  getSound(): boolean;
  setSound(on: boolean): void;
  openHelp(): void;
  /** クレジット画面などが開いているか */
  isModalOpen(): boolean;
}

const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5.5" width="4" height="13" rx="1" fill="currentColor"/><rect x="13.5" y="5.5" width="4" height="13" rx="1" fill="currentColor"/></svg>',
  blur: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',
  home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5 12 5l8 7.5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 11v7.5h10V11" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
  soundOff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9.5h3.5L13 5.5v13l-4.5-4H5z" fill="currentColor"/><path d="M16.5 9 20 12.5M20 9l-3.5 3.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  soundOn: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9.5h3.5L13 5.5v13l-4.5-4H5z" fill="currentColor"/><path d="M16 9.2a4 4 0 0 1 0 5.6M18.6 6.8a7.5 7.5 0 0 1 0 10.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
};

const CSS = `
#bar {
  position: fixed; left: 50%; bottom: max(12px, env(safe-area-inset-bottom)); z-index: 20;
  transform: translate(-50%, 14px); opacity: 0; pointer-events: none;
  width: min(820px, calc(100% - 24px)); height: 46px; padding: 0 8px; box-sizing: border-box;
  display: flex; align-items: center; gap: 4px;
  border-radius: 23px; border: 1px solid rgba(90, 70, 45, 0.16);
  background: rgba(250, 244, 232, 0.74); -webkit-backdrop-filter: blur(10px) saturate(1.1); backdrop-filter: blur(10px) saturate(1.1);
  box-shadow: 0 6px 22px rgba(60, 42, 22, 0.16);
  color: #5a4a39; font: 12.5px/1 "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif;
  transition: opacity .35s ease, transform .35s ease;
  user-select: none; -webkit-user-select: none;
}
#bar.show { opacity: 1; transform: translate(-50%, 0); pointer-events: auto; }
#bar button {
  flex: none; height: 36px; min-width: 36px; padding: 0 9px; border: 0; border-radius: 18px;
  background: transparent; color: inherit; font: inherit; cursor: pointer; display: grid; place-items: center;
  -webkit-tap-highlight-color: transparent;
}
#bar button svg { width: 20px; height: 20px; }
#bar button:hover { background: rgba(120, 92, 58, 0.1); }
#bar button:focus-visible { outline: 2px solid #c9772f; outline-offset: -2px; }
#bar button[disabled] { opacity: .32; cursor: default; background: transparent; }
#bar button.on { color: #a85a1c; }
#bar .kit .sw {
  width: 16px; height: 16px; border-radius: 50%; display: block;
  box-shadow: inset 0 0 0 1.5px rgba(255, 250, 240, .55), 0 0 0 1px rgba(60, 40, 20, .28);
}
#bar .help { font: 600 15px/1 Georgia, "Hiragino Mincho ProN", "Yu Mincho", serif; }
#bar .tl { flex: 1 1 auto; min-width: 60px; height: 36px; position: relative; cursor: pointer; touch-action: none; margin: 0 6px; }
#bar .track { position: absolute; left: 0; right: 0; top: 50%; height: 4px; margin-top: -2px; border-radius: 2px; background: rgba(110, 85, 55, 0.2); }
#bar .fill { position: absolute; left: 0; top: 0; bottom: 0; width: 0; border-radius: 2px; background: #b06a2e; }
#bar .knob {
  position: absolute; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%;
  background: #fbf5ea; border: 2px solid #b06a2e; box-shadow: 0 1px 3px rgba(60, 40, 20, .25);
}
#bar .mark {
  position: absolute; top: 50%; width: 7px; height: 7px; margin: -3.5px 0 0 -3.5px; border-radius: 50%;
  background: #8a6a45; opacity: .75; border: 0; padding: 0; min-width: 0; height: 7px;
}
#bar .mark.big { width: 11px; height: 11px; margin: -5.5px 0 0 -5.5px; background: #d8662a; opacity: 1; box-shadow: 0 0 0 2px rgba(216, 102, 42, .25); }
#bar .mark-hit { position: absolute; top: 0; bottom: 0; width: 18px; margin-left: -9px; cursor: pointer; }
#bar .tip {
  position: absolute; bottom: 30px; transform: translateX(-50%); white-space: nowrap; pointer-events: none;
  background: rgba(47, 38, 28, 0.88); color: #fbf5ea; padding: 5px 8px; border-radius: 6px; font-size: 12px; opacity: 0; transition: opacity .15s;
}
#bar .tip.on { opacity: 1; }
#bar .time { flex: none; font-variant-numeric: tabular-nums; color: #7a6650; min-width: 74px; text-align: center; }
#bar .seg { flex: none; display: flex; background: rgba(120, 92, 58, 0.1); border-radius: 18px; padding: 2px; }
#bar .seg button { height: 32px; padding: 0 12px; border-radius: 16px; }
#bar .seg button.sel { background: #fbf6ec; color: #3a2e22; box-shadow: 0 1px 3px rgba(60, 40, 20, .18); }
#bar .x-only { display: none; }
#bar.explore .x-only { display: grid; }
#bar .sep { width: 1px; height: 20px; background: rgba(110, 85, 55, 0.18); margin: 0 2px; flex: none; }
.toast {
  position: fixed; left: 50%; bottom: calc(max(12px, env(safe-area-inset-bottom)) + 58px); z-index: 21;
  transform: translate(-50%, 6px); opacity: 0; transition: opacity .35s, transform .35s; pointer-events: none;
  max-width: calc(100% - 32px); text-align: center;
  background: rgba(47, 38, 28, 0.82); color: #fbf5ea; padding: 8px 14px; border-radius: 16px;
  font: 12.5px/1.55 "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif;
}
.toast.on { opacity: 1; transform: translate(-50%, 0); }
.follow-chip {
  white-space: nowrap;
  position: fixed; left: 50%; top: max(14px, env(safe-area-inset-top)); z-index: 21; transform: translateX(-50%);
  display: none; align-items: center; gap: 6px; padding: 5px 6px 5px 12px; border-radius: 16px;
  background: rgba(250, 244, 232, 0.8); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);
  border: 1px solid rgba(90, 70, 45, 0.16); color: #4a3b2c; font: 12.5px/1 "Hiragino Sans", "Yu Gothic UI", "Meiryo", system-ui, sans-serif;
}
.follow-chip.on { display: flex; }
.follow-chip button { border: 0; background: rgba(120, 92, 58, 0.12); color: inherit; width: 24px; height: 24px; border-radius: 12px; cursor: pointer; font-size: 14px; line-height: 1; }
body.idle, body.idle canvas { cursor: none; }
@media (max-width: 560px) {
  #bar { height: 50px; border-radius: 25px; gap: 1px; padding: 0 4px; width: calc(100% - 16px); }
  /* 狭い画面では、時刻・区切り・準備中の音を隠して、つまみを広く */
  #bar .time, #bar .sep { display: none; }
  /* 狭い画面の眺めるモードでは、色の切り替えを隠して時間のつまみを広く（C キーと鑑賞モードでは使える） */
  #bar.explore .kit { display: none; }
  #bar .seg button { padding: 0 6px; }
  #bar button { min-width: 32px; padding: 0 4px; }
  #bar .tl { margin: 0 6px; min-width: 50px; }
  .follow-chip { max-width: calc(100% - 24px); }
}
`;

const fmt = (s: number) => {
  s = Math.max(0, s);
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${r.toString().padStart(2, '0')}`;
};

export function mountBar(host: BarHost) {
  const style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  const bar = document.createElement('div');
  bar.id = 'bar';
  bar.setAttribute('role', 'toolbar');
  bar.setAttribute('aria-label', '再生と視点の操作');
  bar.innerHTML = `
    <button class="play" type="button" aria-label="一時停止"></button>
    <div class="tl" role="slider" tabindex="0" aria-label="再生位置" aria-valuemin="0">
      <div class="track"><div class="fill"></div></div>
      <div class="marks"></div>
      <div class="knob"></div>
      <div class="tip"></div>
    </div>
    <span class="time">0:00 / 0:00</span>
    <span class="sep wide"></span>
    <div class="seg" role="group" aria-label="見方">
      <button type="button" data-mode="watch" aria-pressed="true">鑑賞</button>
      <button type="button" data-mode="explore" aria-pressed="false">眺める</button>
    </div>
    <button class="x-only blur" type="button" aria-label="ぼかし" title="ぼかし（ティルトシフト）"></button>
    <button class="x-only home" type="button" aria-label="視点を戻す" title="視点を全体に戻す"></button>
    <span class="sep"></span>
    <button class="sound" type="button" aria-pressed="false"></button>
    <button class="kit" type="button"><span class="sw"></span></button>
    <button class="help" type="button" aria-label="クレジットとライセンス" title="クレジットとライセンス">?</button>`;
  document.body.appendChild(bar);

  const $ = <T extends HTMLElement>(sel: string) => bar.querySelector(sel) as T;
  const playBtn = $<HTMLButtonElement>('.play');
  const tl = $<HTMLDivElement>('.tl');
  const fill = $<HTMLDivElement>('.fill');
  const knob = $<HTMLDivElement>('.knob');
  const marks = $<HTMLDivElement>('.marks');
  const tip = $<HTMLDivElement>('.tip');
  const timeEl = $<HTMLSpanElement>('.time');
  const blurBtn = $<HTMLButtonElement>('.blur');
  const homeBtn = $<HTMLButtonElement>('.home');
  const soundBtn = $<HTMLButtonElement>('.sound');
  if (!host.hasSound) soundBtn.remove();
  blurBtn.innerHTML = ICON.blur;
  homeBtn.innerHTML = ICON.home;
  tl.setAttribute('aria-valuemax', host.duration.toFixed(1));

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  const chip = document.createElement('div');
  chip.className = 'follow-chip';
  chip.innerHTML = '<span class="label"></span><button type="button" aria-label="追いかけるのをやめる">×</button>';
  document.body.appendChild(chip);

  // 見せ場の目印
  for (const e of host.events) {
    if (e.weight < 2) continue;
    const x = (e.real / host.duration) * 100;
    const dot = document.createElement('div');
    dot.className = 'mark' + (e.weight >= 3 ? ' big' : '');
    dot.style.left = `${x}%`;
    marks.appendChild(dot);
    const hit = document.createElement('div');
    hit.className = 'mark-hit';
    hit.style.left = `${x}%`;
    hit.dataset.real = String(e.real);
    hit.dataset.label = e.label;
    marks.appendChild(hit);
  }

  // ---------------------------------------------------------------- 現れる・隠れる
  let lastActivity = performance.now();
  let over = false;
  let scrubbing = false;
  const poke = () => { lastActivity = performance.now(); };
  for (const ev of ['pointermove', 'pointerdown', 'wheel', 'keydown', 'touchstart']) {
    window.addEventListener(ev, poke, { passive: true });
  }
  bar.addEventListener('pointerenter', () => { over = true; });
  bar.addEventListener('pointerleave', () => { over = false; });
  bar.addEventListener('focusin', poke);

  // ---------------------------------------------------------------- 再生と時間
  playBtn.addEventListener('click', () => host.setPaused(!host.isPaused()));
  const timeFromX = (clientX: number) => {
    const r = tl.getBoundingClientRect();
    return Math.min(1, Math.max(0, (clientX - r.left) / r.width)) * host.duration;
  };
  let wasPaused = false;
  tl.addEventListener('pointerdown', (e) => {
    const hit = (e.target as HTMLElement).closest('.mark-hit') as HTMLElement | null;
    if (hit) {
      // 見せ場へ飛ぶ（再生中なら少し手前から）
      const t = Number(hit.dataset.real);
      host.seek(host.isPaused() ? t : Math.max(0, t - 0.9));
      e.preventDefault();
      return;
    }
    scrubbing = true;
    wasPaused = host.isPaused();
    host.setPaused(true);
    tl.setPointerCapture(e.pointerId);
    host.seek(timeFromX(e.clientX));
    e.preventDefault();
  });
  tl.addEventListener('pointermove', (e) => {
    if (scrubbing) { host.seek(timeFromX(e.clientX)); return; }
    const hit = (e.target as HTMLElement).closest('.mark-hit') as HTMLElement | null;
    if (hit) {
      tip.textContent = hit.dataset.label ?? '';
      tip.style.left = hit.style.left;
      tip.classList.add('on');
    } else tip.classList.remove('on');
  });
  tl.addEventListener('pointerleave', () => tip.classList.remove('on'));
  const endScrub = () => {
    if (!scrubbing) return;
    scrubbing = false;
    host.setPaused(wasPaused);
  };
  tl.addEventListener('pointerup', endScrub);
  tl.addEventListener('pointercancel', endScrub);
  tl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { host.seek(Math.max(0, host.getTime() - 1)); e.preventDefault(); e.stopPropagation(); }
    if (e.key === 'ArrowRight') { host.seek(Math.min(host.duration, host.getTime() + 1)); e.preventDefault(); e.stopPropagation(); }
  });

  // ---------------------------------------------------------------- 見方
  for (const b of Array.from(bar.querySelectorAll<HTMLButtonElement>('.seg button'))) {
    b.addEventListener('click', () => host.setMode(b.dataset.mode as ViewMode));
  }
  blurBtn.addEventListener('click', () => host.setBlur(!host.getBlur()));
  homeBtn.addEventListener('click', () => host.resetView());
  $<HTMLButtonElement>('.help').addEventListener('click', () => host.openHelp());
  const kitBtn = $<HTMLButtonElement>('.kit');
  const kitSw = kitBtn.querySelector('.sw') as HTMLElement;
  const changeKit = () => {
    host.nextKit();
    showToast(`SUNのユニフォーム：${host.getKit().label}`, 1800);
  };
  kitBtn.addEventListener('click', changeKit);
  // 効果音のオンオフ（音の再生の許可は、この押した操作の中でしか取れない）
  const toggleSound = () => {
    if (!host.hasSound) return;
    const on = !host.getSound();
    host.setSound(on);
    showToast(on ? '効果音：オン' : '効果音：オフ', 1600);
  };
  soundBtn.addEventListener('click', toggleSound);

  // キーボード：スペースで再生／一時停止、← → で 2 秒、E で見方の切り替え、C でチームの色、M で効果音
  window.addEventListener('keydown', (e) => {
    if (host.isModalOpen() || e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === ' ' && !(e.target as HTMLElement)?.closest?.('button')) {
      host.setPaused(!host.isPaused());
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') host.seek(Math.max(0, host.getTime() - 2));
    else if (e.key === 'ArrowRight') host.seek(Math.min(host.duration, host.getTime() + 2));
    else if (e.key === 'e' || e.key === 'E') host.setMode(host.getMode() === 'watch' ? 'explore' : 'watch');
    else if (e.key === 'c' || e.key === 'C') changeKit();
    else if (e.key === 'm' || e.key === 'M') toggleSound();
  });

  let toastTimer = 0;
  const showToast = (msg: string, ms = 4200) => {
    toast.textContent = msg;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('on'), ms);
  };

  let chipClear: (() => void) | null = null;
  chip.querySelector('button')!.addEventListener('click', () => chipClear?.());

  let lastPaused: boolean | null = null;
  let lastKit = '';
  let lastSound: boolean | null = null;
  return {
    poke,
    toast: showToast,
    /** 追いかけている選手の表示（null で消す） */
    setFollow(label: string | null, onClear?: () => void) {
      chipClear = onClear ?? null;
      chip.classList.toggle('on', !!label);
      (chip.querySelector('.label') as HTMLElement).textContent = label ? `${label}を追いかけ中` : '';
    },
    /** 毎フレーム呼ぶ */
    update() {
      const t = host.getTime();
      const p = Math.min(1, Math.max(0, t / host.duration));
      fill.style.width = `${p * 100}%`;
      knob.style.left = `${p * 100}%`;
      timeEl.textContent = `${fmt(t)} / ${fmt(host.duration)}`;
      tl.setAttribute('aria-valuenow', t.toFixed(1));
      const paused = host.isPaused();
      if (paused !== lastPaused) {
        playBtn.innerHTML = paused ? ICON.play : ICON.pause;
        playBtn.setAttribute('aria-label', paused ? '再生' : '一時停止');
        lastPaused = paused;
      }
      const mode = host.getMode();
      bar.classList.toggle('explore', mode === 'explore');
      for (const b of Array.from(bar.querySelectorAll<HTMLButtonElement>('.seg button'))) {
        const sel = b.dataset.mode === mode;
        b.classList.toggle('sel', sel);
        b.setAttribute('aria-pressed', String(sel));
      }
      const snd = host.getSound();
      if (host.hasSound && snd !== lastSound) {
        lastSound = snd;
        soundBtn.innerHTML = snd ? ICON.soundOn : ICON.soundOff;
        soundBtn.classList.toggle('on', snd);
        soundBtn.setAttribute('aria-pressed', String(snd));
        soundBtn.setAttribute('aria-label', snd ? '音（BGMと効果音）を止める' : '音（BGMと効果音）を鳴らす');
        soundBtn.title = snd ? '音（BGMと効果音）：オン（Mキー）' : '音（BGMと効果音）：オフ（Mキー）';
      }
      const k = host.getKit();
      if (k.label !== lastKit) {
        lastKit = k.label;
        kitSw.style.background = k.color;
        kitBtn.title = `SUNのユニフォームの色：${k.label}（押すと${k.next}）`;
        kitBtn.setAttribute('aria-label', `SUNのユニフォームの色を${k.next}にする（今は${k.label}）`);
      }
      blurBtn.classList.toggle('on', host.getBlur());
      blurBtn.setAttribute('aria-pressed', String(host.getBlur()));
      // 鑑賞中で、しばらく触っていなければ隠す（一時停止中・眺めるモード中は出したまま）
      const idle = performance.now() - lastActivity > 2600;
      const keep = over || scrubbing || paused || mode === 'explore' || bar.contains(document.activeElement);
      const visible = !idle || keep;
      bar.classList.toggle('show', visible);
      document.body.classList.toggle('idle', !visible && mode === 'watch');
    },
  };
}
