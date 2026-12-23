// Latvian text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Feminine adjectives: they agree with "krāsa" (color). "rozā" does not decline.
const HUES: readonly (readonly [number, string])[] = [
  [15, 'sarkana'],
  [45, 'oranža'],
  [70, 'dzeltena'],
  [100, 'dzeltenzaļa'],
  [155, 'zaļa'],
  [190, 'ciānzila'],
  [250, 'zila'],
  [285, 'violeta'],
  [330, 'fuksīna'],
  [345, 'rozā'],
  [361, 'sarkana'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'sarkana';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'caurspīdīga';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'ļoti tumša ' : l < 38 ? 'tumša ' : l > 85 ? 'ļoti gaiša ' : l > 65 ? 'gaiša ' : '';
  let name: string;
  if (l < 6) name = 'melna';
  else if (l > 97) name = 'balta';
  else if (s < 10) name = `${lightness}pelēka`;
  else {
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'pelēcīga ' : s > 85 ? 'koša ' : ''}${brown ? 'brūna' : hueName(color.hue)}`;
  }
  return color.alpha < 1 ? `${name}, necaurredzamība ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Notīrīt',
  showPassword: 'Rādīt paroli',
  search: 'Meklēt',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Notīrīt',
  incomplete: 'Ievadiet visu vērtību.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Palielināt',
  decrement: 'Samazināt',
  clear: 'Notīrīt',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { zero: 'Ievadiet visas {0} rakstzīmes', one: 'Ievadiet {0} rakstzīmi', other: 'Ievadiet visas {0} rakstzīmes' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Zvaigžņu skaits: {0} no {1}',
  clear: 'Notīrīt vērtējumu',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimums',
  end: 'Maksimums',
  thumb: 'Vērtība {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Izvēlieties vai ievelciet failus',
  uploadAll: 'Augšupielādēt',
  clearAll: 'Notīrīt',
  removeFile: 'Noņemt: {0}',
  cancelFile: 'Atcelt: {0}',
  retryFile: 'Mēģināt vēlreiz: {0}',
  filesAdded: { zero: 'Pievienoti {0} faili', one: 'Pievienots {0} fails', other: 'Pievienoti {0} faili' },
  preparing: 'Notiek apstrāde',
  queued: 'Gatavs augšupielādei',
  uploading: 'Notiek augšupielāde',
  uploaded: 'Augšupielādēts',
  error: 'Augšupielāde neizdevās',
  canceled: 'Atcelts',
  type: 'Šis faila tips nav atļauts',
  tooSmall: 'Mazāks par {0}',
  tooLarge: 'Lielāks par {0}',
  tooMany: 'Pārsniegts atļautais failu skaits: {0}',
  upload: 'Augšupielāde neizdevās',
  remove: 'Noņemšana neizdevās',
  previewFile: 'Priekšskatīt: {0}',
  downloadFile: 'Lejupielādēt: {0}',
  rejected: 'Fails noraidīts',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Paraksts, nav parakstīts',
  signed: 'Paraksts, parakstīts',
  typeMode: 'Ierakstiet savu vārdu',
  typeLabel: 'Vārds',
  clear: 'Notīrīt',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Krāsa',
  dialog: 'Krāsu atlasītājs',
  area: 'Piesātinājums un spilgtums',
  colors: 'Krāsas',
  recentColors: 'Nesen lietotās krāsas',
  noColor: 'Nav krāsas',
  apply: 'Lietot',
  cancel: 'Atcelt',
  current: 'Pašreizējā',
  previous: 'Iepriekšējā',
  clear: 'Notīrīt',
  hex: 'HEX',
  switchToSwatches: 'Rādīt krāsu paraugus',
  switchToArea: 'Rādīt krāsu laukumu',
  saturation: 'Piesātinājums',
  brightness: 'Spilgtums',
  hue: 'Nokrāsa',
  alpha: 'Alfa',
  format: 'Krāsas formāts',
  solid: 'Vienkrāsaina',
  gradient: 'Gradients',
  stop: 'Krāsas pietura {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Krāsa',
  saturation: 'Piesātinājums',
  brightness: 'Spilgtums',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Nokrāsa',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Notīrīt',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Nav krāsas',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Krāsas',
  noColor: 'Nav krāsas',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Runas pārvēršana tekstā',
  start: 'Sākt klausīšanos',
  stop: 'Pārtraukt klausīšanos',
  unsupported: 'Šī pārlūkprogramma neatbalsta runas atpazīšanu',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Iesniegt',
});
