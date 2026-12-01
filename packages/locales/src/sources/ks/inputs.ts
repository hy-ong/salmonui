// Kashmiri (Perso-Arabic) text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'وۄزُل'],
  [45, 'نارنٛجی'],
  [70, 'لیٚدُر'],
  [100, 'لیٚدُر سبز'],
  [155, 'سبز'],
  [190, 'فیروزی'],
  [250, 'نیٖل'],
  [285, 'بنفشی'],
  [330, 'میجنٹا'],
  [345, 'گُلٲبی'],
  [361, 'وۄزُل'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'وۄزُل';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'شَفاف';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'واریاہ گہرٕ ' : l < 38 ? 'گہرٕ ' : l > 85 ? 'واریاہ ہلکہٕ ' : l > 65 ? 'ہلکہٕ ' : '';
  let name: string;
  if (l < 6) name = 'کرٛہُن';
  else if (l > 97) name = 'سَفید';
  else if (s < 10) name = `${lightness}سُرمٕۍ`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'نارنٛجی' || hue === 'وۄزُل') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'سُرمٕۍ مایِل ' : s > 85 ? 'شوخ ' : ''}${brown ? 'بادٲمی' : hue}`;
  }
  return color.alpha < 1 ? `${name}، ${Math.round(color.alpha * 100)}% غٲر شَفاف` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'صاف کٔرِو',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'صاف کٔرِو',
  incomplete: 'قیٖمَت مُکمَل کٔرِو۔',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'زیادٕ کٔرِو',
  decrement: 'کَم کٔرِو',
  clear: 'صاف کٔرِو',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: '{0} حَرف دٲخِل کٔرِو', other: 'سٲری {0} حَرف دٲخِل کٔرِو' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} / {1} سِتارٕ',
  clear: 'ریٹِنگ صاف کٔرِو',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'کَم از کَم',
  end: 'زیادٕ کھۄتہٕ زیادٕ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'فایِل ژھانٛڈِو یا یوٗت ترٲوِو',
  uploadAll: 'اَپلوڈ کٔرِو',
  clearAll: 'صاف کٔرِو',
  removeFile: 'کَڈِو: {0}',
  cancelFile: 'منسوٗخ کٔرِو: {0}',
  retryFile: 'دوبارٕ کوشش کٔرِو: {0}',
  filesAdded: { one: 'شٲمِل: {0} فایِل', other: 'شٲمِل: {0} فایِل' },
  queued: 'تَیار',
  uploading: 'اَپلوڈ گژھان',
  uploaded: 'اَپلوڈ مُکمَل',
  error: 'اَپلوڈ ناکام',
  canceled: 'منسوٗخ',
  type: 'یتھ قِسمٕچ فایِل چھےٚ نہٕ اِجازَت',
  tooSmall: '{0} کھۄتہٕ لۄکُٹ',
  tooLarge: '{0} کھۄتہٕ بوڑ',
  tooMany: { one: '{0} کھۄتہٕ زیادٕ فایِل', other: '{0} کھۄتہٕ زیادٕ فایِل' },
  upload: 'اَپلوڈ ناکام',
  remove: 'کَڈُن ناکام',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'دَستخَط، خٲلی',
  signed: 'دَستخَط، کَرنہٕ آمُت',
  typeMode: 'پَنُن ناو لیٚکھِو',
  typeLabel: 'ناو',
  clear: 'صاف کٔرِو',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'رنٛگ',
  dialog: 'رنٛگ ژارَن وول',
  area: 'رنٛگٕچ گَہرٲے تہٕ گاشہٕ',
  colors: 'رنٛگ',
  recentColors: 'حالیہ رنٛگ',
  noColor: 'کانٛہہ رنٛگ نہٕ',
  apply: 'لاگوٗ کٔرِو',
  cancel: 'منسوٗخ کٔرِو',
  current: 'موجوٗدٕ',
  previous: 'برۄنٛہِم',
  clear: 'صاف کٔرِو',
  hex: 'ہیکس',
  switchToSwatches: 'رنٛگَن ہٕنٛد نموٗنہٕ ہاوِو',
  switchToArea: 'رنٛگُک علاقہٕ ہاوِو',
  saturation: 'رنٛگٕچ گَہرٲے',
  brightness: 'گاشہٕ',
  hue: 'رنٛگُک شیڈ',
  alpha: 'اَلفا',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'رنٛگ',
  saturation: 'رنٛگٕچ گَہرٲے',
  brightness: 'گاشہٕ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'رنٛگُک شیڈ',
  alpha: 'اَلفا',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'صاف کٔرِو',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'کانٛہہ رنٛگ نہٕ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'رنٛگ',
  noColor: 'کانٛہہ رنٛگ نہٕ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'تقریر پؠٹھٕ مَتَن',
  start: 'بوزُن شروٗع کٔرِو',
  stop: 'بوزُن رُکٲوِو',
  unsupported: 'یتھ براوزَرس منٛز چھےٚ نہٕ تقریر پَرزناونٕچ سہولَت',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'جمع کٔرِو',
});
