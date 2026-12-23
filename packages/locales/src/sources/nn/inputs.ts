// Norwegian Nynorsk text of the @salmonui/inputs families. The `validation*`
// keys of every field are the `validation` family (./core.ts).
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'raud'],
  [45, 'oransje'],
  [70, 'gul'],
  [100, 'gulgrøn'],
  [155, 'grøn'],
  [190, 'cyan'],
  [250, 'blå'],
  [285, 'lilla'],
  [330, 'magenta'],
  [345, 'rosa'],
  [361, 'raud'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'raud';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'gjennomsiktig';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'svært mørk ' : l < 38 ? 'mørk ' : l > 85 ? 'svært lys ' : l > 65 ? 'lys ' : '';
  let name: string;
  if (l < 6) name = 'svart';
  else if (l > 97) name = 'kvit';
  else if (s < 10) name = `${lightness}grå`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oransje' || hue === 'raud') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'dempa ' : s > 85 ? 'klar ' : ''}${brown ? 'brun' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)} % dekkevne` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tøm',
  showPassword: 'Vis passord',
  search: 'Søk',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Tøm',
  incomplete: 'Fyll ut heile verdien.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Auk',
  decrement: 'Reduser',
  clear: 'Tøm',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Skriv inn alle teikna (totalt {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Stjerner: {0} av {1}',
  clear: 'Fjern vurderinga',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: 'Verdi {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Vel filer eller slepp dei her',
  uploadAll: 'Last opp',
  clearAll: 'Tøm',
  removeFile: 'Fjern {0}',
  cancelFile: 'Avbryt {0}',
  retryFile: 'Prøv igjen: {0}',
  filesAdded: { one: '{0} fil er lagd til', other: '{0} filer er lagde til' },
  preparing: 'Blir behandla',
  queued: 'Klar',
  uploading: 'Lastar opp',
  uploaded: 'Lasta opp',
  error: 'Kunne ikkje laste opp',
  canceled: 'Avbroten',
  type: 'Filtypen er ikkje tillaten',
  tooSmall: 'Mindre enn {0}',
  tooLarge: 'Større enn {0}',
  tooMany: { one: 'Meir enn {0} fil', other: 'Meir enn {0} filer' },
  upload: 'Kunne ikkje laste opp',
  remove: 'Kunne ikkje fjerne',
  previewFile: 'Førehandsvis {0}',
  downloadFile: 'Last ned {0}',
  rejected: 'Fila vart avvist',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Signatur, tom',
  signed: 'Signatur, signert',
  typeMode: 'Skriv namnet ditt',
  typeLabel: 'Namn',
  clear: 'Tøm',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Farge',
  dialog: 'Fargeveljar',
  area: 'Metting og lysstyrke',
  colors: 'Fargar',
  recentColors: 'Nyleg brukte fargar',
  noColor: 'Ingen farge',
  apply: 'Bruk',
  cancel: 'Avbryt',
  current: 'Gjeldande',
  previous: 'Førre',
  clear: 'Tøm',
  hex: 'Hex',
  switchToSwatches: 'Vis fargeprøver',
  switchToArea: 'Vis fargeområde',
  saturation: 'Metting',
  brightness: 'Lysstyrke',
  hue: 'Fargetone',
  alpha: 'Dekkevne',
  format: 'Fargeformat',
  solid: 'Einsfarga',
  gradient: 'Gradient',
  stop: 'Fargestopp {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Farge',
  saturation: 'Metting',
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
  label: 'Fargar',
  noColor: 'Ingen farge',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Tale til tekst',
  start: 'Start lyttinga',
  stop: 'Stopp lyttinga',
  unsupported: 'Talegjenkjenning er ikkje støtta i denne nettlesaren',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Send inn',
});
