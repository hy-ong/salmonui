// cs text of the @salmonui/inputs families (see ../cs.ts). The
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
  [15, 'červená'],
  [45, 'oranžová'],
  [70, 'žlutá'],
  [100, 'žlutozelená'],
  [155, 'zelená'],
  [190, 'azurová'],
  [250, 'modrá'],
  [285, 'fialová'],
  [330, 'purpurová'],
  [345, 'růžová'],
  [361, 'červená'],
];

/** The hue's name for the hue slider's `aria-valuetext` ("zelená"). Not exported, like `colorName`. */
const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'červená';

/**
 * The Czech description of a color for `aria-valuetext` and swatch names
 * ("tmavá sytá zelená", "světlá šedá", "průhledná"); the adjectives agree
 * with the feminine "barva". Not exported: every named export of this file is a
 * catalog family.
 */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'průhledná';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'velmi tmavá' : l < 38 ? 'tmavá' : l > 85 ? 'velmi světlá' : l > 65 ? 'světlá' : '';
  let name: string;
  if (l < 6) name = 'černá';
  else if (l > 97) name = 'bílá';
  else if (s < 10) name = [lightness, 'šedá'].filter(Boolean).join(' ');
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'oranžová' || hue === 'červená') && l < 38 && s < 85;
    const tone = s < 35 ? 'šedavá' : s > 85 ? 'sytá' : '';
    name = [lightness, tone, brown ? 'hnědá' : hue].filter(Boolean).join(' ');
  }
  return color.alpha < 1 ? `${name}, krytí ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vymazat',
  showPassword: 'Zobrazit heslo',
  search: 'Hledat',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vymazat',
  incomplete: 'Doplňte celou hodnotu.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Zvýšit',
  decrement: 'Snížit',
  clear: 'Vymazat',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Zadejte {0} znak', few: 'Zadejte všechny {0} znaky', other: 'Zadejte všech {0} znaků' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  // "z" takes the genitive; the form follows `{1}`.
  item: { one: '{0} z {1} hvězdičky', few: '{0} z {1} hvězdiček', other: '{0} z {1} hvězdiček' },
  clear: 'Vymazat hodnocení',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
  thumb: 'Hodnota {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Vyberte nebo přetáhněte soubory',
  uploadAll: 'Nahrát',
  clearAll: 'Vymazat',
  removeFile: 'Odebrat: {0}',
  cancelFile: 'Zrušit nahrávání: {0}',
  retryFile: 'Zopakovat nahrávání: {0}',
  filesAdded: { one: 'Přidán {0} soubor', few: 'Přidány {0} soubory', other: 'Přidáno {0} souborů' },
  preparing: 'Zpracovává se',
  queued: 'Připraveno k nahrání',
  uploading: 'Nahrávání',
  uploaded: 'Nahráno',
  error: 'Nahrání se nezdařilo',
  canceled: 'Zrušeno',
  type: 'Nepovolený typ souboru',
  tooSmall: 'Méně než {0}',
  tooLarge: 'Více než {0}',
  tooMany: { one: 'Více než {0} soubor', few: 'Více než {0} soubory', other: 'Více než {0} souborů' },
  upload: 'Nahrání se nezdařilo',
  remove: 'Odebrání se nezdařilo',
  previewFile: 'Zobrazit náhled: {0}',
  downloadFile: 'Stáhnout: {0}',
  rejected: 'Soubor byl odmítnut',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Podpis, prázdné',
  signed: 'Podpis, podepsáno',
  typeMode: 'Napište své jméno',
  typeLabel: 'Jméno',
  clear: 'Vymazat',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Barva',
  dialog: 'Výběr barvy',
  area: 'Sytost a jas',
  colors: 'Barvy',
  recentColors: 'Naposledy použité barvy',
  noColor: 'Bez barvy',
  apply: 'Použít',
  cancel: 'Zrušit',
  current: 'Aktuální',
  previous: 'Předchozí',
  clear: 'Vymazat',
  hex: 'Hex',
  switchToSwatches: 'Zobrazit vzorník barev',
  switchToArea: 'Zobrazit barevnou plochu',
  saturation: 'Sytost',
  brightness: 'Jas',
  hue: 'Odstín',
  alpha: 'Krytí',
  format: 'Formát barvy',
  solid: 'Plná barva',
  gradient: 'Přechod',
  stop: 'Barevná zarážka {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Barva',
  saturation: 'Sytost',
  brightness: 'Jas',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Odstín',
  alpha: 'Krytí',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vymazat',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Bez barvy',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Barvy',
  noColor: 'Bez barvy',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Převod řeči na text',
  start: 'Začít poslouchat',
  stop: 'Přestat poslouchat',
  unsupported: 'Tento prohlížeč nepodporuje rozpoznávání řeči',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Odeslat',
});
