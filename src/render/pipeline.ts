// 描画パイプライン：シーン → 輪郭・縁光・接地の陰り → ティルトシフト・ブルーム・色調整 → 画面
// Pixel Plays の「深度バッファから輪郭を作る」「影は青紫・光は暖色」という考え方を、
// 高解像度の WebGL の後処理として作り直したもの（コードは独自）。
import * as THREE from 'three';

export interface PostParams {
  /** ピントの帯の中心（画面の下0〜上1） */
  focusY: number;
  /** ピントが完全に合う帯の半分の高さ（画面比） */
  focusHalf: number;
  /** ぼけが最大になるまでの幅 */
  focusSoft: number;
  /** ぼけの強さ 0〜1 */
  blur: number;
  /** 奥行きによるぼけ（カメラからの距離 m） */
  farStart: number;
  farEnd: number;
  exposure: number;
  outline: number;
  ao: number;
  bloom: number;
  saturation: number;
  vignette: number;
  /** 白い閃光 0〜1 */
  flash: number;
  /** 紙の色へのフェード 0〜1 */
  fade: number;
}

export const defaultPost = (): PostParams => ({
  focusY: 0.5,
  focusHalf: 0.12,
  focusSoft: 0.3,
  blur: 1,
  farStart: 40,
  farEnd: 70,
  exposure: 1.0,
  outline: 1,
  ao: 1,
  bloom: 0.25,
  saturation: 1.12,
  vignette: 0.35,
  flash: 0,
  fade: 0,
});

const VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

const DEPTH_FN = /* glsl */ `
uniform sampler2D tDepth;
uniform float cameraNear;
uniform float cameraFar;
float viewDist(vec2 uv) {
  float d = texture2D(tDepth, uv).x;
  return (cameraNear * cameraFar) / ((cameraFar - cameraNear) * d - cameraFar) * -1.0;
}
`;

// 輪郭・縁光・接地の陰り
const EDGE_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tColor;
uniform vec2 texel;
uniform float thickness;
uniform float outline;
uniform float aoStrength;
uniform vec2 lightDir2;
uniform float focalPx;
${DEPTH_FN}

void main() {
  vec3 col = texture2D(tColor, vUv).rgb;
  float zc = viewDist(vUv);
  if (zc > cameraFar * 0.98) { gl_FragColor = vec4(col, 1.0); return; }

  // 1/z は平面の上で画面に対して線形。2階差分が0なら平面、負なら手前側の輪郭。
  vec2 o = texel * thickness;
  float c = 1.0 / zc;
  float l = 1.0 / viewDist(vUv - vec2(o.x, 0.0));
  float r = 1.0 / viewDist(vUv + vec2(o.x, 0.0));
  float u = 1.0 / viewDist(vUv + vec2(0.0, o.y));
  float d = 1.0 / viewDist(vUv - vec2(0.0, o.y));
  float lap = -((l + r - 2.0 * c) + (u + d - 2.0 * c)) / c;
  float edge = smoothstep(0.03, 0.10, lap);

  // 奥側がどちらにあるか（光の来る左上なら縁光、それ以外は暗い縁）
  vec2 g = vec2(r - l, u - d);
  float gl = length(g);
  vec2 farDir = gl > 1e-6 ? -g / gl : vec2(0.0);
  float lit = smoothstep(0.15, 0.75, dot(farDir, lightDir2));
  vec3 inkTint = vec3(0.42, 0.40, 0.56);
  vec3 dark = col * inkTint;
  vec3 rim = col * 1.18 + vec3(0.10, 0.075, 0.03) * (0.4 + dot(col, vec3(0.33)));
  col = mix(col, mix(dark, rim, lit * 0.85), edge * outline);

  // 接地の陰り：対になる2点が平面の予測より手前にあれば、近くに物がある
  float ao = 0.0;
  float radiusM = 0.32;
  float rp = clamp(radiusM * focalPx / zc, 2.0, 48.0);
  for (int i = 0; i < 6; i++) {
    float a = float(i) * 0.5235988 + 0.26;
    vec2 dir = vec2(cos(a), sin(a));
    for (int k = 1; k <= 2; k++) {
      float rr = rp * (float(k) * 0.5);
      vec2 dv = dir * rr * texel;
      float z1 = viewDist(vUv + dv);
      float z2 = viewDist(vUv - dv);
      float dz = (zc - z1) + (zc - z2);
      float near = max(zc - z1, zc - z2);
      float w = smoothstep(0.02, 0.16, dz) * (1.0 - smoothstep(0.7, 1.6, near));
      ao += w;
    }
  }
  ao = clamp(ao / 12.0, 0.0, 1.0);
  col *= mix(vec3(1.0), vec3(0.62, 0.60, 0.74), ao * aoStrength);

  gl_FragColor = vec4(col, 1.0);
}`;

// 縮小（4点の平均）
const DOWN_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 srcTexel;
void main() {
  vec3 s = texture2D(tSrc, vUv + srcTexel * vec2(-0.5, -0.5)).rgb
         + texture2D(tSrc, vUv + srcTexel * vec2( 0.5, -0.5)).rgb
         + texture2D(tSrc, vUv + srcTexel * vec2(-0.5,  0.5)).rgb
         + texture2D(tSrc, vUv + srcTexel * vec2( 0.5,  0.5)).rgb;
  gl_FragColor = vec4(s * 0.25, 1.0);
}`;

