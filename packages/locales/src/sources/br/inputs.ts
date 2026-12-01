// Breton text of the @salmonui/inputs families (peurunvan spelling).
// "steredenn" (star) and "restr" (file) never mutate: only `many` (millions)
// differs, with "a" and the plural.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ruz'],
  [45, 'orañjez'],
  [70, 'melen'],
  [100, 'melen-gwer'],
  [155, 'gwer'],
  [190, 'sian'],
  [250, 'glas'],
  [285, 'mouk'],
  [330, 'majenta'],
  [345, 'roz'],
  [361, 'ruz'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ruz';

/** The adjectives follow the color name. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'treuzwelus';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' teñval-kenañ' : l < 38 ? ' teñval' : l > 85 ? ' sklaer-kenañ' : l > 65 ? ' sklaer' : '';
  let name: string;
  if (l < 6) name = 'du';
  else if (l > 97) name = 'gwenn';
  else if (s < 10) name = `gris${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orañjez' || hue === 'ruz') && l < 38 && s < 85;
    name = `${brown ? 'gell' : hue}${s < 35 ? ' grisaet' : s > 85 ? ' bev' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, dizreuzwelusted ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Skarzhañ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Skarzhañ',
  incomplete: 'Klokait an talvoud.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Kreskiñ',
  decrement: 'Digreskiñ',
  clear: 'Skarzhañ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Roit an holl arouezennoù ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} steredenn diwar {1}', two: '{0} steredenn diwar {1}', few: '{0} steredenn diwar {1}', many: '{0} a steredennoù diwar {1}', other: '{0} steredenn diwar {1}' },
  clear: 'Skarzhañ ar briziadenn',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Izelañ',
  end: 'Uhelañ',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Furchal pe laoskañ restroù',
  uploadAll: 'Kas',
  clearAll: 'Skarzhañ',
  removeFile: 'Dilemel {0}',
  cancelFile: 'Nullañ {0}',
  retryFile: 'Klask en-dro {0}',
  filesAdded: { one: '{0} restr ouzhpennet', two: '{0} restr ouzhpennet', few: '{0} restr ouzhpennet', many: '{0} a restroù ouzhpennet', other: '{0} restr ouzhpennet' },
  queued: 'Prest',
  uploading: 'O kas',
  uploaded: 'Kaset',
  error: 'C’hwitet eo ar c’has',
  canceled: 'Nullet',
  type: 'N’eo ket aotreet an doare restr',
  tooSmall: 'Bihanoc’h eget {0}',
  tooLarge: 'Brasoc’h eget {0}',
  tooMany: 'Re a restroù (muiañ: {0})',
  upload: 'C’hwitet eo ar c’has',
  remove: 'C’hwitet eo an dilemel',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Sinadur, goullo',
  signed: 'Sinadur, sinet',
  typeMode: 'Skrivit hoc’h anv',
  typeLabel: 'Anv',
  clear: 'Skarzhañ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Liv',
  dialog: 'Dibaber livioù',
  area: 'Peurvec’hiañ ha lintr',
  colors: 'Livioù',
  recentColors: 'Livioù nevez implijet',
  noColor: 'Liv ebet',
  apply: 'Arloañ',
  cancel: 'Nullañ',
  current: 'Bremanel',
  previous: 'Kent',
  clear: 'Skarzhañ',
  hex: 'Hex',
  switchToSwatches: 'Diskouez ar skouerioù',
  switchToArea: 'Diskouez ar gorread livioù',
  saturation: 'Peurvec’hiañ',
  brightness: 'Lintr',
  hue: 'Arliv',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Liv',
  saturation: 'Peurvec’hiañ',
  brightness: 'Lintr',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Arliv',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Skarzhañ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Liv ebet',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Livioù',
  noColor: 'Liv ebet',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Komz da destenn',
  start: 'Kregiñ da selaou',
  stop: 'Paouez da selaou',
  unsupported: 'N’eo ket skoret an anaout mouezh er merdeer-mañ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Kas',
});
