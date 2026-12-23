// Filipino text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'pula'],
  [45, 'kahel'],
  [70, 'dilaw'],
  [100, 'manilaw-nilaw na berde'],
  [155, 'berde'],
  [190, 'cyan'],
  [250, 'asul'],
  [285, 'lila'],
  [330, 'magenta'],
  [345, 'rosas'],
  [361, 'pula'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'pula';

/** The modifiers come first, each with its linker ("madilim na matingkad na pula"). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'napakadilim na ' : l < 38 ? 'madilim na ' : l > 85 ? 'napakaputlang ' : l > 65 ? 'maputlang ' : '';
  let name: string;
  if (l < 6) name = 'itim';
  else if (l > 97) name = 'puti';
  else if (s < 10) name = `${lightness}abuhin`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'kahel' || hue === 'pula') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'medyo abuhing ' : s > 85 ? 'matingkad na ' : ''}${brown ? 'kayumanggi' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% opacity` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'I-clear',
  showPassword: 'Ipakita ang password',
  search: 'Maghanap',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'I-clear',
  incomplete: 'Kumpletuhin ang value.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Dagdagan',
  decrement: 'Bawasan',
  clear: 'I-clear',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Ilagay ang lahat ng {0} character', other: 'Ilagay ang lahat ng {0} na character' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} sa {1} star', other: '{0} sa {1} na star' },
  clear: 'I-clear ang rating',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
  thumb: 'Value {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Mag-browse o mag-drop ng mga file',
  uploadAll: 'I-upload',
  clearAll: 'I-clear',
  removeFile: 'Alisin ang {0}',
  cancelFile: 'Kanselahin ang {0}',
  retryFile: 'Subukang muli ang {0}',
  filesAdded: { one: '{0} file ang idinagdag', other: '{0} na file ang idinagdag' },
  preparing: 'Pinoproseso',
  queued: 'Handa na',
  uploading: 'Ina-upload',
  uploaded: 'Na-upload',
  error: 'Hindi na-upload',
  canceled: 'Nakansela',
  type: 'Hindi pinapayagan ang uri ng file',
  tooSmall: 'Mas maliit sa {0}',
  tooLarge: 'Mas malaki sa {0}',
  tooMany: { one: 'Mahigit {0} file', other: 'Mahigit {0} na file' },
  upload: 'Hindi na-upload',
  remove: 'Hindi naalis',
  previewFile: 'I-preview ang {0}',
  downloadFile: 'I-download ang {0}',
  rejected: 'Tinanggihan ang file',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Lagda, walang laman',
  signed: 'Lagda, nalagdaan',
  typeMode: 'I-type ang iyong pangalan',
  typeLabel: 'Pangalan',
  clear: 'I-clear',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kulay',
  dialog: 'Tagapili ng kulay',
  area: 'Saturation at liwanag',
  colors: 'Mga kulay',
  recentColors: 'Mga kamakailang kulay',
  noColor: 'Walang kulay',
  apply: 'Ilapat',
  cancel: 'Kanselahin',
  current: 'Kasalukuyan',
  previous: 'Nakaraan',
  clear: 'I-clear',
  hex: 'Hex',
  switchToSwatches: 'Ipakita ang mga swatch',
  switchToArea: 'Ipakita ang lugar ng kulay',
  saturation: 'Saturation',
  brightness: 'Liwanag',
  hue: 'Hue',
  alpha: 'Opacity',
  format: 'Format ng kulay',
  solid: 'Solid',
  gradient: 'Gradient',
  stop: 'Color stop {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kulay',
  saturation: 'Saturation',
  brightness: 'Liwanag',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Hue',
  alpha: 'Opacity',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'I-clear',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Walang kulay',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Mga kulay',
  noColor: 'Walang kulay',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Gawing text ang pananalita',
  start: 'Simulan ang pakikinig',
  stop: 'Ihinto ang pakikinig',
  unsupported: 'Hindi sinusuportahan sa browser na ito ang pagkilala ng pananalita',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Isumite',
});
