// Ga text of the @salmonui/inputs families. The `validation*` keys of every
// field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in
// degrees. Most color names are the loans Ga speakers use.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'tsuru'],
  [45, 'ɔrenj'],
  [70, 'yɛlo'],
  [100, 'grin ni tamɔ yɛlo'],
  [155, 'grin'],
  [190, 'blu ni tamɔ grin'],
  [250, 'blu'],
  [285, 'pɔpl'],
  [330, 'pɔpl ni tamɔ tsuru'],
  [345, 'piŋk'],
  [361, 'tsuru'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'tsuru';

/**
 * A Ga description of a color ("blu ni wa ni diŋ"): the modifiers follow the
 * color. Not exported: every named export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'anaa sɛɛ faŋŋ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' ni diŋ waa' : l < 38 ? ' ni diŋ' : l > 85 ? ' ni kpɛ waa' : l > 65 ? ' ni kpɛ' : '';
  let name: string;
  if (l < 6) name = 'diŋ';
  else if (l > 97) name = 'yɛŋ';
  else if (s < 10) name = `gree${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'ɔrenj' || hue === 'tsuru') && l < 38 && s < 85;
    name = `${brown ? 'brawn' : hue}${s < 35 ? ' ni tamɔ gree' : s > 85 ? ' ni wa' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, anaaa sɛɛ ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Jie fɛɛ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Jie fɛɛ',
  incomplete: 'Ofainɛ ŋma nɔ lɛ fɛɛ.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Fata he',
  decrement: 'Ha efioo',
  clear: 'Jie fɛɛ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Ŋma niŋmaa okadii {0} lɛ fɛɛ',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Ŋulamii {0} yɛ {1} mli',
  clear: 'Jie ŋulamii lɛ',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Nɔ ni fioo fe fɛɛ',
  end: 'Nɔ ni da fe fɛɛ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Hala faeli loo gbala kɛba biɛ',
  uploadAll: 'Tsu',
  clearAll: 'Jie fɛɛ',
  removeFile: 'Jie {0}',
  cancelFile: 'Kpa {0}',
  retryFile: 'Bɔ mɔdɛŋ ekoŋŋ: {0}',
  filesAdded: 'Afata faeli {0} he',
  queued: 'Esaa',
  uploading: 'Eetsu',
  uploaded: 'Atsu',
  error: 'Tsumɔ lɛ yeee omanye',
  canceled: 'Akpa',
  type: 'Aŋmɛɛɛ faeli bɔ nɛɛ gbɛ',
  tooSmall: 'Efioo fe {0}',
  tooLarge: 'Eda fe {0}',
  tooMany: 'Faeli lɛ fa fe {0}',
  upload: 'Tsumɔ lɛ yeee omanye',
  remove: 'Jiemɔ lɛ yeee omanye',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Nineŋmaa, nɔ ko bɛ mli',
  signed: 'Nineŋmaa, aŋma',
  typeMode: 'Ŋma ogbɛi',
  typeLabel: 'Gbɛi',
  clear: 'Jie fɛɛ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kɔla',
  dialog: 'Kɔla halamɔ',
  area: 'Kɔla ni wa kɛ kpɛɛmɔ',
  colors: 'Kɔlai',
  recentColors: 'Kɔlai ni ohala momo',
  noColor: 'Kɔla ko bɛ',
  apply: 'Kɛ tsu nii',
  cancel: 'Kpa',
  current: 'Nɔ ni yɔɔ amrɔ',
  previous: 'Nɔ ni tsɔ hiɛ',
  clear: 'Jie fɛɛ',
  hex: 'Hex',
  switchToSwatches: 'Tsɔɔ kɔlai ni asaa',
  switchToArea: 'Tsɔɔ kɔla he',
  saturation: 'Kɔla ni wa',
  brightness: 'Kpɛɛmɔ',
  hue: 'Kɔla',
  alpha: 'Bɔ ni anaa sɛɛ',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kɔla',
  saturation: 'Kɔla ni wa',
  brightness: 'Kpɛɛmɔ',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Kɔla',
  alpha: 'Bɔ ni anaa sɛɛ',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Jie fɛɛ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Kɔla ko bɛ',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Kɔlai',
  noColor: 'Kɔla ko bɛ',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Wiemɔ kɛya niŋmaa',
  start: 'Je toibomɔ shishi',
  stop: 'Damɔ toibomɔ',
  unsupported: 'Brausa nɛɛ nuuu wiemɔ shishi',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Tsu',
});
