// Esperanto text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ruĝa'],
  [45, 'oranĝa'],
  [70, 'flava'],
  [100, 'flavverda'],
  [155, 'verda'],
  [190, 'cejana'],
  [250, 'blua'],
  [285, 'purpura'],
  [330, 'magenta'],
  [345, 'rozkolora'],
  [361, 'ruĝa'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ruĝa';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'travidebla';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'tre malhela ' : l < 38 ? 'malhela ' : l > 85 ? 'tre hela ' : l > 65 ? 'hela ' : '';
  let name: string;
  if (l < 6) name = 'nigra';
  else if (l > 97) name = 'blanka';
  else if (s < 10) name = `${lightness}griza`;
  else {
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'grizeta ' : s > 85 ? 'vigla ' : ''}${brown ? 'bruna' : hueName(color.hue)}`;
  }
  return color.alpha < 1 ? `${name}, opakeco ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vakigi',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vakigi',
  incomplete: 'Bonvolu kompletigi la valoron.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Pliigi',
  decrement: 'Malpliigi',
  clear: 'Vakigi',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Enigu la {0} signon', other: 'Enigu ĉiujn {0} signojn' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Steloj: {0} el {1}',
  clear: 'Vakigi la takson',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimumo',
  end: 'Maksimumo',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Foliumu aŭ demetu dosierojn',
  uploadAll: 'Alŝuti',
  clearAll: 'Vakigi',
  removeFile: 'Forigi: {0}',
  cancelFile: 'Nuligi: {0}',
  retryFile: 'Reprovi: {0}',
  filesAdded: { one: '{0} dosiero aldonita', other: '{0} dosieroj aldonitaj' },
  queued: 'Preta',
  uploading: 'Alŝutado',
  uploaded: 'Alŝutita',
  error: 'Alŝuto malsukcesis',
  canceled: 'Nuligita',
  type: 'Dosiertipo ne permesata',
  tooSmall: 'Malpli granda ol {0}',
  tooLarge: 'Pli granda ol {0}',
  tooMany: { one: 'Pli ol {0} dosiero', other: 'Pli ol {0} dosieroj' },
  upload: 'Alŝuto malsukcesis',
  remove: 'Forigo malsukcesis',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Subskribo, malplena',
  signed: 'Subskribo, subskribita',
  typeMode: 'Tajpu vian nomon',
  typeLabel: 'Nomo',
  clear: 'Vakigi',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Koloro',
  dialog: 'Kolorelektilo',
  area: 'Saturo kaj brileco',
  colors: 'Koloroj',
  recentColors: 'Lastatempaj koloroj',
  noColor: 'Neniu koloro',
  apply: 'Apliki',
  cancel: 'Nuligi',
  current: 'Nuna',
  previous: 'Antaŭa',
  clear: 'Vakigi',
  hex: 'Deksesuma',
  switchToSwatches: 'Montri kolorspecimenojn',
  switchToArea: 'Montri kolorareon',
  saturation: 'Saturo',
  brightness: 'Brileco',
  hue: 'Nuanco',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Koloro',
  saturation: 'Saturo',
  brightness: 'Brileco',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Nuanco',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vakigi',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Neniu koloro',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Koloroj',
  noColor: 'Neniu koloro',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Parolo al teksto',
  start: 'Komenci aŭskulti',
  stop: 'Ĉesi aŭskulti',
  unsupported: 'Parolrekono ne estas subtenata en ĉi tiu retumilo',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Sendi',
});
