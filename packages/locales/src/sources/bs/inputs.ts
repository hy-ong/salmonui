// Bosnian text of the @salmonui/inputs families. Color names are feminine
// adjectives: they agree with "boja" (color).
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'crvena'],
  [45, 'narandžasta'],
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
    const hue = hueName(color.hue);
    const brown = (hue === 'narandžasta' || hue === 'crvena') && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'sivkasta ' : s > 85 ? 'živa ' : ''}${brown ? 'smeđa' : hue}`;
  }
  return color.alpha < 1 ? `${name}, neprozirnost ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Obriši',
  showPassword: 'Prikaži lozinku',
  search: 'Pretraži',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Obriši',
  incomplete: 'Dovršite unos vrijednosti.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Povećaj',
  decrement: 'Smanji',
  clear: 'Obriši',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Unesite ukupno {0} znak', few: 'Unesite ukupno {0} znaka', other: 'Unesite ukupno {0} znakova' },
});

// The form follows the total ({1}), in the genitive after "od".
export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: { one: '{0} od {1} zvjezdice', few: '{0} od {1} zvjezdice', other: '{0} od {1} zvjezdica' },
  clear: 'Obriši ocjenu',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: 'Vrijednost {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Odaberite ili prevucite datoteke',
  uploadAll: 'Otpremi',
  clearAll: 'Obriši',
  removeFile: 'Ukloni: {0}',
  cancelFile: 'Otkaži: {0}',
  retryFile: 'Pokušaj ponovo: {0}',
  filesAdded: { one: 'Dodana je {0} datoteka', few: 'Dodane su {0} datoteke', other: 'Dodano je {0} datoteka' },
  preparing: 'Obrađuje se',
  queued: 'Spremno',
  uploading: 'Otpremanje',
  uploaded: 'Otpremljeno',
  error: 'Otpremanje nije uspjelo',
  canceled: 'Otkazano',
  type: 'Vrsta datoteke nije dozvoljena',
  tooSmall: 'Manje od {0}',
  tooLarge: 'Veće od {0}',
  tooMany: { one: 'Više od {0} datoteke', few: 'Više od {0} datoteke', other: 'Više od {0} datoteka' },
  upload: 'Otpremanje nije uspjelo',
  remove: 'Uklanjanje nije uspjelo',
  previewFile: 'Pregledaj: {0}',
  downloadFile: 'Preuzmi: {0}',
  rejected: 'Datoteka je odbijena',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Potpis, prazno',
  signed: 'Potpis, potpisano',
  typeMode: 'Upišite svoje ime',
  typeLabel: 'Ime',
  clear: 'Obriši',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Boja',
  dialog: 'Birač boja',
  area: 'Zasićenost i osvijetljenost',
  colors: 'Boje',
  recentColors: 'Nedavno korištene boje',
  noColor: 'Bez boje',
  apply: 'Primijeni',
  cancel: 'Otkaži',
  current: 'Trenutna',
  previous: 'Prethodna',
  clear: 'Obriši',
  hex: 'Hex',
  switchToSwatches: 'Prikaži uzorke boja',
  switchToArea: 'Prikaži područje boja',
  saturation: 'Zasićenost',
  brightness: 'Osvijetljenost',
  hue: 'Nijansa',
  alpha: 'Alfa',
  format: 'Format boje',
  solid: 'Puna boja',
  gradient: 'Preliv',
  stop: 'Tačka boje {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Boja',
  saturation: 'Zasićenost',
  brightness: 'Osvijetljenost',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Nijansa',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Obriši',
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
