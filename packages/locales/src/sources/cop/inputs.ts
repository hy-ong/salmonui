// Coptic (Bohairic) text of the @salmonui/inputs families. The `validation*`
// keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Native color words where Bohairic has them (white, black, red), Greek
// loans for the others. The qualifiers follow the color as relative clauses.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'ⲑⲣⲟϣ'],
  [45, 'ⲕⲓⲣⲣⲟⲛ'],
  [70, 'ⲝⲁⲛⲑⲟⲛ'],
  [100, 'ⲝⲁⲛⲑⲟⲛ ⲛⲉⲙ ⲭⲗⲱⲣⲟⲛ'],
  [155, 'ⲭⲗⲱⲣⲟⲛ'],
  [190, 'ⲅⲗⲁⲩⲕⲟⲛ'],
  [250, 'ⲕⲩⲁⲛⲟⲛ'],
  [285, 'ⲡⲟⲣⲫⲩⲣⲁ'],
  [330, 'ⲁⲗⲏⲑⲓⲛⲟⲛ'],
  [345, 'ⲣⲟⲇⲟⲛ'],
  [361, 'ⲑⲣⲟϣ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ⲑⲣⲟϣ';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ⲙⲙⲟⲛ ⲭⲣⲱⲙⲁ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' ⲉϥⲭⲁⲕⲓ ⲉⲙⲁϣⲱ' : l < 38 ? ' ⲉϥⲭⲁⲕⲓ' : l > 85 ? ' ⲉϥⲟⲩⲱⲓⲛⲓ ⲉⲙⲁϣⲱ' : l > 65 ? ' ⲉϥⲟⲩⲱⲓⲛⲓ' : '';
  let name: string;
  if (l < 6) name = 'ⲭⲁⲙⲉ';
  else if (l > 97) name = 'ⲟⲩⲱⲃϣ';
  else if (s < 10) name = `ⲫⲁⲓⲟⲛ${lightness}`;
  else {
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${brown ? 'ⲕⲁϩⲓ' : hueName(color.hue)}${lightness}${s < 35 ? ' ⲉϥⲟⲓ ⲙⲫⲁⲓⲟⲛ' : s > 85 ? ' ⲉϥⲙⲟϩ' : ''}`;
  }
  return color.alpha < 1 ? `${name}, ⲡⲓⲟⲩⲱⲛϩ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ϥⲱⲧⲉ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ϥⲱⲧⲉ',
  incomplete: 'ⲁⲣⲓⲡⲉⲙⲡϣⲁ ⲛϫⲉⲕ ϯⲧⲓⲙⲏ ⲉⲃⲟⲗ.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'ⲧⲁϣⲟ',
  decrement: 'ⲧⲥⲉⲃⲓⲟ',
  clear: 'ϥⲱⲧⲉ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'ⲥϧⲁⲓ ⲛⲛⲓⲥⲧⲟⲓⲭⲓⲟⲛ ⲧⲏⲣⲟⲩ ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'ⲛⲓⲥⲓⲟⲩ: {0} / {1}',
  clear: 'ϥⲱⲧⲉ ⲙⲡⲓⲧⲁⲓⲟ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'ⲉⲗⲁⲭⲓⲥⲧⲟⲛ',
  end: 'ⲙⲉⲅⲓⲥⲧⲟⲛ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'ⲥⲱⲧⲡ ⲓⲉ ⲭⲱ ⲛϩⲁⲛⲭⲁⲣⲧⲏⲥ ⲙⲡⲁⲓⲙⲁ',
  uploadAll: 'ⲟⲩⲱⲣⲡ ⲉⲡϣⲱⲓ',
  clearAll: 'ϥⲱⲧⲉ',
  removeFile: 'ⲱⲗⲓ: {0}',
  cancelFile: 'ⲃⲱⲗ ⲉⲃⲟⲗ: {0}',
  retryFile: 'ⲉⲣⲡⲓⲣⲁⲍⲓⲛ ⲛⲕⲉⲥⲟⲡ: {0}',
  filesAdded: 'ⲛⲓⲭⲁⲣⲧⲏⲥ ⲉⲧⲁⲩⲟⲩⲁϩⲟⲩ: {0}',
  queued: 'ϥⲥⲉⲃⲧⲱⲧ',
  uploading: 'ⲥⲉⲟⲩⲱⲣⲡ ⲙⲙⲟϥ ⲉⲡϣⲱⲓ',
  uploaded: 'ⲁⲩⲟⲩⲟⲣⲡϥ ⲉⲡϣⲱⲓ',
  error: 'ⲙⲡⲟⲩⲟⲩⲟⲣⲡϥ ⲉⲡϣⲱⲓ',
  canceled: 'ⲁⲩⲃⲟⲗϥ ⲉⲃⲟⲗ',
  type: 'ⲡⲁⲓⲅⲉⲛⲟⲥ ⲛⲭⲁⲣⲧⲏⲥ ⲙⲙⲟⲛ ⲉⲝⲟⲩⲥⲓⲁ ⲙⲙⲟϥ',
  tooSmall: 'ϥⲥⲟⲃⲕ ⲉϩⲟⲩⲉ {0}',
  tooLarge: 'ϥⲟϣ ⲉϩⲟⲩⲉ {0}',
  tooMany: 'ⲛⲓⲭⲁⲣⲧⲏⲥ ⲥⲉⲟϣ ⲉϩⲟⲩⲉ {0}',
  upload: 'ⲙⲡⲟⲩⲟⲩⲟⲣⲡϥ ⲉⲡϣⲱⲓ',
  remove: 'ⲙⲡⲟⲩϣϫⲉⲙϫⲟⲙ ⲛⲱⲗⲓ ⲙⲙⲟϥ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'ⲡⲓⲥϧⲁⲓ ⲛⲧⲉ ⲡⲓⲣⲁⲛ, ϣⲟⲩⲓⲧ',
  signed: 'ⲡⲓⲥϧⲁⲓ ⲛⲧⲉ ⲡⲓⲣⲁⲛ, ⲁⲩⲥϧⲏⲧϥ',
  typeMode: 'ⲥϧⲁⲓ ⲙⲡⲉⲕⲣⲁⲛ',
  typeLabel: 'ⲡⲓⲣⲁⲛ',
  clear: 'ϥⲱⲧⲉ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'ⲭⲣⲱⲙⲁ',
  dialog: 'ⲡⲓⲥⲱⲧⲡ ⲛⲧⲉ ⲡⲓⲭⲣⲱⲙⲁ',
  area: 'ⲡⲓⲙⲟϩ ⲛⲉⲙ ⲡⲓⲟⲩⲱⲓⲛⲓ',
  colors: 'ⲛⲓⲭⲣⲱⲙⲁ',
  recentColors: 'ⲛⲓⲭⲣⲱⲙⲁ ⲉⲧⲁⲩⲉⲣⲭⲣⲁⲥⲑⲉ ⲙⲙⲱⲟⲩ ⲛⲥⲁϩⲁⲉ',
  noColor: 'ⲙⲙⲟⲛ ⲭⲣⲱⲙⲁ',
  apply: 'ⲧⲁϫⲣⲟ',
  cancel: 'ⲃⲱⲗ ⲉⲃⲟⲗ',
  current: 'ⲡⲓⲭⲣⲱⲙⲁ ⲛϯⲛⲟⲩ',
  previous: 'ⲡⲓⲭⲣⲱⲙⲁ ⲉⲧⲁϥⲥⲓⲛⲓ',
  clear: 'ϥⲱⲧⲉ',
  hex: 'ⲏⲡⲓ ⲙⲙⲏⲧⲥⲟⲟⲩ',
  switchToSwatches: 'ⲟⲩⲱⲛϩ ⲛⲛⲓⲭⲣⲱⲙⲁ ⲉⲧⲥⲉⲃⲧⲱⲧ',
  switchToArea: 'ⲟⲩⲱⲛϩ ⲙⲡⲓⲙⲁ ⲛⲧⲉ ⲛⲓⲭⲣⲱⲙⲁ',
  saturation: 'ⲡⲓⲙⲟϩ ⲛⲧⲉ ⲡⲓⲭⲣⲱⲙⲁ',
  brightness: 'ⲡⲓⲟⲩⲱⲓⲛⲓ',
  hue: 'ⲡⲓⲭⲣⲱⲙⲁ',
  alpha: 'ⲁⲗⲫⲁ',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'ⲭⲣⲱⲙⲁ',
  saturation: 'ⲡⲓⲙⲟϩ ⲛⲧⲉ ⲡⲓⲭⲣⲱⲙⲁ',
  brightness: 'ⲡⲓⲟⲩⲱⲓⲛⲓ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'ⲡⲓⲭⲣⲱⲙⲁ',
  alpha: 'ⲁⲗⲫⲁ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'ϥⲱⲧⲉ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'ⲙⲙⲟⲛ ⲭⲣⲱⲙⲁ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'ⲛⲓⲭⲣⲱⲙⲁ',
  noColor: 'ⲙⲙⲟⲛ ⲭⲣⲱⲙⲁ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'ⲧⲥⲙⲏ ⲉⲡⲓⲥϧⲁⲓ',
  start: 'ⲁⲣⲭⲉⲥⲑⲁⲓ ⲛⲥⲱⲧⲉⲙ',
  stop: 'ⲗⲟ ⲛⲥⲱⲧⲉⲙ',
  unsupported: 'ⲡⲓⲉⲙⲓ ⲛⲧⲉ ⲧⲥⲙⲏ ⲙⲙⲟⲛϣϫⲟⲙ ⲙⲙⲟϥ ϧⲉⲛ ⲡⲁⲓⲟⲣⲅⲁⲛⲟⲛ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'ⲟⲩⲱⲣⲡ',
});
