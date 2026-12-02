// Friulian text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'ros'],
  [45, 'naranç'],
  [70, 'zâl'],
  [100, 'vert zâl'],
  [155, 'vert'],
  [190, 'celest'],
  [250, 'blu'],
  [285, 'viole'],
  [330, 'fucsie'],
  [345, 'rose'],
  [361, 'ros'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'ros';

// Adjectives follow the color noun ("ros scûr", "blu une vore clâr").
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'trasparent';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? ' une vore scûr' : l < 38 ? ' scûr' : l > 85 ? ' une vore clâr' : l > 65 ? ' clâr' : '';
  let name: string;
  if (l < 6) name = 'neri';
  else if (l > 97) name = 'blanc';
  else if (s < 10) name = `grîs${lightness}`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'naranç' || hue === 'ros') && l < 38 && s < 85;
    name = `${brown ? 'maron' : hue}${s < 35 ? ' grisât' : s > 85 ? ' vîf' : ''}${lightness}`;
  }
  return color.alpha < 1 ? `${name}, opacitât ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Nete',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Nete',
  incomplete: 'Complete il valôr.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Aumente',
  decrement: 'Diminuìs',
  clear: 'Nete',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Inserìs {0} caratar', other: 'Inserìs ducj i {0} caratars' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: 'Stelis: {0} di {1}', other: 'Stelis: {0} di {1}' },
  clear: 'Nete la valutazion',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minim',
  end: 'Massim',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Sielç o strissine ca i files',
  uploadAll: 'Cjarie',
  clearAll: 'Nete',
  removeFile: 'Gjave {0}',
  cancelFile: 'Anule {0}',
  retryFile: 'Torne prove {0}',
  filesAdded: { one: '{0} file zontât', other: '{0} files zontâts' },
  queued: 'Pront',
  uploading: 'Daûr a cjariâ',
  uploaded: 'Cjariât',
  error: 'Cjariament falît',
  canceled: 'Anulât',
  type: 'Gjenar di file no permetût',
  tooSmall: 'Plui piçul di {0}',
  tooLarge: 'Plui grant di {0}',
  tooMany: { one: 'Plui di {0} file', other: 'Plui di {0} files' },
  upload: 'Cjariament falît',
  remove: 'Eliminazion falide',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Firme, vueide',
  signed: 'Firme, presinte',
  typeMode: 'Scrîf il to non',
  typeLabel: 'Non',
  clear: 'Nete',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Colôr',
  dialog: 'Seletôr di colôrs',
  area: 'Saturazion e luminositât',
  colors: 'Colôrs',
  recentColors: 'Colôrs recents',
  noColor: 'Nissun colôr',
  apply: 'Apliche',
  cancel: 'Anule',
  current: 'Atuâl',
  previous: 'Precedent',
  clear: 'Nete',
  hex: 'Esadecimâl',
  switchToSwatches: 'Mostre i campions',
  switchToArea: 'Mostre la aree dai colôrs',
  saturation: 'Saturazion',
  brightness: 'Luminositât',
  hue: 'Tonalitât',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Colôr',
  saturation: 'Saturazion',
  brightness: 'Luminositât',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tonalitât',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Nete',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Nissun colôr',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Colôrs',
  noColor: 'Nissun colôr',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Vôs in test',
  start: 'Scomence a scoltâ',
  stop: 'Ferme di scoltâ',
  unsupported: 'Il ricognossiment vocâl nol è supuartât in chest navigadôr',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Mande',
});
