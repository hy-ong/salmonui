// Hungarian text of the @salmonui/inputs families.
import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read. */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

const HUES: readonly (readonly [number, string])[] = [
  [15, 'piros'],
  [45, 'narancssárga'],
  [70, 'sárga'],
  [100, 'sárgászöld'],
  [155, 'zöld'],
  [190, 'cián'],
  [250, 'kék'],
  [285, 'lila'],
  [330, 'magenta'],
  [345, 'rózsaszín'],
  [361, 'piros'],
];

// Simple names join the word before them ("sötétkék"); compounds and
// loanwords stay separate ("sötét narancssárga").
const SIMPLE: readonly string[] = ['piros', 'sárga', 'zöld', 'kék', 'lila', 'barna', 'szürke'];

const shade = (word: string, name: string): string => (word ? `${word}${SIMPLE.includes(name) ? '' : ' '}${name}` : name);

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'piros';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'átlátszó';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'nagyon sötét' : l < 38 ? 'sötét' : l > 85 ? 'nagyon világos' : l > 65 ? 'világos' : '';
  let name: string;
  if (l < 6) name = 'fekete';
  else if (l > 97) name = 'fehér';
  else if (s < 10) name = shade(lightness, 'szürke');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'narancssárga' || hue === 'piros') && l < 38 && s < 85;
    name = shade(lightness, shade(s < 35 ? 'szürkés' : s > 85 ? 'élénk' : '', brown ? 'barna' : hue));
  }
  return color.alpha < 1 ? `${name}, átlátszatlanság: ${Math.round(color.alpha * 100)}%` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Törlés',
  showPassword: 'Jelszó megjelenítése',
  search: 'Keresés',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Törlés',
  incomplete: 'Adja meg a teljes értéket.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Növelés',
  decrement: 'Csökkentés',
  clear: 'Törlés',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Adja meg az összes karaktert (összesen: {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: '{0} csillag, maximum: {1}',
  clear: 'Értékelés törlése',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
  thumb: '{0}. érték',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Tallózza be vagy húzza ide a fájlokat',
  uploadAll: 'Feltöltés',
  clearAll: 'Törlés',
  removeFile: 'Eltávolítás: {0}',
  cancelFile: 'Megszakítás: {0}',
  retryFile: 'Újra: {0}',
  filesAdded: '{0} fájl hozzáadva',
  preparing: 'Feldolgozás alatt',
  queued: 'Feltöltésre kész',
  uploading: 'Feltöltés folyamatban',
  uploaded: 'Feltöltve',
  error: 'A feltöltés sikertelen',
  canceled: 'Megszakítva',
  type: 'Nem engedélyezett fájltípus',
  tooSmall: 'A fájl túl kicsi. Minimális méret: {0}',
  tooLarge: 'A fájl túl nagy. Maximális méret: {0}',
  tooMany: 'Túl sok fájl. Maximum: {0}',
  upload: 'A feltöltés sikertelen',
  remove: 'Az eltávolítás sikertelen',
  previewFile: 'Előnézet: {0}',
  downloadFile: 'Letöltés: {0}',
  rejected: 'A fájl elutasítva',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Aláírás, üres',
  signed: 'Aláírás, aláírva',
  typeMode: 'Írja be a nevét',
  typeLabel: 'Név',
  clear: 'Törlés',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Szín',
  dialog: 'Színválasztó',
  area: 'Telítettség és fényerő',
  colors: 'Színek',
  recentColors: 'Legutóbbi színek',
  noColor: 'Nincs szín',
  apply: 'Alkalmaz',
  cancel: 'Mégse',
  current: 'Jelenlegi',
  previous: 'Előző',
  clear: 'Törlés',
  hex: 'Hexadecimális',
  switchToSwatches: 'Színminták megjelenítése',
  switchToArea: 'Színterület megjelenítése',
  saturation: 'Telítettség',
  brightness: 'Fényerő',
  hue: 'Árnyalat',
  alpha: 'Alfa',
  format: 'Színformátum',
  solid: 'Egyszínű',
  gradient: 'Színátmenet',
  stop: '{0}. színmegálló',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Szín',
  saturation: 'Telítettség',
  brightness: 'Fényerő',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Árnyalat',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Törlés',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Nincs szín',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Színek',
  noColor: 'Nincs szín',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Beszéd szöveggé alakítása',
  start: 'Hallgatás indítása',
  stop: 'Hallgatás leállítása',
  unsupported: 'Ez a böngésző nem támogatja a beszédfelismerést',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Küldés',
});
