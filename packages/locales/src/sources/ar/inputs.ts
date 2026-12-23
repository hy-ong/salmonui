// ar text of the @salmonui/inputs families (see ../ar.ts). The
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
  [15, 'أحمر'],
  [45, 'برتقالي'],
  [70, 'أصفر'],
  [100, 'أخضر مصفر'],
  [155, 'أخضر'],
  [190, 'سماوي'],
  [250, 'أزرق'],
  [285, 'بنفسجي'],
  [330, 'أرجواني'],
  [345, 'وردي'],
  [361, 'أحمر'],
];

/** The hue's name for the hue slider's `aria-valuetext`. Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'أحمر';

/**
 * An Arabic description of a color for `aria-valuetext` and swatch names;
 * the adjectives follow the color. Not exported: every named export of this
 * file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'شفاف';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' داكن جدًا' : l < 38 ? ' داكن' : l > 85 ? ' فاتح جدًا' : l > 65 ? ' فاتح' : '';
  let name: string;
  if (l < 6) name = 'أسود';
  else if (l > 97) name = 'أبيض';
  else if (s < 10) name = `رمادي${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'برتقالي' || hue === 'أحمر') && l < 38 && s < 85;
    name = `${brown ? 'بني' : hue}${lightness}${s < 35 ? ' مائل إلى الرمادي' : s > 85 ? ' زاهٍ' : ''}`;
  }
  return color.alpha < 1 ? `${name}، العتامة ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'مسح',
  showPassword: 'إظهار كلمة المرور',
  search: 'بحث',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'مسح',
  incomplete: 'يُرجى إكمال القيمة.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'زيادة',
  decrement: 'إنقاص',
  clear: 'مسح',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: {
    zero: 'يُرجى إدخال {0} حرف',
    one: 'يُرجى إدخال حرف واحد ({0})',
    two: 'يُرجى إدخال الحرفين ({0})',
    few: 'يُرجى إدخال جميع الأحرف، وعددها {0}',
    many: 'يُرجى إدخال جميع الأحرف، وعددها {0}',
    other: 'يُرجى إدخال جميع الأحرف، وعددها {0}',
  },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: {
    zero: '{0} من {1} نجمة',
    one: '{0} من نجمة واحدة ({1})',
    two: '{0} من نجمتين ({1})',
    few: '{0} من {1} نجوم',
    many: '{0} من {1} نجمة',
    other: '{0} من {1} نجمة',
  },
  clear: 'مسح التقييم',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'الحد الأدنى',
  end: 'الحد الأقصى',
  thumb: 'القيمة {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'استعراض الملفات أو إفلاتها هنا',
  uploadAll: 'تحميل',
  clearAll: 'مسح',
  removeFile: 'إزالة {0}',
  cancelFile: 'إلغاء {0}',
  retryFile: 'إعادة محاولة {0}',
  filesAdded: {
    zero: 'تمت إضافة {0} ملف',
    one: 'تمت إضافة ملف واحد ({0})',
    two: 'تمت إضافة ملفين ({0})',
    few: 'تمت إضافة {0} ملفات',
    many: 'تمت إضافة {0} ملفًا',
    other: 'تمت إضافة {0} ملف',
  },
  preparing: 'قيد المعالجة',
  queued: 'جاهز',
  uploading: 'جارٍ التحميل',
  uploaded: 'تم التحميل',
  error: 'تعذّر التحميل',
  canceled: 'تم الإلغاء',
  type: 'نوع الملف غير مسموح به',
  tooSmall: 'أصغر من {0}',
  tooLarge: 'أكبر من {0}',
  tooMany: {
    zero: 'أكثر من {0} ملف',
    one: 'أكثر من ملف واحد ({0})',
    two: 'أكثر من ملفين ({0})',
    few: 'أكثر من {0} ملفات',
    many: 'أكثر من {0} ملفًا',
    other: 'أكثر من {0} ملف',
  },
  upload: 'تعذّر التحميل',
  remove: 'تعذّرت الإزالة',
  previewFile: 'معاينة {0}',
  downloadFile: 'تنزيل {0}',
  rejected: 'تم رفض الملف',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'التوقيع، فارغ',
  signed: 'التوقيع، تم التوقيع',
  typeMode: 'كتابة الاسم',
  typeLabel: 'الاسم',
  clear: 'مسح',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'اللون',
  dialog: 'منتقي الألوان',
  area: 'التشبع والسطوع',
  colors: 'الألوان',
  recentColors: 'الألوان المستخدمة مؤخرًا',
  noColor: 'بلا لون',
  apply: 'تطبيق',
  cancel: 'إلغاء',
  current: 'الحالي',
  previous: 'السابق',
  clear: 'مسح',
  hex: 'Hex',
  switchToSwatches: 'إظهار عينات الألوان',
  switchToArea: 'إظهار منطقة الألوان',
  saturation: 'التشبع',
  brightness: 'السطوع',
  hue: 'تدرج اللون',
  alpha: 'العتامة',
  format: 'تنسيق اللون',
  solid: 'لون خالص',
  gradient: 'تدرج لوني',
  stop: 'نقطة اللون {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'اللون',
  saturation: 'التشبع',
  brightness: 'السطوع',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'تدرج اللون',
  alpha: 'العتامة',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'مسح',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'بلا لون',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'الألوان',
  noColor: 'بلا لون',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'تحويل الكلام إلى نص',
  start: 'بدء الاستماع',
  stop: 'إيقاف الاستماع',
  unsupported: 'التعرّف على الكلام غير متاح في هذا المتصفح',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'إرسال',
});
