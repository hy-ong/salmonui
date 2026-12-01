// Kikuyu (Gĩkũyũ) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Color names agree with `rangi` (class 9): the modifiers follow the color.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'ndune'],
  [45, 'ya macungwa'],
  [70, 'ya ndimũ'],
  [100, 'ya ndimũ na mathangũ'],
  [155, 'ya mathangũ'],
  [190, 'ya igũrũ'],
  [250, 'bururu'],
  [285, 'ya thambarao'],
  [330, 'majenta'],
  [345, 'pinki'],
  [361, 'ndune'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ndune';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ya kuonekera';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' ĩrĩ nduma mũno' : l < 38 ? ' ĩrĩ nduma' : l > 85 ? ' ĩrĩ ũtheri mũno' : l > 65 ? ' ĩrĩ ũtheri' : '';
  let name: string;
  if (l < 6) name = 'njirũ';
  else if (l > 97) name = 'njerũ';
  else if (s < 10) name = `ya mũhu${lightness}`;
  else {
    // Hue ranges below 45 and from 345 are orange and red.
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${brown ? 'ya rĩtaka' : hueName(color.hue)}${s < 35 ? ' ĩtukanĩtio na mũhu' : s > 85 ? ' ĩrĩ na hinya' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, kũhinga ũtheri ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Theria',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Theria',
  incomplete: 'Ndagũthaitha ũrĩkie mũigana.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Ongerera',
  decrement: 'Nyihia',
  clear: 'Theria',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Ĩkĩra ndemwa ciothe {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Njata {0} harĩ {1}',
  clear: 'Theria njata',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mũigana mũnini',
  end: 'Mũigana mũnene',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Thuura mafaĩrũ kana ũmaikie haha',
  uploadAll: 'Ambatĩria',
  clearAll: 'Theria',
  removeFile: 'Ruta: {0}',
  cancelFile: 'Tiga: {0}',
  retryFile: 'Geria rĩngĩ: {0}',
  filesAdded: 'Mafaĩrũ mongereirwo: {0}',
  queued: 'Ĩhaarĩrie',
  uploading: 'Nĩĩraambatĩrio',
  uploaded: 'Nĩĩambatĩirio',
  error: 'Kũambatĩria nĩ kwaremire',
  canceled: 'Nĩĩtigĩtwo',
  type: 'Mũthemba wa faĩrũ ndwĩtĩkĩrĩtio',
  tooSmall: 'Nini gũkĩra {0}',
  tooLarge: 'Nene gũkĩra {0}',
  tooMany: 'Mafaĩrũ makĩrĩte {0}',
  upload: 'Kũambatĩria nĩ kwaremire',
  remove: 'Kũruta nĩ kwaremire',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Kĩrore, gũtirĩ kĩndũ',
  signed: 'Kĩrore, nĩ kĩandĩkĩtwo',
  typeMode: 'Andĩka rĩĩtwa rĩaku',
  typeLabel: 'Rĩĩtwa',
  clear: 'Theria',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Rangi',
  dialog: 'Gũthuura rangi',
  area: 'Ũiyũru wa rangi na ũtheri',
  colors: 'Rangi',
  recentColors: 'Rangi iria ihũthĩrĩtwo rĩu',
  noColor: 'Gũtirĩ rangi',
  apply: 'Hũthĩra',
  cancel: 'Tiga',
  current: 'Ya rĩu',
  previous: 'Ya mbere',
  clear: 'Theria',
  hex: 'Hex',
  switchToSwatches: 'Onania tũcunjĩ twa rangi',
  switchToArea: 'Onania mwanya wa rangi',
  saturation: 'Ũiyũru wa rangi',
  brightness: 'Ũtheri',
  hue: 'Rangi',
  alpha: 'Kũhinga ũtheri',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Rangi',
  saturation: 'Ũiyũru wa rangi',
  brightness: 'Ũtheri',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Rangi',
  alpha: 'Kũhinga ũtheri',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Theria',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Gũtirĩ rangi',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Rangi',
  noColor: 'Gũtirĩ rangi',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Mũgambo gũtuĩka mandĩko',
  start: 'Ambĩrĩria gũthikĩrĩria',
  stop: 'Rũgamia gũthikĩrĩria',
  unsupported: 'Kũmenya mũgambo gũtihotekaga burauza-inĩ ĩno',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Tũma',
});
