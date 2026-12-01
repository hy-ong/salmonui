// Lombard (Western Lombard, in the classical Milanese-based spelling of the
// CLDR lmo data) text of the @salmonui/inputs families. Colour names are
// masculine ("el bleu"); the adjectives follow them ("bleu scur").
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ross'],
  [45, 'naranz'],
  [70, 'giald'],
  [100, 'verd giald'],
  [155, 'verd'],
  [190, 'cian'],
  [250, 'bleu'],
  [285, 'viola'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'ross'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ross';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trasparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' tant scur' : l < 38 ? ' scur' : l > 85 ? ' tant ciar' : l > 65 ? ' ciar' : '';
  let name: string;
  if (l < 6) name = 'negher';
  else if (l > 97) name = 'bianch';
  else if (s < 10) name = `gris${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'naranz' || hue === 'ross') && l < 38 && s < 85;
    name = `${brown ? 'marron' : hue}${s < 35 ? ' smort' : s > 85 ? ' viv' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% opach` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Svoeujà',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Svoeujà',
  incomplete: 'Completà el valor.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumentà',
  decrement: 'Diminuì',
  clear: 'Svoeujà',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'Mett dent tucc i {0} caratter' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: 'Stell: {0} de {1}' },
  clear: 'Scancellà la valutazion',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minim',
  end: 'Massim',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Cercà o tirà chì i file',
  uploadAll: 'Cargà su',
  clearAll: 'Svoeujà',
  removeFile: 'Toeu via: {0}',
  cancelFile: 'Annullà: {0}',
  retryFile: 'Provà anmò: {0}',
  filesAdded: { other: 'File giontaa: {0}' },
  queued: 'Pront',
  uploading: 'Dree a cargà su',
  uploaded: 'Cargaa su',
  error: 'Cargament minga riussii',
  canceled: 'Annullaa',
  type: 'Tipo de file minga permettuu',
  tooSmall: 'Pussee piccol de {0}',
  tooLarge: 'Pussee grand de {0}',
  tooMany: { other: 'Pussee de {0} file' },
  upload: 'Cargament minga riussii',
  remove: 'Impossibil toeu via',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Firma, voeuja',
  signed: 'Firma, firmada',
  typeMode: 'Scriv el nomm',
  typeLabel: 'Nomm',
  clear: 'Svoeujà',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Color',
  dialog: 'Selezionà el color',
  area: 'Saturazion e luminositaa',
  colors: 'Color',
  recentColors: 'Color recent',
  noColor: 'Nissun color',
  apply: 'Aplicà',
  cancel: 'Annullà',
  current: 'Attual',
  previous: 'De prima',
  clear: 'Svoeujà',
  hex: 'Hex',
  switchToSwatches: 'Fà vedè i campion',
  switchToArea: 'Fà vedè l’area di color',
  saturation: 'Saturazion',
  brightness: 'Luminositaa',
  hue: 'Tinta',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  saturation: 'Saturazion',
  brightness: 'Luminositaa',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tinta',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Svoeujà',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Nissun color',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  noColor: 'Nissun color',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Riconossiment vocal',
  start: 'Comincià a scoltà',
  stop: 'Smett de scoltà',
  unsupported: 'El riconossiment vocal l’è minga supportaa in quest browser',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Mandà',
});
