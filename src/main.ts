// 起動：描画の準備、時間の管理、鑑賞と眺めるの切り替え、検証用の操作
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Pipeline, defaultPost } from './render/pipeline';
import { buildWorld } from './world/world';
import { Cast } from './play/cast';
import { buildLocomotionTest } from './test/locomotion';
import { buildShow } from './play/script';
import { TimeWarp } from './play/timeline';
import { Director, fitAspect } from './play/director';
import { NetSim } from './play/net';
import { BALL_R, RIM_Y } from './world/layout';
import { mountCredits } from './ui/credits';
import { mountCaptions } from './ui/caption';
import { mountBar, ViewMode } from './ui/bar';
import { buildUchiwa } from './world/props';
import { SUN_KIT } from './play/looks';
import { Sfx } from './audio/sfx';
import { buildSfxEvents } from './audio/events';
import { BGM, bgmBytes, bgmIsSeparate, bgmStartReal } from './audio/bgm';
import type { SfxName } from './audio/synth';
import { Birds } from './world/birds';
import { ballTexture } from './world/textures';
import { clamp, smoothstep } from './util/math';

declare const __DEV__: boolean;

/** 押したときに出す名前 */
const NAMES: Record<string, string> = {
  ace: '#7エース（SUN）', big: '#23ビッグ（SUN）', wing: '#11ウイング（SUN）',
  d1: '#3（WAVE）', d2: '#34（WAVE）', d3: '#9（WAVE）',
  crowd4: '得点係の子ども',
};

/** 最初の絵（読み込み中の文字）を出してから、重い準備に入る */
const nextPaint = () => new Promise<void>((r) => requestAnimationFrame(() => setTimeout(r, 0)));

/** 読み込みの進み具合のバー。準備の区切りごとに p まで進め、次の区切り to へ ms かけて少しずつ伸ばし始めてから、
 *  画面に描かせて次の準備へ進む。重い準備の間は画面の更新が止まるが、transform の動きは別の糸で動くので、
 *  バーは止まって見えない。ms は PC で測った時間の約 2.5 倍（スマホを想定）。早く終われば次の区切りへ進むだけ */
const bootPhases: [string, number][] = [];
let bootLabel = 'ファイルの読み込み';
let bootMark = 0;
async function progress(p: number, label: string, to = p, ms = 0) {
  const now = performance.now();
  bootPhases.push([bootLabel, Math.round(now - bootMark)]);
  bootLabel = label;
  bootMark = now;
  const fill = document.getElementById('ld-fill');
  if (fill) {
    fill.style.animation = 'none';
    fill.style.transition = 'none';
    fill.style.transform = `scaleX(${p})`;
    void fill.offsetWidth;
    if (to > p && ms > 0) {
      fill.style.transition = `transform ${Math.round(ms)}ms cubic-bezier(.15, .6, .35, 1)`;
      fill.style.transform = `scaleX(${to})`;
    }
  }
  const step = document.getElementById('ld-step');
  if (step) step.textContent = label;
  document.getElementById('loading')?.setAttribute('aria-valuenow', String(Math.round(p * 100)));
  await nextPaint();
}

