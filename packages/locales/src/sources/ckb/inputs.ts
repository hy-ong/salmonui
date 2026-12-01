// Central Kurdish (Sorani) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'سوور'],
  [45, 'پرتەقاڵی'],
  [70, 'زەرد'],
  [100, 'سەوزی زەردباو'],
  [155, 'سەوز'],
  [190, 'شینی ئاسمانی'],
  [250, 'شین'],
  [285, 'مۆر'],
  [330, 'ئەرخەوانی'],
  [345, 'گوڵی'],
  [361, 'سوور'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'سوور';

// Adjectives follow the color word, joined by the ezafe "ی" ("سووری تۆخ").
const ezafe = (word: string): string => (word.endsWith('یی') ? word : `${word}ی`);

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ڕوون';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'زۆر تۆخ' : l < 38 ? 'تۆخ' : l > 85 ? 'زۆر کاڵ' : l > 65 ? 'کاڵ' : '';
  let name: string;
  if (l < 6) name = 'ڕەش';
  else if (l > 97) name = 'سپی';
  else if (s < 10) name = lightness ? `${ezafe('خۆڵەمێشی')} ${lightness}` : 'خۆڵەمێشی';
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'پرتەقاڵی' || hue === 'سوور') && l < 38 && s < 85;
    const saturation = s < 35 ? 'خۆڵەمێشیباو' : s > 85 ? 'گەش' : '';
    const words = [brown ? 'قاوەیی' : hue, saturation, lightness].filter(Boolean);
    name = words.map((word, i) => (i < words.length - 1 ? ezafe(word) : word)).join(' ');
  }
  return color.alpha < 1 ? `${name}، ناڕوونیی ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'پاککردنەوە',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'پاککردنەوە',
  incomplete: 'تکایە بەھاکە تەواو بکە.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'زیادکردن',
  decrement: 'کەمکردنەوە',
  clear: 'پاککردنەوە',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} پیت بنووسە', other: 'ھەموو {0} پیتەکە بنووسە' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} لە {1} ئەستێرە',
  clear: 'پاککردنەوەی ھەڵسەنگاندن',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'کەمترین',
  end: 'زۆرترین',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'پەڕگە ھەڵبژێرە یان ڕایبکێشە ئێرە',
  uploadAll: 'بارکردن',
  clearAll: 'پاککردنەوە',
  removeFile: 'لابردن: {0}',
  cancelFile: 'ھەڵوەشاندنەوە: {0}',
  retryFile: 'دووبارە ھەوڵدانەوە: {0}',
  filesAdded: { one: '{0} پەڕگە زیادکرا', other: '{0} پەڕگە زیادکران' },
  queued: 'ئامادەیە',
  uploading: 'بار دەکرێت',
  uploaded: 'بارکرا',
  error: 'بارکردن سەرنەکەوت',
  canceled: 'ھەڵوەشایەوە',
  type: 'ئەم جۆرە پەڕگەیە ڕێگەپێدراو نییە',
  tooSmall: 'لە {0} بچووکترە',
  tooLarge: 'لە {0} گەورەترە',
  tooMany: 'زیاتر لە {0} پەڕگە',
  upload: 'بارکردن سەرنەکەوت',
  remove: 'لابردن سەرنەکەوت',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'واژۆ، بەتاڵ',
  signed: 'واژۆ، واژۆکراوە',
  typeMode: 'ناوەکەت بنووسە',
  typeLabel: 'ناو',
  clear: 'پاککردنەوە',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ڕەنگ',
  dialog: 'ھەڵبژێری ڕەنگ',
  area: 'تێری و ڕووناکی',
  colors: 'ڕەنگەکان',
  recentColors: 'ڕەنگە دواییەکان',
  noColor: 'بێ ڕەنگ',
  apply: 'جێبەجێکردن',
  cancel: 'ھەڵوەشاندنەوە',
  current: 'ئێستا',
  previous: 'پێشوو',
  clear: 'پاککردنەوە',
  hex: 'Hex',
  switchToSwatches: 'پیشاندانی نموونە ڕەنگەکان',
  switchToArea: 'پیشاندانی ناوچەی ڕەنگ',
  saturation: 'تێری',
  brightness: 'ڕووناکی',
  hue: 'تۆنی ڕەنگ',
  alpha: 'ئەلفا',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ڕەنگ',
  saturation: 'تێری',
  brightness: 'ڕووناکی',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'تۆنی ڕەنگ',
  alpha: 'ئەلفا',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'پاککردنەوە',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'بێ ڕەنگ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ڕەنگەکان',
  noColor: 'بێ ڕەنگ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'گۆڕینی قسە بۆ دەق',
  start: 'دەستپێکردنی گوێگرتن',
  stop: 'وەستاندنی گوێگرتن',
  unsupported: 'ناسینەوەی قسە لەم وێبگەڕەدا پشتگیری ناکرێت',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ناردن',
});
