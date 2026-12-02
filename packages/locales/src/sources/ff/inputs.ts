// Fula (Latin) text of the @salmonui/inputs families. The `validation*` keys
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
  [15, 'boɗeere'],
  [45, 'noone lemuune'],
  [70, 'oolɗeere'],
  [100, 'haakɗeere oolɗeere'],
  [155, 'haakɗeere'],
  [190, 'bulaare haakɗeere'],
  [250, 'bulaare'],
  [285, 'boɗeere bulaare'],
  [330, 'bulaare boɗeere'],
  [345, 'boɗeere daneere'],
  [361, 'boɗeere'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'boɗeere';

/**
 * A Fula description of a color: the modifiers follow the color. Not
 * exported: every named export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ƴeewtotoo';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', niɓɓuɗum no feewi' : l < 38 ? ', niɓɓuɗum' : l > 85 ? ', jalbuɗum no feewi' : l > 65 ? ', jalbuɗum' : '';
  let name: string;
  if (l < 6) name = 'ɓaleere';
  else if (l > 97) name = 'daneere';
  else if (s < 10) name = `noone ndoondi${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'noone lemuune' || hue === 'boɗeere') && l < 38 && s < 85;
    name = `${brown ? 'noone leydi' : hue}${s < 35 ? ', ndoondiwal' : s > 85 ? ', jalbaari' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, niɓɓeende ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Laɓɓin',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Laɓɓin',
  incomplete: 'Tiiɗno timmin foondu ndu.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Ɓeydu',
  decrement: 'Ustu',
  clear: 'Laɓɓin',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Naatnu alkule ɗee fof ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Koode: {0} e nder {1}',
  clear: 'Ittu koode',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Ko ɓuri famɗude',
  end: 'Ko ɓuri mawnude',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Yiylo walla ɗaccu fisiyeeji ɗoo',
  uploadAll: 'Ɓantu',
  clearAll: 'Laɓɓin',
  removeFile: 'Ittu {0}',
  cancelFile: 'Haaytu {0}',
  retryFile: 'Eto {0} kadi',
  filesAdded: 'Fisiyeeji ɓeydaaɗi: {0}',
  queued: 'Ina hebii',
  uploading: 'Ina ɓantee',
  uploaded: 'Ɓantaama',
  error: 'Ɓantugol roŋkii',
  canceled: 'Haaytaama',
  type: 'Fannu fisiyee oo jaɓaaka',
  tooSmall: 'Ina famɗi {0}',
  tooLarge: 'Ina ɓuri {0}',
  tooMany: 'Fisiyeeji ina ɓuri {0}',
  upload: 'Ɓantugol roŋkii',
  remove: 'Ittugol roŋkii',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Siifannde, meho',
  signed: 'Siifannde, siifaama',
  typeMode: 'Windu innde maa',
  typeLabel: 'Innde',
  clear: 'Laɓɓin',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Noone',
  dialog: 'Suɓorde noone',
  area: 'Tiiɗnde noone e jalbeende',
  colors: 'Nooneeji',
  recentColors: 'Nooneeji ɓurɗi hesɗude',
  noColor: 'Alaa noone',
  apply: 'Huutoro',
  cancel: 'Haaytu',
  current: 'Jooni',
  previous: 'Ko adii',
  clear: 'Laɓɓin',
  hex: 'Hex',
  switchToSwatches: 'Hollu nooneeji',
  switchToArea: 'Hollu nokku noone',
  saturation: 'Tiiɗnde noone',
  brightness: 'Jalbeende',
  hue: 'Noone',
  alpha: 'Niɓɓeende',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Noone',
  saturation: 'Tiiɗnde noone',
  brightness: 'Jalbeende',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Noone',
  alpha: 'Niɓɓeende',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Laɓɓin',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Alaa noone',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Nooneeji',
  noColor: 'Alaa noone',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Haala e binndi',
  start: 'Fuɗɗo heɗaade',
  stop: 'Darnu heɗaade',
  unsupported: 'Heɗagol haala waawaaka ɗoo',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Neldu',
});
