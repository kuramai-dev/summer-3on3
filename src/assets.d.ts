// 音のファイル：1 ファイル版では文字（base64）として埋め込み、ファイルを分けた版ではファイルの場所になる
declare module '*.mp3' {
  const src: string;
  export default src;
}
