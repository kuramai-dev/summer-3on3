// BGM：明るく軽快なジャズ・ファンク（music/compose.mjs で楽譜を書き、MuseScore 4 の Muse Sounds で音にしたもの）
import mp3 from '../../music/bgm.mp3';

export const BGM = {
  /** 1 ファイル版：MP3 を文字（base64）にしたもの。ファイルを分けた版：bgm.mp3 の場所 */
  src: mp3,
  bpm: 115,
  /** ダンクのキメ（ブラスのヒット）が来る小節 */
  hitBar: 11,
  /** 書き出した音の最初の音の時刻（秒）。再生する環境で読み込んだ音と比べて、ずれを直す */
  firstSound: 0.0067,
  /** 効果音に対する音量（効果音の平均より 3dB ほど小さいくらい。2026-12-06 に、控えめすぎたので上げた） */
  gain: 1.05,
  /** 叩き込んでほぼ止まっている間の BGM の音量（衝撃音を目立たせ、明けのキメを際立たせる） */
  duck: 0.3,
};

/** 曲の 0 秒を、映像のどの時刻に置くか：キメの小節の頭が、ほぼ止まった時間が明ける瞬間に来るように */
export const bgmStartReal = (kimeReal: number) => kimeReal - ((BGM.hitBar - 1) * 240) / BGM.bpm;

/** ファイルを分けた版か（BGM を後から読みに行く） */
export const bgmIsSeparate = /\.mp3$/i.test(BGM.src);

let bytes: Promise<ArrayBuffer> | null = null;
/** BGM の音のデータ（一度だけ用意する）。分けた版は、見始めてから裏で先に読んでおく（音をオンにしたらすぐ鳴るように） */
export function bgmBytes(): Promise<ArrayBuffer> {
  if (!bytes) {
    bytes = bgmIsSeparate
      ? fetch(BGM.src).then((r) => {
        if (!r.ok) throw new Error(`BGMを読み込めませんでした（${r.status}）`);
        return r.arrayBuffer();
      })
      : Promise.resolve().then(() => {
        const bin = atob(BGM.src);
        const out = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
        return out.buffer;
      });
    // 読めなかったときは、次に頼まれたときにもう一度試す
    bytes.catch(() => { bytes = null; });
  }
  return bytes;
}
