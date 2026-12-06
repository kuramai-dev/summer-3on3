// 楽譜（MusicXML）を書き出す小さな道具。MuseScore 4 に読ませて Muse Sounds の音にする。
// 音の長さは 16 分音符 = 1 で数える（1 小節 = 16）。音の高さは MIDI の番号（C4 = 60）で、鳴る高さ（実音）で書く。
import fs from 'node:fs';

const STEPS = [['C', 0], ['C', 1], ['D', 0], ['E', -1], ['E', 0], ['F', 0], ['F', 1], ['G', 0], ['A', -1], ['A', 0], ['B', -1], ['B', 0]];
function pitchXml(midi) {
  const [step, alter] = STEPS[((midi % 12) + 12) % 12];
  const octave = Math.floor(midi / 12) - 1;
  return `<pitch><step>${step}</step>${alter ? `<alter>${alter}</alter>` : ''}<octave>${octave}</octave></pitch>`;
}
const TYPES = { 1: ['16th', 0], 2: ['eighth', 0], 3: ['eighth', 1], 4: ['quarter', 0], 6: ['quarter', 1], 8: ['half', 0], 12: ['half', 1], 16: ['whole', 0] };
/** 長さを、記譜できる長さの組に分ける（タイでつなぐ） */
function splitDur(d) {
  const parts = [];
  for (const len of [16, 12, 8, 6, 4, 3, 2, 1]) while (d >= len) { parts.push(len); d -= len; }
  return parts;
}

/**
 * 楽器のパート。notes：{ at（小節内でなく曲頭からの 16 分の位置）, dur, pitches: number[]（実音）, vel?（強さ 1〜127）, art?: 'staccato'|'accent'|'marcato'|'tenuto' }
 * drums：pitches は GM のドラムの番号
 */
export class Part {
  constructor(id, name, sound, opts = {}) {
    this.id = id; this.name = name; this.sound = sound;
    this.transpose = opts.transpose ?? 0; // 書く高さ = 実音 + transpose（テナーサックス +14、トランペット +2、ベース +12）
    this.drums = !!opts.drums;
    this.clef = opts.clef ?? (this.drums ? 'percussion' : 'G');
    this.notes = [];
    this.dirs = []; // { at, xml }
  }
  add(at, dur, pitches, vel = 80, art) { this.notes.push({ at, dur, pitches: [].concat(pitches), vel, art }); return this; }
  dyn(at, mark, vel) { this.dirs.push({ at, xml: `<direction placement="below"><direction-type><dynamics><${mark}/></dynamics></direction-type>${vel ? `<sound dynamics="${vel}"/>` : ''}</direction>` }); }
  wedge(at, type) { this.dirs.push({ at, xml: `<direction placement="below"><direction-type><wedge type="${type}"/></direction-type></direction>` }); }
}

export function writeScore(file, { title, bpm, bars, parts }) {
  const L = [];
  L.push('<?xml version="1.0" encoding="UTF-8"?>');
  L.push('<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">');
  L.push('<score-partwise version="4.0">');
  L.push(`<work><work-title>${title}</work-title></work>`);
  L.push('<part-list>');
  for (const p of parts) {
    L.push(`<score-part id="${p.id}"><part-name>${p.name}</part-name>`);
    if (p.drums) {
      const used = [...new Set(p.notes.flatMap((n) => n.pitches))].sort((a, b) => a - b);
      for (const d of used) L.push(`<score-instrument id="${p.id}-I${d + 1}"><instrument-name>${p.name} ${d}</instrument-name><instrument-sound>${p.sound}</instrument-sound></score-instrument>`);
      for (const d of used) L.push(`<midi-instrument id="${p.id}-I${d + 1}"><midi-channel>10</midi-channel><midi-unpitched>${d + 1}</midi-unpitched></midi-instrument>`);
    } else {
      L.push(`<score-instrument id="${p.id}-I1"><instrument-name>${p.name}</instrument-name><instrument-sound>${p.sound}</instrument-sound></score-instrument>`);
    }
    L.push('</score-part>');
  }
  L.push('</part-list>');
  for (const p of parts) {
    L.push(`<part id="${p.id}">`);
    for (let m = 0; m < bars; m++) {
      L.push(`<measure number="${m + 1}">`);
      if (m === 0) {
        const tr = p.transpose ? transposeXml(p.transpose) : '';
        const clef = p.clef === 'percussion' ? '<clef><sign>percussion</sign></clef>' : p.clef === 'F' ? '<clef><sign>F</sign><line>4</line></clef>' : '<clef><sign>G</sign><line>2</line></clef>';
        L.push(`<attributes><divisions>4</divisions><key><fifths>-1</fifths></key><time><beat-type>4</beat-type><beats>4</beats></time>${clef}${tr}</attributes>`.replace('<time><beat-type>4</beat-type><beats>4</beats></time>', '<time><beats>4</beats><beat-type>4</beat-type></time>'));
        if (p === parts[0]) L.push(`<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit><per-minute>${bpm}</per-minute></metronome></direction-type><sound tempo="${bpm}"/></direction>`);
      }
      // この小節の音を 16 分の位置ごとに並べ、空いた所は休符で埋める
      const m0 = m * 16, m1 = m0 + 16;
      const evs = p.notes.filter((n) => n.at >= m0 && n.at < m1).sort((a, b) => a.at - b.at);
      const dirs = p.dirs.filter((d) => d.at >= m0 && d.at < m1);
      let pos = m0;
      const emitDirs = (upTo) => { for (const d of dirs) if (!d.done && d.at <= upTo) { L.push(d.xml); d.done = true; } };
      for (let i = 0; i < evs.length; i++) {
        const n = evs[i];
        if (n.at < pos) continue; // 重なりは捨てる（同じ声部で和音は pitches に入れる）
        if (n.at > pos) { emitDirs(pos); restXml(L, n.at - pos); pos = n.at; }
        emitDirs(pos);
        const next = evs.find((e, j) => j > i && e.at > n.at);
        const end = Math.min(m1, n.at + n.dur, next ? next.at : m1);
        const parts2 = splitDur(end - n.at);
        parts2.forEach((len, k) => {
          n.pitches.forEach((pp, c) => L.push(noteXml(p, pp, len, n, c > 0, parts2.length > 1 ? (k === 0 ? 'start' : k === parts2.length - 1 ? 'stop' : 'both') : null, k === 0)));
        });
        pos = end;
      }
      emitDirs(m1);
      if (pos < m1) restXml(L, m1 - pos);
      L.push('</measure>');
    }
    L.push('</part>');
  }
  L.push('</score-partwise>');
  fs.writeFileSync(file, L.join('\n'));
}

