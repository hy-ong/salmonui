// Sindhi (Arabic script) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Every name and adjective is masculine, like "رنگ" (color).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'ڳاڙهو'],
  [45, 'نارنگي'],
  [70, 'پيلو'],
  [100, 'پيلاڻ مائل سائو'],
  [155, 'سائو'],
  [190, 'فيروزي'],
  [250, 'نيرو'],
  [285, 'واڱڻائي'],
  [330, 'ميجنٽا'],
  [345, 'گلابي'],
  [361, 'ڳاڙهو'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ڳاڙهو';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'شفاف';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'تمام گهرو ' : l < 38 ? 'گهرو ' : l > 85 ? 'تمام هلڪو ' : l > 65 ? 'هلڪو ' : '';
  let name: string;
  if (l < 6) name = 'ڪارو';
  else if (l > 97) name = 'اڇو';
  else if (s < 10) name = `${lightness}سرمئي`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'نارنگي' || hue === 'ڳاڙهو') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'سرمئي مائل ' : s > 85 ? 'شوخ ' : ''}${brown ? 'ناسي' : hue}`;
  }
  return color.alpha < 1 ? `${name}، غير شفافيت ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'صاف ڪريو',
  showPassword: 'پاسورڊ ڏيکاريو',
  search: 'ڳولا',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'صاف ڪريو',
  incomplete: 'قدر مڪمل ڪريو.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'وڌايو',
  decrement: 'گهٽايو',
  clear: 'صاف ڪريو',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} اکر لکو', other: 'سڀئي {0} اکر لکو' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'تارا: {1} مان {0}',
  clear: 'درجابندي صاف ڪريو',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'گهٽ ۾ گهٽ',
  end: 'وڌ ۾ وڌ',
  thumb: 'قدر {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'فائلون چونڊيو يا هتي ڇڪي آڻيو',
  uploadAll: 'اپلوڊ ڪريو',
  clearAll: 'صاف ڪريو',
  removeFile: 'هٽايو: {0}',
  cancelFile: 'رد ڪريو: {0}',
  retryFile: 'ٻيهر ڪوشش ڪريو: {0}',
  filesAdded: { one: '{0} فائل شامل ٿي', other: '{0} فائلون شامل ٿيون' },
  preparing: 'عمل هيٺ آهي',
  queued: 'تيار',
  uploading: 'اپلوڊ ٿي رهي آهي',
  uploaded: 'اپلوڊ ٿي وئي',
  error: 'اپلوڊ ناڪام ٿيو',
  canceled: 'رد ڪئي وئي',
  type: 'هن قسم جي فائل جي اجازت ناهي',
  tooSmall: '{0} کان ننڍي آهي',
  tooLarge: '{0} کان وڏي آهي',
  tooMany: { one: '{0} فائل کان وڌيڪ آهن', other: '{0} فائلن کان وڌيڪ آهن' },
  upload: 'اپلوڊ ناڪام ٿيو',
  remove: 'هٽائڻ ناڪام ٿيو',
  previewFile: 'پيش نظارو ڏسو: {0}',
  downloadFile: 'ڊائونلوڊ ڪريو: {0}',
  rejected: 'فائل رد ڪئي وئي',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'دستخط، خالي',
  signed: 'دستخط، ٿيل',
  typeMode: 'پنهنجو نالو لکو',
  typeLabel: 'نالو',
  clear: 'صاف ڪريو',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'رنگ',
  dialog: 'رنگ جي چونڊ',
  area: 'رنگ جي گهرائي ۽ روشني',
  colors: 'رنگن جي فهرست',
  recentColors: 'تازو استعمال ٿيل رنگ',
  noColor: 'ڪوبه رنگ ناهي',
  apply: 'لاڳو ڪريو',
  cancel: 'رد ڪريو',
  current: 'موجوده',
  previous: 'پويون',
  clear: 'صاف ڪريو',
  hex: 'Hex',
  switchToSwatches: 'رنگن جا نمونا ڏيکاريو',
  switchToArea: 'رنگ جو ميدان ڏيکاريو',
  saturation: 'رنگ جي گهرائي',
  brightness: 'روشني',
  hue: 'رنگ جو قسم',
  alpha: 'الفا',
  format: 'رنگ جو فارميٽ',
  solid: 'هڪ رنگ',
  gradient: 'گريڊيئنٽ',
  stop: 'رنگ جو نقطو {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'رنگ',
  saturation: 'رنگ جي گهرائي',
  brightness: 'روشني',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'رنگ جو قسم',
  alpha: 'الفا',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'صاف ڪريو',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ڪوبه رنگ ناهي',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'رنگن جي فهرست',
  noColor: 'ڪوبه رنگ ناهي',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'آواز کي لکت ۾ بدلايو',
  start: 'ٻڌڻ شروع ڪريو',
  stop: 'ٻڌڻ بند ڪريو',
  unsupported: 'هن برائوزر ۾ آواز جي سڃاڻپ جي سهولت موجود ناهي',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'جمع ڪرايو',
});
