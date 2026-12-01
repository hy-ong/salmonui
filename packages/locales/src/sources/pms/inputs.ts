// Piedmontese text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'ross'],
  [45, 'arancion'],
  [70, 'giàun'],
  [100, 'verd giàun'],
  [155, 'verd'],
  [190, 'cian'],
  [250, 'bleu'],
  [285, 'viòla'],
  [330, 'magenta'],
  [345, 'reusa'],
  [361, 'ross'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ross';

/** The color names are masculine ("ël ross"), and the adjectives follow them. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trasparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' motobin scur' : l < 38 ? ' scur' : l > 85 ? ' motobin ciàir' : l > 65 ? ' ciàir' : '';
  let name: string;
  if (l < 6) name = 'nèir';
  else if (l > 97) name = 'bianch';
  else if (s < 10) name = `gris${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'arancion' || hue === 'ross') && l < 38 && s < 85;
    name = `${brown ? 'maron' : hue}${s < 35 ? ' grisastr' : s > 85 ? ' viv' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacità ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Polidé',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Polidé',
  incomplete: 'Completé ël valor.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumenté',
  decrement: 'Diminuì',
  clear: 'Polidé',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { other: 'Buté tuti ij {0} caràter' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { other: 'Stèile: {0} su {1}' },
  clear: 'Gavé la valutassion',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Mìnim',
  end: 'Màssim',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Sfojé o molé dj’archivi',
  uploadAll: 'Carié',
  clearAll: 'Polidé',
  removeFile: 'Gavé {0}',
  cancelFile: 'Anulé {0}',
  retryFile: 'Prové torna {0}',
  filesAdded: { other: 'Archivi giontà: {0}' },
  queued: 'Pront',
  uploading: 'Caria an cors',
  uploaded: 'Carià',
  error: 'Caria falìa',
  canceled: 'Anulà',
  type: 'Tipo d’archivi nen consentì',
  tooSmall: 'Pì cit che {0}',
  tooLarge: 'Pì grand che {0}',
  tooMany: { other: 'Pì che {0} archivi' },
  upload: 'Caria falìa',
  remove: 'Rimossion falìa',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Firma, veuida',
  signed: 'Firma, firmà',
  typeMode: 'Scrive ël nòm',
  typeLabel: 'Nòm',
  clear: 'Polidé',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Color',
  dialog: 'Selession dël color',
  area: 'Saturassion e luminosità',
  colors: 'Color',
  recentColors: 'Color recent',
  noColor: 'Gnun color',
  apply: 'Apliché',
  cancel: 'Anulé',
  current: 'Atual',
  previous: 'Precedent',
  clear: 'Polidé',
  hex: 'Esadecimal',
  switchToSwatches: 'Mostré ij campion',
  switchToArea: 'Mostré l’area dij color',
  saturation: 'Saturassion',
  brightness: 'Luminosità',
  hue: 'Tinta',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  saturation: 'Saturassion',
  brightness: 'Luminosità',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tinta',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Polidé',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Gnun color',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Color',
  noColor: 'Gnun color',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Da vos a test',
  start: 'Ancaminé a scoté',
  stop: 'Chité ëd scoté',
  unsupported: 'Ël riconossiment vocal a l’é nen disponìbil an cost navigador',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Mandé',
});
