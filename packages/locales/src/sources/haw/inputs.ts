// Hawaiian text of the @salmonui/inputs families. Hawaiian has the plural
// forms "one" and "other", but its nouns do not change. The color names put
// the describing words after the color, as Hawaiian does (ʻulaʻula pōuli).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees: the end and the name.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'ʻulaʻula'],
  [45, 'ʻalani'],
  [70, 'melemele'],
  [100, 'ʻōmaʻomaʻo melemele'],
  [155, 'ʻōmaʻomaʻo'],
  [190, 'uliuli ʻōmaʻomaʻo'],
  [250, 'polū'],
  [285, 'poni'],
  [330, 'poni ʻulaʻula'],
  [345, 'ʻākala'],
  [361, 'ʻulaʻula'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ʻulaʻula';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'aniani';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' pōuli loa' : l < 38 ? ' pōuli' : l > 85 ? ' mālamalama loa' : l > 65 ? ' mālamalama' : '';
  let name: string;
  if (l < 6) name = 'ʻeleʻele';
  else if (l > 97) name = 'keʻokeʻo';
  else if (s < 10) name = `ʻāhinahina${lightness}`;
  else {
    const hue = hueName(color.hue);
    // Dark, muted reds and oranges read as brown.
    const brown = (hue === 'ʻalani' || hue === 'ʻulaʻula') && l < 38 && s < 85;
    name = `${brown ? 'palaunu' : hue}${s < 35 ? ' ʻāhinahina iki' : s > 85 ? ' ʻōlino' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% paʻa ʻike` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hoʻohakahaka',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hoʻohakahaka',
  incomplete: 'E hoʻopiha piha i ka waiwai.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Hoʻonui',
  decrement: 'Hoʻēmi',
  clear: 'Hoʻohakahaka',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'E hoʻokomo i nā hua a pau ({0})', other: 'E hoʻokomo i nā hua a pau ({0})' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} o {1} hōkū', other: '{0} o {1} hōkū' },
  clear: 'Hoʻohakahaka i ka helu hōkū',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Haʻahaʻa loa',
  end: 'Kiʻekiʻe loa',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Huli a i ʻole kau mai i nā faila',
  uploadAll: 'Hoʻoili',
  clearAll: 'Hoʻohakahaka',
  removeFile: 'Kāpae: {0}',
  cancelFile: 'Hoʻopau: {0}',
  retryFile: 'Hoʻāʻo hou: {0}',
  filesAdded: { one: 'Ua hoʻohui ʻia {0} faila', other: 'Ua hoʻohui ʻia {0} faila' },
  queued: 'Mākaukau',
  uploading: 'Ke hoʻoili nei',
  uploaded: 'Ua hoʻoili ʻia',
  error: 'ʻAʻole i kūleʻa ka hoʻoili ʻana',
  canceled: 'Ua hoʻopau ʻia',
  type: 'ʻAʻole ʻae ʻia kēia ʻano faila',
  tooSmall: 'Liʻiliʻi ma mua o {0}',
  tooLarge: 'Nui ma mua o {0}',
  tooMany: { one: 'ʻOi aku ma mua o {0} faila', other: 'ʻOi aku ma mua o {0} faila' },
  upload: 'ʻAʻole i kūleʻa ka hoʻoili ʻana',
  remove: 'ʻAʻole i kūleʻa ke kāpae ʻana',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Pūlima, hakahaka',
  signed: 'Pūlima, ua pūlima ʻia',
  typeMode: 'Kikokiko i kou inoa',
  typeLabel: 'Inoa',
  clear: 'Hoʻohakahaka',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Waihoʻoluʻu',
  dialog: 'Mea koho waihoʻoluʻu',
  area: 'Paʻapū waihoʻoluʻu a me ka mālamalama',
  colors: 'Nā waihoʻoluʻu',
  recentColors: 'Nā waihoʻoluʻu hou nei',
  noColor: 'ʻAʻohe waihoʻoluʻu',
  apply: 'Hoʻohana',
  cancel: 'Hoʻopau',
  current: 'I kēia manawa',
  previous: 'Ma mua',
  clear: 'Hoʻohakahaka',
  hex: 'Hex',
  switchToSwatches: 'Hōʻike i nā laʻana waihoʻoluʻu',
  switchToArea: 'Hōʻike i ke kahua waihoʻoluʻu',
  saturation: 'Paʻapū waihoʻoluʻu',
  brightness: 'Mālamalama',
  hue: 'ʻAno waihoʻoluʻu',
  alpha: 'Alapa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Waihoʻoluʻu',
  saturation: 'Paʻapū waihoʻoluʻu',
  brightness: 'Mālamalama',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ʻAno waihoʻoluʻu',
  alpha: 'Alapa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hoʻohakahaka',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ʻAʻohe waihoʻoluʻu',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Nā waihoʻoluʻu',
  noColor: 'ʻAʻohe waihoʻoluʻu',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Leo i kikokikona',
  start: 'Hoʻomaka e hoʻolohe',
  stop: 'Hoʻōki i ka hoʻolohe',
  unsupported: 'ʻAʻole kākoʻo kēia polokalamu kele pūnaewele i ka ʻike leo',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Waiho',
});