async function start() {
  await nextPaint();
  const t0Boot = performance.now();
  // 区切りの位置は、PC で測った時間の割合（コート 43%・選手 4%・振り付け 6%・ボールと観客 23%・光と影 24%）
  await progress(0.12, 'コートを敷いています', 0.5, 2900);
  const params = new URLSearchParams(location.search);
  // 指で操作する端末（スマホ・タブレット）は、影と画素数を少し控えめに
  const touchDevice = matchMedia('(pointer: coarse)').matches;
  const canvas = document.getElementById('c') as HTMLCanvasElement;
  const pipeline = new Pipeline(canvas);
  const world = buildWorld();
  if (touchDevice) world.sun.shadow.mapSize.set(2048, 2048);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.25, 260);
  const post = defaultPost();
  const testMode = params.get('test') ?? 'show';
  await progress(0.5, '選手を並べています', 0.53, 250);
  const show = testMode === 'show' ? buildShow() : null;
  const cast = show ? show.cast : new Cast();
  world.scene.add(cast.group);
  let duration = 10;
  let warp = new TimeWarp([{ s: 0, speed: 1 }], duration);
  let storyStart = 0;
  const netSim = new NetSim();
  if (show) {
    storyStart = show.storyStart;
    warp = new TimeWarp(show.speed.map((k) => ({ s: k.s - storyStart, speed: k.speed })), show.storyEnd - storyStart);
    duration = warp.realEnd;
    const t0 = storyStart - 1, t1 = show.storyEnd + 1;
    // 選手 → ボール → 観客（観客はボールを目で追うので最後）
    await progress(0.53, '選手の動きを振り付けています', 0.59, 450);
    cast.precompute(t0, t1, (n) => !n.startsWith('crowd'));
    await progress(0.59, 'ボールの軌道を計算しています', 0.8, 1600);
    // ネットの中ではボールが少し減速する
    show.ball.freeHook = (p, v, dt) => {
      if (Math.hypot(p.x, p.z) < 0.24 && p.y < RIM_Y + 0.02 && p.y > RIM_Y - 0.48) v.multiplyScalar(1 - 2.5 * dt);
    };
    show.ball.precompute(t0, t1);
    cast.precompute(t0, t1, (n) => n.startsWith('crowd'));
    netSim.precompute(t0, t1, (t, out) => show.ball.positionAt(t, out), (t, out) => {
      const [tilt, sway] = show.boardShake(t);
      world.hoop.setMotion(tilt, sway, show.rimBend(t));
      return world.hoop.rimWorldMatrix(out);
    });
  } else {
    duration = buildLocomotionTest(cast);
    cast.precompute(-1, duration + 1);
  }
  // 押したときに誰か分かるように、部品に名前を付ける
  for (const m of cast.members) m.model.group.traverse((o) => { o.userData.member = m.actor.name; });
  // 観客のうちわ
  if (show) show.cast.byName.get('crowd0')?.model.attach(1, buildUchiwa());
  const captions = show ? mountCaptions() : null;

  // 得点板の SUN のカードと字幕の色の四角を、主人公チーム（SUN）のユニフォームの黄に合わせる
  world.scoreBoard.setSunColors(SUN_KIT.card[0], SUN_KIT.card[1]);
  captions?.setSunColor(SUN_KIT.color);
  // ダンクに驚いて飛び立つハト
  const birds = show ? new Birds(show.marks.slam + 0.05) : null;
  if (birds) world.scene.add(birds.group);
  const director = show ? new Director(show.cam, warp, storyStart, duration, warp.realAt(show.marks.slam - storyStart)) : null;
  const focusPt = new THREE.Vector3();
  const ballMesh = new THREE.Mesh(
    new THREE.SphereGeometry(BALL_R, 32, 20),
    new THREE.MeshStandardMaterial({ map: ballTexture(), roughness: 0.62 }),
  );
  ballMesh.castShadow = true;
  ballMesh.visible = !!show;
  world.scene.add(ballMesh);
  const bootMs = performance.now() - t0Boot;

  // ================================================================ 画面の大きさと画質
  /** 画質の倍率（遅い環境では自動で下げる） */
  let quality = 1;
  let aspect = 16 / 9;
  function resize() {
    const vv = window.visualViewport;
    const w = Math.round(vv?.width ?? window.innerWidth), h = Math.round(vv?.height ?? window.innerHeight);
    // 描く画素数の上限（パソコン約 2560×1440、指で操作する端末は控えめ）
    const cap = Math.sqrt((touchDevice ? 2.3e6 : 3.7e6) / Math.max(1, w * h));
    const maxDpr = Number(params.get('dpr')) || (touchDevice ? 1.75 : 2);
    const dpr = Math.max(0.6, Math.min(window.devicePixelRatio || 1, maxDpr, cap) * quality);
    pipeline.setSize(w, h, dpr);
    aspect = w / Math.max(1, h);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  window.visualViewport?.addEventListener('resize', resize);
  resize();

  let time = clamp(Number(params.get('t') || 0), 0, duration);
  let paused = params.has('pause');
  let last = performance.now();
  let blurOn = true;

  // ================================================================ 眺めるモード（視点を自由に動かす）
  let mode: ViewMode = 'watch';
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.085;
  controls.minDistance = 1.4;
  controls.maxDistance = 55;
  controls.minPolarAngle = 0.04;
  controls.maxPolarAngle = Math.PI * 0.492;
  controls.screenSpacePanning = false;
  controls.zoomToCursor = true;
  controls.rotateSpeed = 0.65;
  controls.zoomSpeed = 0.9;
  controls.panSpeed = 0.85;
  controls.enabled = !!director && !params.has('free');
  // 鑑賞中に画面をドラッグ・ホイールしたら、そのまま眺めるモードへ
  controls.addEventListener('change', () => {
    if (mode === 'watch' && !flyBack) setMode('explore', true);
  });
  let follow: string | null = null;
  /** ダブルタップで寄る・視点を戻す、のなめらかな動き */
  let glide: { t0: number; dur: number; fromT: THREE.Vector3; toT: THREE.Vector3; fromP: THREE.Vector3; toP: THREE.Vector3 } | null = null;
  /** 眺めるから鑑賞へ戻るときの、なめらかな戻り */
  let flyBack: { t0: number; fromP: THREE.Vector3; fromT: THREE.Vector3; fromFov: number } | null = null;
  const scratchCam = new THREE.PerspectiveCamera(30, 1, 0.25, 260);

  function setMode(m: ViewMode, byDrag = false) {
    if (!director || m === mode) return;
    if (m === 'explore') {
      mode = 'explore';
      flyBack = null;
      // 今の演出カメラの位置と注目点から、そのまま回し始める
      controls.target.copy(director.target);
      post.fade = 0;
      post.flash = 0;
      captions?.hide();
      bar.toast(
        touchDevice
          ? '1本指で回転、2本指で拡大・移動。選手をタップで追いかけ、ダブルタップでその場所へ。'
          : 'ドラッグで回転、ホイールで拡大、右ドラッグで移動。選手を押すと追いかけ、ダブルクリックでその場所へ寄ります。',
        byDrag ? 4200 : 5200,
      );
    } else {
      mode = 'watch';
      setFollow(null);
      glide = null;
      flyBack = { t0: performance.now(), fromP: camera.position.clone(), fromT: controls.target.clone(), fromFov: camera.fov };
    }
  }

  function setFollow(name: string | null) {
    follow = name;
    bar.setFollow(name ? NAMES[name] ?? '観客' : null, () => setFollow(null));
  }

  /** 視点を全体に戻す */
  function resetView() {
    const fit = fitAspect(30, aspect);
    const toT = new THREE.Vector3(0.4, 0.5, 3.2);
    const az = (118 * Math.PI) / 180, el = (38 * Math.PI) / 180, d = 32 * fit.distMul;
    const toP = new THREE.Vector3(toT.x + Math.sin(az) * Math.cos(el) * d, toT.y + Math.sin(el) * d, toT.z + Math.cos(az) * Math.cos(el) * d);
    setFollow(null);
    glide = { t0: performance.now(), dur: 1100, fromT: controls.target.clone(), toT, fromP: camera.position.clone(), toP };
  }

  // 押す・ダブルタップの見分け（ドラッグは視点操作）
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let downAt: { x: number; y: number; t: number } | null = null;
  let lastTap: { x: number; y: number; t: number } | null = null;
  canvas.addEventListener('pointerdown', (e) => { downAt = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  canvas.addEventListener('pointerup', (e) => {
    if (!downAt || mode !== 'explore') return;
    const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y);
    const now = performance.now();
    if (moved > 7 || now - downAt.t > 350) return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const isDouble = lastTap && now - lastTap.t < 380 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 30;
    lastTap = isDouble ? null : { x: e.clientX, y: e.clientY, t: now };
    if (isDouble) {
      // その場所へ寄る
      const hits = ray.intersectObjects([cast.group, world.hoop.group], true);
      let p: THREE.Vector3 | null = hits[0]?.point ?? null;
      if (!p) {
        const g = new THREE.Vector3();
        if (ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), g)) p = g;
      }
      if (!p) return;
      setFollow(null);
      const toT = p.clone();
      toT.y = Math.max(0.3, toT.y);
      const off = camera.position.clone().sub(controls.target);
      const d = clamp(off.length(), 2.4, 7);
      const toP = toT.clone().add(off.setLength(d));
      glide = { t0: now, dur: 700, fromT: controls.target.clone(), toT, fromP: camera.position.clone(), toP };
      return;
    }
    // 選手を押したら追いかける
    const hit = ray.intersectObject(cast.group, true)[0];
    let o: THREE.Object3D | null = hit?.object ?? null;
    while (o && !o.userData.member) o = o.parent;
    const name = o?.userData.member as string | undefined;
    if (name) setFollow(follow === name ? null : name);
  });

  const _v = new THREE.Vector3();
  function updateExplore(dtMs: number) {
    if (glide) {
      const u = clamp((performance.now() - glide.t0) / glide.dur, 0, 1);
      const e = u * u * (3 - 2 * u);
      controls.target.lerpVectors(glide.fromT, glide.toT, e);
      camera.position.lerpVectors(glide.fromP, glide.toP, e);
      if (u >= 1) glide = null;
    }
    if (follow) {
      const m = cast.byName.get(follow);
      if (m) {
        _v.copy(m.pose.waist);
        _v.y += 0.3 * m.actor.scale;
        _v.sub(controls.target).multiplyScalar(Math.min(1, dtMs / 90));
        controls.target.add(_v);
        camera.position.add(_v);
      }
    }
    const fov = fitAspect(34, aspect).fov;
    if (Math.abs(camera.fov - fov) > 1e-3) { camera.fov = fov; camera.updateProjectionMatrix(); }
    controls.update();
    // 注目点は島の中、カメラは地面より上に
    controls.target.x = clamp(controls.target.x, -15, 15);
    controls.target.z = clamp(controls.target.z, -10, 16);
    controls.target.y = clamp(controls.target.y, 0.2, 7);
    if (camera.position.y < 0.18) camera.position.y = 0.18;
    // ピントは注目点（画面の中央）に
    const k = fitAspect(30, aspect).bandMul;
    _v.copy(controls.target).project(camera);
    post.focusY = clamp(_v.y * 0.5 + 0.5, 0.2, 0.8);
    const dist = camera.position.distanceTo(controls.target);
    post.focusHalf = (0.12 + 0.06 * smoothstep(3, 25, dist)) * k;
    post.focusSoft = 0.3 * Math.max(k, 0.5);
    post.blur = blurOn ? 1 : 0;
    post.fade = 0;
    post.flash = 0;
  }

  // ================================================================ 描画
  /** 検証用の固定カメラ（?free のとき。follow があればその選手を追う） */
  const cam = { tx: 0.5, ty: 1.0, tz: 3.6, az: 112, el: 30, dist: 22, fov: 30, follow: '' as string, manual: params.has('free') };
  function setCamera(t: number) {
    const target = new THREE.Vector3(cam.tx, cam.ty, cam.tz);
    if (cam.follow) {
      const m = cast.byName.get(cam.follow);
      if (m) {
        const r = m.actor.rootAt(t);
        target.set(r[0], 1.0, r[1]);
      }
    }
    const az = cam.az * (Math.PI / 180);
    const el = cam.el * (Math.PI / 180);
    if (camera.fov !== cam.fov) { camera.fov = cam.fov; camera.updateProjectionMatrix(); }
    camera.position.set(
      target.x + Math.sin(az) * Math.cos(el) * cam.dist,
      target.y + Math.sin(el) * cam.dist,
      target.z + Math.cos(az) * Math.cos(el) * cam.dist,
    );
    camera.lookAt(target);
  }

  const story = (real: number) => warp.storyAt(real) + storyStart;
  let lastFrameMs = performance.now();
  // 効果音（音のボタンを押すまでは鳴らさない）
  // BGM のキメは、叩き込んでほぼ止まった時間が明ける瞬間に。止まっている間は BGM を引っ込めて、衝撃音を目立たせる
  const sfx = show
    ? ((slamReal: number, kimeReal: number) => new Sfx(buildSfxEvents(show, warp, storyStart), {
      load: bgmBytes, startReal: bgmStartReal(kimeReal), firstSound: BGM.firstSound, gain: BGM.gain,
      duck: { from: slamReal, to: kimeReal, level: BGM.duck },
    }))(warp.realAt(show.marks.slam - storyStart), warp.realAt(show.marks.resume - storyStart))
    : null;
  // ファイルを分けた版は、組み立てている間に BGM も裏で読み始める（始める画面で「音を出して見る」を押したとき、すぐ鳴らせるように）
  if (sfx && bgmIsSeparate) bgmBytes().catch(() => { /* 音をオンにしたときにもう一度試す */ });

  /** 時刻 real の場面（人形・ボール・ゴール・ネット・鳥・木々）を組み立てる。カメラはまだ */
  function updateScene(real: number) {
    const t = story(real);
    world.update(real);
    cast.update(t);
    if (show) {
      show.ball.positionAt(t, ballMesh.position);
      show.ball.quaternionAt(t, ballMesh.quaternion);
      const [tilt, sway] = show.boardShake(t);
      world.hoop.setMotion(tilt, sway, show.rimBend(t));
      world.scoreBoard.setFlip(show.scoreFlip(t));
      birds?.update(t);
      netSim.sample(t, world.hoop.nodes);
      world.hoop.updateNet();
    }
    return t;
  }

  function renderAt(real: number) {
    const t = updateScene(real);
    const nowMs = performance.now();
    const dtMs = nowMs - lastFrameMs;
    lastFrameMs = nowMs;
    if (!director || cam.manual) {
      setCamera(t);
      post.fade = 0;
      post.flash = 0;
    } else if (mode === 'explore') {
      updateExplore(dtMs);
    } else {
      show!.ball.positionAt(t, focusPt);
      if (flyBack) {
        // 眺めていた視点から、演出カメラへなめらかに戻る
        scratchCam.aspect = aspect;
        director.apply(real, scratchCam, post, focusPt, aspect);
        const u = clamp((nowMs - flyBack.t0) / 1300, 0, 1);
        const e = u * u * (3 - 2 * u);
        camera.position.lerpVectors(flyBack.fromP, scratchCam.position, e);
        _v.lerpVectors(flyBack.fromT, director.target, e);
        camera.lookAt(_v);
        camera.fov = flyBack.fromFov + (scratchCam.fov - flyBack.fromFov) * e;
        camera.updateProjectionMatrix();
        post.fade *= e;
        if (u >= 1) flyBack = null;
      } else {
        director.apply(real, camera, post, focusPt, aspect);
      }
      controls.target.copy(director.target);
      captions?.update(real, duration, warp.realAt(show!.marks.flip - storyStart));
    }
    pipeline.render(world.scene, camera, post, real);
  }

  // 遅い状態が続いたら解像度を少し下げる（裏に回って間引かれている時は数えない）
  let slowAcc = 0, slowN = 0;
  function adapt(rawDt: number) {
    if (rawDt > 0.1 || paused) return;
    slowAcc += rawDt;
    slowN++;
    if (slowN < 90) return;
    const avg = slowAcc / slowN;
    slowAcc = 0; slowN = 0;
    if (avg > 1 / 38 && quality > 0.6) { quality = Math.max(0.6, quality - 0.15); resize(); }
  }

  // 1秒ごとの平均フレーム数（検証用）
  let fpsCount = 0, fpsTime = performance.now(), fps = 0;
  function countFps(now: number) {
    fpsCount++;
    if (now - fpsTime > 1000) { fps = (fpsCount * 1000) / (now - fpsTime); fpsCount = 0; fpsTime = now; }
  }

  // ================================================================ 操作バーとクレジット
  let pausedBefore = false;
  const credits = mountCredits(
    () => { pausedBefore = paused; paused = true; },
    () => { paused = pausedBefore; last = performance.now(); },
    { button: !director },
  );
  const events = show ? show.events.map((e) => ({ real: +warp.realAt(e.s - storyStart).toFixed(2), label: e.label, weight: e.weight })) : [];
  const bar = mountBar({
    duration,
    events,
    getTime: () => time,
    isPaused: () => paused,
    setPaused: (p) => { paused = p; last = performance.now(); },
    seek: (r) => { time = clamp(r, 0, duration - 0.001); },
    getMode: () => mode,
    setMode: (m) => setMode(m),
    getBlur: () => blurOn,
    setBlur: (on) => { blurOn = on; },
    resetView: () => { if (mode === 'explore') resetView(); },
    getSound: () => !!sfx?.enabled,
    setSound: (on) => sfx?.setEnabled(on),
    hasSound: !!sfx,
    openHelp: () => credits.show(),
    isModalOpen: () => credits.isOpen(),
  });
  if (!director) document.getElementById('bar')?.remove();

  // 確認用：?sfx で、効果音を 1 つずつ鳴らして試せる小さな画面を出す
  if (sfx && params.has('sfx')) {
    const names: [SfxName, string][] = [
      ['bounce', 'ドリブル'], ['scuff', 'ザッ（擦れ）'], ['step', '足音'], ['catch', '受ける'], ['rim', 'リング（外れ）'], ['swish', 'ネット'],
      ['whoosh', '振り下ろし'], ['slam', 'ダンク'], ['boing', 'ビヨン'], ['thud', 'ドスン'], ['clap', 'ハイタッチ'], ['flip', '得点板'],
      ['flap', 'ハト'], ['ooh', 'おおー'],
    ];
    const panel = document.createElement('div');
    panel.style.cssText = 'position:fixed;left:12px;top:12px;z-index:40;display:flex;flex-wrap:wrap;gap:6px;max-width:360px;padding:10px;border-radius:12px;background:rgba(250,244,232,.9);font:13px system-ui,sans-serif';
    for (const [n, label] of names) {
      const b = document.createElement('button');
      b.textContent = label;
      b.style.cssText = 'padding:6px 10px;border-radius:14px;border:1px solid #c9b79c;background:#fff;cursor:pointer';
      b.addEventListener('click', async () => {
        if (!sfx.enabled) sfx.setEnabled(true);
        await sfx.ready;
        sfx.play({ real: 0, name: n, gain: 1, rate: 1, wet: 0.15 });
      });
      panel.appendChild(b);
    }
    document.body.appendChild(panel);
  }

  // 始める画面（下の「始める画面」）を出すか。時刻や一時停止を指定して開いたとき（確認・撮影用）は出さない
  const useGate = !!director && !!sfx && !['t', 'pause', 'record', 'free'].some((k) => params.has(k));
  // 縦長の画面で鑑賞しているときは、横向きのおすすめを一度だけ出す（始める画面があるときは、始めてから）
  const portraitHint = () => {
    if (director && aspect < 0.9) setTimeout(() => bar.toast('横向きにすると、模型を大きく見られます。', 4000), 1600);
  };
  if (!useGate) portraitHint();

  // ---------------------------------------------------------------- 始める画面の背景
  // 試合が始まる前の瞬間で時間を止め、カメラだけが俯瞰でコートの周りをゆっくり回る（「止まった時間の中を回れる」作品だと、見ただけで伝わるように）
  /** 始める画面を出している間（t0：出した時刻、leave：押して紙の色へ消えていく途中ならその時刻） */
  let title: { t0: number; leave: number } | null = null;
  /** 止める時刻（実際の時間）：チェックの少し前、選手が位置に着いた所 */
  const TITLE_REAL = 4.0;
  /** カメラの距離と画角を借りる時刻（本編の始まりの全景） */
  const TITLE_VIEW_REAL = 1.0;
  /** 1 秒に回る角度（ラジアン）。約 60 秒で 1 周 */
  const TITLE_SPIN = (Math.PI * 2) / 60;
  function renderTitle(nowMs: number) {
    const real = TITLE_REAL;
    const t = updateScene(real);
    show!.ball.positionAt(t, focusPt);
    // 画面の縦横に合った距離と画角は、本編の始まりの演出カメラ（全景）から借りる
    director!.apply(TITLE_VIEW_REAL, camera, post, focusPt, aspect);
    const T0 = _v.copy(director!.target);
    const d0 = camera.position.distanceTo(T0);
    const az0 = Math.atan2(camera.position.x - T0.x, camera.position.z - T0.z);
    const el0 = Math.asin((camera.position.y - T0.y) / d0);
    const az = az0 - ((nowMs - title!.t0) / 1000) * TITLE_SPIN;
    const el = Math.max(el0, 0.72);
    const dist = d0 * 1.12;
    camera.position.set(T0.x + Math.sin(az) * Math.cos(el) * dist, T0.y + Math.sin(el) * dist, T0.z + Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(T0);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    post.flash = 0;
    post.focusY = 0.5;
    // 押した後は、紙の色へ消えていく（その後、本編が紙の色からいつも通り始まる）
    post.fade = title!.leave ? clamp((nowMs - title!.leave) / 350, 0, 1) : 0;
    pipeline.render(world.scene, camera, post, real);
  }

  /** 紹介動画の撮影中は、ふだんの描画を止める */
  let recording = false;
  function frame(now: number) {
    if (recording) { last = now; requestAnimationFrame(frame); return; }
    if (title) {
      last = now;
      renderTitle(now);
      if (title.leave && now - title.leave >= 350) {
        // 紙の色になったら、本編を最初から始める
        title = null;
        time = 0;
        paused = false;
        last = performance.now();
        const barEl = document.getElementById('bar');
        if (barEl) barEl.style.visibility = '';
        portraitHint();
      }
      countFps(now);
      requestAnimationFrame(frame);
      return;
    }
    const rawDt = (now - last) / 1000;
    const dt = Math.min(0.1, rawDt);
    last = now;
    adapt(rawDt);
    if (!paused) {
      time += dt;
      if (time > duration) time -= duration;
    }
    renderAt(time);
    if (sfx && show) {
      sfx.update({ time, playing: !paused, fade: post.fade, camera });
    }
    bar.update();
    countFps(now);
    requestAnimationFrame(frame);
  }
  // 最初の 1 コマの前に、光と影（描画の部品）の準備を先に済ませる（スマホではここに少し時間がかかる）
  await progress(0.8, '光と影を準備しています', 0.99, 1600);
  try { await pipeline.renderer.compileAsync(world.scene, camera); } catch { /* 先に準備できない環境は、最初のコマで準備する */ }
  renderAt(time);
  await progress(1, 'できあがり');
  bootPhases.push([bootLabel, 0]);
  const readyMs = performance.now() - t0Boot;
  requestAnimationFrame(frame);

  const loading = document.getElementById('loading');
  if (loading) {
    loading.style.opacity = '0';
    setTimeout(() => loading.remove(), 900);
  }

  // 始める画面：BGM込みの作品なので、最初に「音を出して見る／音なしで見る」を選んでもらう。
  // ブラウザは、一度も押していないページでは音を出せないため、この1回の操作で音を出せるようにする。
  // 時刻や一時停止を指定して開いたとき（確認・撮影用）は出さない
  if (useGate) {
    paused = true;
    time = 0;
    title = { t0: performance.now(), leave: 0 };
    captions?.hide();
    const barEl = document.getElementById('bar');
    if (barEl) barEl.style.visibility = 'hidden';
    const gate = document.createElement('div');
    gate.id = 'gate';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-label', '始め方を選ぶ');
    gate.innerHTML = `
      <div class="g">
        <div class="g-title">夏の3on3</div>
        <div class="g-sub">ミニチュアジオラマ</div>
        <button type="button" class="g-play">🔊 音を出して見る</button>
        <button type="button" class="g-mute">音なしで見る</button>
      </div>`;
    document.body.appendChild(gate);
    const go = (withSound: boolean) => {
      if (!title || title.leave) return;
      // 音のオンは、押した操作の中で呼ぶ（そうしないとブラウザが音を出させない）
      if (withSound) sfx!.setEnabled(true);
      // 背景が紙の色へ消えてから、本編を最初から始める（frame の中）
      title.leave = performance.now();
      gate.style.opacity = '0';
      gate.style.pointerEvents = 'none';
      setTimeout(() => gate.remove(), 800);
    };
    const playBtn = gate.querySelector('.g-play') as HTMLButtonElement;
    playBtn.addEventListener('click', () => go(true));
    (gate.querySelector('.g-mute') as HTMLButtonElement).addEventListener('click', () => go(false));
    playBtn.focus({ preventScroll: true });
  }

  // ================================================================ 検証用
  /** いくつもの時刻を並べた1枚の絵（連続コマ）を重ねて表示 */
  function strip(times: number[], cols = 4, crop = 1) {
    const W = canvas.width, H = canvas.height;
    const cw = Math.round(W * crop), ch = Math.round(H * crop);
    const rows = Math.ceil(times.length / cols);
    const out = document.createElement('canvas');
    out.width = cw * cols;
    out.height = ch * rows;
    const g = out.getContext('2d')!;
    times.forEach((t, i) => {
      renderAt(t);
      g.drawImage(canvas, (W - cw) / 2, (H - ch) / 2, cw, ch, (i % cols) * cw, Math.floor(i / cols) * ch, cw, ch);
      g.fillStyle = 'rgba(0,0,0,0.6)';
      g.fillRect((i % cols) * cw, Math.floor(i / cols) * ch, 64, 20);
      g.fillStyle = '#fff';
      g.font = '14px monospace';
      g.fillText(t.toFixed(2), (i % cols) * cw + 4, Math.floor(i / cols) * ch + 15);
    });
    let el = document.getElementById('strip') as HTMLImageElement | null;
    if (!el) {
      el = document.createElement('img');
      el.id = 'strip';
      el.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:#222;z-index:50';
      el.onclick = () => el!.remove();
      document.body.appendChild(el);
    }
    el.src = out.toDataURL('image/jpeg', 0.9);
    return `${times.length} frames`;
  }

  /** 選手の重なり・手とボールの離れ・大きすぎる加速度を調べる */
  function check() {
    if (!show) return 'no show';
    const players = cast.members.filter((m) => !m.actor.name.startsWith('crowd'));
    const close: string[] = [];
    for (let t = show.storyStart; t < show.storyEnd; t += 0.05) {
      for (let i = 0; i < players.length; i++) for (let j = i + 1; j < players.length; j++) {
        const a = players[i].actor.rootAt(t), b = players[j].actor.rootAt(t);
        const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (d < 0.55) close.push(t.toFixed(2) + ' ' + players[i].actor.name + '-' + players[j].actor.name + ' ' + d.toFixed(2));
      }
    }
    const gaps: string[] = [];
    for (let t = show.storyStart; t < show.storyEnd; t += 0.02) {
      const owner = show.ball.ownerAt(t);
      if (!owner) continue;
      const m = cast.byName.get(owner)!;
      m.actor.solve(t, m.pose);
      // ボールに付くはずの手（重み1）が、IK で目標に届いているか
      const f = m.actor.frame(t);
      for (const k of [0, 1]) {
        const ht = { w: 0, wrist: new THREE.Vector3(), palm: new THREE.Vector3(), fingers: new THREE.Vector3(), pole: new THREE.Vector3() };
        const w = show.ball.handTarget(owner, k, t, f, ht);
        if (w < 0.95) continue;
        const d = m.pose.wrist[k].distanceTo(ht.wrist);
        if (d > 0.04) gaps.push(t.toFixed(2) + ' ' + owner + (k ? ' R ' : ' L ') + d.toFixed(2));
      }
    }
    // 加減速が大きすぎる区間（m/s²）
    const accel: string[] = [];
    for (const m of players) {
      let worst = 0, wt = 0, inBad = false;
      for (let t = show.storyStart; t < show.storyEnd; t += 0.02) {
        const a = m.actor.path.eval(t - 0.03, [0, 0, 0, 0]), b = m.actor.path.eval(t + 0.03, [0, 0, 0, 0]);
        const acc = Math.hypot(b[2] - a[2], b[3] - a[3]) / 0.06;
        if (acc > 9) { inBad = true; if (acc > worst) { worst = acc; wt = t; } }
        else if (inBad) { accel.push(m.actor.name + ' ' + wt.toFixed(2) + ' ' + worst.toFixed(1)); inBad = false; worst = 0; }
      }
    }
    return { close: close.slice(0, 60), closeCount: close.length, gaps: gaps.slice(0, 40), gapCount: gaps.length, accel };
  }

  // ================================================================ 紹介動画の撮影
  // 普通に再生 → 叩き込んだ瞬間で時間を止め、カメラがぐるっと回り込んでリングの裏から覗く → また動き出す。
  // 動きは全部計算なので、1 コマずつ描いて書き出す（端末の速さに関係なく、なめらかな動画になる）。
  // 受け取り役（node scripts/record.mjs）へ JPEG と WAV を送り、最後に MP4 にまとめてもらう
  const clipPlan = () => {
    const M = show!.marks;
    const R = (s: number) => warp.realAt(s - storyStart);
    const freeze = R(M.slam) + 0.035;
    return {
      start: R(M.hesi) - 0.6,
      freeze,
      /** 止めている時間（秒）：最初のため 0.5 秒 → 回り込み → 最後のため */
      hold: 9.0, holdIn: 0.5, holdOut: 0.6,
      end: R(M.five) + 1.0,
      slam: R(M.slam),
    };
  };
  /** 映像の時刻 v → 実際の時刻（止めている間は freeze のまま）と、回り込みの進み具合 0〜1（止めていないときは -1） */
  function clipAt(v: number, P: ReturnType<typeof clipPlan>) {
    const a = P.freeze - P.start;
    if (v < a) return { real: P.start + v, orbit: -1 };
    if (v < a + P.hold) {
      const u = (v - a - P.holdIn) / (P.hold - P.holdIn - P.holdOut);
      return { real: P.freeze, orbit: clamp(u, 0, 1) };
    }
    return { real: P.freeze + (v - a - P.hold), orbit: -1 };
  }
  const clipLength = (P: ReturnType<typeof clipPlan>) => (P.freeze - P.start) + P.hold + (P.end - P.freeze);
  /** 回り込みのカメラ。止めた瞬間の演出カメラから始まり、ゴールの手前を回って、低い位置から板の下をくぐるように
   *  リングの裏へ（叩き込む顔とリングを下から覗く）、そして元の位置へ戻る */
  const orbitFrom = { pos: new THREE.Vector3(), target: new THREE.Vector3(), fov: 30 };
  function orbitCamera(e: number) {
    const T0 = orbitFrom.target, P0 = orbitFrom.pos;
    const d0 = P0.distanceTo(T0);
    const az0 = Math.atan2(P0.x - T0.x, P0.z - T0.z);
    const el0 = Math.asin((P0.y - T0.y) / d0);
    // なめらかに動き出して、なめらかに止まる。板の下から叩き込む顔を見上げる所（道のりの 7 割手前）でゆっくりにし、
    // その後の #9 の頭の後ろを通る所は早めに抜ける
    const s = orbitEase(e);
    const az = az0 - s * Math.PI * 2;
    // 真後ろ（板の裏）に近いほど、近く・低く・少し広角に（始まりと終わりは、止めた瞬間の演出カメラとぴったり同じ）
    const b = (x: number) => Math.pow(Math.max(0, -Math.cos(x)), 2);
    const back = Math.max(0, (b(az) - b(az0)) / (1 - b(az0)));
    const dist = d0 + (2.1 - d0) * back;
    const lift = Math.sin(Math.PI * s) * 0.14 * (1 - back);
    const el = el0 + lift - back * (0.3 + el0);
    const target = _v.copy(T0);
    target.y += back * 0.22;
    camera.position.set(
      target.x + Math.sin(az) * Math.cos(el) * dist,
      target.y + Math.sin(el) * dist,
      target.z + Math.cos(az) * Math.cos(el) * dist,
    );
    camera.lookAt(target);
    camera.fov = orbitFrom.fov + 10 * back;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    return target;
  }
  /** 回り込みの時間の進み（0〜1）→ 道のりの進み（0〜1）。区切りの点を、なめらかで後戻りしない曲線でつなぐ */
  const ORBIT_KEYS: [number, number][] = [[0, 0], [0.45, 0.64], [0.66, 0.7], [1, 1]];
  function orbitEase(e: number) {
    const K = ORBIT_KEYS;
    const n = K.length;
    const m = K.map((_, i) => {
      if (i === 0 || i === n - 1) return 0;
      const d0 = (K[i][1] - K[i - 1][1]) / (K[i][0] - K[i - 1][0]);
      const d1 = (K[i + 1][1] - K[i][1]) / (K[i + 1][0] - K[i][0]);
      return d0 * d1 <= 0 ? 0 : (2 * d0 * d1) / (d0 + d1);
    });
    let i = 0;
    while (i < n - 2 && e > K[i + 1][0]) i++;
    const h = K[i + 1][0] - K[i][0];
    const u = clamp((e - K[i][0]) / h, 0, 1);
    const u2 = u * u, u3 = u2 * u;
    return (2 * u3 - 3 * u2 + 1) * K[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * K[i + 1][1] + (u3 - u2) * h * m[i + 1];
  }
  /** 映像の時刻 v の 1 コマを描く */
  function renderClipFrame(v: number, P: ReturnType<typeof clipPlan>) {
    const { real, orbit } = clipAt(v, P);
    updateScene(real);
    show!.ball.positionAt(story(real), focusPt);
    director!.apply(real, camera, post, focusPt, aspect);
    if (orbit >= 0) {
      orbitFrom.pos.copy(camera.position);
      orbitFrom.target.copy(director!.target);
      orbitFrom.fov = camera.fov;
      const tg = orbitCamera(orbit);
      // ピントは注目点（画面の中央）に
      _v2.copy(tg).project(camera);
      post.focusY = clamp(_v2.y * 0.5 + 0.5, 0.3, 0.7);
    }
    // 閃光は映像の時間で消える（止めている間に消え、動き出しても戻らない）
    const a = P.freeze - P.start;
    const sinceSlam = v < a ? (P.start + v) - P.slam : (P.freeze - P.slam) + (v - a);
    post.flash = sinceSlam > 0 ? 0.24 * Math.exp(-sinceSlam * 9) : 0;
    // 最初と最後は紙の色からふわっと
    const len = clipLength(P);
    post.fade = Math.max(1 - smoothstep(0, 0.5, v), smoothstep(len - 0.9, len, v));
    pipeline.render(world.scene, camera, post, real);
  }
  const _v2 = new THREE.Vector3();
  /** 撮影する。test を渡すと、その映像の時刻だけ描いて並べて表示する（確かめ用） */
  async function recordClip(opt: { fps?: number; width?: number; height?: number; server?: string; test?: number[]; name?: string; quality?: number; audioOnly?: boolean } = {}) {
    if (!show || !director) throw new Error('鑑賞用の台本がありません');
    const fps = opt.fps ?? 60, W = opt.width ?? 1920, H = opt.height ?? 1080;
    const server = opt.server ?? 'http://127.0.0.1:5180';
    const P = clipPlan();
    const len = clipLength(P);
    recording = true;
    const prevAspect = aspect;
    aspect = W / H;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    pipeline.setSize(W, H, 1);
    try {
      if (opt.test) {
        const out = document.createElement('canvas');
        const cw = Math.round(W / 2), ch = Math.round(H / 2), cols = 2;
        out.width = cw * cols;
        out.height = ch * Math.ceil(opt.test.length / cols);
        const g = out.getContext('2d')!;
        opt.test.forEach((v, i) => {
          renderClipFrame(v, P);
          g.drawImage(canvas, (i % cols) * cw, Math.floor(i / cols) * ch, cw, ch);
          g.fillStyle = 'rgba(0,0,0,0.6)';
          g.fillRect((i % cols) * cw, Math.floor(i / cols) * ch, 70, 22);
          g.fillStyle = '#fff';
          g.font = '15px monospace';
          g.fillText(v.toFixed(2), (i % cols) * cw + 5, Math.floor(i / cols) * ch + 16);
        });
        let el = document.getElementById('strip') as HTMLImageElement | null;
        if (!el) {
          el = document.createElement('img');
          el.id = 'strip';
          el.style.cssText = 'position:fixed;left:0;top:0;width:100vw;z-index:99;background:#000';
          document.body.appendChild(el);
        }
        el.src = out.toDataURL('image/jpeg', 0.85);
        // 受け取り役が動いていれば、確かめ用に保存してもらう
        const blob = await new Promise<Blob>((res) => out.toBlob((b) => res(b!), 'image/jpeg', 0.9));
        await fetch(`${server}/test`, { method: 'POST', body: blob }).catch(() => undefined);
        return { len, plan: P };
      }
      const n = Math.ceil(len * fps);
      if (!opt.audioOnly) await fetch(`${server}/start`, { method: 'POST' });
      for (let i = 0; !opt.audioOnly && i < n; i++) {
        renderClipFrame(i / fps, P);
        const blob = await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), 'image/jpeg', opt.quality ?? 0.95));
        await fetch(`${server}/frame/${i}`, { method: 'POST', body: blob });
      }
      // 音：映像の区切りに合わせて、効果音と BGM を並べて書き出す
      if (sfx) {
        const a = P.freeze - P.start;
        const segs = [{ v0: 0, r0: P.start, r1: P.freeze }, { v0: a + P.hold, r0: P.freeze, r1: P.end }];
        const camAt = (r: number) => {
          scratchCam.aspect = aspect;
          director.apply(r, scratchCam, { ...post }, focusPt, aspect);
          return scratchCam;
        };
        // 止めた時間が明ける瞬間（BGM のキメ）へ向けて、3.2 秒かけて高まる音
        const kimeV = a + P.hold + (warp.realAt(show.marks.resume - storyStart) - P.freeze);
        const wav = await sfx.renderClip(segs, len, camAt, { end: kimeV, len: 3.2 });
        await fetch(`${server}/audio`, { method: 'POST', body: wav });
      }
      const res = await fetch(`${server}/done?fps=${fps}&name=${encodeURIComponent(opt.name ?? 'summer-3on3-intro')}`, { method: 'POST' });
      return { len, frames: n, file: await res.text() };
    } finally {
      aspect = prevAspect;
      recording = false;
      resize();
    }
  }

  (window as any).__demo = {
    check,
    fps: () => fps,
    bootMs: () => Math.round(bootMs),
    /** 読み込みの区切りごとにかかった時間（ミリ秒）と、見られるようになるまでの時間 */
    bootPhases: () => ({ phases: bootPhases, readyMs: Math.round(readyMs) }),
    /** 主な出来事を、1周の何秒目か（実際の時間）で返す */
    events: () => events,
    duration: () => duration,
    /** n 枚を続けて描き、1枚あたりの時間（ms）を返す（GPU の完了まで待つ） */
    bench(n = 30) {
      const gl = pipeline.renderer.getContext();
      const px = new Uint8Array(4);
      const t0 = performance.now();
      for (let i = 0; i < n; i++) {
        renderAt((i / n) * duration);
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      }
      const ms = (performance.now() - t0) / n;
      return { msPerFrame: +ms.toFixed(2), size: [canvas.width, canvas.height] };
    },
    seek(t: number) { time = t; },
    /** 物語の時刻へ */
    seekStory(s: number) { time = warp.realAt(s - storyStart); },
    story() { return story(time); },
    pause() { paused = true; },
    play() { paused = false; },
    mode: () => mode,
    setMode,
    setFollow,
    resetView,
    /** 効果音：一覧（実際の時刻・名前）、1 つ鳴らす、音ごとの大きさ */
    sfxEvents: () => sfx?.eventList.map((e) => [+e.real.toFixed(2), e.name, +e.gain.toFixed(2), +e.rate.toFixed(2)]),
    sfxPlay: (name: SfxName) => sfx?.play({ real: 0, name, gain: 1, rate: 1, wet: 0.15 }),
    sfxStats: () => sfx?.stats(),
    sfxEngine: sfx,
    strip,
    recordClip,
    clearStrip() { document.getElementById('strip')?.remove(); },
    post,
    cam,
    camera,
    controls,
    world,
    cast,
    show,
    warp,
    pipeline,
    get time() { return time; },
  };
  if (__DEV__) console.log(`dev build（準備 ${Math.round(bootMs)}ms）`);
}

start();
