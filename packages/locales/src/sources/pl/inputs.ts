// pl text of the @salmonui/inputs families (see ../pl.ts). The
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
  [15, 'czerwony'],
  [45, 'pomarańczowy'],
  [70, 'żółty'],
  [100, 'żółtozielony'],
  [155, 'zielony'],
  [190, 'cyjanowy'],
  [250, 'niebieski'],
  [285, 'fioletowy'],
  [330, 'purpurowy'],
  [345, 'różowy'],
  [361, 'czerwony'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("zielony"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'czerwony';

/**
 * The Polish description of a color for `aria-valuetext` and swatch names
 * ("ciemny żywy zielony", "jasny szary", "przezroczysty"); the adjectives agree
 * with the masculine "kolor". Not exported: every named export of this file is a
 * catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'przezroczysty';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'bardzo ciemny' : l < 38 ? 'ciemny' : l > 85 ? 'bardzo jasny' : l > 65 ? 'jasny' : '';
  let name: string;
  if (l < 6) name = 'czarny';
  else if (l > 97) name = 'biały';
  else if (s < 10) name = [lightness, 'szary'].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'pomarańczowy' || hue === 'czerwony') && l < 38 && s < 85;
    const tone = s < 35 ? 'szarawy' : s > 85 ? 'żywy' : '';
    name = [lightness, tone, brown ? 'brązowy' : hue].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, krycie ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wyczyść',
  showPassword: 'Pokaż hasło',
  search: 'Szukaj',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wyczyść',
  incomplete: 'Uzupełnij całą wartość.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Zwiększ',
  decrement: 'Zmniejsz',
  clear: 'Wyczyść',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Wprowadź {0} znak', few: 'Wprowadź wszystkie {0} znaki', many: 'Wprowadź wszystkie znaki ({0})', other: 'Wprowadź wszystkie znaki ({0})' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  // "z" takes the genitive; the form follows `{1}`.
  item: { one: '{0} z {1} gwiazdki', few: '{0} z {1} gwiazdek', many: '{0} z {1} gwiazdek', other: '{0} z {1} gwiazdki' },
  clear: 'Wyczyść ocenę',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maksimum',
  thumb: 'Wartość {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Wybierz lub upuść pliki',
  uploadAll: 'Prześlij',
  clearAll: 'Wyczyść',
  removeFile: 'Usuń: {0}',
  cancelFile: 'Anuluj przesyłanie: {0}',
  retryFile: 'Ponów przesyłanie: {0}',
  filesAdded: { one: 'Dodano {0} plik', few: 'Dodano {0} pliki', many: 'Dodano {0} plików', other: 'Dodano {0} pliku' },
  preparing: 'Przetwarzanie',
  queued: 'Gotowe do przesłania',
  uploading: 'Przesyłanie',
  uploaded: 'Przesłano',
  error: 'Nie udało się przesłać',
  canceled: 'Anulowano',
  type: 'Niedozwolony typ pliku',
  tooSmall: 'Mniej niż {0}',
  tooLarge: 'Więcej niż {0}',
  tooMany: { one: 'Więcej niż {0} plik', few: 'Więcej niż {0} pliki', many: 'Więcej niż {0} plików', other: 'Więcej niż {0} pliku' },
  upload: 'Nie udało się przesłać',
  remove: 'Nie udało się usunąć',
  previewFile: 'Podgląd: {0}',
  downloadFile: 'Pobierz: {0}',
  rejected: 'Plik odrzucony',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Podpis, pusty',
  signed: 'Podpis, złożony',
  typeMode: 'Wpisz imię i nazwisko',
  typeLabel: 'Imię i nazwisko',
  clear: 'Wyczyść',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Kolor',
  dialog: 'Wybór koloru',
  area: 'Nasycenie i jasność',
  colors: 'Kolory',
  recentColors: 'Ostatnio używane kolory',
  noColor: 'Brak koloru',
  apply: 'Zastosuj',
  cancel: 'Anuluj',
  current: 'Bieżący',
  previous: 'Poprzedni',
  clear: 'Wyczyść',
  hex: 'Hex',
  switchToSwatches: 'Pokaż próbki kolorów',
  switchToArea: 'Pokaż obszar kolorów',
  saturation: 'Nasycenie',
  brightness: 'Jasność',
  hue: 'Odcień',
  alpha: 'Krycie',
  format: 'Format koloru',
  solid: 'Jednolity',
  gradient: 'Gradient',
  stop: 'Punkt gradientu {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Kolor',
  saturation: 'Nasycenie',
  brightness: 'Jasność',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Odcień',
  alpha: 'Krycie',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Wyczyść',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Brak koloru',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Kolory',
  noColor: 'Brak koloru',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Zamiana mowy na tekst',
  start: 'Rozpocznij nasłuchiwanie',
  stop: 'Zatrzymaj nasłuchiwanie',
  unsupported: 'Ta przeglądarka nie obsługuje rozpoznawania mowy',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Wyślij',
});
