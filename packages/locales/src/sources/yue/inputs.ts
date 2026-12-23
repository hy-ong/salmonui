// Cantonese (Traditional, Hong Kong) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, '紅'],
  [45, '橙'],
  [70, '黃'],
  [100, '黃綠'],
  [155, '綠'],
  [190, '青'],
  [250, '藍'],
  [285, '紫'],
  [330, '洋紅'],
  [345, '粉紅'],
  [361, '紅'],
];

const hueOf = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? '紅';
const hueName = (hue: number): string => `${hueOf(hue)}色`;

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return '透明';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? '好深嘅' : l < 38 ? '深' : l > 85 ? '好淺嘅' : l > 65 ? '淺' : '';
  let name: string;
  if (l < 6) name = '黑色';
  else if (l > 97) name = '白色';
  else if (s < 10) name = `${lightness}灰色`;
  else {
    const hue = hueOf(color.hue);
    const brown = (hue === '橙' || hue === '紅') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? '灰' : s > 85 ? '鮮' : ''}${brown ? '啡' : hue}色`;
  }
  return color.alpha < 1 ? `${name}，不透明度 ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: '清除',
  showPassword: '顯示密碼',
  search: '搜尋',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: '清除',
  incomplete: '請填晒成個值。',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: '增加',
  decrement: '減少',
  clear: '清除',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: '請填晒全部 {0} 個字元',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} 粒星，最多 {1} 粒',
  clear: '清除評分',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: '最細值',
  end: '最大值',
  thumb: '第 {0} 個值',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: '揀檔案，或者將檔案拖嚟呢度',
  uploadAll: '上載',
  clearAll: '清除',
  removeFile: '移除 {0}',
  cancelFile: '取消 {0}',
  retryFile: '再試 {0}',
  filesAdded: '加咗 {0} 個檔案',
  preparing: '處理緊',
  queued: '準備好',
  uploading: '上載緊',
  uploaded: '上載咗',
  error: '上載唔到',
  canceled: '取消咗',
  type: '唔接受呢種檔案類型',
  tooSmall: '細過 {0}',
  tooLarge: '大過 {0}',
  tooMany: '多過 {0} 個檔案',
  upload: '上載唔到',
  remove: '移除唔到',
  previewFile: '預覽 {0}',
  downloadFile: '下載 {0}',
  rejected: '檔案唔被接受',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: '簽名，仲未簽',
  signed: '簽名，簽咗',
  typeMode: '打你個名',
  typeLabel: '姓名',
  clear: '清除',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: '顏色',
  dialog: '揀顏色',
  area: '飽和度同亮度',
  colors: '顏色',
  recentColors: '最近用過嘅顏色',
  noColor: '冇顏色',
  apply: '套用',
  cancel: '取消',
  current: '而家',
  previous: '之前',
  clear: '清除',
  hex: 'Hex',
  switchToSwatches: '顯示色板',
  switchToArea: '顯示顏色區域',
  saturation: '飽和度',
  brightness: '亮度',
  hue: '色相',
  alpha: '不透明度',
  format: '顏色格式',
  solid: '單色',
  gradient: '漸變',
  stop: '色標 {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: '顏色',
  saturation: '飽和度',
  brightness: '亮度',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: '色相',
  alpha: '不透明度',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: '清除',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: '冇顏色',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: '顏色',
  noColor: '冇顏色',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: '語音轉文字',
  start: '開始聽',
  stop: '停止聽',
  unsupported: '呢個瀏覽器唔支援語音辨識',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: '提交',
});
