// Afrikaans text of the @salmonui/inputs families.

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'rooi'],
  [45, 'oranje'],
  [70, 'geel'],
  [100, 'geelgroen'],
  [155, 'groen'],
  [190, 'siaan'],
  [250, 'blou'],
  [285, 'pers'],
  [330, 'magenta'],
  [345, 'pienk'],
  [361, 'rooi'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rooi';

/** Compounds such as "donkerrooi"; the lightness stands apart before another modifier ("donker helderrooi"). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'deursigtig';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'baie donker' : l < 38 ? 'donker' : l > 85 ? 'baie lig' : l > 65 ? 'lig' : '';
  let name: string;
  if (l < 6) name = 'swart';
  else if (l > 97) name = 'wit';
  else if (s < 10) name = `${lightness}grys`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranje' || hue === 'rooi') && l < 38 && s < 85;
    const tone = s < 35 ? 'grysagtige ' : s > 85 ? 'helder' : '';
    name = `${lightness}${lightness && tone ? ' ' : ''}${tone}${brown ? 'bruin' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% dekking` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vee uit',
  showPassword: 'Wys wagwoord',
  search: 'Soek',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vee uit',
  incomplete: 'Voltooi die waarde.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Verhoog',
  decrement: 'Verlaag',
  clear: 'Vee uit',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Voer {0} karakter in', other: 'Voer al {0} karakters in' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} van {1} ster', other: '{0} van {1} sterre' },
  clear: 'Vee gradering uit',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: 'Waarde {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Blaai na lêers of laat val hulle hier',
  uploadAll: 'Laai op',
  clearAll: 'Vee uit',
  removeFile: 'Verwyder {0}',
  cancelFile: 'Kanselleer {0}',
  retryFile: 'Probeer weer: {0}',
  filesAdded: { one: '{0} lêer bygevoeg', other: '{0} lêers bygevoeg' },
  preparing: 'Word verwerk',
  queued: 'Gereed',
  uploading: 'Laai tans op',
  uploaded: 'Opgelaai',
  error: 'Kon nie oplaai nie',
  canceled: 'Gekanselleer',
  type: 'Lêertipe word nie toegelaat nie',
  tooSmall: 'Kleiner as {0}',
  tooLarge: 'Groter as {0}',
  tooMany: { one: 'Meer as {0} lêer', other: 'Meer as {0} lêers' },
  upload: 'Kon nie oplaai nie',
  remove: 'Kon nie verwyder nie',
  previewFile: 'Voorskou {0}',
  downloadFile: 'Laai {0} af',
  rejected: 'Lêer afgekeur',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Handtekening, leeg',
  signed: 'Handtekening, onderteken',
  typeMode: 'Tik jou naam',
  typeLabel: 'Naam',
  clear: 'Vee uit',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kleur',
  dialog: 'Kleurkieser',
  area: 'Versadiging en helderheid',
  colors: 'Kleure',
  recentColors: 'Onlangse kleure',
  noColor: 'Geen kleur nie',
  apply: 'Pas toe',
  cancel: 'Kanselleer',
  current: 'Huidige',
  previous: 'Vorige',
  clear: 'Vee uit',
  hex: 'Hex',
  switchToSwatches: 'Wys kleurmonsters',
  switchToArea: 'Wys kleurgebied',
  saturation: 'Versadiging',
  brightness: 'Helderheid',
  hue: 'Tint',
  alpha: 'Alfa',
  format: 'Kleurformaat',
  solid: 'Effe',
  gradient: 'Gradiënt',
  stop: 'Kleurstop {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kleur',
  saturation: 'Versadiging',
  brightness: 'Helderheid',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Tint',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vee uit',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Geen kleur nie',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Kleure',
  noColor: 'Geen kleur nie',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Spraak na teks',
  start: 'Begin luister',
  stop: 'Hou op luister',
  unsupported: 'Spraakherkenning word nie in hierdie blaaier gesteun nie',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Dien in',
});
