// Slovak text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Feminine adjectives: they agree with "farba" (color).
const HUES: readonly (readonly [number, string])[] = [
  [15, 'červená'],
  [45, 'oranžová'],
  [70, 'žltá'],
  [100, 'žltozelená'],
  [155, 'zelená'],
  [190, 'azúrová'],
  [250, 'modrá'],
  [285, 'fialová'],
  [330, 'purpurová'],
  [345, 'ružová'],
  [361, 'červená'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'červená';

function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'priehľadná';
  const { s, l } = color.toHsl();
  const lightness = l < 22 ? 'veľmi tmavá ' : l < 38 ? 'tmavá ' : l > 85 ? 'veľmi svetlá ' : l > 65 ? 'svetlá ' : '';
  let name: string;
  if (l < 6) name = 'čierna';
  else if (l > 97) name = 'biela';
  else if (s < 10) name = `${lightness}sivá`;
  else {
    const brown = (color.hue < 45 || color.hue >= 345) && l < 38 && s < 85;
    name = `${lightness}${s < 35 ? 'sivastá ' : s > 85 ? 'žiarivá ' : ''}${brown ? 'hnedá' : hueName(color.hue)}`;
  }
  return color.alpha < 1 ? `${name}, nepriehľadnosť ${Math.round(color.alpha * 100)} %` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vymazať',
  showPassword: 'Zobraziť heslo',
  search: 'Hľadať',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vymazať',
  incomplete: 'Doplňte celú hodnotu.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Zvýšiť',
  decrement: 'Znížiť',
  clear: 'Vymazať',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: 'Vyplňte celý kód (počet znakov: {0})',
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Počet hviezdičiek: {0} z {1}',
  clear: 'Vymazať hodnotenie',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Minimum',
  end: 'Maximum',
  thumb: 'Hodnota {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Vyberte alebo presuňte sem súbory',
  uploadAll: 'Nahrať',
  clearAll: 'Vymazať',
  removeFile: 'Odstrániť: {0}',
  cancelFile: 'Zrušiť: {0}',
  retryFile: 'Skúsiť znova: {0}',
  filesAdded: { one: 'Pridaný {0} súbor', few: 'Pridané {0} súbory', other: 'Pridaných {0} súborov' },
  preparing: 'Spracúva sa',
  queued: 'Pripravené',
  uploading: 'Nahráva sa',
  uploaded: 'Nahrané',
  error: 'Nahrávanie zlyhalo',
  canceled: 'Zrušené',
  type: 'Nepovolený typ súboru',
  tooSmall: 'Menej ako {0}',
  tooLarge: 'Viac ako {0}',
  tooMany: { one: 'Viac ako {0} súbor', few: 'Viac ako {0} súbory', other: 'Viac ako {0} súborov' },
  upload: 'Nahrávanie zlyhalo',
  remove: 'Odstránenie zlyhalo',
  previewFile: 'Zobraziť náhľad: {0}',
  downloadFile: 'Stiahnuť: {0}',
  rejected: 'Súbor bol odmietnutý',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Podpis, nevyplnené',
  signed: 'Podpis, podpísané',
  typeMode: 'Napísať meno',
  typeLabel: 'Meno',
  clear: 'Vymazať',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Farba',
  dialog: 'Výber farby',
  area: 'Sýtosť a jas',
  colors: 'Farby',
  recentColors: 'Naposledy použité farby',
  noColor: 'Žiadna farba',
  apply: 'Použiť',
  cancel: 'Zrušiť',
  current: 'Aktuálna',
  previous: 'Predchádzajúca',
  clear: 'Vymazať',
  hex: 'Hex',
  switchToSwatches: 'Zobraziť vzorky farieb',
  switchToArea: 'Zobraziť plochu farieb',
  saturation: 'Sýtosť',
  brightness: 'Jas',
  hue: 'Odtieň',
  alpha: 'Alfa',
  format: 'Formát farby',
  solid: 'Jednofarebná',
  gradient: 'Prechod',
  stop: 'Zarážka farby {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Farba',
  saturation: 'Sýtosť',
  brightness: 'Jas',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Odtieň',
  alpha: 'Alfa',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Vymazať',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Žiadna farba',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Farby',
  noColor: 'Žiadna farba',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Prevod reči na text',
  start: 'Začať počúvať',
  stop: 'Prestať počúvať',
  unsupported: 'Tento prehliadač nepodporuje rozpoznávanie reči',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Odoslať',
});
