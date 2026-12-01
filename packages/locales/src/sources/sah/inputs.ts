// Sakha (Yakut) text of the @salmonui/inputs families. The `validation*` keys
// of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'кыһыл'],
  [45, 'саһархай кыһыл'],
  [70, 'араҕас'],
  [100, 'араҕас күөх'],
  [155, 'от күөх'],
  [190, 'халлаан күөх'],
  [250, 'күөх'],
  [285, 'фиолетовай'],
  [330, 'кыһыл фиолетовай'],
  [345, 'розовай'],
  [361, 'кыһыл'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'кыһыл';

/**
 * A Sakha description of a color ("хараҥа чаҕылхай күөх", "сырдык боро"):
 * the modifiers come before the color word and do not change. Not exported:
 * every named export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'тунаархай';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'наһаа хараҥа ' : l < 38 ? 'хараҥа ' : l > 85 ? 'наһаа сырдык ' : l > 65 ? 'сырдык ' : '';
  let name: string;
  if (l < 6) name = 'хара';
  else if (l > 97) name = 'үрүҥ';
  else if (s < 10) name = `${lightness}боро`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'саһархай кыһыл' || hue === 'кыһыл') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'бороҥ ' : s > 85 ? 'чаҕылхай ' : ''}${brown ? 'хоҥор' : hue}`;
  }
  return color.alpha < 1 ? `${name}, көстүүтэ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ыраастааһын',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ыраастааһын',
  incomplete: 'Бука диэн, суолтаны толору киллэриҥ.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Улаатыннарыы',
  decrement: 'Аччатыы',
  clear: 'Ыраастааһын',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Бары {0} бэлиэни киллэриҥ',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Сулус {0} / {1}',
  clear: 'Сыанабылы ыраастааһын',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Аччааһына',
  end: 'Муҥутуура',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Билэлэри талыҥ эбэтэр манна быраҕыҥ',
  uploadAll: 'Хачайдааһын',
  clearAll: 'Ыраастааһын',
  removeFile: 'Уһулуу: {0}',
  cancelFile: 'Көтүрүү: {0}',
  retryFile: 'Хатылааһын: {0}',
  filesAdded: 'Эбиллибит билэлэр: {0}',
  queued: 'Бэлэм',
  uploading: 'Хачайданар',
  uploaded: 'Хачайданна',
  error: 'Хачайдааһын сатаммата',
  canceled: 'Көтүрүлүннэ',
  type: 'Билэ бу көрүҥэ көҥүллэммэт',
  tooSmall: 'Кээмэйэ наһаа кыра (аччааһына {0})',
  tooLarge: 'Кээмэйэ наһаа улахан (муҥутуура {0})',
  tooMany: 'Билэ ахсаана наһаа элбэх (муҥутуура {0})',
  upload: 'Хачайдааһын сатаммата',
  remove: 'Уһулуу сатаммата',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Илии баттааһын, кураанах',
  signed: 'Илии баттааһын, баттаммыт',
  typeMode: 'Ааккытын суруйуҥ',
  typeLabel: 'Аата',
  clear: 'Ыраастааһын',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Өҥ',
  dialog: 'Өҥ талыыта',
  area: 'Өҥ хойуута уонна сырдыга',
  colors: 'Өҥнөр',
  recentColors: 'Соторутааҕы өҥнөр',
  noColor: 'Өҥө суох',
  apply: 'Туһаныы',
  cancel: 'Көтүрүү',
  current: 'Билиҥҥи',
  previous: 'Иннинээҕи',
  clear: 'Ыраастааһын',
  hex: 'Hex',
  switchToSwatches: 'Өҥ холобурдарын көрдөрүү',
  switchToArea: 'Өҥ хонуутун көрдөрүү',
  saturation: 'Өҥүн хойуута',
  brightness: 'Сырдыга',
  hue: 'Өҥүн тона',
  alpha: 'Альфа',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Өҥ',
  saturation: 'Өҥүн хойуута',
  brightness: 'Сырдыга',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Өҥүн тона',
  alpha: 'Альфа',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ыраастааһын',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Өҥө суох',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Өҥнөр',
  noColor: 'Өҥө суох',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Саҥаны тиэкискэ кубулутуу',
  start: 'Истиини саҕалааһын',
  stop: 'Истиини тохтотуу',
  unsupported: 'Бу браузерга саҥаны билии кыаллыбат',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Ыытыы',
});
