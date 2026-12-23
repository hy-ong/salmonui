// sv text of the @salmonui/inputs families (see ../sv.ts). The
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
  [15, 'röd'],
  [45, 'orange'],
  [70, 'gul'],
  [100, 'gulgrön'],
  [155, 'grön'],
  [190, 'cyan'],
  [250, 'blå'],
  [285, 'lila'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'röd'],
];

/** The hue's name for the hue slider's `aria-valuetext` (`'grön'`). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'röd';

/**
 * A Swedish description of a color for `aria-valuetext` and swatch
 * names (`'mättad mörkgrön'`, `'ljusgrå'`, `'genomskinlig'`). Not exported:
 * every named export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'genomskinlig';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'mycket mörk' : l < 38 ? 'mörk' : l > 85 ? 'mycket ljus' : l > 65 ? 'ljus' : '';
  let name: string;
  if (l < 6) name = 'svart';
  else if (l > 97) name = 'vit';
  else if (s < 10) name = `${lightness}grå`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'orange' || hue === 'röd') && l < 38 && s < 85;
    name = `${s < 35 ? 'gråaktig ' : s > 85 ? 'mättad ' : ''}${lightness}${brown ? 'brun' : hue}`;
  }
  return color.alpha < 1 ? `${name}, opacitet ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Rensa',
  showPassword: 'Visa lösenord',
  search: 'Sök',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Rensa',
  incomplete: 'Fyll i hela värdet.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Öka',
  decrement: 'Minska',
  clear: 'Rensa',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Ange {0} tecken', other: 'Ange alla {0} tecken' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} av {1} stjärna', other: '{0} av {1} stjärnor' },
  clear: 'Rensa betyg',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
  thumb: 'Värde {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Bläddra efter eller släpp filer',
  uploadAll: 'Ladda upp',
  clearAll: 'Rensa',
  removeFile: 'Ta bort {0}',
  cancelFile: 'Avbryt {0}',
  retryFile: 'Försök igen: {0}',
  filesAdded: { one: '{0} fil har lagts till', other: '{0} filer har lagts till' },
  preparing: 'Bearbetas',
  queued: 'Klar',
  uploading: 'Laddar upp',
  uploaded: 'Uppladdad',
  error: 'Uppladdningen misslyckades',
  canceled: 'Avbruten',
  type: 'Filtypen är inte tillåten',
  tooSmall: 'Mindre än {0}',
  tooLarge: 'Större än {0}',
  tooMany: { one: 'Fler än {0} fil', other: 'Fler än {0} filer' },
  upload: 'Uppladdningen misslyckades',
  remove: 'Borttagningen misslyckades',
  previewFile: 'Förhandsgranska {0}',
  downloadFile: 'Ladda ned {0}',
  rejected: 'Filen avvisades',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Signatur, tom',
  signed: 'Signatur, undertecknad',
  typeMode: 'Skriv namnet',
  typeLabel: 'Namn',
  clear: 'Rensa',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Färg',
  dialog: 'Färgväljare',
  area: 'Mättnad och ljusstyrka',
  colors: 'Färger',
  recentColors: 'Senaste färger',
  noColor: 'Ingen färg',
  apply: 'Använd',
  cancel: 'Avbryt',
  current: 'Aktuell',
  previous: 'Föregående',
  clear: 'Rensa',
  hex: 'Hex',
  switchToSwatches: 'Visa färgrutor',
  switchToArea: 'Visa färgområde',
  saturation: 'Mättnad',
  brightness: 'Ljusstyrka',
  hue: 'Nyans',
  alpha: 'Opacitet',
  format: 'Färgformat',
  solid: 'Enfärgad',
  gradient: 'Övertoning',
  stop: 'Färgstopp {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Färg',
  saturation: 'Mättnad',
  brightness: 'Ljusstyrka',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Nyans',
  alpha: 'Opacitet',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Rensa',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ingen färg',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Färger',
  noColor: 'Ingen färg',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Tal till text',
  start: 'Börja lyssna',
  stop: 'Sluta lyssna',
  unsupported: 'Taligenkänning stöds inte i den här webbläsaren',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Skicka',
});
