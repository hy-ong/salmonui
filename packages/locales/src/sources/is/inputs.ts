// Icelandic text of the @salmonui/inputs families. The `validation*` keys of
// every field are the `validation` family (./core.ts).

import type { LocalePack } from '../../locale-pack.js';

/** The parts of a color the names below read (structural, so this package needs no @salmonui/inputs types). */
interface ColorLike {
  readonly hue: number;
  readonly alpha: number;
  toHsl(): { readonly s: number; readonly l: number };
}

// Hue ranges of the English description, in degrees. The names are masculine, like "litur".
const HUES: readonly (readonly [number, string])[] = [
  [15, 'rauður'],
  [45, 'appelsínugulur'],
  [70, 'gulur'],
  [100, 'gulgrænn'],
  [155, 'grænn'],
  [190, 'blágrænn'],
  [250, 'blár'],
  [285, 'fjólublár'],
  [330, 'blárauður'],
  [345, 'bleikur'],
  [361, 'rauður'],
];

const hueName = (hue: number): string => HUES.find(([end]) => hue < end)?.[1] ?? 'rauður';

/** Compounds such as "dökkrauður"; the lightness stands apart before another modifier ("dökkur skærrauður"). */
function colorName(color: ColorLike): string {
  if (color.alpha === 0) return 'gagnsær';
  const { s, l } = color.toHsl();
  const very = l < 22 || l > 85 ? 'mjög ' : '';
  const lightness = l < 38 ? 'dökk' : l > 65 ? 'ljós' : '';
  let name: string;
  if (l < 6) name = 'svartur';
  else if (l > 97) name = 'hvítur';
  else if (s < 10) name = `${very}${lightness}grár`;
  else {
    const hue = hueName(color.hue);
    const brown = (hue === 'appelsínugulur' || hue === 'rauður') && l < 38 && s < 85;
    const tint = s < 35 ? 'grá' : s > 85 ? 'skær' : '';
    const apart = lightness === 'dökk' ? 'dökkur ' : lightness ? 'ljós ' : '';
    name = `${very}${tint ? `${apart}${tint}` : lightness}${brown ? 'brúnn' : hue}`;
  }
  return color.alpha < 1 ? `${name}, ${Math.round(color.alpha * 100)}% ógagnsæi` : name;
}

export const textField: LocalePack['textField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hreinsa',
  showPassword: 'Sýna lykilorð',
  search: 'Leita',
});

export const maskedField: LocalePack['maskedField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hreinsa',
  incomplete: 'Ljúktu við að slá inn gildið.',
});

export const numberField: LocalePack['numberField'] = /* @__PURE__ */ Object.freeze({
  increment: 'Hækka',
  decrement: 'Lækka',
  clear: 'Hreinsa',
});

export const otpField: LocalePack['otpField'] = /* @__PURE__ */ Object.freeze({
  incomplete: { one: 'Sláðu inn {0} staf', other: 'Sláðu inn alla {0} stafi' },
});

export const rating: LocalePack['rating'] = /* @__PURE__ */ Object.freeze({
  item: 'Stjörnur: {0} af {1}',
  clear: 'Hreinsa einkunn',
});

export const slider: LocalePack['slider'] = /* @__PURE__ */ Object.freeze({
  start: 'Lágmark',
  end: 'Hámark',
  thumb: 'Gildi {0}',
});

export const fileUpload: LocalePack['fileUpload'] = /* @__PURE__ */ Object.freeze({
  browse: 'Veldu skrár eða dragðu þær hingað',
  uploadAll: 'Hlaða upp',
  clearAll: 'Hreinsa',
  removeFile: 'Fjarlægja: {0}',
  cancelFile: 'Hætta við: {0}',
  retryFile: 'Reyna aftur: {0}',
  filesAdded: { one: '{0} skrá bætt við', other: '{0} skrám bætt við' },
  preparing: 'Í vinnslu',
  queued: 'Tilbúið',
  uploading: 'Hleður upp',
  uploaded: 'Upphleðslu lokið',
  error: 'Upphleðsla mistókst',
  canceled: 'Hætt við',
  type: 'Skráargerð ekki leyfð',
  tooSmall: 'Minni en {0}',
  tooLarge: 'Stærri en {0}',
  tooMany: { one: 'Fleiri en {0} skrá', other: 'Fleiri en {0} skrár' },
  upload: 'Upphleðsla mistókst',
  remove: 'Ekki tókst að fjarlægja',
  previewFile: 'Forskoða: {0}',
  downloadFile: 'Sækja: {0}',
  rejected: 'Skrá hafnað',
});

export const signaturePad: LocalePack['signaturePad'] = /* @__PURE__ */ Object.freeze({
  empty: 'Undirskrift, auð',
  signed: 'Undirskrift, undirritað',
  typeMode: 'Sláðu inn nafnið þitt',
  typeLabel: 'Nafn',
  clear: 'Hreinsa',
});

export const colorPicker: LocalePack['colorPicker'] = /* @__PURE__ */ Object.freeze({
  trigger: 'Litur',
  dialog: 'Litaval',
  area: 'Litmettun og birta',
  colors: 'Litir',
  recentColors: 'Nýlegir litir',
  noColor: 'Enginn litur',
  apply: 'Nota',
  cancel: 'Hætta við',
  current: 'Núverandi',
  previous: 'Fyrri',
  clear: 'Hreinsa',
  hex: 'Hex',
  switchToSwatches: 'Sýna litaprufur',
  switchToArea: 'Sýna litasvæði',
  saturation: 'Litmettun',
  brightness: 'Birta',
  hue: 'Litblær',
  alpha: 'Ógagnsæi',
  format: 'Litasnið',
  solid: 'Heill litur',
  gradient: 'Litstigull',
  stop: 'Litapunktur {0}',
  colorName,
  hueName,
});

export const colorArea: LocalePack['colorArea'] = /* @__PURE__ */ Object.freeze({
  label: 'Litur',
  saturation: 'Litmettun',
  brightness: 'Birta',
  colorName,
});

export const colorSlider: LocalePack['colorSlider'] = /* @__PURE__ */ Object.freeze({
  hue: 'Litblær',
  alpha: 'Ógagnsæi',
  hueName,
});

export const colorField: LocalePack['colorField'] = /* @__PURE__ */ Object.freeze({
  clear: 'Hreinsa',
});

export const colorSwatch: LocalePack['colorSwatch'] = /* @__PURE__ */ Object.freeze({
  noColor: 'Enginn litur',
  colorName,
});

export const colorSwatchPicker: LocalePack['colorSwatchPicker'] = /* @__PURE__ */ Object.freeze({
  label: 'Litir',
  noColor: 'Enginn litur',
  colorName,
});

export const speechToText: LocalePack['speechToText'] = /* @__PURE__ */ Object.freeze({
  label: 'Tal í texta',
  start: 'Byrja að hlusta',
  stop: 'Hætta að hlusta',
  unsupported: 'Þessi vafri styður ekki talgreiningu',
});

export const formRenderer: LocalePack['formRenderer'] = /* @__PURE__ */ Object.freeze({
  submit: 'Senda inn',
});
