// fa text of the @salmonui/inputs families (see ../fa.ts). The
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
  [15, 'قرمز'],
  [45, 'نارنجی'],
  [70, 'زرد'],
  [100, 'سبز لیمویی'],
  [155, 'سبز'],
  [190, 'فیروزه‌ای'],
  [250, 'آبی'],
  [285, 'بنفش'],
  [330, 'سرخابی'],
  [345, 'صورتی'],
  [361, 'قرمز'],
];

/** The hue's name for the hue slider's `aria-valuetext`. Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'قرمز';

/**
 * A Persian description of a color for `aria-valuetext` and swatch names; the
 * adjectives follow the color. Not exported: every named export of this file
 * is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'شفاف';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' خیلی تیره' : l < 38 ? ' تیره' : l > 85 ? ' خیلی روشن' : l > 65 ? ' روشن' : '';
  let name: string;
  if (l < 6) name = 'سیاه';
  else if (l > 97) name = 'سفید';
  else if (s < 10) name = `خاکستری${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'نارنجی' || hue === 'قرمز') && l < 38 && s < 85;
    name = `${brown ? 'قهوه‌ای' : hue}${s < 35 ? ' کدر' : s > 85 ? ' تند' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}، ماتی ${Math.round(color.alpha * 100)}٪` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'پاک کردن',
  showPassword: 'نمایش گذرواژه',
  search: 'جستجو',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'پاک کردن',
  incomplete: 'لطفاً مقدار را کامل کنید.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'افزایش',
  decrement: 'کاهش',
  clear: 'پاک کردن',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'هر {0} نویسه را وارد کنید',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} از {1} ستاره',
  clear: 'پاک کردن امتیاز',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'حداقل',
  end: 'حداکثر',
  thumb: 'مقدار {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'انتخاب فایل یا رها کردن آن در اینجا',
  uploadAll: 'بارگذاری',
  clearAll: 'پاک کردن',
  removeFile: 'برداشتن {0}',
  cancelFile: 'لغو {0}',
  retryFile: 'تلاش دوباره برای {0}',
  filesAdded: '{0} فایل اضافه شد',
  preparing: 'در حال پردازش',
  queued: 'آماده',
  uploading: 'در حال بارگذاری',
  uploaded: 'بارگذاری شد',
  error: 'بارگذاری ناموفق بود',
  canceled: 'لغو شد',
  type: 'این نوع فایل مجاز نیست',
  tooSmall: 'کوچک‌تر از {0}',
  tooLarge: 'بزرگ‌تر از {0}',
  tooMany: 'بیش از {0} فایل',
  upload: 'بارگذاری ناموفق بود',
  remove: 'برداشتن ناموفق بود',
  previewFile: 'پیش‌نمایش {0}',
  downloadFile: 'دانلود {0}',
  rejected: 'فایل رد شد',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'امضا، خالی',
  signed: 'امضا، امضاشده',
  typeMode: 'تایپ نام',
  typeLabel: 'نام',
  clear: 'پاک کردن',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'رنگ',
  dialog: 'انتخابگر رنگ',
  area: 'اشباع و روشنایی',
  colors: 'رنگ‌ها',
  recentColors: 'رنگ‌های اخیر',
  noColor: 'بدون رنگ',
  apply: 'اعمال',
  cancel: 'لغو',
  current: 'فعلی',
  previous: 'قبلی',
  clear: 'پاک کردن',
  hex: 'Hex',
  switchToSwatches: 'نمایش نمونه‌های رنگ',
  switchToArea: 'نمایش ناحیهٔ رنگ',
  saturation: 'اشباع',
  brightness: 'روشنایی',
  hue: 'فام',
  alpha: 'ماتی',
  format: 'قالب رنگ',
  solid: 'یکدست',
  gradient: 'گرادیان',
  stop: 'نقطهٔ رنگ {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'رنگ',
  saturation: 'اشباع',
  brightness: 'روشنایی',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'فام',
  alpha: 'ماتی',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'پاک کردن',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'بدون رنگ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'رنگ‌ها',
  noColor: 'بدون رنگ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'تبدیل گفتار به متن',
  start: 'شروع شنیدن',
  stop: 'توقف شنیدن',
  unsupported: 'تشخیص گفتار در این مرورگر در دسترس نیست',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ارسال',
});
