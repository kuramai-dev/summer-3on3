// 選手と観客の見た目
import { Look } from '../figure/model';

const WHITE = 0xf4f2ec;

// ---------------------------------------------------------------- 主人公チーム（SUN）の色の組
// 黄・赤・白の 3 通り。操作バーで切り替えられる（得点板のカード・字幕の色の四角も一緒に変わる）。
// 最初は黄（最初の案。コートの緑・ひまわりなど、全体の色はこれに合わせて決めた）。

/** 色の組で変わる所 */
export type KitLook = Required<Pick<Look, 'jersey' | 'shorts' | 'shortsTrim' | 'socks' | 'shoes' | 'sole' | 'shoeAccent'>>
  & Pick<Look, 'headband' | 'wristband' | 'kneeSleeve' | 'kneeSleeveTrim'>;
export type KitName = 'yellow' | 'red' | 'white';
export interface Kit {
  label: string;
  /** 字幕の色の四角・切り替えボタンの色 */
  color: string;
  /** 得点板のカード（地、文字） */
  card: [string, string];
  players: Record<SunPlayer, KitLook>;
}
export const SUN_PLAYERS = ['ace', 'big', 'wing'] as const;
export type SunPlayer = (typeof SUN_PLAYERS)[number];

// 赤：深めの赤（オレンジのボールと見分けやすいよう、少し青みのあるクリムゾン）に白い番号
const RED = { base: '#c41f38', trim: '#f6f1e6', numColor: '#f6f1e6', outline: '#1d2230', team: 'SUN' };
const RED_SHORTS = 0xb21b32;
// 黄：最初の版の色。紺の番号に白い縁
const YELLOW = { base: '#f2c230', trim: '#1d2230', numColor: '#1d2230', outline: '#fbf6ea', team: 'SUN' };
const YELLOW_SHORTS = 0x23262d;
// 白：相手の紺と明るさが真逆で、いちばん見分けやすい。真っ白は日なたで白飛びして服の陰影が消えるので、
// 少し温かみのある象牙色にして、ふち（袖ぐり・襟・パンツの線）と番号を夕日のオレンジにする
const IVORY = '#e9e1cf';
const ORANGE = '#e0661f';
const WHITE_KIT = { base: IVORY, trim: ORANGE, numColor: ORANGE, outline: '#1d2230', team: 'SUN' };
const IVORY_N = 0xe9e1cf;
const ORANGE_N = 0xe0661f;

export const KITS: Record<KitName, Kit> = {
  yellow: {
    label: '黄',
    color: '#f2c230',
    card: ['#f2c230', '#1d2230'],
    players: {
      ace: { jersey: { ...YELLOW, number: '7' }, shorts: YELLOW_SHORTS, shortsTrim: 0xf2c230, socks: WHITE, shoes: 0xd83c2c, sole: WHITE, headband: 0xd83c2c, wristband: WHITE, shoeAccent: WHITE },
      big: { jersey: { ...YELLOW, number: '23' }, shorts: YELLOW_SHORTS, shortsTrim: 0xf2c230, socks: 0x23262d, shoes: WHITE, sole: 0x23262d, shoeAccent: 0xf2c230 },
      wing: { jersey: { ...YELLOW, number: '11' }, shorts: YELLOW_SHORTS, shortsTrim: 0xf2c230, socks: WHITE, shoes: 0x2fb3a3, sole: WHITE, wristband: WHITE, shoeAccent: WHITE, kneeSleeve: WHITE, kneeSleeveTrim: 0x1d2230 },
    },
  },
  red: {
    label: '赤',
    color: '#c41f38',
    card: ['#c41f38', '#f6f1e6'],
    players: {
      ace: { jersey: { ...RED, number: '7' }, shorts: RED_SHORTS, shortsTrim: WHITE, socks: WHITE, shoes: 0x22252b, sole: WHITE, headband: WHITE, wristband: WHITE, shoeAccent: 0xc41f38 },
      big: { jersey: { ...RED, number: '23' }, shorts: RED_SHORTS, shortsTrim: WHITE, socks: 0x23262d, shoes: WHITE, sole: 0x23262d, shoeAccent: 0xc41f38 },
      wing: { jersey: { ...RED, number: '11' }, shorts: RED_SHORTS, shortsTrim: WHITE, socks: WHITE, shoes: 0x2fb3a3, sole: WHITE, wristband: WHITE, shoeAccent: WHITE, kneeSleeve: WHITE, kneeSleeveTrim: 0xc41f38 },
    },
  },
  white: {
    label: '白',
    color: IVORY,
    card: [IVORY, '#c9551a'],
    players: {
      ace: { jersey: { ...WHITE_KIT, number: '7' }, shorts: IVORY_N, shortsTrim: ORANGE_N, socks: WHITE, shoes: 0x22252b, sole: WHITE, headband: ORANGE_N, wristband: ORANGE_N, shoeAccent: ORANGE_N },
      big: { jersey: { ...WHITE_KIT, number: '23' }, shorts: IVORY_N, shortsTrim: ORANGE_N, socks: 0x23262d, shoes: WHITE, sole: 0x23262d, shoeAccent: ORANGE_N },
      wing: { jersey: { ...WHITE_KIT, number: '11' }, shorts: IVORY_N, shortsTrim: ORANGE_N, socks: WHITE, shoes: 0x2fb3a3, sole: WHITE, wristband: ORANGE_N, shoeAccent: WHITE, kneeSleeve: WHITE, kneeSleeveTrim: ORANGE_N },
    },
  },
};
export const KIT_NAMES = Object.keys(KITS) as KitName[];
export const DEFAULT_KIT: KitName = 'yellow';