function transposeXml(t) {
  // 書く高さ = 実音 + t  →  MusicXML の transpose は「書いた高さから鳴る高さへ」なので -t
  const ch = -t;
  const oct = Math.trunc(ch / 12);
  const rem = ch - oct * 12;
  const dia = { 0: 0, '-1': -1, '-2': -1, '-3': -2, '-4': -2, '-5': -3, '-6': -3, '-7': -4, '-8': -5, '-9': -5, '-10': -6, '-11': -6 }[rem] ?? 0;
  return `<transpose><diatonic>${dia}</diatonic><chromatic>${rem}</chromatic>${oct ? `<octave-change>${oct}</octave-change>` : ''}</transpose>`;
}

function restXml(L, d) {
  for (const len of splitDur(d)) {
    const [type, dot] = TYPES[len];
    L.push(`<note><rest/><duration>${len}</duration><voice>1</voice><type>${type}</type>${dot ? '<dot/>' : ''}</note>`);
  }
}

function noteXml(p, pitch, len, n, chord, tie, first) {
  const [type, dot] = TYPES[len];
  const vel = Math.max(1, Math.min(127, Math.round(n.vel)));
  // dynamics 属性：強さを「f を 100 とした割合」で
  const dynAttr = ` dynamics="${Math.round((vel / 90) * 100)}"`;
  let head;
  if (p.drums) {
    const [step, oct] = drumPos(pitch);
    head = `<unpitched><display-step>${step}</display-step><display-octave>${oct}</display-octave></unpitched>`;
  } else head = pitchXml(pitch + p.transpose);
  const tieXml = tie ? (tie === 'both' ? '<tie type="stop"/><tie type="start"/>' : `<tie type="${tie}"/>`) : '';
  const instr = p.drums ? `<instrument id="${p.id}-I${pitch + 1}"/>` : '';
  const arts = first && n.art ? `<articulations><${n.art}/></articulations>` : '';
  const tieN = tie ? (tie === 'both' ? '<tied type="stop"/><tied type="start"/>' : `<tied type="${tie}"/>`) : '';
  const notations = arts || tieN ? `<notations>${tieN}${arts}</notations>` : '';
  return `<note${dynAttr}>${chord ? '<chord/>' : ''}${head}<duration>${len}</duration>${tieXml}${instr}<voice>1</voice><type>${type}</type>${dot ? '<dot/>' : ''}${p.drums ? '<stem>up</stem>' : ''}${notations}</note>`;
}

/** ドラムの譜面上の位置（MuseScore の標準のドラム譜に近い位置） */
function drumPos(gm) {
  const map = { 35: ['F', 4], 36: ['F', 4], 37: ['C', 5], 38: ['C', 5], 40: ['C', 5], 42: ['G', 5], 44: ['D', 4], 46: ['G', 5], 49: ['A', 5], 51: ['F', 5], 53: ['F', 5], 55: ['B', 5], 57: ['A', 5], 41: ['A', 4], 43: ['A', 4], 45: ['B', 4], 47: ['D', 5], 48: ['E', 5], 50: ['E', 5], 39: ['D', 5], 54: ['E', 5], 70: ['G', 5], 82: ['G', 5] };
  return map[gm] ?? ['C', 5];
}
