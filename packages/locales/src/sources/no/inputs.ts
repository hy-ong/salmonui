// Norwegian (Bokmål) text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'rød'],
  [45, 'oransje'],
  [70, 'gul'],
  [100, 'gulgrønn'],
  [155, 'grønn'],
  [190, 'cyan'],
  [250, 'blå'],
  [285, 'lilla'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'rød'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rød';

/** "mørkeblå", "klar, svært lysegrønn": the lightness is a prefix of the color word. */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'gjennomsiktig';
  const { s, l } = color.toHsl();
  const very = l < 22 || l > 85;
  const shade = `${very ? 'svært ' : ''}${l < 38 ? 'mørke' : l > 65 ? 'lyse' : ''}`;
  let name: string;
  if (l < 6) name = 'svart';
  else if (l > 97) name = 'hvit';
  else if (s < 10) name = `${shade}grå`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oransje' || hue === 'rød') && l < 38 && s < 85;
    const tone = s < 35 ? 'gråaktig' : s > 85 ? 'klar' : '';
    name = `${tone}${tone && (very ? ', ' : ' ')}${shade}${brown ? 'brun' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)} % dekkende` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tøm',
  showPassword: 'Vis passord',
  search: 'Søk',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tøm',
  incomplete: 'Fyll ut hele verdien.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Øk',
  decrement: 'Reduser',
  clear: 'Tøm',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Skriv inn {0} tegn', other: 'Skriv inn alle de {0} tegnene' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} av {1} stjerne', other: '{0} av {1} stjerner' },
  clear: 'Fjern vurderingen',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: 'Verdi {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Bla gjennom eller slipp filer her',
  uploadAll: 'Last opp',
  clearAll: 'Tøm',
  removeFile: 'Fjern {0}',
  cancelFile: 'Avbryt {0}',
  retryFile: 'Prøv på nytt: {0}',
  filesAdded: { one: '{0} fil er lagt til', other: '{0} filer er lagt til' },
  preparing: 'Behandles',
  queued: 'Klar',
  uploading: 'Laster opp',
  uploaded: 'Lastet opp',
  error: 'Opplastingen mislyktes',
  canceled: 'Avbrutt',
  type: 'Filtypen er ikke tillatt',
  tooSmall: 'Mindre enn {0}',
  tooLarge: 'Større enn {0}',
  tooMany: { one: 'Flere enn {0} fil', other: 'Flere enn {0} filer' },
  upload: 'Opplastingen mislyktes',
  remove: 'Fjerningen mislyktes',
  previewFile: 'Forhåndsvis {0}',
  downloadFile: 'Last ned {0}',
  rejected: 'Filen ble avvist',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Signatur, tom',
  signed: 'Signatur, signert',
  typeMode: 'Skriv inn navnet ditt',
  typeLabel: 'Navn',
  clear: 'Tøm',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Farge',
  dialog: 'Fargevelger',
  area: 'Metning og lysstyrke',
  colors: 'Farger',
  recentColors: 'Nylig brukte farger',
  noColor: 'Ingen farge',
  apply: 'Bruk',
  cancel: 'Avbryt',
  current: 'Gjeldende',
  previous: 'Forrige',
  clear: 'Tøm',
  hex: 'Hex',
  switchToSwatches: 'Vis fargeprøver',
  switchToArea: 'Vis fargeområde',
  saturation: 'Metning',
  brightness: 'Lysstyrke',
  hue: 'Fargetone',
  alpha: 'Dekkevne',
  format: 'Fargeformat',
  solid: 'Ensfarget',
  gradient: 'Gradient',
  stop: 'Fargestopp {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Farge',
  saturation: 'Metning',
  brightness: 'Lysstyrke',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Fargetone',
  alpha: 'Dekkevne',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tøm',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Ingen farge',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Farger',
  noColor: 'Ingen farge',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Tale til tekst',
  start: 'Begynn å lytte',
  stop: 'Slutt å lytte',
  unsupported: 'Talegjenkjenning støttes ikke i denne nettleseren',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Send inn',
});
