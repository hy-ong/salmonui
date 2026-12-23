// ja text of the @salmonui/inputs families (see ../ja.ts). The
// `validation*` keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so core needs no inputs types). */
export interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, '赤'],
  [45, 'オレンジ'],
  [70, '黄色'],
  [100, '黄緑'],
  [155, '緑'],
  [190, 'シアン'],
  [250, '青'],
  [285, '紫'],
  [330, 'マゼンタ'],
  [345, 'ピンク'],
  [361, '赤'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("緑"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? '赤';

/**
 * The Japanese description of a color for `aria-valuetext` and swatch names
 * ("暗い鮮やかな緑", "明るいグレー", "透明"). Not exported: every named export of this
 * file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return '透明';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'とても暗い' : l < 38 ? '暗い' : l > 85 ? 'とても明るい' : l > 65 ? '明るい' : '';
  let name: string;
  if (l < 6) name = '黒';
  else if (l > 97) name = '白';
  else if (s < 10) name = `${lightness}グレー`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'オレンジ' || hue === '赤') && l < 38 && s < 85;
    const tone = s < 35 ? 'くすんだ' : s > 85 ? '鮮やかな' : '';
    name = `${lightness}${tone}${brown ? '茶色' : hue}`;
  }
  return color.alpha < 1 ? `${name}、不透明度 ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'クリア',
  showPassword: 'パスワードを表示',
  search: '検索',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'クリア',
  incomplete: '値を最後まで入力してください。',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: '増やす',
  decrement: '減らす',
  clear: 'クリア',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: '{0} 文字すべてを入力してください',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '星 {1} つ中 {0} つ',
  clear: '評価をクリア',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: '最小値',
  end: '最大値',
  thumb: '値 {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ファイルを選択またはドロップ',
  uploadAll: 'アップロード',
  clearAll: 'クリア',
  removeFile: '{0} を削除',
  cancelFile: '{0} をキャンセル',
  retryFile: '{0} を再試行',
  filesAdded: '{0} 個のファイルを追加しました',
  preparing: '処理中',
  queued: '準備完了',
  uploading: 'アップロード中',
  uploaded: 'アップロード済み',
  error: 'アップロードに失敗しました',
  canceled: 'キャンセル済み',
  type: '許可されていないファイル形式です',
  tooSmall: '{0} 未満です',
  tooLarge: '{0} を超えています',
  tooMany: 'ファイルが {0} 個を超えています',
  upload: 'アップロードに失敗しました',
  remove: '削除に失敗しました',
  previewFile: '{0} をプレビュー',
  downloadFile: '{0} をダウンロード',
  rejected: 'ファイルは受け付けられませんでした',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: '署名、未記入',
  signed: '署名、署名済み',
  typeMode: '名前を入力',
  typeLabel: '名前',
  clear: 'クリア',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: '色',
  dialog: 'カラーピッカー',
  area: '彩度と明るさ',
  colors: '色',
  recentColors: '最近使用した色',
  noColor: '色なし',
  apply: '適用',
  cancel: 'キャンセル',
  current: '現在',
  previous: '変更前',
  clear: 'クリア',
  hex: 'Hex',
  switchToSwatches: '色見本を表示',
  switchToArea: 'カラー領域を表示',
  saturation: '彩度',
  brightness: '明るさ',
  hue: '色相',
  alpha: '不透明度',
  format: 'カラー形式',
  solid: '単色',
  gradient: 'グラデーション',
  stop: 'カラー分岐点 {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: '色',
  saturation: '彩度',
  brightness: '明るさ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: '色相',
  alpha: '不透明度',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'クリア',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: '色なし',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: '色',
  noColor: '色なし',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: '音声入力',
  start: '聞き取りを開始',
  stop: '聞き取りを停止',
  unsupported: 'このブラウザーは音声認識に対応していません',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: '送信',
});
