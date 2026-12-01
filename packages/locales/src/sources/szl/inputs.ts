// Silesian text of the @salmonui/inputs families (Ślabikŏrz spelling).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'czerwōny'],
  [45, 'pōmarańczowy'],
  [70, 'żōłty'],
  [100, 'żōłtozielōny'],
  [155, 'zielōny'],
  [190, 'cyjanowy'],
  [250, 'modry'],
  [285, 'lilowy'],
  [330, 'magyntowy'],
  [345, 'rōżowy'],
  [361, 'czerwōny'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'czerwōny';

/** The modifiers come first: "fest ciymny żywy czerwōny". */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'przezroczysty';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'fest ciymny' : l < 38 ? 'ciymny' : l > 85 ? 'fest jasny' : l > 65 ? 'jasny' : '';
  let name: string;
  if (l < 6) name = 'czŏrny';
  else if (l > 97) name = 'biŏły';
  else if (s < 10) name = [lightness, 'siwy'].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'pōmarańczowy' || hue === 'czerwōny') && l < 38 && s < 85;
    const tone = s < 35 ? 'siwawy' : s > 85 ? 'żywy' : '';
    name = [lightness, tone, brown ? 'brōnatny' : hue].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, niyprzezroczystość ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wypucuj',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wypucuj',
  incomplete: 'Dokōńcz wert.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Zwiynksz',
  decrement: 'Zmyńsz',
  clear: 'Wypucuj',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Wkludź wszyjske znaki ({0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Ôcyna {0} z {1}',
  clear: 'Wypucuj ôcyniynie',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Wybier abo przeciōng sam pliki',
  uploadAll: 'Wgrej',
  clearAll: 'Wypucuj',
  removeFile: 'Wyciep: {0}',
  cancelFile: 'Ôdwołej: {0}',
  retryFile: 'Sprōbuj zaś: {0}',
  filesAdded: 'Dodane pliki: {0}',
  queued: 'Gotowe',
  uploading: 'Wgrowanie',
  uploaded: 'Wgrane',
  error: 'Wgrowanie sie niy podarziło',
  canceled: 'Ôdwołane',
  type: 'Ta zorta pliku niy je dozwolōnŏ',
  tooSmall: 'Myńszy aniżeli {0}',
  tooLarge: 'Wiynkszy aniżeli {0}',
  tooMany: 'Za dużo plikōw (limit: {0})',
  upload: 'Wgrowanie sie niy podarziło',
  remove: 'Wyciepowanie sie niy podarziło',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Podpis, prōżny',
  signed: 'Podpis, złożōny',
  typeMode: 'Napisz swoje miano',
  typeLabel: 'Miano',
  clear: 'Wypucuj',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Farba',
  dialog: 'Wybōr farby',
  area: 'Nasycynie i jasność',
  colors: 'Farby',
  recentColors: 'Ôstatnie farby',
  noColor: 'Bez farby',
  apply: 'Zastosuj',
  cancel: 'Ôdwołej',
  current: 'Terŏźnŏ',
  previous: 'Piyrwyjszŏ',
  clear: 'Wypucuj',
  hex: 'HEX',
  switchToSwatches: 'Pokŏż prōbki',
  switchToArea: 'Pokŏż pole farb',
  saturation: 'Nasycynie',
  brightness: 'Jasność',
  hue: 'Ôdciyń',
  alpha: 'Alfa',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Farba',
  saturation: 'Nasycynie',
  brightness: 'Jasność',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Ôdciyń',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wypucuj',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Bez farby',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Farby',
  noColor: 'Bez farby',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Mowa na tekst',
  start: 'Zacznij słuchać',
  stop: 'Przestań słuchać',
  unsupported: 'Rozpoznowanie mowy niy je ôbsługiwane w tyj przeglōndarce',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Poślij',
});
