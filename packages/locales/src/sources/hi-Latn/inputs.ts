// Hindi (Latin script) text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'laal'],
  [45, 'narangi'],
  [70, 'peela'],
  [100, 'peela-hara'],
  [155, 'hara'],
  [190, 'cyan'],
  [250, 'neela'],
  [285, 'baingani'],
  [330, 'magenta'],
  [345, 'gulaabi'],
  [361, 'laal'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'laal';

/** The adjectives agree with the masculine noun "rang" (color). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'bahut gehra ' : l < 38 ? 'gehra ' : l > 85 ? 'bahut halka ' : l > 65 ? 'halka ' : '';
  let name: string;
  if (l < 6) name = 'kaala';
  else if (l > 97) name = 'safed';
  else if (s < 10) name = `${lightness}grey`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'narangi' || hue === 'laal') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'grey jaisa ' : s > 85 ? 'chatak ' : ''}${brown ? 'bhoora' : hue}`;
  }
  return color.alpha < 1 ? `${name}, opacity ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Clear karein',
  showPassword: 'Password dikhayein',
  search: 'Khojein',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Clear karein',
  incomplete: 'Poori value daalein.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Badhaayein',
  decrement: 'Ghataayein',
  clear: 'Clear karein',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} character daalein', other: 'Sabhi {0} characters daalein' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{1} mein se {0} star', other: '{1} mein se {0} stars' },
  clear: 'Rating hataayein',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Kam se kam',
  end: 'Zyada se zyada',
  thumb: 'Value {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Files chunein ya yahan drop karein',
  uploadAll: 'Upload karein',
  clearAll: 'Clear karein',
  removeFile: 'Hataayein: {0}',
  cancelFile: 'Cancel karein: {0}',
  retryFile: 'Phir se koshish karein: {0}',
  filesAdded: { one: '{0} file jodi gayi', other: '{0} files jodi gayin' },
  preparing: 'Process ho raha hai',
  queued: 'Taiyaar',
  uploading: 'Upload ho rahi hai',
  uploaded: 'Upload ho gayi',
  error: 'Upload fail ho gaya',
  canceled: 'Cancel ki gayi',
  type: 'Is type ki file allowed nahin hai',
  tooSmall: '{0} se chhoti',
  tooLarge: '{0} se badi',
  tooMany: { one: '{0} se zyada file', other: '{0} se zyada files' },
  upload: 'Upload fail ho gaya',
  remove: 'Hataaya nahin ja saka',
  previewFile: 'Preview karein: {0}',
  downloadFile: 'Download karein: {0}',
  rejected: 'File reject ho gayi',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Signature, khaali',
  signed: 'Signature, kiya gaya',
  typeMode: 'Apna naam type karein',
  typeLabel: 'Naam',
  clear: 'Clear karein',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Rang',
  dialog: 'Rang chunein',
  area: 'Saturation aur brightness',
  colors: 'Rang',
  recentColors: 'Haal hi mein istemaal kiye gaye rang',
  noColor: 'Koi rang nahin',
  apply: 'Lagu karein',
  cancel: 'Cancel karein',
  current: 'Maujooda',
  previous: 'Pichhla',
  clear: 'Clear karein',
  hex: 'Hex',
  switchToSwatches: 'Rangon ke samples dikhaayein',
  switchToArea: 'Rang chunne ka area dikhaayein',
  saturation: 'Saturation',
  brightness: 'Brightness',
  hue: 'Hue',
  alpha: 'Alpha',
  format: 'Rang format',
  solid: 'Solid',
  gradient: 'Gradient',
  stop: 'Rang stop {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Rang',
  saturation: 'Saturation',
  brightness: 'Brightness',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Hue',
  alpha: 'Alpha',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Clear karein',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Koi rang nahin',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Rang',
  noColor: 'Koi rang nahin',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Bolkar text likhein',
  start: 'Sunna shuru karein',
  stop: 'Sunna band karein',
  unsupported: 'Is browser mein aawaaz pehchaanne ki suvidha available nahin hai',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Submit karein',
});
