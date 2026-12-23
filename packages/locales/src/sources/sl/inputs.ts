// Slovenian text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Feminine adjectives: they agree with "barva" (color).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'rdeča'],
  [45, 'oranžna'],
  [70, 'rumena'],
  [100, 'rumenozelena'],
  [155, 'zelena'],
  [190, 'cianova'],
  [250, 'modra'],
  [285, 'vijolična'],
  [330, 'škrlatna'],
  [345, 'rožnata'],
  [361, 'rdeča'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rdeča';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'prosojna';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'zelo temna ' : l < 38 ? 'temna ' : l > 85 ? 'zelo svetla ' : l > 65 ? 'svetla ' : '';
  let name: string;
  if (l < 6) name = 'črna';
  else if (l > 97) name = 'bela';
  else if (s < 10) name = `${lightness}siva`;
  else {
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'sivkasta ' : s > 85 ? 'živa ' : ''}${brown ? 'rjava' : hueName(color.hue)}`;
  }
  return color.alpha < 1 ? `${name}, prekrivnost ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Počisti',
  showPassword: 'Pokaži geslo',
  search: 'Išči',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Počisti',
  incomplete: 'Vnesite celotno vrednost.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Povečaj',
  decrement: 'Zmanjšaj',
  clear: 'Počisti',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Vnesite celotno kodo (število znakov: {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Število zvezdic: {0} od {1}',
  clear: 'Počisti oceno',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Najmanjša vrednost',
  end: 'Največja vrednost',
  thumb: 'Vrednost {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Izberite ali povlecite datoteke sem',
  uploadAll: 'Naloži',
  clearAll: 'Počisti',
  removeFile: 'Odstrani: {0}',
  cancelFile: 'Prekliči: {0}',
  retryFile: 'Poskusi znova: {0}',
  filesAdded: {
    one: 'Dodana {0} datoteka',
    two: 'Dodani {0} datoteki',
    few: 'Dodane {0} datoteke',
    other: 'Dodanih {0} datotek',
  },
  preparing: 'V obdelavi',
  queued: 'Pripravljeno',
  uploading: 'Nalaganje',
  uploaded: 'Naloženo',
  error: 'Nalaganje ni uspelo',
  canceled: 'Preklicano',
  type: 'Vrsta datoteke ni dovoljena',
  tooSmall: 'Manj kot {0}',
  tooLarge: 'Več kot {0}',
  tooMany: {
    one: 'Več kot {0} datoteka',
    two: 'Več kot {0} datoteki',
    few: 'Več kot {0} datoteke',
    other: 'Več kot {0} datotek',
  },
  upload: 'Nalaganje ni uspelo',
  remove: 'Odstranjevanje ni uspelo',
  previewFile: 'Predogled: {0}',
  downloadFile: 'Prenesi: {0}',
  rejected: 'Datoteka je zavrnjena',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Podpis, prazno',
  signed: 'Podpis, podpisano',
  typeMode: 'Vnesi ime',
  typeLabel: 'Ime',
  clear: 'Počisti',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Barva',
  dialog: 'Izbirnik barv',
  area: 'Nasičenost in svetlost',
  colors: 'Barve',
  recentColors: 'Nedavno uporabljene barve',
  noColor: 'Brez barve',
  apply: 'Uporabi',
  cancel: 'Prekliči',
  current: 'Trenutna',
  previous: 'Prejšnja',
  clear: 'Počisti',
  hex: 'Hex',
  switchToSwatches: 'Pokaži barvne vzorce',
  switchToArea: 'Pokaži barvno območje',
  saturation: 'Nasičenost',
  brightness: 'Svetlost',
  hue: 'Odtenek',
  alpha: 'Alfa',
  format: 'Oblika zapisa barve',
  solid: 'Enobarvno',
  gradient: 'Preliv',
  stop: 'Barvna postaja {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Barva',
  saturation: 'Nasičenost',
  brightness: 'Svetlost',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Odtenek',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Počisti',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Brez barve',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Barve',
  noColor: 'Brez barve',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Pretvorba govora v besedilo',
  start: 'Začni poslušati',
  stop: 'Nehaj poslušati',
  unsupported: 'Ta brskalnik ne podpira prepoznavanja govora',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Pošlji',
});
