// Kabyle text of the @salmonui/inputs families. Kabyle uses "one" for 0 and
// 1, so that form keeps the number. The color names are masculine nouns, so
// the adjectives after them stay masculine (azeggaɣ ubrik).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'azeggaɣ'],
  [45, 'ačinwi'],
  [70, 'awraɣ'],
  [100, 'azegzaw d awraɣ'],
  [155, 'azegzaw'],
  [190, 'anili n yigenni'],
  [250, 'anili'],
  [285, 'abenefsaǧi'],
  [330, 'amajenṭa'],
  [345, 'axuxi'],
  [361, 'azeggaɣ'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'azeggaɣ';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'afrawan';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' ubrik aṭas' : l < 38 ? ' ubrik' : l > 85 ? ' afaw aṭas' : l > 65 ? ' afaw' : '';
  let name: string;
  if (l < 6) name = 'aberkan';
  else if (l > 97) name = 'amellal';
  else if (s < 10) name = `arumadi${lightness}`;
  else {
    const hue = hueName(color.hue);
    // Dark, muted reds and oranges read as brown.
    const brown = (hue === 'azeggaɣ' || hue === 'ačinwi') && l < 38 && s < 85;
    const saturation = s < 35 ? ' yettemcabi ɣer urumadi' : s > 85 ? ' ijehden' : '';
    name = `${brown ? 'aqehwi' : hue}${saturation}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, tabanit ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Sfeḍ',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Sfeḍ',
  incomplete: 'Ččar azal akk.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Snerni',
  decrement: 'Senqes',
  clear: 'Sfeḍ',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Sekcem akk {0} n usekkil', other: 'Sekcem akk {0} n yisekkilen' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: 'Itran: {0} seg {1}', other: 'Itran: {0} seg {1}' },
  clear: 'Sfeḍ tazmilt',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Talast taddayt',
  end: 'Talast tafellayt',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Snirem neɣ sers ifuyla da',
  uploadAll: 'Sali',
  clearAll: 'Sfeḍ',
  removeFile: 'Kkes {0}',
  cancelFile: 'Sefsex {0}',
  retryFile: 'Ɛreḍ tikkelt-nniḍen: {0}',
  filesAdded: { one: '{0} n ufaylu yettwarnan', other: '{0} n yifuyla yettwarnan' },
  queued: 'Ihegga',
  uploading: 'Asali ɣer uqeddac',
  uploaded: 'Yuli',
  error: 'Asali ɣer uqeddac ur yeddi ara',
  canceled: 'Yettwasefsex',
  type: 'Anaw n ufaylu ur yettwasireg ara',
  tooSmall: 'Ddaw {0}',
  tooLarge: 'Yugar {0}',
  tooMany: { one: 'Ugar n {0} n ufaylu', other: 'Ugar n {0} n yifuyla' },
  upload: 'Asali ɣer uqeddac ur yeddi ara',
  remove: 'Tukksa ur teddi ara',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Azmul, d ilem',
  signed: 'Azmul, yettwazmel',
  typeMode: 'Aru isem',
  typeLabel: 'Isem',
  clear: 'Sfeḍ',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Ini',
  dialog: 'Amefran n yini',
  area: 'Taččart d tafat',
  colors: 'Initen',
  recentColors: 'Initen ineggura',
  noColor: 'Ulac ini',
  apply: 'Snes',
  cancel: 'Sefsex',
  current: 'Amiran',
  previous: 'Uzwir',
  clear: 'Sfeḍ',
  hex: 'Hex',
  switchToSwatches: 'Sken initen',
  switchToArea: 'Sken tamnaḍt n yini',
  saturation: 'Taččart',
  brightness: 'Tafat',
  hue: 'Anaw n yini',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Ini',
  saturation: 'Taččart',
  brightness: 'Tafat',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Anaw n yini',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Sfeḍ',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ulac ini',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Initen',
  noColor: 'Ulac ini',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Seg taɣect ɣer uḍris',
  start: 'Bdu asefled',
  stop: 'Seḥbes asefled',
  unsupported: 'Tussna n taɣect ulac-itt deg yiminig-a',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Azen',
});