const WAVE = { base: '#22335c', trim: '#f4f0e4', numColor: '#f4f0e4', outline: '#5d95d0', team: 'WAVE' };

export const LOOKS: Record<string, { look: Look; scale: number }> = {
  ace: {
    scale: 1.0,
    look: { skin: 0x9a6342, hair: 0x15110f, hairStyle: 'short', shirt: 0, ...KITS[DEFAULT_KIT].players.ace },
  },
  big: {
    scale: 1.07,
    look: { skin: 0x5c3a26, hair: 0x120e0c, hairStyle: 'buzz', shirt: 0, build: 1.14, ...KITS[DEFAULT_KIT].players.big },
  },
  wing: {
    scale: 1.02,
    // シューター：シュートを打つ右手首にリストバンド、左膝にサポーター
    look: { skin: 0xdcae86, hair: 0x2a1c14, hairStyle: 'twists', shirt: 0, wristbandSide: 'right', ...KITS[DEFAULT_KIT].players.wing },
  },
  d1: {
    scale: 0.99,
    look: {
      skin: 0xefc59f, hair: 0x5a3a24, hairStyle: 'short', jersey: { ...WAVE, number: '3' }, shirt: 0, shorts: 0x1e2b4e, shortsTrim: 0xf4f0e4,
      socks: 0xf4f2ec, shoes: 0x1d2230, sole: 0xf4f2ec, shoeAccent: 0xf4f2ec,
    },
  },
  d2: {
    scale: 1.06,
    look: {
      skin: 0x7b4a2d, hair: 0x15100d, hairStyle: 'afro', jersey: { ...WAVE, number: '34' }, shirt: 0, shorts: 0x1e2b4e, shortsTrim: 0xf4f0e4,
      socks: 0xf4f2ec, shoes: 0xf4f2ec, sole: 0x3d4a6a, build: 1.12, shoeAccent: 0x22335c,
    },
  },
  d3: {
    scale: 1.01,
    look: {
      skin: 0xc98f62, hair: 0x1f1612, hairStyle: 'bun', jersey: { ...WAVE, number: '9' }, shirt: 0, shorts: 0x1e2b4e, shortsTrim: 0xf4f0e4,
      socks: 0x1e2b4e, shoes: 0x9ccc3a, sole: 0xf4f2ec, headband: 0xf4f0e4, shoeAccent: 0x22335c,
    },
  },
};

export const CROWD_LOOKS: { look: Look; scale: number }[] = [
  { scale: 0.95, look: { skin: 0xf0c9a4, hair: 0x2b1d14, hairStyle: 'long', shirt: 0xf4f0e6, tee: true, shorts: 0x6a8fb5, shortsTrim: 0x6a8fb5, socks: 0xf4f2ec, shoes: 0xf4f2ec, sole: 0xd8d4c8 } },
  { scale: 1.0, look: { skin: 0xb07a52, hair: 0x15110f, hairStyle: 'cap', capColor: 0xe04a3a, shirt: 0x3a9a7a, tee: true, shorts: 0xc9b48a, shortsTrim: 0xc9b48a, socks: 0xf4f2ec, shoes: 0x2b2f36, sole: 0xf4f2ec } },
  { scale: 0.97, look: { skin: 0xe2b48e, hair: 0x6b4a2e, hairStyle: 'bun', shirt: 0xf0a8b8, tee: true, shorts: 0xf4f0e6, shortsTrim: 0xf4f0e6, socks: 0xf4f2ec, shoes: 0xf4f2ec, sole: 0xe0dcd0 } },
  // （いまは出ていない観客）
  { scale: 1.02, look: { skin: 0x6e4630, hair: 0x120e0c, hairStyle: 'short', shirt: 0xc41f38, tee: true, shorts: 0x2b2f36, shortsTrim: 0x2b2f36, socks: 0xf4f2ec, shoes: 0xf4f2ec, sole: 0xd8d4c8 } },
  // 得点係の子ども
  { scale: 0.68, look: { skin: 0xf2caa6, hair: 0x1d1512, hairStyle: 'short', shirt: 0x5ab0e0, tee: true, shorts: 0x2d4d7a, shortsTrim: 0x2d4d7a, socks: 0xf4f2ec, shoes: 0xf2c230, sole: 0xf4f2ec, capColor: 0xf2c230 } },
  // 自販機のそばに立つ人
  { scale: 0.98, look: { skin: 0xd8a47e, hair: 0x3a2a1e, hairStyle: 'buzz', shirt: 0x8a6fc0, tee: true, shorts: 0x3d4148, shortsTrim: 0x3d4148, socks: 0x3d4148, shoes: 0xf4f2ec, sole: 0xf4f2ec, longPants: true } },
];
