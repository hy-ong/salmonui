// Urdu text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'سرخ'],
  [45, 'نارنجی'],
  [70, 'زرد'],
  [100, 'زردی مائل سبز'],
  [155, 'سبز'],
  [190, 'فیروزی'],
  [250, 'نیلا'],
  [285, 'جامنی'],
  [330, 'میجنٹا'],
  [345, 'گلابی'],
  [361, 'سرخ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'سرخ';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'شفاف';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'بہت گہرا ' : l < 38 ? 'گہرا ' : l > 85 ? 'بہت ہلکا ' : l > 65 ? 'ہلکا ' : '';
  let name: string;
  if (l < 6) name = 'سیاہ';
  else if (l > 97) name = 'سفید';
  else if (s < 10) name = `${lightness}سرمئی`;
  else {
    const hue = hueName(color.hue);
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'سرمئی مائل ' : s > 85 ? 'شوخ ' : ''}${brown ? 'بھورا' : hue}`;
  }
  return color.alpha < 1 ? `${name}، غیر شفافیت ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'صاف کریں',
  showPassword: 'پاس ورڈ دکھائیں',
  search: 'تلاش کریں',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'صاف کریں',
  incomplete: 'براہ کرم قدر مکمل کریں۔',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'بڑھائیں',
  decrement: 'گھٹائیں',
  clear: 'صاف کریں',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'سب حروف درج کریں (کل {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'ستارے: {1} میں سے {0}',
  clear: 'ریٹنگ صاف کریں',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'کم از کم',
  end: 'زیادہ سے زیادہ',
  thumb: 'قدر {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'فائلیں منتخب کریں یا یہاں چھوڑیں',
  uploadAll: 'اپ لوڈ کریں',
  clearAll: 'صاف کریں',
  removeFile: 'ہٹائیں: {0}',
  cancelFile: 'منسوخ کریں: {0}',
  retryFile: 'دوبارہ کوشش کریں: {0}',
  filesAdded: { one: '{0} فائل شامل ہو گئی', other: '{0} فائلیں شامل ہو گئیں' },
  preparing: 'کارروائی جاری ہے',
  queued: 'تیار',
  uploading: 'اپ لوڈ ہو رہا ہے',
  uploaded: 'اپ لوڈ ہو گیا',
  error: 'اپ لوڈ ناکام ہو گیا',
  canceled: 'منسوخ شدہ',
  type: 'اس قسم کی فائل کی اجازت نہیں',
  tooSmall: '{0} سے چھوٹی فائل',
  tooLarge: '{0} سے بڑی فائل',
  tooMany: { one: '{0} فائل سے زیادہ', other: '{0} فائلوں سے زیادہ' },
  upload: 'اپ لوڈ ناکام ہو گیا',
  remove: 'ہٹانا ناکام ہو گیا',
  previewFile: 'پیش منظر دیکھیں: {0}',
  downloadFile: 'ڈاؤن لوڈ کریں: {0}',
  rejected: 'فائل مسترد کر دی گئی',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'دستخط، خالی',
  signed: 'دستخط، دستخط شدہ',
  typeMode: 'اپنا نام ٹائپ کریں',
  typeLabel: 'نام',
  clear: 'صاف کریں',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'رنگ',
  dialog: 'رنگ کا انتخاب',
  area: 'رنگ کی شدت اور چمک',
  colors: 'رنگ',
  recentColors: 'حالیہ رنگ',
  noColor: 'کوئی رنگ نہیں',
  apply: 'لاگو کریں',
  cancel: 'منسوخ کریں',
  current: 'موجودہ',
  previous: 'پچھلا',
  clear: 'صاف کریں',
  hex: 'ہیکس',
  switchToSwatches: 'رنگوں کے نمونے دکھائیں',
  switchToArea: 'رنگ کا علاقہ دکھائیں',
  saturation: 'رنگ کی شدت',
  brightness: 'چمک',
  hue: 'رنگت',
  alpha: 'الفا',
  format: 'رنگ کا فارمیٹ',
  solid: 'ایک رنگ',
  gradient: 'گریڈیئنٹ',
  stop: 'رنگ کا اسٹاپ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'رنگ',
  saturation: 'رنگ کی شدت',
  brightness: 'چمک',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'رنگت',
  alpha: 'الفا',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'صاف کریں',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'کوئی رنگ نہیں',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'رنگ',
  noColor: 'کوئی رنگ نہیں',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'آواز سے متن',
  start: 'سننا شروع کریں',
  stop: 'سننا بند کریں',
  unsupported: 'یہ براؤزر آواز کی شناخت کو سپورٹ نہیں کرتا',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'جمع کرائیں',
});
