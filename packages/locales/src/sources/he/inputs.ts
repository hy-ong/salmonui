// he text of the @salmonui/inputs families (see ../he.ts). The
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
  [15, 'אדום'],
  [45, 'כתום'],
  [70, 'צהוב'],
  [100, 'ירוק צהבהב'],
  [155, 'ירוק'],
  [190, 'ציאן'],
  [250, 'כחול'],
  [285, 'סגול'],
  [330, 'מג׳נטה'],
  [345, 'ורוד'],
  [361, 'אדום'],
];

/** The hue's name for the hue slider's `aria-valuetext`. Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'אדום';

/**
 * A Hebrew description of a color for `aria-valuetext` and swatch names; the
 * adjectives follow the color. Not exported: every named export of this file
 * is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'שקוף';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' כהה מאוד' : l < 38 ? ' כהה' : l > 85 ? ' בהיר מאוד' : l > 65 ? ' בהיר' : '';
  let name: string;
  if (l < 6) name = 'שחור';
  else if (l > 97) name = 'לבן';
  else if (s < 10) name = `אפור${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'כתום' || hue === 'אדום') && l < 38 && s < 85;
    name = `${brown ? 'חום' : hue}${s < 35 ? ' אפרפר' : s > 85 ? ' עז' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, אטימות ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ניקוי',
  showPassword: 'הצגת הסיסמה',
  search: 'חיפוש',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ניקוי',
  incomplete: 'יש להשלים את הערך.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'הגדלה',
  decrement: 'הקטנה',
  clear: 'ניקוי',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'יש להזין תו אחד ({0})', two: 'יש להזין את כל {0} התווים', other: 'יש להזין את כל {0} התווים' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} מתוך כוכב אחד ({1})', two: '{0} מתוך {1} כוכבים', other: '{0} מתוך {1} כוכבים' },
  clear: 'ניקוי הדירוג',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'מינימום',
  end: 'מקסימום',
  thumb: 'ערך {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'עיון בקבצים או גרירה לכאן',
  uploadAll: 'העלאה',
  clearAll: 'ניקוי',
  removeFile: 'הסרה: {0}',
  cancelFile: 'ביטול: {0}',
  retryFile: 'ניסיון חוזר: {0}',
  filesAdded: { one: 'נוסף קובץ אחד ({0})', two: 'נוספו {0} קבצים', other: 'נוספו {0} קבצים' },
  preparing: 'בעיבוד',
  queued: 'מוכן',
  uploading: 'בהעלאה',
  uploaded: 'הועלה',
  error: 'ההעלאה נכשלה',
  canceled: 'בוטל',
  type: 'סוג הקובץ אינו מותר',
  tooSmall: 'קטן מ-{0}',
  tooLarge: 'גדול מ-{0}',
  tooMany: { one: 'יותר מקובץ אחד ({0})', two: 'יותר מ-{0} קבצים', other: 'יותר מ-{0} קבצים' },
  upload: 'ההעלאה נכשלה',
  remove: 'ההסרה נכשלה',
  previewFile: 'תצוגה מקדימה: {0}',
  downloadFile: 'הורדה: {0}',
  rejected: 'הקובץ נדחה',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'חתימה, ריקה',
  signed: 'חתימה, נחתמה',
  typeMode: 'הקלדת השם',
  typeLabel: 'שם',
  clear: 'ניקוי',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'צבע',
  dialog: 'בורר הצבעים',
  area: 'רוויה ובהירות',
  colors: 'צבעים',
  recentColors: 'צבעים אחרונים',
  noColor: 'ללא צבע',
  apply: 'החלה',
  cancel: 'ביטול',
  current: 'נוכחי',
  previous: 'קודם',
  clear: 'ניקוי',
  hex: 'Hex',
  switchToSwatches: 'הצגת דוגמאות הצבע',
  switchToArea: 'הצגת אזור הצבע',
  saturation: 'רוויה',
  brightness: 'בהירות',
  hue: 'גוון',
  alpha: 'אטימות',
  format: 'תבנית צבע',
  solid: 'אחיד',
  gradient: 'מעבר צבעים',
  stop: 'נקודת צבע {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'צבע',
  saturation: 'רוויה',
  brightness: 'בהירות',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'גוון',
  alpha: 'אטימות',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ניקוי',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ללא צבע',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'צבעים',
  noColor: 'ללא צבע',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'המרת דיבור לטקסט',
  start: 'התחלת ההאזנה',
  stop: 'עצירת ההאזנה',
  unsupported: 'זיהוי דיבור אינו זמין בדפדפן הזה',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'שליחה',
});
