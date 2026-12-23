// zh-CN text of the @salmonui/inputs families (see ../zh-CN.ts). The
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
  [15, '红色'],
  [45, '橙色'],
  [70, '黄色'],
  [100, '黄绿色'],
  [155, '绿色'],
  [190, '青色'],
  [250, '蓝色'],
  [285, '紫色'],
  [330, '洋红色'],
  [345, '粉红色'],
  [361, '红色'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("绿色"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? '红色';

/**
 * The Simplified Chinese description of a color for `aria-valuetext` and swatch names
 * ("深鲜绿色", "浅灰色", "透明"). Not exported: every named export of this
 * file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return '透明';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? '极深' : l < 38 ? '深' : l > 85 ? '极浅' : l > 65 ? '浅' : '';
  let name: string;
  if (l < 6) name = '黑色';
  else if (l > 97) name = '白色';
  else if (s < 10) name = `${lightness}灰色`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === '橙色' || hue === '红色') && l < 38 && s < 85;
    const tone = s < 35 ? '灰' : s > 85 ? '鲜' : '';
    name = `${lightness}${tone}${brown ? '棕色' : hue}`;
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
  incomplete: '请填写完整的值。',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: '增加',
  decrement: '减少',
  clear: '清除',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: '请输入全部 {0} 个字符',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} 颗星，共 {1} 颗',
  clear: '清除评分',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: '最小值',
  end: '最大值',
  thumb: '第 {0} 个值',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: '浏览或拖放文件',
  uploadAll: '上传',
  clearAll: '清除',
  removeFile: '移除 {0}',
  cancelFile: '取消 {0}',
  retryFile: '重试 {0}',
  filesAdded: '已添加 {0} 个文件',
  preparing: '处理中',
  queued: '就绪',
  uploading: '上传中',
  uploaded: '已上传',
  error: '上传失败',
  canceled: '已取消',
  type: '不允许的文件类型',
  tooSmall: '小于 {0}',
  tooLarge: '大于 {0}',
  tooMany: '超过 {0} 个文件',
  upload: '上传失败',
  remove: '移除失败',
  previewFile: '预览 {0}',
  downloadFile: '下载 {0}',
  rejected: '文件未被接受',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: '签名，空白',
  signed: '签名，已签署',
  typeMode: '输入姓名',
  typeLabel: '姓名',
  clear: '清除',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: '颜色',
  dialog: '颜色选择器',
  area: '饱和度和亮度',
  colors: '颜色',
  recentColors: '最近使用的颜色',
  noColor: '无颜色',
  apply: '应用',
  cancel: '取消',
  current: '当前',
  previous: '之前',
  clear: '清除',
  hex: 'Hex',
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
  noColor: '无颜色',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: '颜色',
  noColor: '无颜色',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: '语音转文字',
  start: '开始聆听',
  stop: '停止聆听',
  unsupported: '此浏览器不支持语音识别',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: '提交',
});
