// Croatian text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Feminine adjectives: they agree with "boja" (color).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'crvena'],
  [45, 'narančasta'],
  [70, 'žuta'],
  [100, 'žutozelena'],
  [155, 'zelena'],
  [190, 'cijan'],
  [250, 'plava'],
  [285, 'ljubičasta'],
  [330, 'magenta'],
  [345, 'ružičasta'],
  [361, 'crvena'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'crvena';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'prozirna';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'vrlo tamna ' : l < 38 ? 'tamna ' : l > 85 ? 'vrlo svijetla ' : l > 65 ? 'svijetla ' : '';
  let name: string;
  if (l < 6) name = 'crna';
  else if (l > 97) name = 'bijela';
  else if (s < 10) name = `${lightness}siva`;
  else {
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'sivkasta ' : s > 85 ? 'živa ' : ''}${brown ? 'smeđa' : hueName(color.hue)}`;
  }
  return color.alpha < 1 ? `${name}, neprozirnost ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Očisti',
  showPassword: 'Prikaži lozinku',
  search: 'Pretraži',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Očisti',
  incomplete: 'Dovršite unos vrijednosti.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Povećaj',
  decrement: 'Smanji',
  clear: 'Očisti',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Unesite svih {0} znak', few: 'Unesite sva {0} znaka', other: 'Unesite svih {0} znakova' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Broj zvjezdica: {0} od {1}',
  clear: 'Očisti ocjenu',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Najmanja vrijednost',
  end: 'Najveća vrijednost',
  thumb: 'Vrijednost {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Odaberite ili ispustite datoteke',
  uploadAll: 'Prenesi',
  clearAll: 'Očisti',
  removeFile: 'Ukloni: {0}',
  cancelFile: 'Otkaži prijenos: {0}',
  retryFile: 'Pokušaj ponovno: {0}',
  filesAdded: { one: 'Dodana je {0} datoteka', few: 'Dodane su {0} datoteke', other: 'Dodano je {0} datoteka' },
  preparing: 'Obrađuje se',
  queued: 'Spremno',
  uploading: 'Prijenos',
  uploaded: 'Preneseno',
  error: 'Prijenos nije uspio',
  canceled: 'Otkazano',
  type: 'Vrsta datoteke nije dopuštena',
  tooSmall: 'Manje od {0}',
  tooLarge: 'Veće od {0}',
  tooMany: { one: 'Više od {0} datoteke', few: 'Više od {0} datoteke', other: 'Više od {0} datoteka' },
  upload: 'Prijenos nije uspio',
  remove: 'Uklanjanje nije uspjelo',
  previewFile: 'Pretpregledaj: {0}',
  downloadFile: 'Preuzmi: {0}',
  rejected: 'Datoteka je odbijena',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Potpis, prazno',
  signed: 'Potpis, potpisano',
  typeMode: 'Upišite svoje ime',
  typeLabel: 'Ime',
  clear: 'Očisti',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Boja',
  dialog: 'Birač boja',
  area: 'Zasićenost i svjetlina',
  colors: 'Boje',
  recentColors: 'Nedavne boje',
  noColor: 'Bez boje',
  apply: 'Primijeni',
  cancel: 'Odustani',
  current: 'Trenutačna',
  previous: 'Prethodna',
  clear: 'Očisti',
  hex: 'Hex',
  switchToSwatches: 'Prikaži uzorke boja',
  switchToArea: 'Prikaži područje boja',
  saturation: 'Zasićenost',
  brightness: 'Svjetlina',
  hue: 'Nijansa',
  alpha: 'Alfa',
  format: 'Format boje',
  solid: 'Jednobojno',
  gradient: 'Gradijent',
  stop: 'Točka boje {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Boja',
  saturation: 'Zasićenost',
  brightness: 'Svjetlina',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Nijansa',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Očisti',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Bez boje',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Boje',
  noColor: 'Bez boje',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Pretvaranje govora u tekst',
  start: 'Počni slušati',
  stop: 'Prestani slušati',
  unsupported: 'Ovaj preglednik ne podržava prepoznavanje govora',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Pošalji',
});
