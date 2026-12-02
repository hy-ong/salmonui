// Kamba (Kikamba) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const RED = 'ndune';
const ORANGE = 'ya machungwa';

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
// Each name follows `langi` (class 9/10).
const HUES: readonly (readonly [number, string])[] = [
  [15, RED],
  [45, ORANGE],
  [70, 'ya manjano'],
  [100, 'ya matũ na manjano'],
  [155, 'ya matũ'],
  [190, 'ya ĩulu ĩtheu'],
  [250, 'ya ĩulu'],
  [285, 'ya zambarau'],
  [330, 'ndune ya zambarau'],
  [345, 'ya pinki'],
  [361, RED],
];

const hueOf = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? RED;
const hueName = (hue: number): string => `langi ${hueOf(hue)}`;

/** A Kamba description of a color for `aria-valuetext` and swatch names. Not exported. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'ĩonanaa nthĩnĩ';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' nziũ mũno' : l < 38 ? ' nziũ' : l > 85 ? ' ĩtheu mũno' : l > 65 ? ' ĩtheu' : '';
  let name: string;
  if (l < 6) name = 'langi nziũ';
  else if (l > 97) name = 'langi nzeũ';
  else if (s < 10) name = `langi ya mũũ${lightness}`;
  else {
    const hue = hueOf(color.hue);
    const brown = (hue === ORANGE || hue === RED) && l < 38 && s < 85;
    name = `langi ${brown ? 'ya kĩtaka' : hue}${s < 35 ? ' ĩvwanene na mũũ' : s > 85 ? ' yĩ vinya' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% ĩtaonanaa nthĩnĩ` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Theusya',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Theusya',
  incomplete: 'Ĩanĩsya thamani.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Ongela',
  decrement: 'Nyiivya',
  clear: 'Theusya',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Ĩkĩa nduta syonthe: {0}',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Ndata {0} katĩ wa {1}',
  clear: 'Theusya ũthimo',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Ĩnini mũno',
  end: 'Ĩnene mũno',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Mantha faili kana ũsilĩkye vaa',
  uploadAll: 'Tũma',
  clearAll: 'Theusya',
  removeFile: 'Veta {0}',
  cancelFile: 'Eka {0}',
  retryFile: 'Tata ingĩ: {0}',
  filesAdded: 'Faili syongelwa: {0}',
  queued: 'Ĩkweteela',
  uploading: 'Nĩkũtũmwa',
  uploaded: 'Yatũmwa',
  error: 'Kũtũma kwalea',
  canceled: 'Yaekwa',
  type: 'Mũthemba ũũ wa faili ndwĩtĩkĩlĩtwe',
  tooSmall: 'Nĩ nini kwĩ {0}',
  tooLarge: 'Nĩ nene kwĩ {0}',
  tooMany: 'Faili nĩ mbingĩ kwĩ {0}',
  upload: 'Kũtũma kwalea',
  remove: 'Kũveta kwalea',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Saii, vai kĩndũ',
  signed: 'Saii, nĩyaandĩkwa',
  typeMode: 'Andĩka ĩsyĩtwa yaku',
  typeLabel: 'Ĩsyĩtwa',
  clear: 'Theusya',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Langi',
  dialog: 'Kũsakua langi',
  area: 'Ũito wa langi na ũtheu',
  colors: 'Langi',
  recentColors: 'Langi sya ĩvinda ĩĩ',
  noColor: 'Vai langi',
  apply: 'Tũmĩa',
  cancel: 'Eka',
  current: 'Ya ũmũnthĩ',
  previous: 'Ya mbee',
  clear: 'Theusya',
  hex: 'Hex',
  switchToSwatches: 'Onya langi sya kũsakua',
  switchToArea: 'Onya kĩlungu kya langi',
  saturation: 'Ũito wa langi',
  brightness: 'Ũtheu',
  hue: 'Langi',
  alpha: 'Alpha',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Langi',
  saturation: 'Ũito wa langi',
  brightness: 'Ũtheu',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Langi',
  alpha: 'Alpha',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Theusya',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Vai langi',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Langi',
  noColor: 'Vai langi',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Wĩtĩo kwĩthĩwa ndeto sya kwandĩka',
  start: 'Ambĩĩa kwĩw\'a',
  stop: 'Ũngama kwĩw\'a',
  unsupported: 'Kũmanya wĩtĩo ti kwĩ kwa mbulausa ĩĩ',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Tũma',
});