// 9タップのガウスぼかし（線形補間で実質17タップ）
const BLUR_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tSrc;
uniform vec2 dir;
void main() {
  vec3 s = texture2D(tSrc, vUv).rgb * 0.1964825501511404;
  s += texture2D(tSrc, vUv + dir * 1.411764705882353).rgb * 0.2969069646728344;
  s += texture2D(tSrc, vUv - dir * 1.411764705882353).rgb * 0.2969069646728344;
  s += texture2D(tSrc, vUv + dir * 3.2941176470588234).rgb * 0.09447039785044732;
  s += texture2D(tSrc, vUv - dir * 3.2941176470588234).rgb * 0.09447039785044732;
  s += texture2D(tSrc, vUv + dir * 5.176470588235294).rgb * 0.010381362401148057;
  s += texture2D(tSrc, vUv - dir * 5.176470588235294).rgb * 0.010381362401148057;
  gl_FragColor = vec4(s, 1.0);
}`;

const COMPOSITE_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D tSharp;
uniform sampler2D tBlur1;
uniform sampler2D tBlur2;
uniform float focusY, focusHalf, focusSoft, blurAmt, farStart, farEnd;
uniform float exposure, bloom, saturation, vignette, flash, fade, aspect, time;
uniform vec3 paper;
${DEPTH_FN}

vec3 acesFilm(vec3 x) {
  // Narkowicz の近似
  x *= 0.6;
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  float z = viewDist(vUv);
  float cocY = smoothstep(focusHalf, focusHalf + focusSoft, abs(vUv.y - focusY));
  float cocZ = smoothstep(farStart, farEnd, z);
  float coc = clamp(max(cocY, cocZ) * blurAmt, 0.0, 1.0);

  vec3 sharp = texture2D(tSharp, vUv).rgb;
  vec3 b1 = texture2D(tBlur1, vUv).rgb;
  vec3 b2 = texture2D(tBlur2, vUv).rgb;
  vec3 col = mix(sharp, b1, smoothstep(0.0, 0.45, coc));
  col = mix(col, b2, smoothstep(0.4, 1.0, coc));

  // 夏の光のにじみ（明るい所だけ）
  col += max(b2 - vec3(1.1), vec3(0.0)) * bloom;

  col *= exposure;
  col = acesFilm(col);

  // 影は青紫へ、光は暖色へ（色相をずらした階調）
  float L = dot(col, vec3(0.2126, 0.7152, 0.0722));
  vec3 shadowTint = vec3(0.86, 0.86, 1.10);
  vec3 lightTint = vec3(1.06, 1.01, 0.90);
  col = mix(col, col * shadowTint, (1.0 - smoothstep(0.0, 0.45, L)) * 0.8);
  col = mix(col, col * lightTint, smoothstep(0.45, 1.0, L) * 0.7);
  L = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(L), col, saturation);

  // 周辺減光（少し暖かい暗さ）
  vec2 q = (vUv - 0.5) * vec2(aspect, 1.0);
  float vig = smoothstep(0.35, 1.05, length(q) * 1.15);
  col *= mix(vec3(1.0), vec3(0.78, 0.72, 0.70), vig * vignette);

  col = mix(col, vec3(1.0, 0.98, 0.93), flash);
  col = toSRGB(col);
  col = mix(col, paper, fade);
  col += (hash(vUv * 1000.0 + time) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}`;

