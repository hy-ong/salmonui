// Anii text of the @salmonui/inputs families. The `validation*` keys of every
// field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in
// degrees. Apart from red, white and black, the hues are named after things
// ("the body of X"): water, grass, ashes, earth.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'arana'],
  [45, 'máŋgo kalɔ'],
  [70, 'gʊtsǝra kalɔ'],
  [100, 'gʊtsǝra na ŋŋɔ kalɔ'],
  [155, 'ŋŋɔ kalɔ'],
  [190, 'butó na ŋŋɔ kalɔ'],
  [250, 'butó kalɔ'],
  [285, 'butó na arana kalɔ'],
  [330, 'arana na butó kalɔ'],
  [345, 'arana ajala'],
  [361, 'arana'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'arana';

/**
 * An Anii description of a color ("ŋŋɔ kalɔ, kǝ kǝr"): the modifiers follow
 * the color. Not exported: every named export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ba ŋǝ ka nɩ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ', ŋkomo ŋkpǝr' : l < 38 ? ', ŋkomo' : l > 85 ? ', kǝ kǝr ŋkpǝr' : l > 65 ? ', kǝ kǝr' : '';
  let name: string;
  if (l < 6) name = 'akomo';
  else if (l > 97) name = 'akǝr';
  else if (s < 10) name = `atʊŋa kalɔ${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'máŋgo kalɔ' || hue === 'arana') && l < 38 && s < 85;
    name = `${brown ? 'gatǝna kalɔ' : hue}${s < 35 ? ', atʊŋa kalɔ' : s > 85 ? ', kǝ sáŋ' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Laa',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Laa',
  incomplete: 'Tǝwǝ ŋkɔnta.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Pele',
  decrement: 'Faa',
  clear: 'Laa',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Ŋɔn ʊŋɔn: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} / {1}',
  clear: 'Laa ʊtʊr',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Ajala',
  end: 'Akpǝrka',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Tɔɔ abɔ koo tɩ abɔ ŋgǝɖe',
  uploadAll: 'Togo',
  clearAll: 'Laa',
  removeFile: 'Laa {0}',
  cancelFile: 'Pala {0}',
  retryFile: 'Kɔɔ lee: {0}',
  filesAdded: 'Ba pele abɔ: {0}',
  queued: 'Kǝ faná',
  uploading: 'Ba togo ka',
  uploaded: 'Ba togo ka',
  error: 'Ʊtogʊ kǝ pɛɛpɛɛ',
  canceled: 'Ba pala ka',
  type: 'Ba ma tǝlǝ gʊbɔ ŋgʊɖe na',
  tooSmall: 'Kǝ faa {0}',
  tooLarge: 'Kǝ wu {0}',
  tooMany: 'Abɔ wu {0}',
  upload: 'Ʊtogʊ kǝ pɛɛpɛɛ',
  remove: 'Ʊlaʊ kǝ pɛɛpɛɛ',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Ʊŋɔn kagalei: kǝ ma da na',
  signed: 'Ʊŋɔn kagalei: ba ŋɔn ka',
  typeMode: 'Ŋɔn fʊ kagalei',
  typeLabel: 'Galei',
  clear: 'Laa',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kalɔ',
  dialog: 'Tɔɔ kalɔ',
  area: 'Kalɔ ŋkpǝr na ʊkǝr',
  colors: 'Kalɔ',
  recentColors: 'Kalɔ aboŋoka',
  noColor: 'Kalɔ kǝ ma da na',
  apply: 'Lee',
  cancel: 'Pala',
  current: 'Ʊrɔŋ',
  previous: 'Aboŋoka',
  clear: 'Laa',
  hex: 'Hex',
  switchToSwatches: 'Ŋǝ kalɔ',
  switchToArea: 'Ŋǝ kalɔ kagǝdu',
  saturation: 'Kalɔ ŋkpǝr',
  brightness: 'Ʊkǝr',
  hue: 'Kalɔ',
  alpha: 'Ʊŋǝ',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kalɔ',
  saturation: 'Kalɔ ŋkpǝr',
  brightness: 'Ʊkǝr',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Kalɔ',
  alpha: 'Ʊŋǝ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Laa',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Kalɔ kǝ ma da na',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Kalɔ',
  noColor: 'Kalɔ kǝ ma da na',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Lǝ galei, ba ŋɔn ka',
  start: 'Sǝba ʊrǝŋǝ',
  stop: 'Jide ʊrǝŋǝ',
  unsupported: 'Ba ma sǝra rǝŋǝ galei ŋgǝɖe nɩ na',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Togo',
});
