// da text of the @salmonui/inputs families (see ../da.ts). The
// `validation*` keys of every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so core needs no inputs types). */
export interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description in @salmonui/inputs (color.ts), in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'rød'],
  [45, 'orange'],
  [70, 'gul'],
  [100, 'gulgrøn'],
  [155, 'grøn'],
  [190, 'cyan'],
  [250, 'blå'],
  [285, 'lilla'],
  [330, 'magenta'],
  [345, 'pink'],
  [361, 'rød'],
];

/** The hue's name for the hue slider's `aria-valuetext` (`'grøn'`). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rød';

/**
 * A Danish description of a color for `aria-valuetext` and swatch
 * names (`'mættet mørkegrøn'`, `'lysegrå'`, `'gennemsigtig'`). Not exported:
 * every named export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'gennemsigtig';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'meget mørke' : l < 38 ? 'mørke' : l > 85 ? 'meget lyse' : l > 65 ? 'lyse' : '';
  let name: string;
  if (l < 6) name = 'sort';
  else if (l > 97) name = 'hvid';
  else if (s < 10) name = `${lightness}grå`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orange' || hue === 'rød') && l < 38 && s < 85;
    name = `${s < 35 ? 'grålig ' : s > 85 ? 'mættet ' : ''}${lightness}${brown ? 'brun' : hue}`;
  }
  return color.alpha < 1 ? `${name}, opacitet ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ryd',
  showPassword: 'Vis adgangskode',
  search: 'Søg',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ryd',
  incomplete: 'Udfyld hele værdien.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Forøg',
  decrement: 'Formindsk',
  clear: 'Ryd',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Angiv {0} tegn', other: 'Angiv alle {0} tegn' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} af {1} stjerne', other: '{0} af {1} stjerner' },
  clear: 'Ryd bedømmelse',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: 'Værdi {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Gennemse, eller slip filer',
  uploadAll: 'Upload',
  clearAll: 'Ryd',
  removeFile: 'Fjern {0}',
  cancelFile: 'Annuller {0}',
  retryFile: 'Prøv igen: {0}',
  filesAdded: { one: '{0} fil er tilføjet', other: '{0} filer er tilføjet' },
  preparing: 'Behandles',
  queued: 'Klar',
  uploading: 'Uploader',
  uploaded: 'Uploadet',
  error: 'Upload mislykkedes',
  canceled: 'Annulleret',
  type: 'Filtypen er ikke tilladt',
  tooSmall: 'Mindre end {0}',
  tooLarge: 'Større end {0}',
  tooMany: { one: 'Mere end {0} fil', other: 'Mere end {0} filer' },
  upload: 'Upload mislykkedes',
  remove: 'Fjernelse mislykkedes',
  previewFile: 'Forhåndsvis {0}',
  downloadFile: 'Download {0}',
  rejected: 'Filen blev afvist',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Underskrift, tom',
  signed: 'Underskrift, underskrevet',
  typeMode: 'Skriv navnet',
  typeLabel: 'Navn',
  clear: 'Ryd',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Farve',
  dialog: 'Farvevælger',
  area: 'Mætning og lysstyrke',
  colors: 'Farver',
  recentColors: 'Seneste farver',
  noColor: 'Ingen farve',
  apply: 'Anvend',
  cancel: 'Annuller',
  current: 'Aktuel',
  previous: 'Forrige',
  clear: 'Ryd',
  hex: 'Hex',
  switchToSwatches: 'Vis farveprøver',
  switchToArea: 'Vis farveområde',
  saturation: 'Mætning',
  brightness: 'Lysstyrke',
  hue: 'Farvetone',
  alpha: 'Opacitet',
  format: 'Farveformat',
  solid: 'Ensfarvet',
  gradient: 'Gradient',
  stop: 'Farvestop {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Farve',
  saturation: 'Mætning',
  brightness: 'Lysstyrke',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Farvetone',
  alpha: 'Opacitet',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Ryd',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ingen farve',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Farver',
  noColor: 'Ingen farve',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Tale til tekst',
  start: 'Begynd at lytte',
  stop: 'Stop med at lytte',
  unsupported: 'Talegenkendelse understøttes ikke i denne browser',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Send',
});
