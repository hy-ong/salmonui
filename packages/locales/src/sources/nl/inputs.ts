// nl text of the @salmonui/inputs families (see ../nl.ts). The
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
  [15, 'rood'],
  [45, 'oranje'],
  [70, 'geel'],
  [100, 'geelgroen'],
  [155, 'groen'],
  [190, 'cyaan'],
  [250, 'blauw'],
  [285, 'paars'],
  [330, 'magenta'],
  [345, 'roze'],
  [361, 'rood'],
];

/** The hue's name for the hue slider's `aria-valuetext` (`'groen'`). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rood';

/**
 * A Dutch description of a color for `aria-valuetext` and swatch
 * names (`'levendig donkergroen'`, `'lichtgrijs'`, `'transparant'`). Not exported:
 * every named export of this file is a catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'transparant';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'zeer donker' : l < 38 ? 'donker' : l > 85 ? 'zeer licht' : l > 65 ? 'licht' : '';
  let name: string;
  if (l < 6) name = 'zwart';
  else if (l > 97) name = 'wit';
  else if (s < 10) name = `${lightness}grijs`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranje' || hue === 'rood') && l < 38 && s < 85;
    name = `${s < 35 ? 'grijsachtig ' : s > 85 ? 'levendig ' : ''}${lightness}${brown ? 'bruin' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% dekking` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wissen',
  showPassword: 'Wachtwoord tonen',
  search: 'Zoeken',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wissen',
  incomplete: 'Vul de volledige waarde in.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Verhogen',
  decrement: 'Verlagen',
  clear: 'Wissen',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Voer {0} teken in', other: 'Voer alle {0} tekens in' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} van {1} ster', other: '{0} van {1} sterren' },
  clear: 'Beoordeling wissen',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
  thumb: 'Waarde {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Bestanden zoeken of neerzetten',
  uploadAll: 'Uploaden',
  clearAll: 'Wissen',
  removeFile: '{0} verwijderen',
  cancelFile: '{0} annuleren',
  retryFile: 'Opnieuw proberen: {0}',
  filesAdded: { one: '{0} bestand toegevoegd', other: '{0} bestanden toegevoegd' },
  preparing: 'Wordt verwerkt',
  queued: 'Gereed',
  uploading: 'Uploaden…',
  uploaded: 'Geüpload',
  error: 'Uploaden mislukt',
  canceled: 'Geannuleerd',
  type: 'Bestandstype niet toegestaan',
  tooSmall: 'Kleiner dan {0}',
  tooLarge: 'Groter dan {0}',
  tooMany: { one: 'Meer dan {0} bestand', other: 'Meer dan {0} bestanden' },
  upload: 'Uploaden mislukt',
  remove: 'Verwijderen mislukt',
  previewFile: 'Voorbeeld van {0} bekijken',
  downloadFile: '{0} downloaden',
  rejected: 'Bestand geweigerd',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Handtekening, leeg',
  signed: 'Handtekening, ondertekend',
  typeMode: 'Naam typen',
  typeLabel: 'Naam',
  clear: 'Wissen',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kleur',
  dialog: 'Kleurkiezer',
  area: 'Verzadiging en helderheid',
  colors: 'Kleuren',
  recentColors: 'Recente kleuren',
  noColor: 'Geen kleur',
  apply: 'Toepassen',
  cancel: 'Annuleren',
  current: 'Huidig',
  previous: 'Vorige',
  clear: 'Wissen',
  hex: 'Hex',
  switchToSwatches: 'Kleurstalen weergeven',
  switchToArea: 'Kleurvlak weergeven',
  saturation: 'Verzadiging',
  brightness: 'Helderheid',
  hue: 'Kleurtoon',
  alpha: 'Dekking',
  format: 'Kleurnotatie',
  solid: 'Effen',
  gradient: 'Verloop',
  stop: 'Kleurstop {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kleur',
  saturation: 'Verzadiging',
  brightness: 'Helderheid',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Kleurtoon',
  alpha: 'Dekking',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wissen',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Geen kleur',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Kleuren',
  noColor: 'Geen kleur',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Spraak naar tekst',
  start: 'Luisteren starten',
  stop: 'Luisteren stoppen',
  unsupported: 'Spraakherkenning wordt niet ondersteund in deze browser',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Verzenden',
});
