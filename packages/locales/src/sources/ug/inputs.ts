// Uyghur (Arabic script) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'قىزىل'],
  [45, 'ئاپېلسىن رەڭ'],
  [70, 'سېرىق'],
  [100, 'سېرىق يېشىل'],
  [155, 'يېشىل'],
  [190, 'ھاۋا رەڭ'],
  [250, 'كۆك'],
  [285, 'بىنەپشە رەڭ'],
  [330, 'سۆسۈن'],
  [345, 'ھالرەڭ'],
  [361, 'قىزىل'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'قىزىل';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'سۈزۈك';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'بەك قېنىق ' : l < 38 ? 'قېنىق ' : l > 85 ? 'بەك سۇس ' : l > 65 ? 'سۇس ' : '';
  let name: string;
  if (l < 6) name = 'قارا';
  else if (l > 97) name = 'ئاق';
  else if (s < 10) name = `${lightness}كۈلرەڭ`;
  else {
    const hue = hueName(color.hue);
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'كۈلرەڭ تۈسلۈك ' : s > 85 ? 'يارقىن ' : ''}${brown ? 'قوڭۇر' : hue}`;
  }
  return color.alpha < 1 ? `${name}، سۈزۈك ئەمەسلىكى ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'تازىلاش',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'تازىلاش',
  incomplete: 'قىممەتنى تولۇق كىرگۈزۈڭ.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'كۆپەيتىش',
  decrement: 'ئازايتىش',
  clear: 'تازىلاش',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'بارلىق {0} ھەرپنى كىرگۈزۈڭ',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} / {1} يۇلتۇز',
  clear: 'باھانى تازىلاش',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ئەڭ كىچىك',
  end: 'ئەڭ چوڭ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ھۆججەت تاللاڭ ياكى بۇ يەرگە تاشلاڭ',
  uploadAll: 'يۈكلەش',
  clearAll: 'تازىلاش',
  removeFile: 'چىقىرىۋېتىش: {0}',
  cancelFile: 'بىكار قىلىش: {0}',
  retryFile: 'قايتا سىناش: {0}',
  filesAdded: '{0} ھۆججەت قوشۇلدى',
  queued: 'تەييار',
  uploading: 'يۈكلىنىۋاتىدۇ',
  uploaded: 'يۈكلەندى',
  error: 'يۈكلەش مەغلۇپ بولدى',
  canceled: 'بىكار قىلىندى',
  type: 'بۇ تىپتىكى ھۆججەتكە رۇخسەت يوق',
  tooSmall: 'ئەڭ كىچىك چوڭلۇق: {0}',
  tooLarge: 'ئەڭ چوڭ چوڭلۇق: {0}',
  tooMany: 'ھۆججەت سانىنىڭ چېكى: {0}',
  upload: 'يۈكلەش مەغلۇپ بولدى',
  remove: 'چىقىرىۋېتىش مەغلۇپ بولدى',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ئىمزا، بوش',
  signed: 'ئىمزا، ئىمزا قويۇلدى',
  typeMode: 'ئىسمىڭىزنى يېزىڭ',
  typeLabel: 'ئىسىم',
  clear: 'تازىلاش',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'رەڭ',
  dialog: 'رەڭ تاللىغۇچ',
  area: 'تويۇنۇش دەرىجىسى ۋە يورۇقلۇق',
  colors: 'رەڭلەر',
  recentColors: 'يېقىنقى رەڭلەر',
  noColor: 'رەڭسىز',
  apply: 'قوللىنىش',
  cancel: 'بىكار قىلىش',
  current: 'نۆۋەتتىكى',
  previous: 'ئالدىنقى',
  clear: 'تازىلاش',
  hex: 'HEX',
  switchToSwatches: 'رەڭ ئۆرنەكلىرىنى كۆرسىتىش',
  switchToArea: 'رەڭ رايونىنى كۆرسىتىش',
  saturation: 'تويۇنۇش دەرىجىسى',
  brightness: 'يورۇقلۇق',
  hue: 'رەڭ تۈسى',
  alpha: 'ئالفا',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'رەڭ',
  saturation: 'تويۇنۇش دەرىجىسى',
  brightness: 'يورۇقلۇق',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'رەڭ تۈسى',
  alpha: 'ئالفا',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'تازىلاش',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'رەڭسىز',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'رەڭلەر',
  noColor: 'رەڭسىز',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ئاۋازنى تېكىستكە ئايلاندۇرۇش',
  start: 'ئاڭلاشنى باشلاش',
  stop: 'ئاڭلاشنى توختىتىش',
  unsupported: 'بۇ توركۆرگۈ ئاۋاز تونۇشنى قوللىمايدۇ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'يوللاش',
});