export class Pipeline {
  readonly renderer: THREE.WebGLRenderer;
  private sceneRT: THREE.WebGLRenderTarget;
  private edgeRT: THREE.WebGLRenderTarget;
  private halfA: THREE.WebGLRenderTarget;
  private halfB: THREE.WebGLRenderTarget;
  private quarterA: THREE.WebGLRenderTarget;
  private quarterB: THREE.WebGLRenderTarget;
  private quad: THREE.Mesh;
  private quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private quadScene = new THREE.Scene();
  private edgeMat: THREE.ShaderMaterial;
  private downMat: THREE.ShaderMaterial;
  private blurMat: THREE.ShaderMaterial;
  private compMat: THREE.ShaderMaterial;
  width = 1;
  height = 1;
  pixelRatio = 1;
  /** 紙の色（sRGB の 0〜1） */
  paper = new THREE.Vector3(0xef / 255, 0xe6 / 255, 0xd6 / 255);

  constructor(canvas: HTMLCanvasElement) {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.autoClear = true;
    this.renderer = renderer;

    const mk = (samples = 0, depth = false) => {
      const rt = new THREE.WebGLRenderTarget(4, 4, {
        type: THREE.HalfFloatType,
        samples,
        depthBuffer: depth,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
      });
      if (depth) {
        rt.depthTexture = new THREE.DepthTexture(4, 4);
        rt.depthTexture.type = THREE.UnsignedIntType;
      }
      return rt;
    };
    this.sceneRT = mk(4, true);
    this.edgeRT = mk();
    this.halfA = mk();
    this.halfB = mk();
    this.quarterA = mk();
    this.quarterB = mk();

    const depthUniforms = () => ({
      tDepth: { value: this.sceneRT.depthTexture },
      cameraNear: { value: 0.1 },
      cameraFar: { value: 200 },
    });
    this.edgeMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: EDGE_FRAG,
      uniforms: {
        tColor: { value: this.sceneRT.texture },
        texel: { value: new THREE.Vector2() },
        thickness: { value: 1 },
        outline: { value: 1 },
        aoStrength: { value: 1 },
        lightDir2: { value: new THREE.Vector2(-0.7, 0.7).normalize() },
        focalPx: { value: 1000 },
        ...depthUniforms(),
      },
      depthTest: false,
      depthWrite: false,
    });
    this.downMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: DOWN_FRAG,
      uniforms: { tSrc: { value: null }, srcTexel: { value: new THREE.Vector2() } },
      depthTest: false,
      depthWrite: false,
    });
    this.blurMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: BLUR_FRAG,
      uniforms: { tSrc: { value: null }, dir: { value: new THREE.Vector2() } },
      depthTest: false,
      depthWrite: false,
    });
    this.compMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: COMPOSITE_FRAG,
      uniforms: {
        tSharp: { value: this.edgeRT.texture },
        tBlur1: { value: this.halfA.texture },
        tBlur2: { value: this.quarterA.texture },
        focusY: { value: 0.5 },
        focusHalf: { value: 0.1 },
        focusSoft: { value: 0.3 },
        blurAmt: { value: 1 },
        farStart: { value: 40 },
        farEnd: { value: 70 },
        exposure: { value: 1 },
        bloom: { value: 0.3 },
        saturation: { value: 1.1 },
        vignette: { value: 0.3 },
        flash: { value: 0 },
        fade: { value: 0 },
        aspect: { value: 1 },
        time: { value: 0 },
        paper: { value: new THREE.Vector3() },
        ...depthUniforms(),
      },
      depthTest: false,
      depthWrite: false,
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.edgeMat);
    this.quad.frustumCulled = false;
    this.quadScene.add(this.quad);
  }

  setSize(w: number, h: number, pixelRatio: number) {
    this.width = w;
    this.height = h;
    this.pixelRatio = pixelRatio;
    this.renderer.setPixelRatio(pixelRatio);
    this.renderer.setSize(w, h, false);
    const W = Math.max(1, Math.round(w * pixelRatio));
    const H = Math.max(1, Math.round(h * pixelRatio));
    this.sceneRT.setSize(W, H);
    this.edgeRT.setSize(W, H);
    const hw = Math.max(1, W >> 1), hh = Math.max(1, H >> 1);
    this.halfA.setSize(hw, hh);
    this.halfB.setSize(hw, hh);
    const qw = Math.max(1, W >> 2), qh = Math.max(1, H >> 2);
    this.quarterA.setSize(qw, qh);
    this.quarterB.setSize(qw, qh);
    this.edgeMat.uniforms.texel.value.set(1 / W, 1 / H);
    this.edgeMat.uniforms.thickness.value = Math.max(1, pixelRatio * 0.9);
  }

  private pass(mat: THREE.ShaderMaterial, target: THREE.WebGLRenderTarget | null) {
    this.quad.material = mat;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.quadScene, this.quadCam);
  }

  render(scene: THREE.Scene, camera: THREE.PerspectiveCamera, p: PostParams, time: number) {
    const r = this.renderer;
    r.setRenderTarget(this.sceneRT);
    r.render(scene, camera);

    const H = this.sceneRT.height;
    for (const m of [this.edgeMat, this.compMat]) {
      m.uniforms.cameraNear.value = camera.near;
      m.uniforms.cameraFar.value = camera.far;
    }
    const focalPx = (H * 0.5) / Math.tan((camera.fov * Math.PI) / 360);
    this.edgeMat.uniforms.focalPx.value = focalPx;
    this.edgeMat.uniforms.outline.value = p.outline;
    this.edgeMat.uniforms.aoStrength.value = p.ao;
    this.pass(this.edgeMat, this.edgeRT);

    // 半分 → ぼかし
    this.downMat.uniforms.tSrc.value = this.edgeRT.texture;
    this.downMat.uniforms.srcTexel.value.set(1 / this.edgeRT.width, 1 / this.edgeRT.height);
    this.pass(this.downMat, this.halfA);
    const blur = (a: THREE.WebGLRenderTarget, b: THREE.WebGLRenderTarget, scale: number) => {
      this.blurMat.uniforms.tSrc.value = a.texture;
      this.blurMat.uniforms.dir.value.set(scale / a.width, 0);
      this.pass(this.blurMat, b);
      this.blurMat.uniforms.tSrc.value = b.texture;
      this.blurMat.uniforms.dir.value.set(0, scale / a.height);
      this.pass(this.blurMat, a);
    };
    const s = Math.max(0.6, this.pixelRatio * 0.6);
    blur(this.halfA, this.halfB, s);
    // 4分の1 → 強いぼかし
    this.downMat.uniforms.tSrc.value = this.halfA.texture;
    this.downMat.uniforms.srcTexel.value.set(1 / this.halfA.width, 1 / this.halfA.height);
    this.pass(this.downMat, this.quarterA);
    blur(this.quarterA, this.quarterB, s);
    blur(this.quarterA, this.quarterB, s * 1.6);

    const u = this.compMat.uniforms;
    u.focusY.value = p.focusY;
    u.focusHalf.value = p.focusHalf;
    u.focusSoft.value = p.focusSoft;
    u.blurAmt.value = p.blur;
    u.farStart.value = p.farStart;
    u.farEnd.value = p.farEnd;
    u.exposure.value = p.exposure;
    u.bloom.value = p.bloom;
    u.saturation.value = p.saturation;
    u.vignette.value = p.vignette;
    u.flash.value = p.flash;
    u.fade.value = p.fade;
    u.aspect.value = this.width / this.height;
    u.time.value = time % 100;
    (u.paper.value as THREE.Vector3).copy(this.paper);
    this.pass(this.compMat, null);
  }
}
