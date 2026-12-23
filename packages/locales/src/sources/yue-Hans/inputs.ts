// Cantonese (Simplified, Guangdong) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, '红'],
  [45, '橙'],
  [70, '黄'],
  [100, '黄绿'],
  [155, '绿'],
  [190, '青'],
  [250, '蓝'],
  [285, '紫'],
  [330, '洋红'],
  [345, '粉红'],
  [361, '红'],
];

const hueOf = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? '红';
const hueName = (hue: number): string => `${hueOf(hue)}色`;

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return '透明';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? '好深嘅' : l < 38 ? '深' : l > 85 ? '好浅嘅' : l > 65 ? '浅' : '';
  let name: string;
  if (l < 6) name = '黑色';
  else if (l > 97) name = '白色';
  else if (s < 10) name = `${lightness}灰色`;
  else {
    const hue = hueOf(color.hue);
    const brown = (hue === '橙' || hue === '红') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? '灰' : s > 85 ? '鲜' : ''}${brown ? '啡' : hue}色`;
  }
  return color.alpha < 1 ? `${name}，不透明度 ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: '清除',
  showPassword: '显示密码',
  search: '搜索',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: '清除',
  incomplete: '请填晒成个值。',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: '增加',
  decrement: '减少',
  clear: '清除',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: '请填晒全部 {0} 个字符',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} 粒星，最多 {1} 粒',
  clear: '清除评分',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: '最小值',
  end: '最大值',
  thumb: '第 {0} 个值',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: '拣文件，或者将文件拖嚟呢度',
  uploadAll: '上传',
  clearAll: '清除',
  removeFile: '移除 {0}',
  cancelFile: '取消 {0}',
  retryFile: '再试 {0}',
  filesAdded: '加咗 {0} 个文件',
  preparing: '处理紧',
  queued: '准备好',
  uploading: '上传紧',
  uploaded: '上传咗',
  error: '上传唔到',
  canceled: '取消咗',
  type: '唔接受呢种文件类型',
  tooSmall: '细过 {0}',
  tooLarge: '大过 {0}',
  tooMany: '多过 {0} 个文件',
  upload: '上传唔到',
  remove: '移除唔到',
  previewFile: '预览 {0}',
  downloadFile: '下载 {0}',
  rejected: '文件唔被接受',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: '签名，仲未签',
  signed: '签名，签咗',
  typeMode: '打你个名',
  typeLabel: '姓名',
  clear: '清除',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: '颜色',
  dialog: '拣颜色',
  area: '饱和度同亮度',
  colors: '颜色',
  recentColors: '最近用过嘅颜色',
  noColor: '冇颜色',
  apply: '应用',
  cancel: '取消',
  current: '而家',
  previous: '之前',
  clear: '清除',
  hex: '十六进制',
  switchToSwatches: '显示色板',
  switchToArea: '显示颜色区域',
  saturation: '饱和度',
  brightness: '亮度',
  hue: '色相',
  alpha: '不透明度',
  format: '颜色格式',
  solid: '单色',
  gradient: '渐变',
  stop: '色标 {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: '颜色',
  saturation: '饱和度',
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
  noColor: '冇颜色',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: '颜色',
  noColor: '冇颜色',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: '语音转文字',
  start: '开始听',
  stop: '停止听',
  unsupported: '呢个浏览器唔支持语音识别',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: '提交',
});
